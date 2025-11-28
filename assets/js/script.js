// Language toggle functionality
document.addEventListener('DOMContentLoaded', function() {
    const langToggle = document.getElementById('langToggle');
    
    // Check if language preference is saved in localStorage
    const savedLang = localStorage.getItem('kitabiya-lang');
    if (savedLang === 'en') {
        document.body.classList.add('lang-mode');
        langToggle.textContent = 'العربية';
    }
    
    // Toggle language when button is clicked
    langToggle.addEventListener('click', function() {
        document.body.classList.toggle('lang-mode');
        
        if (document.body.classList.contains('lang-mode')) {
            this.textContent = 'العربية';
            localStorage.setItem('kitabiya-lang', 'en');
        } else {
            this.textContent = 'English';
            localStorage.setItem('kitabiya-lang', 'ar');
        }
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add active class to current page in navigation
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage) {
            link.style.color = '#c8a86b';
            link.style.fontWeight = 'bold';
        }
    });
});