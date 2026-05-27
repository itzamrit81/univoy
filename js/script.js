// ============================================
// UNIVOY - Dynamic JavaScript Functionality
// www.univoy.in
// ============================================

// Hamburger Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Close menu when a link is clicked
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        if (hamburger) {
            hamburger.classList.remove('active');
        }
    });
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const inputs = contactForm.querySelectorAll('input, textarea');
        const data = {
            name: inputs[0].value,
            email: inputs[1].value,
            subject: inputs[2].value,
            message: inputs[3].value
        };

        console.log('Form Data Submitted:', data);

        // Validate data
        if (!data.name || !data.email || !data.subject || !data.message) {
            showNotification('Please fill in all fields!', 'error');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showNotification('Please enter a valid email address!', 'error');
            return;
        }

        showNotification('Thank you for your message! We will get back to you soon.', 'success');
        contactForm.reset();
    });
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background-color: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        border-radius: 5px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        font-weight: 500;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Scroll Animation for Elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe cards and sections
document.querySelectorAll('.about-card, .program-card, .service-item').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// Add animations to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);

// Scroll to top button functionality
function createScrollToTopButton() {
    if (window.pageYOffset > 300) {
        const existingBtn = document.querySelector('.scroll-to-top');
        if (existingBtn) return;

        const btn = document.createElement('button');
        btn.className = 'scroll-to-top';
        btn.innerHTML = '<i class="fas fa-arrow-up"></i>';
        btn.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            background-color: #003d82;
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.2rem;
            z-index: 999;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            transition: all 0.3s ease;
            animation: slideInRight 0.3s ease;
        `;
        btn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        btn.addEventListener('mouseenter', () => {
            btn.style.backgroundColor = '#ffd700';
            btn.style.color = '#003d82';
            btn.style.transform = 'translateY(-5px)';
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.backgroundColor = '#003d82';
            btn.style.color = 'white';
            btn.style.transform = 'translateY(0)';
        });
        document.body.appendChild(btn);
    } else {
        const scrollButton = document.querySelector('.scroll-to-top');
        if (scrollButton) scrollButton.remove();
    }
}

window.addEventListener('scroll', createScrollToTopButton);

// Counter Animation for Statistics
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            const text = element.textContent;
            const suffix = text.replace(/[0-9]/g, '');
            element.textContent = target.toLocaleString() + suffix;
            clearInterval(timer);
        } else {
            const text = element.textContent;
            const suffix = text.replace(/[0-9]/g, '');
            element.textContent = Math.floor(current).toLocaleString() + suffix;
        }
    }, 16);
}

// Observe stats section
const statsSection = document.querySelector('.stats');
let statsAnimated = false;

if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                statsAnimated = true;
                const stats = document.querySelectorAll('.stat h3');
                stats.forEach(stat => {
                    const text = stat.textContent;
                    const number = parseInt(text.replace(/\D/g, ''));
                    animateCounter(stat, number);
                });
                statsObserver.unobserve(statsSection);
            }
        });
    }, { threshold: 0.5 });

    statsObserver.observe(statsSection);
}

// Add active state to navigation on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Program Card Click Handler
document.querySelectorAll('.learn-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const programTitle = this.closest('.program-card').querySelector('h3').textContent;
        showNotification(`You are interested in: ${programTitle}. We'll be in touch soon!`, 'info');
    });
});

// CTA Button Click Handler
const ctaBtn = document.querySelector('.cta-btn');
if (ctaBtn) {
    ctaBtn.addEventListener('click', () => {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// Initialize
console.log('✅ Univoy Website - All scripts loaded successfully!');
console.log('📞 Email: hello@univoy.in');
console.log('📱 Phone: +91 6239 002880');
console.log('🌐 Website: www.univoy.in');