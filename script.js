// ============================================
// DOM ELEMENTS
// ============================================
const sections = {
    intro: document.getElementById('sectionIntro'),
    timeline: document.getElementById('sectionTimeline'),
    letter: document.getElementById('sectionLetter'),
    confession: document.getElementById('sectionConfession'),
    happy: document.getElementById('sectionHappy'),
    thinking: document.getElementById('sectionThinking'),
};

const envelope = document.getElementById('envelope');
const btnToLetter = document.getElementById('btnToLetter');
const btnToConfession = document.getElementById('btnToConfession');
const btnYes = document.getElementById('btnYes');
const btnThink = document.getElementById('btnThink');
const btnReconsider = document.getElementById('btnReconsider');
const musicToggle = document.getElementById('musicToggle');
const bgMusic = document.getElementById('bgMusic');
const heartsContainer = document.getElementById('heartsContainer');
const firefliesContainer = document.getElementById('fireflies');
const confettiCanvas = document.getElementById('confettiCanvas');

// ============================================
// FLOATING HEARTS
// ============================================
function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    
    const hearts = ['💕', '💗', '💖', '💓', '❤️', '🩷', '🤍', '✨'];
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (Math.random() * 16 + 12) + 'px';
    heart.style.animationDuration = (Math.random() * 8 + 10) + 's';
    heart.style.animationDelay = Math.random() * 5 + 's';
    
    heartsContainer.appendChild(heart);
    
    setTimeout(() => heart.remove(), 18000);
}

// Create hearts periodically
setInterval(createFloatingHeart, 1500);
for (let i = 0; i < 8; i++) {
    setTimeout(createFloatingHeart, i * 500);
}

// ============================================
// FIREFLIES
// ============================================
function createFirefly() {
    const firefly = document.createElement('div');
    firefly.classList.add('firefly');
    
    firefly.style.left = Math.random() * 100 + '%';
    firefly.style.top = Math.random() * 100 + '%';
    firefly.style.setProperty('--fx', (Math.random() * 200 - 100) + 'px');
    firefly.style.setProperty('--fy', (Math.random() * 200 - 100) + 'px');
    firefly.style.animationDuration = (Math.random() * 5 + 5) + 's';
    firefly.style.animationDelay = Math.random() * 5 + 's';
    
    firefliesContainer.appendChild(firefly);
    
    setTimeout(() => firefly.remove(), 15000);
}

setInterval(createFirefly, 2000);
for (let i = 0; i < 12; i++) {
    setTimeout(createFirefly, i * 400);
}

// ============================================
// SECTION NAVIGATION
// ============================================
function showSection(sectionToShow) {
    // Hide all sections
    Object.values(sections).forEach(section => {
        section.classList.add('hidden');
        section.classList.remove('section-enter');
    });
    
    // Show target section
    sectionToShow.classList.remove('hidden');
    sectionToShow.classList.add('section-enter');
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Trigger section-specific animations
    if (sectionToShow === sections.timeline) {
        animateTimeline();
    } else if (sectionToShow === sections.letter) {
        animateLetterParagraphs();
    }
}

// ============================================
// ENVELOPE CLICK
// ============================================
envelope.addEventListener('click', () => {
    envelope.classList.add('opened');
    
    // Try to play music
    bgMusic.volume = 0.3;
    bgMusic.play().then(() => {
        musicToggle.classList.add('playing');
    }).catch(() => {
        // Autoplay blocked, user can click music button
    });
    
    setTimeout(() => {
        showSection(sections.timeline);
    }, 1000);
});

// ============================================
// BUTTON CLICKS
// ============================================
btnToLetter.addEventListener('click', () => {
    showSection(sections.letter);
});

btnToConfession.addEventListener('click', () => {
    showSection(sections.confession);
});

btnYes.addEventListener('click', () => {
    showSection(sections.happy);
    startConfetti();
    createMassiveHeartBurst();
});

btnThink.addEventListener('click', () => {
    showSection(sections.thinking);
});

btnReconsider.addEventListener('click', () => {
    showSection(sections.intro);
    // Reset envelope
    envelope.classList.remove('opened');
});

// ============================================
// TIMELINE ANIMATION
// ============================================
function animateTimeline() {
    const items = document.querySelectorAll('.timeline-item');
    items.forEach((item, index) => {
        setTimeout(() => {
            item.classList.add('visible');
        }, index * 400 + 300);
    });
}

// ============================================
// LETTER PARAGRAPH ANIMATION
// ============================================
function animateLetterParagraphs() {
    const paragraphs = document.querySelectorAll('.letter-paragraph');
    paragraphs.forEach((p, index) => {
        setTimeout(() => {
            p.classList.add('visible');
        }, index * 600 + 400);
    });
}

