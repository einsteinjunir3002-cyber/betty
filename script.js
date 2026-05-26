/* ============================================
   BETTY'S BIRTHDAY WEBSITE - COMPREHENSIVE JAVASCRIPT
   Animations, Interactivity, and Effects
   ============================================ */

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// ============================================
// CONFIGURATION & CONSTANTS
// ============================================

const CONFIG = {
    MUSIC_URL: './Céline_Dion_-_A_New_Day_Has_Come__Official_HD_Video_(256k).mp3',
    BIRTHDAY_DATE: new Date(new Date().getFullYear(), 4, 26), // May 26th
    REASONS: [
        "You light up every room you walk into ✨",
        "Your kindness is a superpower 💪",
        "You make people want to be better versions of themselves 🌟",
        "Your laugh is contagious and absolutely infectious 😄",
        "You see the best in people when they can't see it themselves 👁️",
        "You're the friend everyone wishes they had 👯",
        "Your creativity is unmatched and inspiring 🎨",
        "You care deeply, genuinely, and authentically ❤️",
        "You handle life's challenges with such grace 🦋",
        "You make ordinary moments feel extraordinary ✨",
        "Your presence is a gift 🎁",
        "You're stronger than you believe 💯",
        "Your dreams are worth chasing 🚀",
        "You deserve all the love and happiness in the world 💕",
        "Your story matters, and you're the main character 👑"
    ],
    COMPLIMENTS: [
        "You're absolutely amazing! 🌟",
        "Keep shining, Betty! ✨",
        "You're a true gem! 💎",
        "Never stop being you! 🦋",
        "You're the best! 🎉",
        "Thank you for being you! 💕"
    ]
};

// ============================================
// INITIALIZATION
// ============================================

let musicEnabled = false;
let darkMode = true;
let particlesCreated = false;

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Show loading screen and initialize
    simulateLoading();
    setupThemeToggle();
    setupMusicPlayer();
    initializeParticles();
    setupCursorTrail();
    setupScrollAnimations();
    setupInteractiveElements();
    setupCountdownTimer();
    setupShootingStars();
    setupEmojiRain();
    setupRandomCompliments();
    setupEasterEggs();
    handlePageTransitions();
}

// ============================================
// LOADING SCREEN SIMULATION
// ============================================

function simulateLoading() {
    const progressBar = document.getElementById('loadingProgress');
    const progressText = document.getElementById('loadingText');
    let progress = 0;

    const interval = setInterval(() => {
        progress += Math.random() * 30;
        if (progress > 100) progress = 100;

        progressBar.style.width = progress + '%';
        progressText.textContent = Math.floor(progress) + '%';

        if (progress === 100) {
            clearInterval(interval);
            setTimeout(() => {
                document.getElementById('loadingScreen').classList.add('hidden');
            }, 500);
        }
    }, 200);
}

// ============================================
// THEME TOGGLE (Dark/Light Mode)
// ============================================

function setupThemeToggle() {
    const toggle = document.getElementById('themeToggle');
    
    // Check for saved preference
    const savedTheme = localStorage.getItem('theme') || 'dark';
    applyTheme(savedTheme);

    toggle.addEventListener('click', () => {
        const currentTheme = document.body.className;
        const newTheme = currentTheme === 'dark-mode' ? 'light-mode' : 'dark-mode';
        applyTheme(newTheme);
        localStorage.setItem('theme', newTheme);
    });
}

function applyTheme(theme) {
    document.body.className = theme === 'light' ? 'light-mode' : 'dark-mode';
    const toggle = document.getElementById('themeToggle');
    toggle.textContent = theme === 'light-mode' ? '☀️' : '🌙';
}

// ============================================
// MUSIC PLAYER
// ============================================

let audio = null;
let audioLoadError = false;

