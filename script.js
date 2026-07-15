document.addEventListener('DOMContentLoaded', function() {

    // ===== MOBILE NAV TOGGLE =====
    const toggler = document.getElementById('navbarToggler');
    const collapse = document.getElementById('navbarCollapse');
    const navLinks = document.querySelectorAll('.nav-link');

    toggler.addEventListener('click', function() {
        collapse.classList.toggle('open');
        const icon = this.querySelector('i');
        if (collapse.classList.contains('open')) {
            icon.className = 'fas fa-times';
        } else {
            icon.className = 'fas fa-bars';
        }
    });

    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            collapse.classList.remove('open');
            const icon = toggler.querySelector('i');
            icon.className = 'fas fa-bars';
        });
    });

    // ===== ACTIVE NAV LINK ON SCROLL =====
    const sections = document.querySelectorAll('section[id]');

    function updateActiveLink() {
        let current = '';
        sections.forEach(section => {
            const top = section.offsetTop - 120;
            if (window.scrollY >= top) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink();

    // ===== TYPING ANIMATION =====
    const typingElement = document.getElementById('typing-text');
    const phrases = [
        'Full-Stack Web Developer',
        'Creative Problem Solver',
        'UI/UX Enthusiast',
        'Lifelong Learner'
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
        const currentPhrase = phrases[phraseIndex];
        if (isDeleting) {
            typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            typingSpeed = 1500; // pause before deleting
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 400; // pause before typing next
        }
        setTimeout(typeEffect, typingSpeed);
    }
    typeEffect();

    // ===== COUNTER ANIMATION FOR STATS =====
    const statNumbers = document.querySelectorAll('.stat-number');
    let countersStarted = false;

    function animateCounters() {
        if (countersStarted) return;
        const statsContainer = document.getElementById('statsContainer');
        const rect = statsContainer.getBoundingClientRect();
        if (rect.top < window.innerHeight - 60) {
            countersStarted = true;
            statNumbers.forEach(stat => {
                const target = parseInt(stat.parentElement.getAttribute('data-count'));
                let current = 0;
                const increment = Math.ceil(target / 40);
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    stat.textContent = current;
                }, 30);
            });
        }
    }

    window.addEventListener('scroll', animateCounters);
    setTimeout(animateCounters, 300);

    // ===== SKILLS PROGRESS BAR ANIMATION =====
    const skillFills = document.querySelectorAll('.progress-fill');

    function animateSkills() {
        skillFills.forEach(fill => {
            const rect = fill.getBoundingClientRect();
            if (rect.top < window.innerHeight - 60 && !fill.classList.contains('done')) {
                const target = fill.getAttribute('data-target');
                fill.style.setProperty('--target', target);
                fill.classList.add('animated');
                fill.classList.add('done');
            }
        });
    }

    window.addEventListener('scroll', animateSkills);
    setTimeout(animateSkills, 400);

    // ===== CONTACT FORM =====
    const form = document.getElementById('contactForm');
    const feedback = document.getElementById('formFeedback');

    function handleFormSubmit(event) {
        event.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
            alert('Please fill out all fields.');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address.');
            return;
        }

        feedback.classList.add('show');
        form.reset();

        setTimeout(() => {
            feedback.classList.remove('show');
        }, 5000);

        feedback.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    form.addEventListener('submit', handleFormSubmit);

    // ===== BACK TO TOP BUTTON =====
    const backToTopBtn = document.getElementById('backToTop');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ===== THEME TOGGLE (Dark / Light) =====
    const themeToggle = document.getElementById('themeToggle');
    const currentTheme = localStorage.getItem('theme') || 'light';
    if (currentTheme === 'dark') {
        document.body.classList.add('dark-theme');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-theme');
        if (document.body.classList.contains('dark-theme')) {
            this.innerHTML = '<i class="fas fa-sun"></i>';
            localStorage.setItem('theme', 'dark');
        } else {
            this.innerHTML = '<i class="fas fa-moon"></i>';
            localStorage.setItem('theme', 'light');
        }
    });

    // ===== SMOOTH SCROLL FOR NAV LINKS =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

});