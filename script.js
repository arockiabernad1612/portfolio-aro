// --- Navigation bar effect on scroll ---
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// --- Mobile Navigation Toggle ---
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // Change icon between bars and times
    const icon = hamburger.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = hamburger.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// --- Intersection Observer for Scroll Animations ---
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.2 // Trigger when 20% of the element is visible
};

const fadeObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            // Unobserve after animating once
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Select elements to animate
const fadeElements = document.querySelectorAll('.fade-up, .fade-in-right');
fadeElements.forEach(el => fadeObserver.observe(el));


// --- Active Link Section Highlighting ---
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        // Add a slight offset to highlight link properly when scrolling
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });
    
    navItems.forEach(li => {
        li.classList.remove('active');
        if (li.getAttribute('href').includes(current)) {
            li.classList.add('active');
        }
    });
});

// --- Simple Typewriter effect for Hero Title ---
document.addEventListener('DOMContentLoaded', () => {
    const textElement = document.getElementById('typewriter');
    if(textElement) {
        const text = textElement.textContent;
        textElement.innerHTML = ''; // clear original text
        let i = 0;
        
        // Add cursor span
        const cursorNode = document.createElement('span');
        cursorNode.innerHTML = '|';
        cursorNode.className = 'cursor-animate';
        cursorNode.style.color = 'var(--accent)';
        
        textElement.appendChild(cursorNode);
        
        // Ensure to insert before cursor
        const typeWriter = () => {
            if (i < text.length) {
                const charNode = document.createTextNode(text.charAt(i));
                textElement.insertBefore(charNode, cursorNode);
                i++;
                setTimeout(typeWriter, 100);
            }
        };
        
        // start typing effect after a small initial delay
        setTimeout(typeWriter, 800);
    }
});