function setupMusicPlayer() {
    const toggle = document.getElementById('musicToggle');
    
    // Initialize audio element on page load
    audio = new Audio();
    audio.src = CONFIG.MUSIC_URL;
    audio.loop = true;
    audio.volume = 0.4;
    audio.crossOrigin = 'anonymous';
    
    // Add error handling
    audio.addEventListener('error', (e) => {
        console.error('🎵 Audio loading error:', e);
        console.error('Audio error code:', audio.error?.code);
        audioLoadError = true;
        showNotification('Music file not found or cannot be played ❌');
    });
    
    audio.addEventListener('canplay', () => {
        console.log('✅ Music file loaded successfully!');
        audioLoadError = false;
    });
    
    audio.addEventListener('play', () => {
        console.log('▶️ Music playing...');
        startEqualizerAnimation();
    });
    
    audio.addEventListener('pause', () => {
        console.log('⏸️ Music paused');
        stopEqualizerAnimation();
    });
    
    // Attempt to autoplay with muted first (browsers allow muted autoplay)
    attemptAutoplay();
    
    // Toggle button functionality
    toggle.addEventListener('click', async () => {
        if (audioLoadError) {
            showNotification('Music file could not be loaded. Check the file path! ⚠️');
            return;
        }
        
        if (musicEnabled) {
            audio.pause();
            musicEnabled = false;
            toggle.style.opacity = '0.5';
        } else {
            try {
                const playPromise = audio.play();
                if (playPromise !== undefined) {
                    playPromise.then(() => {
                        musicEnabled = true;
                        toggle.style.opacity = '1';
                        console.log('✅ Music started playing');
                    }).catch(error => {
                        console.error('Playback error:', error);
                        showNotification('Cannot play music. Check browser settings! 🔊');
                    });
                }
            } catch (error) {
                console.error('Audio playback error:', error);
                showNotification('Music playback error! 🎵');
            }
        }
    });
}

function attemptAutoplay() {
    // Attempt to autoplay with muted first
    audio.muted = true;
    const playPromise = audio.play();
    
    if (playPromise !== undefined) {
        playPromise.then(() => {
            console.log('✅ Muted autoplay successful');
            musicEnabled = true;
            
            // Try to unmute on first user interaction
            const unmuteFn = () => {
                if (audio && audio.muted && !audioLoadError) {
                    audio.muted = false;
                    const toggle = document.getElementById('musicToggle');
                    if (toggle) {
                        toggle.style.opacity = '1';
                    }
                    startEqualizerAnimation();
                    console.log('🔊 Music unmuted on user interaction!');
                }
                document.removeEventListener('click', unmuteFn);
                document.removeEventListener('touchstart', unmuteFn);
            };
            
            document.addEventListener('click', unmuteFn);
            document.addEventListener('touchstart', unmuteFn);
        }).catch((error) => {
            // Autoplay failed - wait for user interaction
            console.log('⏸️ Autoplay blocked:', error.message);
            console.log('ℹ️ Waiting for user interaction to enable music...');
            audio.muted = false;
            musicEnabled = false;
        });
    }
}
        }, { once: true });
    }).catch((error) => {
        // Autoplay failed - wait for user interaction
        console.log('Autoplay blocked - waiting for user interaction:', error.message);
        audio.muted = false;
        musicEnabled = false;
    });
}

function stopEqualizerAnimation() {
    const bars = document.querySelectorAll('.equalizer .bar');
    bars.forEach((bar) => {
        bar.style.animation = 'none';
    });
}

function startEqualizerAnimation() {
    const bars = document.querySelectorAll('.equalizer .bar');
    bars.forEach((bar, index) => {
        bar.style.animation = `equalizerBounce 0.6s ease-in-out ${index * 0.1}s infinite`;
    });
}

// ============================================
// CUSTOM CURSOR TRAIL
// ============================================

function setupCursorTrail() {
    const container = document.getElementById('cursorTrail');
    
    document.addEventListener('mousemove', (e) => {
        // Create trail dot
        const dot = document.createElement('div');
        dot.className = 'cursor-dot';
        dot.style.left = e.clientX + 'px';
        dot.style.top = e.clientY + 'px';
        container.appendChild(dot);

        // Remove old dots
        if (container.children.length > 20) {
            container.removeChild(container.firstChild);
        }
    });
}

// ============================================
// PARTICLE CANVAS EFFECTS
// ============================================

function initializeParticles() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = Math.min(50, Math.floor(window.innerWidth / 20));

    // Create particles
    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            radius: Math.random() * 2,
            opacity: Math.random() * 0.5 + 0.2
        });
    }

    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = 'rgba(240, 147, 251, 0.1)';

        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;

            // Bounce off edges
            if (p.x - p.radius < 0 || p.x + p.radius > canvas.width) p.vx *= -1;
            if (p.y - p.radius < 0 || p.y + p.radius > canvas.height) p.vy *= -1;

            // Draw particle
            ctx.globalAlpha = p.opacity;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
        });

        // Draw connections
        ctx.globalAlpha = 0.1;
        ctx.strokeStyle = 'rgba(240, 147, 251, 0.3)';
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < 150) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }

        ctx.globalAlpha = 1;
        requestAnimationFrame(animate);
    }

    animate();

    // Resize canvas on window resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// ============================================
// SCROLL ANIMATIONS WITH GSAP
// ============================================

