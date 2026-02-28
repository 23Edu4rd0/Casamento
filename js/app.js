// API Configuration (ready for backend integration)
const API_CONFIG = {
    baseURL: '', // Will be set when backend is ready
    endpoints: {
        rsvp: '/api/rsvp',
        gallery: '/api/gallery'
    }
};

// Wedding date configuration
const WEDDING_DATE = new Date('2026-10-15T16:00:00').getTime();

// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');
const rsvpForm = document.getElementById('rsvpForm');
const formMessage = document.getElementById('formMessage');

// Mobile Menu Toggle
function toggleMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

hamburger?.addEventListener('click', toggleMenu);

// Close menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger?.classList.remove('active');
        navMenu?.classList.remove('active');
    });
});

// Smooth scrolling
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = targetSection.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Countdown Timer
function updateCountdown() {
    const now = new Date().getTime();
    const distance = WEDDING_DATE - now;

    if (distance < 0) {
        document.getElementById('countdown').innerHTML = '<p style="font-size: 1.5rem;">Estamos casados! 🎉</p>';
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = days;
    document.getElementById('hours').textContent = hours;
    document.getElementById('minutes').textContent = minutes;
    document.getElementById('seconds').textContent = seconds;
}

// Update countdown every second
setInterval(updateCountdown, 1000);
updateCountdown();

// RSVP Form Handler
async function handleRSVPSubmit(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        attending: document.getElementById('attending').value,
        guests: document.getElementById('guests').value || 1,
        message: document.getElementById('message').value
    };

    try {
        // TODO: Replace with actual API call when backend is ready
        // const response = await fetch(API_CONFIG.baseURL + API_CONFIG.endpoints.rsvp, {
        //     method: 'POST',
        //     headers: {
        //         'Content-Type': 'application/json',
        //     },
        //     body: JSON.stringify(formData)
        // });

        // Simulate API call
        await simulateAPICall(formData);
        
        showMessage('Obrigado! Sua confirmação foi recebida.', 'success');
        rsvpForm.reset();
        
    } catch (error) {
        console.error('RSVP Error:', error);
        showMessage('Algo deu errado. Por favor, tente novamente mais tarde.', 'error');
    }
}

// Simulate API call (remove when backend is ready)
function simulateAPICall(data) {
    return new Promise((resolve, reject) => {
        console.log('RSVP Data:', data);
        
        // Store in localStorage for now
        const rsvps = JSON.parse(localStorage.getItem('rsvps') || '[]');
        rsvps.push({
            ...data,
            timestamp: new Date().toISOString()
        });
        localStorage.setItem('rsvps', JSON.stringify(rsvps));
        
        // Simulate network delay
        setTimeout(() => {
            resolve({ success: true });
        }, 1000);
    });
}

// Show form message
function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    
    setTimeout(() => {
        formMessage.className = 'form-message';
    }, 5000);
}

// Attach form submit handler
rsvpForm?.addEventListener('submit', handleRSVPSubmit);

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = '#ffffff';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections for scroll animations
document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Gallery image loader (ready for backend integration)
async function loadGallery() {
    try {
        // TODO: Replace with actual API call when backend is ready
        // const response = await fetch(API_CONFIG.baseURL + API_CONFIG.endpoints.gallery);
        // const images = await response.json();
        // renderGallery(images);
        
        // For now, gallery uses static images
        console.log('Galeria carregada com imagens estáticas');
    } catch (error) {
        console.error('Gallery Error:', error);
    }
}

// Render gallery images
function renderGallery(images) {
    const galleryGrid = document.getElementById('galleryGrid');
    
    if (!images || images.length === 0) return;
    
    galleryGrid.innerHTML = images.map(img => `
        <div class="gallery-item">
            <img src="${img.url}" alt="${img.alt || 'Wedding photo'}" loading="lazy">
        </div>
    `).join('');
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    console.log('Site de Casamento Carregado - Wendell & Luana');
    console.log('Integração com backend pronta - configure API_CONFIG.baseURL quando necessário');
});
