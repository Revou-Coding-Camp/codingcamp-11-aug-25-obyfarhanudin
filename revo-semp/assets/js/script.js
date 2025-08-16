 // Mobile menu toggle
document.querySelector('nav button').addEventListener('click', function() {
    const navLinks = document.querySelector('.md\\:flex.space-x-8');
    navLinks.classList.toggle('hidden');
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
        
        // Hide mobile menu after clicking a link
        if (window.innerWidth < 768) {
            document.querySelector('.md\\:flex.space-x-8').classList.add('hidden');
        }
    });
});

// Form submission
document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for your message! I will get back to you soon.');
    this.reset();
});