function setupScrollAnimations() {
    // Animate sections on scroll
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        gsap.fromTo(section, 
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                scrollTrigger: {
                    trigger: section,
                    start: 'top 80%',
                    end: 'top 20%',
                    scrub: 1,
                    markers: false
                }
            }
        );
    });

    // Parallax effect for hero
    gsap.to('.hero-content', {
        y: 100,
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        }
    });
}

// ============================================
// INTERACTIVE ELEMENTS
// ============================================

function setupInteractiveElements() {
    // Memory card hover effects
    document.querySelectorAll('.memory-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, { duration: 0.3, y: -10, boxShadow: '0 15px 40px rgba(240, 147, 251, 0.3)' });
        });
        card.addEventListener('mouseleave', () => {
            gsap.to(card, { duration: 0.3, y: 0, boxShadow: '0 8px 32px rgba(240, 147, 251, 0.1)' });
        });
    });

    // Envelope cards interactivity - Click to reveal messages
    document.querySelectorAll('.envelope-card').forEach(card => {
        const envelope = card.querySelector('.envelope');
        const letterContent = card.querySelector('.letter-content');

        // Click to reveal/hide letter
        card.addEventListener('click', (e) => {
            e.stopPropagation();
            const isHidden = letterContent.classList.contains('hidden');
            
            if (isHidden) {
                letterContent.classList.remove('hidden');
                gsap.fromTo(letterContent, 
                    { opacity: 0, scale: 0.9, y: 20 },
                    { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: 'back.out' }
                );
                console.log('📬 Message revealed!');
            } else {
                gsap.to(letterContent, 
                    { opacity: 0, scale: 0.9, y: 20, duration: 0.3, 
                      onComplete: () => {
                          letterContent.classList.add('hidden');
                      }
                    }
                );
            }
        });

        // Close letter when clicking outside
        document.addEventListener('click', (e) => {
            if (!letterContent.classList.contains('hidden') && !card.contains(e.target)) {
                gsap.to(letterContent, 
                    { opacity: 0, scale: 0.9, y: 20, duration: 0.3,
                      onComplete: () => {
                          letterContent.classList.add('hidden');
                      }
                    }
                );
            }
        });
    });

    // Reason card generator
    const reasonButton = document.getElementById('reasonButton');
    const reasonCard = document.getElementById('reasonCard');
    let currentReasonIndex = 0;

    reasonButton.addEventListener('click', () => {
        currentReasonIndex = Math.floor(Math.random() * CONFIG.REASONS.length);
        const reason = CONFIG.REASONS[currentReasonIndex];

        gsap.fromTo(reasonCard,
            { opacity: 0, scale: 0.9 },
            { opacity: 1, scale: 1, duration: 0.5 }
        );

        reasonCard.innerHTML = `
            <div class="reason-content">
                <div class="reason-icon">${['🌟', '💕', '✨', '🎉', '💪', '🦋', '👑', '💎'][Math.floor(Math.random() * 8)]}</div>
                <p class="reason-text">${reason}</p>
            </div>
        `;
    });

    reasonCard.addEventListener('click', reasonButton.click);

    // Surprise button
    const surpriseButton = document.getElementById('surpriseButton');
    const surpriseContent = document.getElementById('surpriseContent');

    surpriseButton.addEventListener('click', () => {
        surpriseContent.classList.remove('hidden');
        gsap.fromTo(surpriseContent,
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 0.8 }
        );

        // Trigger confetti
        triggerConfetti();

        // Scroll to surprise
        setTimeout(() => {
            surpriseContent.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
    });

    // Polaroid hover effect
    document.querySelectorAll('.polaroid').forEach(polaroid => {
        polaroid.addEventListener('mouseenter', () => {
            gsap.to(polaroid, { 
                duration: 0.3, 
                y: -15,
                rotation: 0,
                boxShadow: '0 15px 50px rgba(240, 147, 251, 0.4)'
            });
        });
        polaroid.addEventListener('mouseleave', () => {
            const rotation = [-2, 2, -3, 3][Math.floor(Math.random() * 4)];
            gsap.to(polaroid, { 
                duration: 0.3, 
                y: 0,
                rotation: rotation,
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)'
            });
        });
    });

    // Typewriter effect for message
    typewriterEffect();
}

function typewriterEffect() {
    const textElement = document.getElementById('typewriterText');
    if (!textElement) return;

    const text = textElement.innerText;
    textElement.innerText = '';

    let index = 0;
    const typeSpeed = 30;

    function type() {
        if (index < text.length) {
            textElement.innerText += text.charAt(index);
            index++;
            setTimeout(type, typeSpeed);
        }
    }

    // Trigger on scroll
    ScrollTrigger.create({
        trigger: '#heartfeltMessage',
        onEnter: () => type(),
        once: true
    });
}

