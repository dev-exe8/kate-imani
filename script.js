document.addEventListener('DOMContentLoaded', () => {
    // Hamburger menu toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Theme switcher
    const themeSelect = document.getElementById('theme-select');
    themeSelect.addEventListener('change', (event) => {
        const selectedTheme = event.target.value;
        document.body.className = '';
        if (selectedTheme !== 'default') {
            document.body.classList.add(selectedTheme);
        }
    });

    // Set initial theme on page load
    document.body.classList.add('wine-red-light');

    // Fade-in animations for hero section
    const fadeInElements = document.querySelectorAll('.fade-in, .fade-in-delay, .fade-in-delay-2');
    fadeInElements.forEach(el => {
        el.style.opacity = 1;
        el.style.transform = 'translateY(0)';
    });

    // Scroll-based animations
    const scrollAnimateElements = document.querySelectorAll('.scroll-animate');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            } else {
                // Optional: Uncomment to reset animation when element is out of view
                // entry.target.classList.remove('animate');
            }
        });
    }, {
        threshold: 0.1
    });

    scrollAnimateElements.forEach(el => {
        observer.observe(el);
    });

    // Sticky navbar
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Tab functionality for passions section
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons and content
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to the clicked button and its corresponding content
            const tabId = button.getAttribute('data-tab');
            const targetTab = document.getElementById(tabId);

            button.classList.add('active');
            targetTab.classList.add('active');
        });
    });
});
