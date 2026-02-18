/* ========================================
   ZUMBA LANDING PAGE - JAVASCRIPT
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // ========================================
    // ПЕРЕКЛЮЧАТЕЛЬ ТЕМЫ
    // ========================================
    const themeToggle = document.getElementById('themeToggle');
    const themeToggleFloating = document.getElementById('themeToggleFloating');
    const html = document.documentElement;
    
    // Проверяем сохраненную тему
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        html.classList.add('dark-theme');
    }
    
    // Проверяем системные настройки
    if (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        html.classList.add('dark-theme');
    }
    
    // Обработчик для мобильного переключателя
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            toggleTheme();
        });
    }
    
    // Обработчик для плавающего переключателя
    if (themeToggleFloating) {
        themeToggleFloating.addEventListener('click', () => {
            toggleTheme();
        });
    }
    
    function toggleTheme() {
        html.classList.toggle('dark-theme');
        
        // Сохраняем выбор пользователя
        const isDark = html.classList.contains('dark-theme');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    }
    
    // ========================================
    // НАВИГАЦИЯ
    // ========================================
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Эффект скролла для навбара
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Показывать/скрывать кнопку наверх
        updateScrollTop();
    });
    
    // Мобильное меню
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
    
    // Закрытие меню при клике на ссылку
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
    
    // ========================================
    // ПЛАВНЫЙ СКРОЛЛ
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80;
                const targetPosition = target.offsetTop - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ========================================
    // КНОПКА НАВЕРХ
    // ========================================
    const scrollTopBtn = document.getElementById('scrollTop');
    
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    function updateScrollTop() {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    }
    
    // ========================================
    // АНИМАЦИЯ СТАТИСТИКИ
    // ========================================
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsAnimated = false;
    
    function animateStats() {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-count'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    stat.textContent = target;
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(current);
                }
            }, 16);
        });
    }
    
    // Запуск анимации статистики при появлении в viewport
    const heroSection = document.querySelector('.hero');
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                statsAnimated = true;
                animateStats();
            }
        });
    }, { threshold: 0.5 });
    
    if (heroSection) {
        statsObserver.observe(heroSection);
    }
    
    // ========================================
    // ТАБЫ РАСПИСАНИЯ
    // ========================================
    const tabBtns = document.querySelectorAll('.tab-btn');
    const scheduleDays = document.querySelectorAll('.schedule-day');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            
            // Убираем активный класс у всех кнопок
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Скрываем все дни, показываем выбранный
            scheduleDays.forEach(day => {
                day.classList.remove('active');
                if (day.id === tabId) {
                    day.classList.add('active');
                }
            });
        });
    });
    
    // ========================================
    // СЛАЙДЕР ОТЗЫВОВ
    // ========================================
    const reviewCards = document.querySelectorAll('.review-card');
    const reviewDots = document.querySelectorAll('.reviews-dots .dot');
    const prevBtn = document.querySelector('.review-nav-btn.prev');
    const nextBtn = document.querySelector('.review-nav-btn.next');
    let currentReview = 0;
    
    function showReview(index) {
        reviewCards.forEach(card => card.classList.remove('active'));
        reviewDots.forEach(dot => dot.classList.remove('active'));
        
        reviewCards[index].classList.add('active');
        reviewDots[index].classList.add('active');
        currentReview = index;
    }
    
    function nextReview() {
        let next = currentReview + 1;
        if (next >= reviewCards.length) next = 0;
        showReview(next);
    }
    
    function prevReview() {
        let prev = currentReview - 1;
        if (prev < 0) prev = reviewCards.length - 1;
        showReview(prev);
    }
    
    nextBtn.addEventListener('click', nextReview);
    prevBtn.addEventListener('click', prevReview);
    
    reviewDots.forEach((dot, index) => {
        dot.addEventListener('click', () => showReview(index));
    });
    
    // Автопереключение отзывов
    let reviewInterval = setInterval(nextReview, 5000);
    
    // Пауза при наведении
    const reviewsSection = document.querySelector('.reviews');
    reviewsSection.addEventListener('mouseenter', () => {
        clearInterval(reviewInterval);
    });
    
    reviewsSection.addEventListener('mouseleave', () => {
        reviewInterval = setInterval(nextReview, 5000);
    });
    
    // ========================================
    // АНИМАЦИИ ПРИ СКРОЛЛЕ (Intersection Observer)
    // ========================================
    const animateOnScroll = document.querySelectorAll('.benefit-card, .pricing-card, .class-card, .contact-card');
    
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    animateOnScroll.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        scrollObserver.observe(el);
    });
    
    // ========================================
    // ФОРМА ОБРАТНОЙ СВЯЗИ
    // ========================================
    const contactForm = document.getElementById('contactForm');
    const modal = document.getElementById('modal');
    const modalClose = document.getElementById('modalClose');
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Собираем данные формы
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Здесь должна быть отправка на сервер
        console.log('Данные формы:', data);
        
        // Показываем модальное окно
        modal.classList.add('active');
        
        // Очищаем форму
        contactForm.reset();
    });
    
    // Закрытие модального окна
    modalClose.addEventListener('click', () => {
        modal.classList.remove('active');
    });
    
    modal.querySelector('.modal-overlay').addEventListener('click', () => {
        modal.classList.remove('active');
    });
    
    // Закрытие по ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
        }
    });
    
    // ========================================
    // АНИМАЦИЯ ПРОГРЕСС-БАРОВ
    // ========================================
    const progressBars = document.querySelectorAll('.progress-bar');
    
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progress = entry.target.style.getPropertyValue('--progress');
                entry.target.style.width = '0';
                setTimeout(() => {
                    entry.target.style.width = `calc(${progress} * 1%)`;
                }, 100);
            }
        });
    }, { threshold: 0.5 });
    
    progressBars.forEach(bar => {
        progressObserver.observe(bar);
    });
    
    // ========================================
    // ПАРАЛЛАКС ЭФФЕКТ ДЛЯ ФОНА
    // ========================================
    const shapes = document.querySelectorAll('.floating-shape');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        shapes.forEach((shape, index) => {
            const speed = (index + 1) * 0.1;
            shape.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
    
    // ========================================
    // АКТИВНАЯ ССЫЛКА В НАВИГАЦИИ
    // ========================================
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            
            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLink.classList.add('active');
                } else {
                    navLink.classList.remove('active');
                }
            }
        });
    });
    
    // ========================================
    // ЭФФЕКТ TILT ДЛЯ КАРТОЧЕК
    // ========================================
    const tiltCards = document.querySelectorAll('.benefit-card, .pricing-card');
    
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
    
    // ========================================
    // МАСКА ДЛЯ ТЕЛЕФОНА
    // ========================================
    const phoneInput = document.getElementById('phone');
    
    if (phoneInput) {
        phoneInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            
            if (value.length > 0) {
                if (value.length <= 1) {
                    value = '+7 (' + value;
                } else if (value.length <= 4) {
                    value = '+7 (' + value.slice(1) + ')';
                } else if (value.length <= 7) {
                    value = '+7 (' + value.slice(1, 4) + ') ' + value.slice(4);
                } else if (value.length <= 9) {
                    value = '+7 (' + value.slice(1, 4) + ') ' + value.slice(4, 7) + '-' + value.slice(7);
                } else {
                    value = '+7 (' + value.slice(1, 4) + ') ' + value.slice(4, 7) + '-' + value.slice(7, 9) + '-' + value.slice(9, 11);
                }
            }
            
            e.target.value = value;
        });
    }
    
    // ========================================
    // PRELOADER (опционально)
    // ========================================
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
    });
    
    // ========================================
    // КОНСОЛЬ ПРИВЕТСТВИЯ
    // ========================================
    console.log('%c🔥 ZUMBA с Александрой Мельниковой', 'font-size: 20px; font-weight: bold; color: #ff006e;');
    console.log('%cТанцуй, худей и заряжайся энергией!', 'font-size: 14px; color: #7b2cbf;');
    console.log('%cЗапишись на пробное занятие: +7 (999) 123-45-67', 'font-size: 12px; color: #00f5d4;');
    
});