// ============================================
// COUNTDOWN TIMER
// ============================================

function setupCountdownTimer() {
    function updateCountdown() {
        const now = new Date().getTime();
        let targetDate = CONFIG.BIRTHDAY_DATE.getTime();

        // If birthday has passed, set for next year
        if (targetDate < now) {
            targetDate = new Date(CONFIG.BIRTHDAY_DATE.getFullYear() + 1, 4, 26).getTime();
        }

        const distance = targetDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        const daysEl = document.getElementById('days');
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');

        if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
        if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
        if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
        if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// ============================================
// SHOOTING STARS
// ============================================

function setupShootingStars() {
    const container = document.getElementById('shootingStarsContainer');
    if (!container) return;

    function createShootingStar() {
        const star = document.createElement('div');
        const startX = Math.random() * window.innerWidth;
        const startY = Math.random() * (window.innerHeight / 2);
        const duration = 2 + Math.random() * 1;

        star.innerHTML = '✨';
        star.style.position = 'absolute';
        star.style.left = startX + 'px';
        star.style.top = startY + 'px';
        star.style.fontSize = '20px';
        star.style.pointerEvents = 'none';
        star.style.textShadow = '0 0 10px rgba(240, 147, 251, 0.8)';

        container.appendChild(star);

        gsap.to(star, {
            x: 300,
            y: 300,
            opacity: 0,
            duration: duration,
            ease: 'power2.in',
            onComplete: () => star.remove()
        });
    }

    setInterval(() => {
        if (Math.random() > 0.7) {
            createShootingStar();
        }
    }, 1000);
}

// ============================================
// EMOJI RAIN EFFECT
// ============================================

function setupEmojiRain() {
    const emojis = ['🎉', '✨', '💗', '🌟', '💕', '🎊', '🦋', '💫'];
    let rainStarted = false;

    setInterval(() => {
        if (!rainStarted && Math.random() > 0.95) {
            rainStarted = true;
            triggerEmojiRain();
            setTimeout(() => { rainStarted = false; }, 3000);
        }
    }, 1000);

    function triggerEmojiRain() {
        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                const emoji = document.createElement('div');
                emoji.className = 'emoji-rain';
                emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
                emoji.style.left = Math.random() * window.innerWidth + 'px';
                emoji.style.top = '-50px';
                
                document.body.appendChild(emoji);

                gsap.to(emoji, {
                    y: window.innerHeight + 100,
                    rotation: Math.random() * 360,
                    opacity: 0,
                    duration: 3 + Math.random() * 2,
                    ease: 'none',
                    onComplete: () => emoji.remove()
                });
            }, i * 50);
        }
    }
}

// ============================================
// RANDOM COMPLIMENTS
// ============================================

function setupRandomCompliments() {
    setInterval(() => {
        if (Math.random() > 0.92) {
            showCompliment();
        }
    }, 2000);

    function showCompliment() {
        const compliment = CONFIG.COMPLIMENTS[Math.floor(Math.random() * CONFIG.COMPLIMENTS.length)];
        const popup = document.createElement('div');
        popup.className = 'compliment-popup';
        popup.textContent = compliment;
        popup.style.left = Math.random() * (window.innerWidth - 200) + 'px';
        popup.style.top = Math.random() * (window.innerHeight - 100) + 'px';

        document.getElementById('complimentContainer').appendChild(popup);

        setTimeout(() => popup.remove(), 4000);
    }
}

// ============================================
// EASTER EGGS
// ============================================

function setupEasterEggs() {
    let starClickCount = 0;
    let lastClickTime = 0;

    document.querySelectorAll('.float-star, .float-star2').forEach(star => {
        star.style.cursor = 'pointer';
        star.addEventListener('click', () => {
            const now = Date.now();
            if (now - lastClickTime > 1000) {
                starClickCount = 0;
            }
            lastClickTime = now;
            starClickCount++;

            if (starClickCount >= 5) {
                triggerStarEasterEgg();
                starClickCount = 0;
            }
        });
    });
}

function triggerStarEasterEgg() {
    // Create a special effect
    for (let i = 0; i < 20; i++) {
        const star = document.createElement('div');
        star.innerHTML = '⭐';
        star.style.position = 'fixed';
        star.style.left = Math.random() * window.innerWidth + 'px';
        star.style.top = Math.random() * window.innerHeight + 'px';
        star.style.fontSize = '30px';
        star.style.pointer-events = 'none';
        star.style.zIndex = '1000';
        document.body.appendChild(star);

        gsap.to(star, {
            x: (Math.random() - 0.5) * 200,
            y: (Math.random() - 0.5) * 200,
            scale: 0,
            opacity: 0,
            duration: 1.5,
            ease: 'back.out',
            onComplete: () => star.remove()
        });
    }

    showNotification('You found the Easter Egg! ⭐ Betty is extra special! 🌟');
}

