document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Scroll reveal logic with bouncy effect
    const revealElements = document.querySelectorAll('.reveal');
    const revealOptions = { threshold: 0.15, rootMargin: "0px 0px -50px 0px" };
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);
    revealElements.forEach(el => revealObserver.observe(el));

    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    if(mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Interactive button jelly effect on click
    const btns = document.querySelectorAll('.btn');
    btns.forEach(btn => {
        btn.addEventListener('mousedown', () => { btn.style.transform = 'scale(0.95)'; });
        btn.addEventListener('mouseup', () => {
            btn.style.transform = 'scale(1.05)';
            setTimeout(() => { btn.style.transform = ''; }, 150);
        });
        btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });

    // Custom Subtly Trailing Cursor
    const cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    document.body.appendChild(cursor);
    let mouseX = 0, mouseY = 0, cursorX = 0, cursorY = 0;
    
    // Ambient Parallax Glows
    const glow1 = document.querySelector('.ambient-glow-1');
    const glow2 = document.querySelector('.ambient-glow-2');

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Gentle parallax backings
        if (glow1) glow1.style.transform = `translate(${mouseX * 0.015}px, ${mouseY * 0.015}px)`;
        if (glow2) glow2.style.transform = `translate(${mouseX * -0.012}px, ${mouseY * -0.012}px)`;
    });
    
    // Smooth trailing animation loop
    function animateCursor() {
        let dx = mouseX - cursorX;
        let dy = mouseY - cursorY;
        cursorX += dx * 0.2;
        cursorY += dy * 0.2;
        cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Ambient floating particles generation
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles-container';
    document.body.prepend(particlesContainer);

    const colors = ['bg-green-soft', 'bg-blue-soft', 'bg-orange-soft', 'bg-purple-soft'];
    const particleCount = window.innerWidth < 768 ? 10 : 20; // Fewer particles on mobile for performance
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = `particle ${colors[Math.floor(Math.random() * colors.length)]}`;
        
        const size = Math.random() * 25 + 10; 
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${Math.random() * 100}vw`;
        particle.style.top = `${Math.random() * 100}vh`;
        
        particle.style.animationDuration = `${Math.random() * 20 + 20}s`; // super slow 20-40s
        particle.style.animationDelay = `-${Math.random() * 20}s`; // start midway through animation
        
        particlesContainer.appendChild(particle);
    }

    // Hover detection for interactive items to grow cursor
    const interactiveElements = document.querySelectorAll('a, .btn, .bouncy-card');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('cursor-hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('cursor-hover'));
    });

    // Premium 3D Tilt Effect on Cards (Big Studio Vibe)
    const cards = document.querySelectorAll('.bouncy-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Calculate rotation (max 10 degrees)
            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;
            
            card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            // Set transition back for smooth return
            card.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
            setTimeout(() => { card.style.transition = ''; }, 500);
        });
    });
});