// ============================================
// CONFETTI ANIMATION
// ============================================
function startConfetti() {
    const ctx = confettiCanvas.getContext('2d');
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
    
    const confettiPieces = [];
    const colors = ['#f43f5e', '#fb7185', '#fda4af', '#fbbf24', '#c026d3', '#a855f7', '#ec4899', '#f9a8d4'];
    const shapes = ['circle', 'rect', 'heart'];
    
    // Create confetti pieces
    for (let i = 0; i < 150; i++) {
        confettiPieces.push({
            x: Math.random() * confettiCanvas.width,
            y: Math.random() * confettiCanvas.height - confettiCanvas.height,
            size: Math.random() * 8 + 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            shape: shapes[Math.floor(Math.random() * shapes.length)],
            speedY: Math.random() * 3 + 2,
            speedX: Math.random() * 2 - 1,
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 6 - 3,
            opacity: 1,
        });
    }
    
    let frameCount = 0;
    const maxFrames = 300;
    
    function drawHeart(ctx, x, y, size) {
        ctx.beginPath();
        const topCurveHeight = size * 0.3;
        ctx.moveTo(x, y + topCurveHeight);
        // Left curve
        ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + topCurveHeight);
        // Bottom left
        ctx.bezierCurveTo(x - size / 2, y + (size + topCurveHeight) / 2, x, y + (size + topCurveHeight) / 1.5, x, y + size);
        // Bottom right
        ctx.bezierCurveTo(x, y + (size + topCurveHeight) / 1.5, x + size / 2, y + (size + topCurveHeight) / 2, x + size / 2, y + topCurveHeight);
        // Right curve
        ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + topCurveHeight);
        ctx.closePath();
        ctx.fill();
    }
    
    function animate() {
        if (frameCount > maxFrames) {
            ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
            return;
        }
        
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        
        confettiPieces.forEach(piece => {
            ctx.save();
            ctx.translate(piece.x, piece.y);
            ctx.rotate((piece.rotation * Math.PI) / 180);
            ctx.globalAlpha = piece.opacity;
            ctx.fillStyle = piece.color;
            
            if (piece.shape === 'circle') {
                ctx.beginPath();
                ctx.arc(0, 0, piece.size / 2, 0, Math.PI * 2);
                ctx.fill();
            } else if (piece.shape === 'rect') {
                ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.6);
            } else {
                drawHeart(ctx, 0, 0, piece.size);
            }
            
            ctx.restore();
            
            piece.y += piece.speedY;
            piece.x += piece.speedX;
            piece.rotation += piece.rotationSpeed;
            
            if (frameCount > maxFrames - 60) {
                piece.opacity -= 0.02;
            }
            
            // Reset if off screen
            if (piece.y > confettiCanvas.height + 20) {
                piece.y = -20;
                piece.x = Math.random() * confettiCanvas.width;
            }
        });
        
        frameCount++;
        requestAnimationFrame(animate);
    }
    
    animate();
}

// ============================================
// MASSIVE HEART BURST
// ============================================
function createMassiveHeartBurst() {
    const burstHearts = ['💕', '💗', '💖', '💓', '❤️', '💞', '🩷', '💘'];
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.classList.add('floating-heart');
            heart.textContent = burstHearts[Math.floor(Math.random() * burstHearts.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.fontSize = (Math.random() * 24 + 16) + 'px';
            heart.style.animationDuration = (Math.random() * 5 + 5) + 's';
            heart.style.opacity = '0.3';
            
            heartsContainer.appendChild(heart);
            setTimeout(() => heart.remove(), 10000);
        }, i * 100);
    }
}

// ============================================
// MUSIC TOGGLE
// ============================================
let isPlaying = false;

musicToggle.addEventListener('click', () => {
    if (isPlaying) {
        bgMusic.pause();
        musicToggle.classList.remove('playing');
    } else {
        bgMusic.volume = 0.3;
        bgMusic.play().catch(() => {});
        musicToggle.classList.add('playing');
    }
    isPlaying = !isPlaying;
});

bgMusic.addEventListener('play', () => {
    isPlaying = true;
    musicToggle.classList.add('playing');
});

bgMusic.addEventListener('pause', () => {
    isPlaying = false;
    musicToggle.classList.remove('playing');
});

// ============================================
// RESIZE HANDLER
// ============================================
window.addEventListener('resize', () => {
    if (confettiCanvas) {
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
    }
});

// ============================================
// PRELOAD ENHANCEMENT
// ============================================
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});