// ============================================
// CONFETTI EXPLOSION
// ============================================

function triggerConfetti() {
    const container = document.getElementById('confettiContainer');
    const confettiPieces = 100;

    for (let i = 0; i < confettiPieces; i++) {
        const confetti = document.createElement('div');
        const emoji = ['🎉', '✨', '💗', '🌟', '💕', '🎊', '🦋', '💫', '🎈'][Math.floor(Math.random() * 9)];
        
        confetti.textContent = emoji;
        confetti.style.position = 'fixed';
        confetti.style.left = '50%';
        confetti.style.top = '50%';
        confetti.style.fontSize = '24px';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '100';

        container.appendChild(confetti);

        const angle = (Math.PI * 2 * i) / confettiPieces;
        const velocity = 5 + Math.random() * 10;
        const tx = Math.cos(angle) * velocity * 100;
        const ty = Math.sin(angle) * velocity * 100;

        gsap.to(confetti, {
            x: tx,
            y: ty,
            rotation: Math.random() * 360,
            opacity: 0,
            duration: 2 + Math.random(),
            ease: 'power2.out',
            onComplete: () => confetti.remove()
        });
    }

    // Play confetti sound (optional)
    playSound('confetti');
}

// ============================================
// PAGE TRANSITIONS
// ============================================

function handlePageTransitions() {
    // Add smooth transitions between sections
    const sections = document.querySelectorAll('section');

    sections.forEach((section, index) => {
        gsap.set(section, { opacity: 0 });
        
        ScrollTrigger.create({
            trigger: section,
            start: 'top center',
            end: 'center center',
            onEnter: () => {
                gsap.to(section, { opacity: 1, duration: 0.8 });
            },
            once: true
        });
    });
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function showNotification(message) {
    console.log('Notification:', message);
    // Could be replaced with a toast notification library
}

function playSound(type) {
    // Placeholder for sound effects
    // Could integrate Web Audio API or HTML5 audio
}

// ============================================
// EVENT LISTENERS
// ============================================

// Handle window resize
window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // M key to toggle music
    if (e.key.toLowerCase() === 'm') {
        document.getElementById('musicToggle').click();
    }
    // T key to toggle theme
    if (e.key.toLowerCase() === 't') {
        document.getElementById('themeToggle').click();
    }
});

// Intersection Observer for lazy loading animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.memory-card, .envelope-card, .polaroid, .message-box').forEach(el => {
    observer.observe(el);
});

// ============================================
// MOBILE TOUCH OPTIMIZATIONS
// ============================================

if (window.innerWidth <= 768) {
    // Reduce particle count on mobile
    document.querySelectorAll('.float-heart, .float-star, .float-butterfly, .float-sparkle').forEach(el => {
        gsap.set(el, { willChange: 'transform' });
    });

    // Optimize animations for mobile
    document.querySelectorAll('section').forEach(section => {
        gsap.set(section, { willChange: 'opacity' });
    });
}

// ============================================
// PERFORMANCE OPTIMIZATIONS
// ============================================

// Use requestAnimationFrame for smooth animations
let lastTime = Date.now();
let frameCount = 0;

function measurePerformance() {
    frameCount++;
    const now = Date.now();
    if (now - lastTime >= 1000) {
        console.log(`FPS: ${frameCount}`);
        frameCount = 0;
        lastTime = now;
    }
}

// Throttle scroll events
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
    }
    scrollTimeout = window.requestAnimationFrame(() => {
        measurePerformance();
    });
}, { passive: true });

// ============================================
// LOCAL STORAGE HELPERS
// ============================================

function saveUserData(key, value) {
    localStorage.setItem('betty-' + key, JSON.stringify(value));
}

function getUserData(key) {
    const data = localStorage.getItem('betty-' + key);
    return data ? JSON.parse(data) : null;
}

// ============================================
// FINAL INITIALIZATION CHECK
// ============================================

console.log('✨ Betty\'s Birthday Website Loaded Successfully! 🎉');
console.log('Tips:');
console.log('- Press "M" to toggle music');
console.log('- Press "T" to toggle theme');
console.log('- Click stars 5 times for Easter Egg');
console.log('- Replace CONFIG.MUSIC_URL with your song file');
