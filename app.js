$(document).ready(function() {
    // Smooth scroll
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        const target = $($(this).attr('href'));
        if (target.length) {
            $('html, body').animate({
                scrollTop: target.offset().top - 80
            }, 800);
        }
    });

    // Mobile menu toggle
    $('#mobileToggle').on('click', function() {
        $('#menuItems').toggleClass('active');
        const icon = $(this).find('i');
        icon.toggleClass('fa-bars fa-times');
    });

    // Close mobile menu when clicking on links
    $('.menu-items a').on('click', function() {
        $('#menuItems').removeClass('active');
        $('#mobileToggle i').removeClass('fa-times').addClass('fa-bars');
    });

    // Navbar scroll effect
    $(window).scroll(function() {
        if ($(this).scrollTop() > 100) {
            $('.navbar').addClass('scrolled');
        } else {
            $('.navbar').removeClass('scrolled');
        }
    });

    // Intersection Observer for skill bars animation
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('loaded');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe the skills section
    const skillsBar = document.getElementById('skillsBar');
    if (skillsBar) {
        observer.observe(skillsBar);
    }

    // Add loading animation delay for individual skill bars
    $('.skills-bar').on('animationstart', function() {
        $(this).find('.bar').each(function(index) {
            $(this).css('animation-delay', (index * 0.2) + 's');
        });
    });

    // Optional: Add some entrance animations for portfolio cards
    const portfolioCards = $('.proj-card');
    const cardObserver = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 200);
                cardObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Set initial state and observe portfolio cards
    portfolioCards.each(function() {
        this.style.opacity = '0';
        this.style.transform = 'translateY(30px)';
        this.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        cardObserver.observe(this);
    });

    // Add parallax effect to header (optional)
    $(window).scroll(function() {
        const scrolled = $(window).scrollTop();
        const parallax = $('.home-content');
        const speed = scrolled * 0.5;

        parallax.css('transform', 'translateY(' + speed + 'px)');
    });

    // Add typing effect to subtitle (optional)
    function typeWriter(element, text, speed = 100) {
        let i = 0;
        element.innerHTML = '';

        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }

    // Initialize typing effect
    const subtitle = document.querySelector('.home-subtitle');
    if (subtitle) {
        const originalText = subtitle.textContent;
        setTimeout(() => {
            typeWriter(subtitle, originalText, 80);
        }, 1000);
    }
});