/**
 * Landing Page JavaScript
 * Handles: Navigation, Mobile Menu, FAQ Accordion, Modal, Smooth Scroll, Forms
 */

document.addEventListener('DOMContentLoaded', function() {
    // ========================================
    // Header Scroll Effect
    // ========================================
    const header = document.getElementById('header');

    function handleHeaderScroll() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleHeaderScroll);
    handleHeaderScroll(); // Initial check

    // ========================================
    // Promo Countdown Timer
    // ========================================
    const countdownHours = document.getElementById('countdownHours');
    const countdownMinutes = document.getElementById('countdownMinutes');
    const countdownSeconds = document.getElementById('countdownSeconds');

    if (countdownHours && countdownMinutes && countdownSeconds) {
        // Set countdown duration (e.g., 2 hours, 30 minutes from now)
        // Or use localStorage to persist the end time
        let endTime = localStorage.getItem('promoEndTime');

        if (!endTime || new Date(parseInt(endTime)) < new Date()) {
            // Set new end time: current time + 2 hours 30 minutes
            const duration = 2 * 60 * 60 * 1000 + 30 * 60 * 1000; // 2h 30m in milliseconds
            endTime = new Date().getTime() + duration;
            localStorage.setItem('promoEndTime', endTime.toString());
        } else {
            endTime = parseInt(endTime);
        }

        function updateCountdown() {
            const now = new Date().getTime();
            const timeLeft = endTime - now;

            if (timeLeft <= 0) {
                // Reset countdown when it reaches zero
                const duration = 2 * 60 * 60 * 1000 + 30 * 60 * 1000;
                endTime = new Date().getTime() + duration;
                localStorage.setItem('promoEndTime', endTime.toString());
            }

            const hours = Math.floor(timeLeft / (1000 * 60 * 60));
            const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

            countdownHours.textContent = String(Math.max(0, hours)).padStart(2, '0');
            countdownMinutes.textContent = String(Math.max(0, minutes)).padStart(2, '0');
            countdownSeconds.textContent = String(Math.max(0, seconds)).padStart(2, '0');
        }

        updateCountdown();
        setInterval(updateCountdown, 1000);
    }

    // ========================================
    // Mobile Navigation
    // ========================================
    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav');
    const navLinks = document.querySelectorAll('.nav__link');
    const body = document.body;
    let touchStartX = 0;
    let touchEndX = 0;

    function openMobileMenu() {
        burger.classList.add('active');
        nav.classList.add('active');
        body.style.overflow = 'hidden';
        // Trap focus in menu for accessibility
        nav.querySelector('.nav__link')?.focus();
    }

    function closeMobileMenu() {
        burger.classList.remove('active');
        nav.classList.remove('active');
        body.style.overflow = '';
    }

    function toggleMobileMenu() {
        if (nav.classList.contains('active')) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    }

    burger.addEventListener('click', function(e) {
        e.stopPropagation();
        toggleMobileMenu();
    });

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // Close menu on outside click (overlay)
    document.addEventListener('click', function(e) {
        if (nav.classList.contains('active') && !nav.contains(e.target) && !burger.contains(e.target)) {
            closeMobileMenu();
        }
    });

    // Close menu on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && nav.classList.contains('active')) {
            closeMobileMenu();
            burger.focus();
        }
    });

    // Swipe to close menu (swipe right to close)
    nav.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    nav.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        const swipeDistance = touchEndX - touchStartX;
        // If swiped right more than 50px, close menu
        if (swipeDistance > 50 && nav.classList.contains('active')) {
            closeMobileMenu();
        }
    }, { passive: true });

    // Close menu on window resize (if switching to desktop)
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            if (window.innerWidth > 1024 && nav.classList.contains('active')) {
                closeMobileMenu();
            }
        }, 100);
    });

    // ========================================
    // Active Navigation Link on Scroll
    // ========================================
    const sections = document.querySelectorAll('section[id]');

    function highlightNavOnScroll() {
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNavOnScroll);

    // ========================================
    // Smooth Scroll for Anchor Links
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========================================
    // FAQ Accordion
    // ========================================
    const faqItems = document.querySelectorAll('.faq__item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq__question');

        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');

            // Close all other items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });

            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // ========================================
    // Modal
    // ========================================
    const modal = document.getElementById('callbackModal');
    const modalClose = modal.querySelector('.modal__close');
    const modalOverlay = modal.querySelector('.modal__overlay');
    const modalTriggers = document.querySelectorAll('[data-modal="callback"]');

    function openModal() {
        modal.classList.add('active');
        body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.classList.remove('active');
        body.style.overflow = '';
    }

    modalTriggers.forEach(trigger => {
        trigger.addEventListener('click', openModal);
    });

    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);

    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // ========================================
    // Form Handling
    // ========================================
    const forms = document.querySelectorAll('form');

    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = new FormData(form);
            const data = {};
            formData.forEach((value, key) => {
                data[key] = value;
            });

            // Simple validation
            const phone = data.phone || '';
            if (phone.length < 10) {
                alert('Будь ласка, введіть коректний номер телефону');
                return;
            }

            // Here you would typically send data to server
            console.log('Form submitted:', data);

            // Show success message
            alert('Дякуємо! Ваша заявка відправлена. Ми зв\'яжемося з вами найближчим часом.');

            // Reset form
            form.reset();

            // Close modal if form is in modal
            if (form.closest('.modal')) {
                closeModal();
            }
        });
    });

    // ========================================
    // Phone Number Formatting
    // ========================================
    const phoneInputs = document.querySelectorAll('input[type="tel"]');

    phoneInputs.forEach(input => {
        input.addEventListener('input', function(e) {
            // Remove all non-digit characters except +
            let value = e.target.value.replace(/[^\d+]/g, '');

            // Limit length
            if (value.length > 13) {
                value = value.slice(0, 13);
            }

            e.target.value = value;
        });
    });

    // ========================================
    // Scroll Reveal Animation
    // ========================================
    const revealElements = document.querySelectorAll(
        '.service-card, .fleet-card, .advantage, .gallery__item, .faq__item'
    );

    const revealOnScroll = function() {
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            if (elementTop < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    // Set initial state
    revealElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check

    // ========================================
    // Lazy Loading Images
    // ========================================
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    observer.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // ========================================
    // Gallery Lightbox (Simple)
    // ========================================
    const galleryItems = document.querySelectorAll('.gallery__item');

    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            if (img) {
                // Create lightbox
                const lightbox = document.createElement('div');
                lightbox.className = 'lightbox';
                lightbox.innerHTML = `
                    <div class="lightbox__overlay"></div>
                    <div class="lightbox__content">
                        <img src="${img.src}" alt="${img.alt}">
                        <button class="lightbox__close" aria-label="Close">
                            <svg viewBox="0 0 24 24" fill="none">
                                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" fill="currentColor"/>
                            </svg>
                        </button>
                    </div>
                `;

                // Add lightbox styles
                lightbox.style.cssText = `
                    position: fixed;
                    inset: 0;
                    z-index: 3000;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                `;

                lightbox.querySelector('.lightbox__overlay').style.cssText = `
                    position: absolute;
                    inset: 0;
                    background: rgba(0, 0, 0, 0.9);
                `;

                lightbox.querySelector('.lightbox__content').style.cssText = `
                    position: relative;
                    max-width: 90%;
                    max-height: 90vh;
                `;

                lightbox.querySelector('.lightbox__content img').style.cssText = `
                    max-width: 100%;
                    max-height: 90vh;
                    border-radius: 8px;
                `;

                lightbox.querySelector('.lightbox__close').style.cssText = `
                    position: absolute;
                    top: -40px;
                    right: 0;
                    width: 36px;
                    height: 36px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: rgba(255, 255, 255, 0.1);
                    border: none;
                    border-radius: 50%;
                    color: white;
                    cursor: pointer;
                `;

                lightbox.querySelector('.lightbox__close svg').style.cssText = `
                    width: 24px;
                    height: 24px;
                `;

                document.body.appendChild(lightbox);
                document.body.style.overflow = 'hidden';

                // Close handlers
                const closeLightbox = () => {
                    lightbox.remove();
                    document.body.style.overflow = '';
                };

                lightbox.querySelector('.lightbox__overlay').addEventListener('click', closeLightbox);
                lightbox.querySelector('.lightbox__close').addEventListener('click', closeLightbox);
                document.addEventListener('keydown', function handler(e) {
                    if (e.key === 'Escape') {
                        closeLightbox();
                        document.removeEventListener('keydown', handler);
                    }
                });
            }
        });
    });

    // ========================================
    // Counter Animation (for stats)
    // ========================================
    const stats = document.querySelectorAll('.about__stat-value');

    const animateCounter = (element, target, suffix = '') => {
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target + suffix;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current) + suffix;
            }
        }, 30);
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const text = element.textContent;
                const match = text.match(/(\d+)(\+?)/);
                if (match) {
                    const number = parseInt(match[1]);
                    const suffix = match[2] || '';
                    animateCounter(element, number, suffix);
                }
                statsObserver.unobserve(element);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => {
        statsObserver.observe(stat);
    });

    // ========================================
    // Chat Widget
    // ========================================
    const chatWidget = document.getElementById('chatWidget');
    const chatTrigger = document.getElementById('chatTrigger');
    const chatPopup = document.getElementById('chatPopup');
    const chatClose = document.getElementById('chatClose');
    const chatForm = document.getElementById('chatForm');
    const chatInput = document.getElementById('chatInput');
    const chatMessages = document.getElementById('chatMessages');
    const chatBadge = document.getElementById('chatBadge');

    // Create notification sound using Web Audio API
    function createNotificationSound() {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            oscillator.frequency.setValueAtTime(880, audioContext.currentTime); // A5 note
            oscillator.frequency.setValueAtTime(988, audioContext.currentTime + 0.1); // B5 note
            oscillator.frequency.setValueAtTime(1047, audioContext.currentTime + 0.2); // C6 note

            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);

            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.4);
        } catch (e) {
            console.log('Audio not supported');
        }
    }

    // Auto-open chat after delay
    let chatAutoOpened = false;
    setTimeout(() => {
        if (!chatWidget.classList.contains('active') && !chatAutoOpened) {
            chatAutoOpened = true;
            openChat();
        }
    }, 5000);

    function openChat() {
        chatWidget.classList.add('active');
        chatBadge.classList.add('hidden');
        createNotificationSound();
        chatInput.focus();
    }

    function closeChat() {
        chatWidget.classList.remove('active');
    }

    function toggleChat() {
        if (chatWidget.classList.contains('active')) {
            closeChat();
        } else {
            openChat();
        }
    }

    chatTrigger.addEventListener('click', toggleChat);
    chatClose.addEventListener('click', closeChat);

    // Close on Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && chatWidget.classList.contains('active')) {
            closeChat();
        }
    });

    // Handle message sending
    chatForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const message = chatInput.value.trim();
        if (!message) return;

        // Add user message
        addMessage(message, 'outgoing');
        chatInput.value = '';

        // Simulate response
        setTimeout(() => {
            addMessage('Дякуємо за повідомлення! Наш менеджер зв\'яжеться з вами найближчим часом.', 'incoming');
            createNotificationSound();
        }, 1000);
    });

    function addMessage(text, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-widget__message chat-widget__message--${type}`;

        const now = new Date();
        const time = now.toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' });

        messageDiv.innerHTML = `
            <div class="chat-widget__message-content">
                <p>${text}</p>
            </div>
            <span class="chat-widget__message-time">${time}</span>
        `;

        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
});
