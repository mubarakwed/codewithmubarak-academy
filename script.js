// ================================
// WAIT FOR PAGE TO FULLY LOAD
// ================================

document.addEventListener('DOMContentLoaded', function () {


// ================================
// 1. NAVBAR SCROLL EFFECT
// ================================

const navbar = document.getElementById('navbar');

window.addEventListener('scroll', function () {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});


// ================================
// 2. HAMBURGER MENU (MOBILE)
// ================================

const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', function () {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('open');
});

// Close menu when a nav link is clicked
navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
        navLinks.classList.remove('active');
        hamburger.classList.remove('open');
    });
});


// ================================
// 3. ACTIVE NAV LINK ON SCROLL
// ================================

const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', function () {
    let current = '';

    sections.forEach(function (section) {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(function (link) {
        link.classList.remove('active-link');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active-link');
        }
    });
});


// ================================
// 4. SCROLL REVEAL ANIMATIONS
// ================================

const revealElements = document.querySelectorAll(
    '.course-card, .why-card, .testimonial-card, .about-content, .contact-content'
);

const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

revealElements.forEach(function (element) {
    element.classList.add('hidden');
    revealObserver.observe(element);
});


// ================================
// 5. HERO STATS COUNTER ANIMATION
// ================================

const stats = document.querySelectorAll('.stat h3');
let counted = false;

function countUp() {
    if (counted) return;
    counted = true;

    stats.forEach(function (stat) {
        const target = parseInt(stat.innerText);
        const suffix = stat.innerText.replace(/[0-9]/g, '');
        let count = 0;
        const speed = 50;
        const increment = Math.ceil(target / 40);

        const counter = setInterval(function () {
            count += increment;
            if (count >= target) {
                stat.innerText = target + suffix;
                clearInterval(counter);
            } else {
                stat.innerText = count + suffix;
            }
        }, speed);
    });
}

const heroSection = document.querySelector('.hero');

const heroObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            countUp();
        }
    });
}, {
    threshold: 0.5
});

heroObserver.observe(heroSection);


// ================================
// 6. CONTACT FORM VALIDATION
// ================================

const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const course = document.getElementById('course').value;
    const message = document.getElementById('message').value.trim();

    // Check if fields are empty
    if (name === '') {
        showAlert('Please enter your full name', 'error');
        return;
    }

    if (email === '') {
        showAlert('Please enter your email address', 'error');
        return;
    }

    if (!isValidEmail(email)) {
        showAlert('Please enter a valid email address', 'error');
        return;
    }

    if (course === '') {
        showAlert('Please select a course', 'error');
        return;
    }

    if (message === '') {
        showAlert('Please enter your message', 'error');
        return;
    }

    // If everything passes
    showAlert(
        'Thank you ' + name + '! We have received your message and will contact you within 24 hours. 🎉',
        'success'
    );

    // Reset the form
    contactForm.reset();
});


// ================================
// 7. EMAIL VALIDATION HELPER
// ================================

function isValidEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}


// ================================
// 8. ALERT / NOTIFICATION SYSTEM
// ================================

function showAlert(message, type) {

    // Remove existing alert if any
    const existingAlert = document.querySelector('.custom-alert');
    if (existingAlert) {
        existingAlert.remove();
    }

    // Create the alert box
    const alert = document.createElement('div');
    alert.classList.add('custom-alert', type);
    alert.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">✕</button>
    `;

    // Add to page
    document.body.appendChild(alert);

    // Auto remove after 6 seconds
    setTimeout(function () {
        if (alert.parentElement) {
            alert.remove();
        }
    }, 6000);
}


// ================================
// 9. SCROLL TO TOP BUTTON
// ================================

// Create the button
const scrollBtn = document.createElement('div');
scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollBtn.classList.add('scroll-top-btn');
document.body.appendChild(scrollBtn);

// Show or hide based on scroll
window.addEventListener('scroll', function () {
    if (window.scrollY > 500) {
        scrollBtn.classList.add('visible');
    } else {
        scrollBtn.classList.remove('visible');
    }
});

// Scroll to top when clicked
scrollBtn.addEventListener('click', function () {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});


// ================================
// 10. HAMBURGER ANIMATION STYLES
// ================================

const style = document.createElement('style');
style.innerHTML = `

    .nav-links a.active-link {
        color: #1a237e;
        font-weight: 600;
    }

    .nav-links a.active-link::after {
        width: 100%;
    }

    .hidden {
        opacity: 0;
        transform: translateY(40px);
        transition: opacity 0.7s ease, transform 0.7s ease;
    }

    .revealed {
        opacity: 1;
        transform: translateY(0);
    }

    .custom-alert {
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%);
        padding: 18px 30px;
        border-radius: 12px;
        font-family: 'Poppins', sans-serif;
        font-size: 14px;
        font-weight: 500;
        display: flex;
        align-items: center;
        gap: 15px;
        z-index: 9999;
        box-shadow: 0 10px 40px rgba(0,0,0,0.2);
        animation: slideUp 0.4s ease;
        max-width: 500px;
        width: 90%;
    }

    .custom-alert.success {
        background: linear-gradient(135deg, #1a237e, #0d47a1);
        color: #ffffff;
    }

    .custom-alert.error {
        background: linear-gradient(135deg, #c62828, #e53935);
        color: #ffffff;
    }

    .custom-alert button {
        background: transparent;
        border: none;
        color: #ffffff;
        font-size: 16px;
        cursor: pointer;
        margin-left: auto;
    }

    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }

    .scroll-top-btn {
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #1a237e, #0d47a1);
        color: #ffc107;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 18px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 5px 20px rgba(26, 35, 126, 0.4);
    }

    .scroll-top-btn.visible {
        opacity: 1;
        visibility: visible;
    }

    .scroll-top-btn:hover {
        background: linear-gradient(135deg, #ffc107, #ff9800);
        color: #1a237e;
        transform: translateY(-3px);
    }

    .hamburger.open span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 8px);
    }

    .hamburger.open span:nth-child(2) {
        opacity: 0;
    }

    .hamburger.open span:nth-child(3) {
        transform: rotate(-45deg) translate(5px, -8px);
    }
`;

document.head.appendChild(style);


// ================================
// END OF DOMCONTENTLOADED
// ================================

});