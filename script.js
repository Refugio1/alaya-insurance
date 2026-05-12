document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Servicios Accordion Toggle
    const mobileServiciosBtn = document.getElementById('mobile-servicios-btn');
    const mobileServiciosSubmenu = document.getElementById('mobile-servicios-submenu');
    const mobileServiciosIcon = document.getElementById('mobile-servicios-icon');

    if (mobileServiciosBtn) {
        mobileServiciosBtn.addEventListener('click', (e) => {
            e.preventDefault(); 
            mobileServiciosSubmenu.classList.toggle('hidden');
            mobileServiciosIcon.classList.toggle('rotate-180');
        });
    }

    // 2. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    const navbarContainer = document.getElementById('navbar-container');
    const navLogo = document.getElementById('nav-logo');
    const navLinks = document.querySelectorAll('.nav-link');
    const navCta = document.getElementById('nav-cta');
    const drawerMenuBtnScroll = document.getElementById('drawer-menu-btn');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('bg-white/90', 'backdrop-blur-md', 'shadow-sm', 'border-gray-100');
            navbar.classList.remove('bg-transparent', 'border-transparent');
            
            if(navbarContainer) {
                navbarContainer.classList.remove('h-24');
                navbarContainer.classList.add('h-20');
            }
            
            if(navLogo) {
                navLogo.classList.remove('brightness-0', 'invert');
            }
            
            navLinks.forEach(link => {
                link.classList.remove('text-white/90', 'hover:text-white');
                link.classList.add('text-gray-600', 'hover:text-brand-primary');
            });
            
            if(navCta) {
                navCta.classList.remove('border-white', 'hover:bg-white/20');
                navCta.classList.add('border-transparent', 'bg-brand-900', 'hover:bg-brand-800');
            }
            

            if(drawerMenuBtnScroll) {
                drawerMenuBtnScroll.classList.remove('text-white');
                drawerMenuBtnScroll.classList.add('text-gray-500', 'hover:text-brand-900');
            }
        } else {
            navbar.classList.remove('bg-white/90', 'backdrop-blur-md', 'shadow-sm', 'border-gray-100');
            navbar.classList.add('bg-transparent', 'border-transparent');
            
            if(navbarContainer) {
                navbarContainer.classList.add('h-24');
                navbarContainer.classList.remove('h-20');
            }
            
            if(navLogo) {
                navLogo.classList.add('brightness-0', 'invert');
            }
            
            navLinks.forEach(link => {
                link.classList.add('text-white/90', 'hover:text-white');
                link.classList.remove('text-gray-600', 'hover:text-brand-primary');
            });
            
            if(navCta) {
                navCta.classList.add('border-white', 'hover:bg-white/20');
                navCta.classList.remove('border-transparent', 'bg-brand-900', 'hover:bg-brand-800');
            }
            

            if(drawerMenuBtnScroll) {
                drawerMenuBtnScroll.classList.add('text-white');
                drawerMenuBtnScroll.classList.remove('text-gray-500', 'hover:text-brand-900');
            }
        }
    });

    // 3. Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100; // pixels before element is fully shown

        revealElements.forEach((el) => {
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                el.classList.add('active');
            }
        });
    };

    // Initial check
    revealOnScroll();
    
    // Check on scroll
    window.addEventListener('scroll', revealOnScroll);

    // 4. Form Handling
    const leadForm = document.getElementById('lead-form');
    const submitBtn = document.getElementById('submit-btn');
    const formSuccess = document.getElementById('form-success');

    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Visual feedback of loading
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="ph ph-spinner animate-spin"></i> Enviando...';
            submitBtn.disabled = true;
            submitBtn.classList.add('opacity-80', 'cursor-not-allowed');

            // Simulate API Call delay
            setTimeout(() => {
                // Hide inputs (or reset them) and show success
                leadForm.reset();
                formSuccess.classList.remove('hidden');
                
                // Restore button
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
                submitBtn.classList.remove('opacity-80', 'cursor-not-allowed');

                // Auto-hide success message after 5 seconds
                setTimeout(() => {
                    formSuccess.classList.add('hidden');
                }, 5000);
            }, 1500);
        });
    }

    // 4. Drawer Menu Logic
    const drawerBtn = document.getElementById('drawer-menu-btn');
    const closeDrawerBtn = document.getElementById('close-drawer-btn');
    const drawerMenu = document.getElementById('drawer-menu');
    const drawerOverlay = document.getElementById('drawer-overlay');

    const openDrawer = () => {
        drawerOverlay.classList.remove('hidden');
        // Small delay to allow display:block to apply before animating opacity
        setTimeout(() => {
            drawerOverlay.classList.remove('opacity-0');
            drawerMenu.classList.remove('translate-x-full');
        }, 10);
        document.body.style.overflow = 'hidden'; // prevent background scroll
    };

    const closeDrawer = () => {
        drawerOverlay.classList.add('opacity-0');
        drawerMenu.classList.add('translate-x-full');
        setTimeout(() => {
            drawerOverlay.classList.add('hidden');
        }, 300);
        document.body.style.overflow = '';
    };

    if (drawerBtn) drawerBtn.addEventListener('click', openDrawer);
    if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeDrawer);
    if (drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);

    // Close drawer when clicking a link inside (using drawer-link class)
    if (drawerMenu) {
        const drawerLinks = drawerMenu.querySelectorAll('.drawer-link');
        drawerLinks.forEach(link => {
            link.addEventListener('click', closeDrawer);
        });
    }

    // 5. Services Carousel Logic
    const carousel = document.getElementById('services-carousel');
    const dotsContainer = document.getElementById('carousel-dots');
    
    if (carousel && dotsContainer) {
        let currentIndex = 0;
        let totalSlides = 0;
        let autoScrollInterval;
        let dots = [];

        const calculateSlides = () => {
            if (carousel.children.length === 0) return 0;
            const firstCard = carousel.children[0];
            const cardWidth = firstCard.offsetWidth;
            const gap = 32; // Gap is 2rem (32px) according to Tailwind gap-8
            const itemWidth = cardWidth + gap;
            
            // Total scrollable distance
            const maxScroll = carousel.scrollWidth - carousel.clientWidth;
            // If nothing to scroll, 0 slides
            if (maxScroll <= 0) return 0;
            
            // Calculate how many stops it takes to reach the end (adjusted to have 1 less bullet)
            return Math.max(1, Math.ceil(maxScroll / itemWidth));
        };

        const renderDots = () => {
            totalSlides = calculateSlides();
            dotsContainer.innerHTML = '';
            dots = [];
            
            if (totalSlides <= 1) return;

            for (let i = 0; i < totalSlides; i++) {
                const btn = document.createElement('button');
                btn.setAttribute('aria-label', `Ir a la vista ${i + 1}`);
                btn.setAttribute('data-index', i);
                
                if (i === currentIndex) {
                    btn.className = 'carousel-dot transition-all duration-500 ease-out w-8 h-2.5 bg-brand-primary rounded-full';
                } else {
                    btn.className = 'carousel-dot transition-all duration-500 ease-out w-2.5 h-2.5 bg-gray-200 hover:bg-gray-300 rounded-full';
                }
                
                btn.addEventListener('click', () => {
                    scrollToSlide(i);
                    stopAutoScroll();
                    setTimeout(startAutoScroll, 5000);
                });
                
                dotsContainer.appendChild(btn);
                dots.push(btn);
            }
        };

        const updateDots = (index) => {
            dots.forEach((dot, i) => {
                if (i === index) {
                    dot.className = 'carousel-dot transition-all duration-500 ease-out w-8 h-2.5 bg-brand-primary rounded-full';
                } else {
                    dot.className = 'carousel-dot transition-all duration-500 ease-out w-2.5 h-2.5 bg-gray-200 hover:bg-gray-300 rounded-full';
                }
            });
        };

        const scrollToSlide = (index) => {
            if(carousel.children.length === 0 || totalSlides <= 1) return;
            const firstCard = carousel.children[0];
            const cardWidth = firstCard.offsetWidth;
            const gap = 32; 
            const maxScroll = carousel.scrollWidth - carousel.clientWidth;
            
            let scrollPosition = index * (cardWidth + gap);
            if (scrollPosition > maxScroll) scrollPosition = maxScroll;
            
            carousel.scrollTo({
                left: scrollPosition,
                behavior: 'smooth'
            });
            
            currentIndex = index;
            updateDots(index);
        };

        const nextSlide = () => {
            if (totalSlides <= 1) return;
            currentIndex = (currentIndex + 1) % totalSlides;
            scrollToSlide(currentIndex);
        };

        const startAutoScroll = () => {
            clearInterval(autoScrollInterval);
            if (totalSlides > 1) {
                autoScrollInterval = setInterval(nextSlide, 2000);
            }
        };

        const stopAutoScroll = () => {
            clearInterval(autoScrollInterval);
        };

        // Initialize dots and layout once fonts/images load
        setTimeout(() => {
            renderDots();
            startAutoScroll();
        }, 200);

        // Re-calculate on window resize
        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                renderDots();
                if (currentIndex >= totalSlides) {
                    currentIndex = Math.max(0, totalSlides - 1);
                    scrollToSlide(currentIndex);
                } else {
                    updateDots(currentIndex);
                }
            }, 250);
        });

        // Update active dot based on manual scroll with debouncing
        let scrollTimeout;
        carousel.addEventListener('scroll', () => {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                if(carousel.children.length === 0 || totalSlides <= 1) return;
                const firstCard = carousel.children[0];
                const cardWidth = firstCard.offsetWidth;
                const gap = 32;
                const scrollPos = carousel.scrollLeft;
                const index = Math.round(scrollPos / (cardWidth + gap));
                
                if (index !== currentIndex && index >= 0 && index < totalSlides) {
                    currentIndex = index;
                    updateDots(currentIndex);
                }
            }, 100);
        });

        // Pause on hover or touch
        carousel.addEventListener('mouseenter', stopAutoScroll);
        carousel.addEventListener('mouseleave', startAutoScroll);
        carousel.addEventListener('touchstart', stopAutoScroll, {passive: true});
        carousel.addEventListener('touchend', startAutoScroll, {passive: true});
    }

    // Back to top button visibility
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                backToTopBtn.classList.remove('translate-y-20', 'opacity-0', 'pointer-events-none');
            } else {
                backToTopBtn.classList.add('translate-y-20', 'opacity-0', 'pointer-events-none');
            }
        }, { passive: true });
    }
});
