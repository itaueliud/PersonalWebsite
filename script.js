// ==================== Mobile Menu Toggle ==================== 
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close menu when a link is clicked
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// ==================== Contact Form Submission ==================== 
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Validate form
    if (!name || !email || !message) {
        alert('Please fill out all fields');
        return;
    }

    // Send via Email
    const emailSubject = `New Message from ${encodeURIComponent(name)}`;
    const emailBody = encodeURIComponent(`From: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    const emailLink = `mailto:eliuditau@gmail.com?subject=${emailSubject}&body=${emailBody}`;

    // Send via WhatsApp
    const whatsappMessage = encodeURIComponent(`Hi, I'm ${name}\n\nEmail: ${email}\n\nMessage: ${message}`);
    const whatsappLink = `https://wa.me/254703670841?text=${whatsappMessage}`;

    // Show options to user
    const userChoice = confirm(
        'Choose how to send your message:\n\n' +
        'OK - Send via WhatsApp\n' +
        'Cancel - Send via Email'
    );

    if (userChoice) {
        // Open WhatsApp
        window.open(whatsappLink, '_blank');
    } else {
        // Open Email client
        window.location.href = emailLink;
    }

    // Reset form
    contactForm.reset();
});

// ==================== Smooth Scroll Behavior ==================== 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ==================== Scroll Animation ==================== 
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

// Observe all project cards and about content
document.querySelectorAll('.project-card, .about-content, .contact-content').forEach(el => {
    el.style.animation = 'fadeInUp 0.6s ease forwards';
});

// ==================== Add animation keyframes dynamically ==================== 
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
`;
document.head.appendChild(style);

// ==================== Active Navigation Link ==================== 
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
            link.style.color = 'var(--primary-color)';
        } else {
            link.style.color = 'var(--text-color)';
        }
    });
});

// ==================== Dark Mode Toggle (Optional) ==================== 
function initDarkMode() {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    
    if (prefersDark.matches) {
        document.body.style.backgroundColor = '#1f2937';
        document.body.style.color = '#f9fafb';
    }
}

// Call on load
window.addEventListener('DOMContentLoaded', initDarkMode);
