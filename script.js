// ==================== Falling Hearts / Petals ====================

function createFallingJasmine() {
    const container = document.getElementById('petalsContainer');
    if (!container) return;
    container.innerHTML = '';

    // Champagne sparkles
    const goldSymbols = ['✨', '✦', '✧', '🤍', '🥂'];

    for (let i = 0; i < 30; i++) {
        const flower = document.createElement('div');
        flower.innerHTML = goldSymbols[Math.floor(Math.random() * goldSymbols.length)];
        const size = Math.random() * 12 + 7;
        flower.style.cssText = `
            position: absolute;
            font-size: ${size}px;
            left: ${Math.random() * 100}%;
            top: -10%;
            opacity: ${(Math.random() * 0.45 + 0.3).toFixed(2)};
            animation: fall ${(Math.random() * 6 + 10).toFixed(1)}s linear infinite;
            animation-delay: ${(Math.random() * 8).toFixed(1)}s;
            pointer-events: none;
            filter: brightness(1.2) drop-shadow(0 0 5px rgba(164, 125, 67, 0.4));
            color: #A47D43;
        `;
        container.appendChild(flower);
    }
}

function createInvitationPetals() {
    const container = document.getElementById('petalsContainer');
    if (!container) return;

    // Champagne gold sparkles and glowing orbs
    const goldSymbols = ['✨', '✦', '✧', '⋆', '🥂'];
    const colors = ['rgba(164, 125, 67, 0.5)', 'rgba(254, 253, 250, 0.7)', 'rgba(202, 169, 115, 0.5)', 'rgba(255, 255, 255, 0.4)'];

    for (let i = 0; i < 30; i++) {
        const useSVG = Math.random() > 0.5;
        const petal = document.createElement('div');
        const size = Math.random() * 8 + 5;

        if (useSVG) {
            petal.innerHTML = goldSymbols[Math.floor(Math.random() * goldSymbols.length)];
            petal.style.cssText = `
                position: absolute;
                font-size: ${size + 4}px;
                left: ${Math.random() * 100}%;
                top: -5%;
                opacity: ${(Math.random() * 0.35 + 0.2).toFixed(2)};
                animation: fall ${(Math.random() * 6 + 10).toFixed(1)}s linear infinite;
                animation-delay: ${(Math.random() * 8).toFixed(1)}s;
                pointer-events: none;
                color: #A47D43;
                filter: brightness(1.2) drop-shadow(0 0 5px rgba(164, 125, 67, 0.3));
            `;
        } else {
            petal.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top: -5%;
                opacity: ${(Math.random() * 0.3 + 0.15).toFixed(2)};
                animation: fall ${(Math.random() * 6 + 10).toFixed(1)}s linear infinite;
                animation-delay: ${(Math.random() * 8).toFixed(1)}s;
                pointer-events: none;
                box-shadow: 0 0 10px rgba(164, 125, 67, 0.2);
            `;
        }
        container.appendChild(petal);
    }
}

// Switch from petals to jasmine flowers when couple section appears
function initHeartsObserver() {
    const coupleSection = document.querySelector('.couple-section');
    if (!coupleSection) return;
    let switched = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !switched) {
                switched = true;
                createFallingJasmine();
            }
        });
    }, { threshold: 0.3 });

    observer.observe(coupleSection);
}

// ==================== Open Invitation Page ====================

const openInvitationPage = document.getElementById('openInvitationPage');
const openInvitationBtn = document.getElementById('openInvitationBtn');
const mainContent = document.getElementById('mainContent');
const musicToggle = document.getElementById('musicToggle');
const backgroundMusic = document.getElementById('backgroundMusic');
let isPlaying = false;

if (openInvitationBtn && openInvitationPage && mainContent) {
    openInvitationBtn.addEventListener('click', () => {
        // Try to play music
        if (backgroundMusic) {
            backgroundMusic.volume = 0.5;
            backgroundMusic.play()
                .then(() => {
                    isPlaying = true;
                    if (musicToggle) {
                        musicToggle.classList.add('playing');
                        musicToggle.innerHTML = '<i class="fas fa-pause"></i>';
                    }
                })
                .catch(() => { /* autoplay blocked, user can click music button */ });
        }

        // Fade out landing page
        openInvitationPage.classList.remove('active');

        setTimeout(() => {
            openInvitationPage.style.display = 'none';
            mainContent.style.display = 'block';
            document.body.style.overflow = 'auto';

            // Start petals on the main site
            createInvitationPetals();
            initHeartsObserver();
            initScrollAnimations();
            initLightbox();

            setTimeout(() => {
                mainContent.classList.add('active');
            }, 50);
        }, 600);
    });
}

// ==================== Music Player ====================

if (musicToggle && backgroundMusic) {
    backgroundMusic.volume = 0.5;

    musicToggle.addEventListener('click', () => {
        if (isPlaying) {
            backgroundMusic.pause();
            musicToggle.classList.remove('playing');
            musicToggle.innerHTML = '<i class="fas fa-music"></i>';
        } else {
            backgroundMusic.play()
                .then(() => {
                    musicToggle.classList.add('playing');
                    musicToggle.innerHTML = '<i class="fas fa-pause"></i>';
                })
                .catch(err => console.error('Audio play failed:', err));
        }
        isPlaying = !isPlaying;
    });
}

// ==================== Countdown Timer ====================

// Wedding date: 15 June 2026, 9:30 AM
const weddingDate = new Date(2026, 5, 15, 9, 30, 0).getTime();

function updateCountdown() {
    const now = Date.now();
    const distance = weddingDate - now;

    if (distance <= 0) {
        ['days', 'hours', 'minutes', 'seconds'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.textContent = '0';
        });
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    animateCountdownValue('days', days);
    animateCountdownValue('hours', hours);
    animateCountdownValue('minutes', minutes);
    animateCountdownValue('seconds', seconds);
}

function animateCountdownValue(id, newVal) {
    const el = document.getElementById(id);
    if (!el) return;
    const cur = parseInt(el.textContent) || 0;
    if (cur !== newVal) {
        el.style.transform = 'rotateX(90deg)';
        setTimeout(() => {
            el.textContent = newVal;
            el.style.transform = 'rotateX(0deg)';
        }, 150);
    }
}

// ==================== Scroll Animations ====================

function initScrollAnimations() {
    // Scroll progress bar
    window.addEventListener('scroll', () => {
        const scrollTop = document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        const bar = document.getElementById('scrollProgress');
        if (bar) bar.style.width = pct + '%';
    });

    const observerOpts = { threshold: 0.12, rootMargin: '0px 0px -50px 0px' };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOpts);

    document.querySelectorAll(
        '.couple-card, .couple-divider-ampersand, .message-content'
    ).forEach(el => observer.observe(el));
}

// ==================== Gallery Lightbox ====================

function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    const galleryImgs = Array.from(
        document.querySelectorAll('.gallery-item:not(.gallery-placeholder-item) img')
    );
    let currentIndex = 0;

    galleryImgs.forEach((img, i) => {
        img.addEventListener('click', () => {
            currentIndex = i;
            openLightbox(img.src);
        });
    });

    function openLightbox(src) {
        if (!lightbox || !lightboxImage) return;
        lightboxImage.src = src;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        if (lightbox) lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);

    if (lightbox) {
        lightbox.addEventListener('click', e => {
            if (e.target === lightbox) closeLightbox();
        });
    }

    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', e => {
            e.stopPropagation();
            currentIndex = (currentIndex - 1 + galleryImgs.length) % galleryImgs.length;
            lightboxImage.src = galleryImgs[currentIndex].src;
        });
    }

    if (lightboxNext) {
        lightboxNext.addEventListener('click', e => {
            e.stopPropagation();
            currentIndex = (currentIndex + 1) % galleryImgs.length;
            lightboxImage.src = galleryImgs[currentIndex].src;
        });
    }

    document.addEventListener('keydown', e => {
        if (!lightbox || !lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft' && lightboxPrev) lightboxPrev.click();
        if (e.key === 'ArrowRight' && lightboxNext) lightboxNext.click();
    });
}

// ==================== Smooth Scroll for anchor links ====================

document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
        e.preventDefault();
        window.scrollTo({ top: target.offsetTop, behavior: 'smooth' });
    }
});

// ==================== Scroll-down arrow ====================

document.addEventListener('click', e => {
    if (e.target.closest('.scroll-down')) {
        e.preventDefault();
        const couple = document.querySelector('#couple');
        if (couple) window.scrollTo({ top: couple.offsetTop, behavior: 'smooth' });
    }
});

// ==================== Initialize on Load ====================

window.addEventListener('load', () => {
    // Start countdown immediately
    updateCountdown();
    setInterval(updateCountdown, 1000);

    // Create petals on the landing page
    createInvitationPetals();
});
