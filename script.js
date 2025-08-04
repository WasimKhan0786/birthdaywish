// Page Navigation Logic
const pages = [
    'welcome-page',
    'memories-page',
    'celebration-page',
    'lights-page',
    'message-page'
];
let currentPage = 0;

function showPage(index, direction = 1) {
    document.querySelectorAll('.page').forEach((page, i) => {
        page.classList.remove('active', 'prev');
        if (i === index) {
            page.classList.add('active');
        } else if (i === currentPage && i !== index) {
            page.classList.add('prev');
        }
    });
    currentPage = index;
    
    // Initialize message page if it's the current page
    if (index === 4) {
        console.log('Message page activated, starting typing animation...'); // Debug log
        setTimeout(() => {
            initializeMessagePage();
        }, 100);
    }
}

function nextPage(targetId) {
    let idx = pages.indexOf(targetId);
    if (idx === -1) idx = Math.min(currentPage + 1, pages.length - 1);
    showPage(idx, 1);
}

function prevPage() {
    showPage(Math.max(currentPage - 1, 0), -1);
}

function goHome() {
    showPage(0);
}

// Download Memory (simulate download)
function downloadMemory(num) {
    const blob = new Blob([
        `This is a special memory #${num}!\nHappy Birthday! 💖`], { type: 'text/plain' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `memory${num}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Confetti Animation
const confettiColors = [
    '#ffb3d9', '#ff69b4', '#ffe6f2', '#ff8fab', '#ffc0cb', '#fff0f5', '#fcdff1', '#f7c6c7'
];

function createConfettiPiece(x, y) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    confetti.style.left = x + 'px';
    confetti.style.top = y + 'px';
    confetti.style.background = confettiColors[Math.floor(Math.random() * confettiColors.length)];
    confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
    confetti.style.opacity = Math.random() * 0.5 + 0.5;
    confetti.style.width = `${8 + Math.random() * 8}px`;
    confetti.style.height = `${8 + Math.random() * 8}px`;
    document.getElementById('confetti-container').appendChild(confetti);
    setTimeout(() => {
        if (confetti.parentNode) confetti.parentNode.removeChild(confetti);
    }, 4000);
}

function triggerCelebration() {
    // Confetti burst from center
    const container = document.getElementById('confetti-container');
    const rect = container.getBoundingClientRect();
    const x = rect.width / 2;
    const y = rect.height / 2;
    for (let i = 0; i < 80; i++) {
        setTimeout(() => {
            createConfettiPiece(
                x + (Math.random() - 0.5) * 200,
                y + (Math.random() - 0.5) * 100
            );
        }, i * 10);
    }
    // Balloons pop effect
    document.querySelectorAll('.balloon').forEach(balloon => {
        balloon.style.transform = 'scale(1.3)';
        balloon.style.opacity = '0.5';
        setTimeout(() => {
            balloon.style.transform = '';
            balloon.style.opacity = '';
        }, 600);
    });
}

// Light Toggle Logic
let litLightsCount = 0;
const totalLights = 6;

function toggleLight(el) {
    el.classList.toggle('lit');
    
    // Count lit lights
    const litLights = document.querySelectorAll('.light.lit');
    litLightsCount = litLights.length;
    
    console.log(`Lights lit: ${litLightsCount}/${totalLights}`); // Debug log
    
    // If all lights are lit, show video
    if (litLightsCount === totalLights) {
        console.log('All lights lit! Showing video...'); // Debug log
        setTimeout(() => {
            showVideoOverlay();
        }, 1000); // 1 second delay for dramatic effect
    }
    
    // If all lights are lit, show a sparkle effect
    const allLit = Array.from(document.querySelectorAll('.light')).every(l => l.classList.contains('lit'));
    if (allLit) {
        sparkleAllLights();
    }
}

function showVideoOverlay() {
    const videoOverlay = document.getElementById('video-overlay');
    const video = document.getElementById('magic-video');
    
    console.log('Showing video overlay...'); // Debug log
    
    videoOverlay.style.display = 'flex';
    
    // Load and play video
    video.load(); // Ensure video is loaded
    
    // Play video after overlay is shown
    setTimeout(() => {
        console.log('Attempting to play video...'); // Debug log
        video.play().then(() => {
            console.log('Video started playing successfully!'); // Debug log
        }).catch(e => {
            console.log('Video autoplay failed:', e);
            // Show user message to click play
            const videoMessage = document.querySelector('.video-message p');
            if (videoMessage) {
                videoMessage.innerHTML = 'Your wishes have come true! Click play to watch this special moment... 🎬';
            }
        });
    }, 500);
    
    // Add confetti effect
    triggerCelebration();
    
    // Add success sound effect
    playSuccessSound();
}

function playSuccessSound() {
    // Create a simple success sound using Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(1200, audioContext.currentTime + 0.1);
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
}

function closeVideoOverlay() {
    const videoOverlay = document.getElementById('video-overlay');
    const video = document.getElementById('magic-video');
    
    video.pause();
    videoOverlay.style.display = 'none';
}

function sparkleAllLights() {
    document.querySelectorAll('.light').forEach(light => {
        light.style.filter = 'drop-shadow(0 0 20px #ffb3d9) brightness(1.5)';
        setTimeout(() => {
            light.style.filter = '';
        }, 1200);
    });
}

// Carousel Navigation for Memories
let currentMemoryIndex = 0;
const memoryCards = [];

function prevMemory() {
    if (currentMemoryIndex > 0) {
        currentMemoryIndex--;
        updateCarousel();
    }
}

function nextMemory() {
    if (currentMemoryIndex < 2) { // 3 cards total (0,1,2)
        currentMemoryIndex++;
        updateCarousel();
    }
}

function updateCarousel() {
    const cards = document.querySelectorAll('.memory-card');
    cards.forEach((card, index) => {
        card.classList.remove('active');
        if (index === currentMemoryIndex) {
            card.classList.add('active');
        }
    });
}

// Initialize carousel when memories are unlocked
function unlockMemories() {
    document.getElementById('memories-lock').style.display = 'none';
    document.getElementById('memories-gallery').style.display = 'block';
    
    // Initialize carousel
    const cards = document.querySelectorAll('.memory-card');
    cards.forEach((card, index) => {
        if (index === 0) {
            card.classList.add('active');
        } else {
            card.classList.remove('active');
        }
    });
    currentMemoryIndex = 0;
}

// Balloons pop confetti on click
window.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.balloon').forEach(balloon => {
        balloon.addEventListener('click', (e) => {
            const rect = balloon.getBoundingClientRect();
            for (let i = 0; i < 20; i++) {
                createConfettiPiece(
                    rect.left + rect.width / 2 + (Math.random() - 0.5) * 40,
                    rect.top + rect.height / 2 + (Math.random() - 0.5) * 40
                );
            }
            balloon.style.transform = 'scale(1.3)';
            balloon.style.opacity = '0.5';
            setTimeout(() => {
                balloon.style.transform = '';
                balloon.style.opacity = '';
            }, 600);
        });
    });
});

// Keyboard navigation (optional)
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'Enter') {
        if (currentPage < pages.length - 1) nextPage(pages[currentPage + 1]);
    } else if (e.key === 'ArrowLeft') {
        if (currentPage > 0) prevPage();
    }
});

// Keyboard navigation for carousel
document.addEventListener('keydown', (e) => {
    if (document.getElementById('memories-gallery').style.display !== 'none') {
        if (e.key === 'ArrowLeft') {
            prevMemory();
        } else if (e.key === 'ArrowRight') {
            nextMemory();
        }
    }
});

// Cake Cutting Functions
// Virtual Knife Drag Functionality
let isDragging = false;
let knifeElement = null;
let cakeElement = null;

function initializeKnifeDrag() {
    knifeElement = document.getElementById('virtual-knife');
    cakeElement = document.getElementById('interactive-cake');
    
    if (knifeElement && cakeElement) {
        knifeElement.addEventListener('mousedown', startKnifeDrag);
        document.addEventListener('mousemove', handleKnifeDrag);
        document.addEventListener('mouseup', stopKnifeDrag);
        
        // Touch events for mobile
        knifeElement.addEventListener('touchstart', startKnifeDrag);
        document.addEventListener('touchmove', handleKnifeDrag);
        document.addEventListener('touchend', stopKnifeDrag);
    }
}

function startKnifeDrag(e) {
    e.preventDefault();
    isDragging = true;
    knifeElement.classList.add('dragging');
    knifeElement.style.position = 'fixed';
    knifeElement.style.zIndex = '1001';
}

function handleKnifeDrag(e) {
    if (!isDragging) return;
    
    e.preventDefault();
    const clientX = e.clientX || e.touches[0].clientX;
    const clientY = e.clientY || e.touches[0].clientY;
    
    knifeElement.style.left = (clientX - 25) + 'px';
    knifeElement.style.top = (clientY - 25) + 'px';
    
    // Check if knife is over cake
    const cakeRect = cakeElement.getBoundingClientRect();
    const knifeRect = knifeElement.getBoundingClientRect();
    
    if (knifeRect.left < cakeRect.right && 
        knifeRect.right > cakeRect.left && 
        knifeRect.top < cakeRect.bottom && 
        knifeRect.bottom > cakeRect.top) {
        
        cakeElement.classList.add('cutting');
        createKnifeTrail(clientX, clientY);
    } else {
        cakeElement.classList.remove('cutting');
    }
}

function stopKnifeDrag(e) {
    if (!isDragging) return;
    
    console.log('Knife drag stopped'); // Debug log
    
    isDragging = false;
    knifeElement.classList.remove('dragging');
    cakeElement.classList.remove('cutting');
    
    // Reset knife position
    knifeElement.style.position = '';
    knifeElement.style.left = '';
    knifeElement.style.top = '';
    knifeElement.style.zIndex = '';
    
    // Check if cake was cut
    const cakeRect = cakeElement.getBoundingClientRect();
    const knifeRect = knifeElement.getBoundingClientRect();
    
    console.log('Cake rect:', cakeRect); // Debug log
    console.log('Knife rect:', knifeRect); // Debug log
    
    if (knifeRect.left < cakeRect.right && 
        knifeRect.right > cakeRect.left && 
        knifeRect.top < cakeRect.bottom && 
        knifeRect.bottom > cakeRect.top) {
        
        console.log('Cake cut detected!'); // Debug log
        cutCake();
    } else {
        console.log('Cake not cut - knife not over cake'); // Debug log
    }
}

function createKnifeTrail(x, y) {
    const trail = document.createElement('div');
    trail.className = 'knife-trail';
    trail.style.left = x + 'px';
    trail.style.top = y + 'px';
    document.body.appendChild(trail);
    
    setTimeout(() => {
        if (trail.parentNode) {
            trail.parentNode.removeChild(trail);
        }
    }, 300);
}

// Update showCakeCutting function
function showCakeCutting() {
    document.getElementById('cake-cutting-overlay').style.display = 'flex';
    setTimeout(() => {
        initializeKnifeDrag();
    }, 100);
}

function closeCakeCutting() {
    document.getElementById('cake-cutting-overlay').style.display = 'none';
    // Reset knife position
    const knifeElement = document.getElementById('virtual-knife');
    if (knifeElement) {
        knifeElement.style.position = '';
        knifeElement.style.left = '';
        knifeElement.style.top = '';
        knifeElement.style.zIndex = '';
        knifeElement.classList.remove('dragging');
    }
    // Reset cake
    const cakeElement = document.getElementById('interactive-cake');
    if (cakeElement) {
        cakeElement.classList.remove('cutting');
    }
    // Reset cut line
    const cutLine = document.getElementById('cake-cut-line');
    if (cutLine) {
        cutLine.classList.remove('show');
    }
    // Reset cake layers
    const cakeLayers = document.querySelectorAll('.cake-layer');
    cakeLayers.forEach(layer => {
        layer.classList.remove('cut');
    });
}

// Update cutCake function
function cutCake() {
    console.log('cutCake function called!'); // Debug log
    
    const cutLine = document.getElementById('cake-cut-line');
    const cakeLayers = document.querySelectorAll('.cake-layer');
    const cakeContainer = document.getElementById('interactive-cake');
    
    console.log('Elements found:', { cutLine, cakeLayers: cakeLayers.length, cakeContainer }); // Debug log
    
    // Show cut line animation
    cutLine.classList.add('show');
    console.log('Cut line shown'); // Debug log
    
    // Apply cut effect to cake layers
    setTimeout(() => {
        cakeLayers.forEach(layer => {
            layer.classList.add('cut');
        });
        console.log('Cake layers cut'); // Debug log
        
        // Show success notification
        showCakeCutNotification();
        console.log('Notification shown'); // Debug log
        
        // Play birthday music
        playBirthdayMusic();
        console.log('Music played'); // Debug log
        
        // Trigger confetti
        triggerCelebration();
        console.log('Confetti triggered'); // Debug log
        
    }, 500);
}

function showCakeCutNotification() {
    console.log('showCakeCutNotification called'); // Debug log
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = 'cake-notification';
    notification.innerHTML = '🎂 Cake Cut Successfully! 🎉';
    document.body.appendChild(notification);
    console.log('Notification element created and added'); // Debug log
    
    // Create success message on cake
    const successMsg = document.createElement('div');
    successMsg.className = 'cake-cutting-success';
    successMsg.innerHTML = `
        <div class="success-icon">🎂</div>
        <div style="font-size: 18px; font-weight: bold; color: #ff6b6b;">Happy Birthday!</div>
    `;
    
    const cakeContainer = document.getElementById('interactive-cake');
    cakeContainer.appendChild(successMsg);
    console.log('Success message created and added'); // Debug log
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.remove();
        console.log('Notification removed'); // Debug log
    }, 3000);
    
    // Remove success message after 4 seconds
    setTimeout(() => {
        successMsg.remove();
        console.log('Success message removed'); // Debug log
    }, 4000);
}

// Birthday Music Function
function playBirthdayMusic() {
    // Create audio context for birthday melody
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    // Birthday song notes (Happy Birthday to You)
    const birthdayMelody = [
        { note: 'C4', duration: 0.5 }, { note: 'C4', duration: 0.5 }, { note: 'D4', duration: 0.5 },
        { note: 'C4', duration: 0.5 }, { note: 'F4', duration: 0.5 }, { note: 'E4', duration: 1.0 },
        { note: 'C4', duration: 0.5 }, { note: 'C4', duration: 0.5 }, { note: 'D4', duration: 0.5 },
        { note: 'C4', duration: 0.5 }, { note: 'G4', duration: 0.5 }, { note: 'F4', duration: 1.0 },
        { note: 'C4', duration: 0.5 }, { note: 'C4', duration: 0.5 }, { note: 'C5', duration: 0.5 },
        { note: 'A4', duration: 0.5 }, { note: 'F4', duration: 0.5 }, { note: 'E4', duration: 0.5 },
        { note: 'D4', duration: 1.0 }, { note: 'A#4', duration: 0.5 }, { note: 'A#4', duration: 0.5 },
        { note: 'A4', duration: 0.5 }, { note: 'F4', duration: 0.5 }, { note: 'G4', duration: 0.5 },
        { note: 'F4', duration: 1.0 }
    ];
    
    const noteFrequencies = {
        'C4': 261.63, 'D4': 293.66, 'E4': 329.63, 'F4': 349.23, 'G4': 392.00,
        'A4': 440.00, 'A#4': 466.16, 'C5': 523.25
    };
    
    let currentTime = audioContext.currentTime;
    
    birthdayMelody.forEach((note, index) => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(noteFrequencies[note.note], currentTime);
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.1, currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, currentTime + note.duration);
        
        oscillator.start(currentTime);
        oscillator.stop(currentTime + note.duration);
        
        currentTime += note.duration;
    });
}

// Typing Animation and Music Controls
let isMusicPlaying = false;
let musicAudio = null;

const birthdayMessage = `🎂✨ Happy Birthday, Shruti Tiwari! ✨🎂

On this special day — 15th August — not only does our nation celebrate its independence, but I celebrate the day *you were born* — someone as sweet as Munch, as calm as your voice, and as warm as a schoolday smile.

I still remember that moment during exams when you sang, "Teri khushboo... teri saansein... katra katra sab bulaayenge..." It felt like a movie scene, and your voice made it magical. Some memories just stay forever.

From Unity International School corridors to this message, your presence has always been full of kindness, elegance, and that soft smile you wear so naturally.

So today, on *your birthday*, I just want to say— thank you for being you, and for the small things that meant a lot.

May your life be filled with music, chocolate, endless laughter, and the kind of joy that stays — like a favorite song in the heart.

🌸 Wishing you a birthday as beautiful as your heart. Happy Birthday, Shruti! 🎉💖`;

function startTypingAnimation() {
    console.log('startTypingAnimation called'); // Debug log
    
    const typingText = document.getElementById('typing-text');
    const typingCursor = document.getElementById('typing-cursor');
    
    console.log('Typing elements:', { typingText, typingCursor }); // Debug log
    
    if (!typingText || !typingCursor) {
        console.log('Typing elements not found!'); // Debug log
        return;
    }
    
    let currentIndex = 0;
    
    function typeNextChar() {
        if (currentIndex < birthdayMessage.length) {
            const char = birthdayMessage[currentIndex];
            if (char === '\n') {
                typingText.innerHTML += '<br>';
            } else {
                typingText.innerHTML += char;
            }
            currentIndex++;
            
            console.log(`Typed: ${char} (${currentIndex}/${birthdayMessage.length})`); // Debug log
            
            // Random typing speed for natural effect
            const delay = char === '\n' ? 200 : (Math.random() * 50 + 30);
            setTimeout(typeNextChar, delay);
        } else {
            // Animation complete
            console.log('Typing animation complete!'); // Debug log
            typingCursor.style.display = 'none';
            triggerCelebration(); // Add confetti when typing is done
        }
    }
    
    // Start typing animation
    console.log('Starting typing animation in 1 second...'); // Debug log
    setTimeout(typeNextChar, 1000);
}

function toggleMusic() {
    const musicBtn = document.getElementById('play-music-btn');
    const musicAudio = document.getElementById('background-music');
    
    if (!isMusicPlaying) {
        // Play soft background music using Web Audio API
        playSoftBackgroundMusic();
        musicBtn.innerHTML = '<i class="fas fa-pause"></i> Pause Music';
        musicBtn.classList.add('playing');
        isMusicPlaying = true;
    } else {
        // Stop music
        if (musicAudio) {
            musicAudio.pause();
        }
        musicBtn.innerHTML = '<i class="fas fa-play"></i> Play Music';
        musicBtn.classList.remove('playing');
        isMusicPlaying = false;
    }
}

function playSoftBackgroundMusic() {
    // Create soft background music using Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    // Create a soft, ambient sound
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // Soft, gentle frequency
    oscillator.frequency.setValueAtTime(220, audioContext.currentTime);
    oscillator.type = 'sine';
    
    // Very low volume for background
    gainNode.gain.setValueAtTime(0.02, audioContext.currentTime);
    
    oscillator.start(audioContext.currentTime);
    
    // Fade in and out for ambient effect
    gainNode.gain.exponentialRampToValueAtTime(0.02, audioContext.currentTime + 2);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 4);
    
    // Loop the ambient sound
    setInterval(() => {
        const newOscillator = audioContext.createOscillator();
        const newGainNode = audioContext.createGain();
        
        newOscillator.connect(newGainNode);
        newGainNode.connect(audioContext.destination);
        
        newOscillator.frequency.setValueAtTime(220 + Math.random() * 50, audioContext.currentTime);
        newOscillator.type = 'sine';
        newGainNode.gain.setValueAtTime(0.01, audioContext.currentTime);
        
        newOscillator.start(audioContext.currentTime);
        newOscillator.stop(audioContext.currentTime + 4);
    }, 4000);
}

// Initialize message page
function initializeMessagePage() {
    console.log('Initializing message page...'); // Debug log
    
    // Clear any existing content
    const typingText = document.getElementById('typing-text');
    const typingCursor = document.getElementById('typing-cursor');
    
    if (typingText && typingCursor) {
        typingText.innerHTML = '';
        typingCursor.style.display = 'inline-block';
        
        console.log('Starting typing animation...'); // Debug log
        startTypingAnimation();
        
        // Auto-start music
        setTimeout(() => {
            toggleMusic();
        }, 1000);
    } else {
        console.log('Typing elements not found!'); // Debug log
    }
}

// Initialize first page
window.addEventListener('DOMContentLoaded', () => {
    showPage(0);
});