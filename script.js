/* ==========================================
   EASY & READABLE JAVASCRIPT LOGIC
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. FIXED HEADER ON SCROLL
       ========================================== */
    const mainHeader = document.getElementById('mainHeader');
    
    // Function that checks if the user has scrolled down
    function checkScroll() {
        if (window.scrollY > 50) {
            // If scrolled more than 50px, add the 'scrolled' class
            mainHeader.classList.add('scrolled');
        } else {
            // Otherwise, remove it
            mainHeader.classList.remove('scrolled');
        }
    }
    
    // Run the check once when the page loads
    checkScroll();
    // Run the check every time the user scrolls
    window.addEventListener('scroll', checkScroll);


    /* ==========================================
       2. MOBILE HAMBURGER MENU & DRAWER
       ========================================== */
    const burgerToggle = document.getElementById('burgerToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // When the burger button is clicked, open/close the menu drawer
    burgerToggle.addEventListener('click', () => {
        burgerToggle.classList.toggle('open');
        navMenu.classList.toggle('open');
        
        // Prevent page scrolling while the mobile menu is open
        if (navMenu.classList.contains('open')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });
    
    // Close the drawer automatically when any navigation link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            burgerToggle.classList.remove('open');
            navMenu.classList.remove('open');
            document.body.style.overflow = '';
        });
    });


    /* ==========================================
       3. PORTFOLIO SHOWCASE CATEGORY FILTER
       ========================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // 1. Remove the 'active' highlight from all filter buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            // 2. Add 'active' class to the clicked button
            btn.classList.add('active');
            
            // Get the category filter value (e.g. 'design', 'web')
            const category = btn.getAttribute('data-filter');
            
            // Loop through all items and show/hide them based on category
            portfolioItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                
                // Show if it matches or 'all' is selected. Otherwise hide it.
                if (category === 'all' || itemCategory === category) {
                    item.classList.add('show');
                } else {
                    item.classList.remove('show');
                }
            });
        });
    });


    /* ==========================================
       4. SCROLLSPY (AUTO HIGHLIGHT NAV LINK)
       ========================================== */
    const sections = document.querySelectorAll('section');
    
    // Configures how the observer checks which section is active
    const scrollspyOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px', // Triggers when section is in the middle of the screen
        threshold: 0
    };
    
    const scrollspyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // If the section comes into view
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                // Loop through links to set active class
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, scrollspyOptions);
    
    // Connect sections to the observer
    sections.forEach(section => {
        scrollspyObserver.observe(section);
    });


    /* ==========================================
       5. SCROLL-REVEAL ELEMENT ON SCROLL
       ========================================== */
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // When element enters screen, trigger animation
                entry.target.classList.add('active');
                // Stop watching once animated
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    /* ==========================================
       7. SIMPLIFIED CONTACT FORM SUBMIT
       ========================================== */
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Prevents page reload
            
            // Custom validation: Highlight empty fields instead of using native tooltips
            let isValid = true;
            const formInputs = contactForm.querySelectorAll('.form-control');
            
            formInputs.forEach(input => {
                input.classList.remove('input-error');
                
                if (!input.value.trim()) {
                    isValid = false;
                    input.classList.add('input-error');
                }
            });
            
            if (!isValid) {
                return; // Stop submission if there are empty fields
            }
            
            // 1. Show the Success message block inline
            formSuccess.classList.add('active');
            
            // 2. Reset the form inputs
            contactForm.reset();
            
            // 3. Automatically hide the success message after 6 seconds
            setTimeout(() => {
                formSuccess.classList.remove('active');
            }, 6000);
        });
        
        // Remove error highlights as soon as the user starts typing
        contactForm.querySelectorAll('.form-control').forEach(input => {
            input.addEventListener('input', () => {
                input.classList.remove('input-error');
            });
        });
    }


    /* ==========================================
       8. DYNAMIC YEAR UTILITY FOR FOOTER
       ========================================== */
    const currentYearSpan = document.getElementById('currentYear');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }

});
