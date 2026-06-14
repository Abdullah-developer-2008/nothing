
document.addEventListener('DOMContentLoaded', () => {
    // ==========================
    // Design System Schemes
    // ==========================
    const luxuryProfiles = {
        obsidian: {
            '--bg-luxury': '#0A0908',
            '--card-surface': 'rgba(20, 19, 18, 0.45)',
            '--accent-glow-primary': '#E29578',
            '--accent-glow-secondary': '#3F2E27',
            '--text-pure': '#FFFFFF',
            '--logo-accent': '#C86A4B' // Rich Terracotta
        },
        emerald: {
            '--bg-luxury': '#0E1411',
            '--card-surface': 'rgba(26, 36, 31, 0.45)',
            '--accent-glow-primary': '#84A98C',
            '--accent-glow-secondary': '#2F3E36',
            '--text-pure': '#F4F7F5',
            '--logo-accent': '#2D6A4F' // Solid Forest Green
        },
        monaco: {
            '--bg-luxury': '#0F1319',
            '--card-surface': 'rgba(25, 31, 40, 0.45)',
            '--accent-glow-primary': '#708D81',
            '--accent-glow-secondary': '#1D242E',
            '--text-pure': '#F0F3F5',
            '--logo-accent': '#415A77' // Premium Deep Blue-Grey
        },
        yellow: {
            '--bg-luxury': '#14110B',
            '--card-surface': 'rgba(40, 32, 15, 0.45)',
            '--accent-glow-primary': '#F4C542',
            '--accent-glow-secondary': '#8B6B1F',
            '--text-pure': '#FFF8E7',
            '--logo-accent': '#D4A373' // Premium Ochre Yellow
        },
        red: {
            '--bg-luxury': '#170C0C',
            '--card-surface': 'rgba(40, 18, 18, 0.45)',
            '--accent-glow-primary': '#E63946',
            '--accent-glow-secondary': '#7A1E28',
            '--text-pure': '#FFF5F5',
            '--logo-accent': '#D90429' // Solid Crimson Red
        },
        pink: {
            '--bg-luxury': '#1A0B12',
            '--card-surface': 'rgba(45, 15, 28, 0.45)',
            '--accent-glow-primary': '#FF758F',
            '--accent-glow-secondary': '#A4133C',
            '--text-pure': '#FFF0F5',
            '--logo-accent': '#C9184A' // Premium Deep Pink
        },
        blue: {
            '--bg-luxury': '#070F1E',
            '--card-surface': 'rgba(15, 28, 51, 0.45)',
            '--accent-glow-primary': '#3A86FF',
            '--accent-glow-secondary': '#03045E',
            '--text-pure': '#EDF2F4',
            '--logo-accent': '#0056B3' // Premium Royal Blue
        }
    };

    const paintImages = {
        obsidian: './images/obsedian.jpeg',
        emerald: './images/nordic.jpeg',
        monaco: './images/monaco.jpeg',
        yellow: './images/yellow.jpeg',
        red: './images/crimson.jpeg',
        pink: './images/pink.jpeg',
        blue: './images/blue.jpeg',
    };

    const rootElement = document.documentElement;
    const profileButtons = document.querySelectorAll('.capsule-btn');
    const paintOverlay = document.getElementById('paintOverlay');
    const loopIndicator = document.getElementById('loopIndicator');
    const profileKeys = Object.keys(luxuryProfiles);

    let activeIndex = 0;
    let autoCycleTimer = null;
    let cooldownTimer = null;

    // ==========================
    // Core Engine: Update Layout & Textures
    // ==========================
    function runProfileUpdate(profileKey) {
        const scheme = luxuryProfiles[profileKey];
        if (!scheme) return;

        // 1. Instantly shift root styling tokens
        Object.entries(scheme).forEach(([property, value]) => {
            rootElement.style.setProperty(property, value);
        });

        // Dynamic Logo Override: Dynamically assigns premium text color variant onto logo highlight
        rootElement.style.setProperty('--accent-glow-primary', scheme['--logo-accent']);

        // 2. Toggle Active Controller Indicators
        profileButtons.forEach(button => {
            button.classList.toggle('active', button.dataset.profile === profileKey);
        });

        // 3. Perfect Crossfade Texture Processor
        if (paintOverlay && paintImages[profileKey]) {
            paintOverlay.classList.remove('active');

            setTimeout(() => {
                const imgPreloader = new Image();
                imgPreloader.src = paintImages[profileKey];

                imgPreloader.onload = () => {
                    paintOverlay.style.backgroundImage = `url("${paintImages[profileKey]}")`;
                    paintOverlay.classList.add('active');
                };
            }, 400);
        }
    }

    // ==========================
    // Loop Automations
    // ==========================
    function startAutoplay() {
        clearInterval(autoCycleTimer);
        if (loopIndicator) {
            loopIndicator.style.opacity = '1';
        }
        autoCycleTimer = setInterval(() => {
            activeIndex = (activeIndex + 1) % profileKeys.length;
            runProfileUpdate(profileKeys[activeIndex]);
        }, 5000);
    }

    function stopAutoplay() {
        clearInterval(autoCycleTimer);
        if (loopIndicator) {
            loopIndicator.style.opacity = '0.4';
        }
    }

    // ==========================
    // Interactive Click Actions
    // ==========================
    profileButtons.forEach(button => {
        button.addEventListener('click', () => {
            stopAutoplay();
            clearTimeout(cooldownTimer);

            const selectedProfile = button.dataset.profile;
            activeIndex = profileKeys.indexOf(selectedProfile);
            runProfileUpdate(selectedProfile);

            cooldownTimer = setTimeout(() => {
                startAutoplay();
            }, 10000);
        });
    });

    // Initialize System Engine
    runProfileUpdate('obsidian');
    startAutoplay();
});

// Simple functional filtering system
// Simple functional filtering system
function switchColorCategory(categoryName, targetButton = null) {
    // 1. Manage Active States inside the Navigation Bar Buttons
    const buttons = document.querySelectorAll('.paint-color-explorer .tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    // If a button was clicked or passed in, give it the active class
    if (targetButton) {
        targetButton.classList.add('active');
    }

    // 2. Filter Active Grid Cards UI dynamically
    const cards = document.querySelectorAll('.paint-color-explorer .color-card');
    cards.forEach(card => {
        if (categoryName === 'all' || card.getAttribute('data-category') === categoryName) {
            card.classList.remove('hide');
        } else {
            card.classList.add('hide');
        }
    });
}

// Initialize display settings to show everything on page load and bind clicks cleanly
document.addEventListener("DOMContentLoaded", () => {
    // Set initial filtering state safely
    switchColorCategory('all');

    // Attach click event listeners dynamically to your tabs
    const tabs = document.querySelectorAll('.paint-color-explorer .tab-btn');
    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            // Extract category parameter directly from the custom attribute we added below
            const category = e.currentTarget.getAttribute('data-target-category');
            switchColorCategory(category, e.currentTarget);
        });
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const whatsappBtn = document.getElementById('whatsappWidget');

    if (whatsappBtn) {
        // Hide it out of view initially
        whatsappBtn.style.opacity = '0';
        whatsappBtn.style.transform = 'scale(0) translateY(30px)';
        whatsappBtn.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';

        // Pop into layout view after 1.5 seconds of browsing context
        setTimeout(() => {
            whatsappBtn.style.opacity = '1';
            whatsappBtn.style.transform = 'scale(1) translateY(0)';
        }, 1500);
    }
});


// Add this code block inside your DOMContentLoaded listener framework
const directContactForm = document.getElementById("directContactForm");

if (directContactForm) {
    directContactForm.addEventListener("submit", async (event) => {
        event.preventDefault(); // Stop native page reload loops

        // Grab DOM element items
        const statusBox = document.getElementById("directContactStatus");
        const nameInput = document.getElementById("directName");
        const emailInput = document.getElementById("directEmail");
        const messageInput = document.getElementById("directMessage");
        const submitBtn = directContactForm.querySelector("button[type='submit']");

        // Clean user strings
        const nameVal = nameInput.value.trim();
        const emailVal = emailInput.value.trim();
        const messageVal = messageInput.value.trim();

        // Base visual reset
        statusBox.style.display = "none";
        statusBox.style.backgroundColor = "";
        statusBox.style.color = "";
        statusBox.innerHTML = "";

        // Frontend baseline input requirements evaluation
        let validationErrors = [];
        if (!nameVal) validationErrors.push("Your Name is required.");
        if (!emailVal) validationErrors.push("Email Address is required.");
        if (!messageVal) validationErrors.push("Your Message cannot be empty.");

        if (validationErrors.length > 0) {
            statusBox.style.display = "block";
            statusBox.style.backgroundColor = "#FFF0ED";
            statusBox.style.color = "#DE3614";
            statusBox.style.border = "1px solid #FFD3CB";
            statusBox.innerHTML = validationErrors.join("<br>");
            return;
        }

        const originalBtnText = submitBtn.textContent;

        try {
            // Loading state visual feedback
            submitBtn.textContent = "Sending...";
            submitBtn.disabled = true;
            submitBtn.style.opacity = "0.7";

            // Format payload to match server expectations perfectly
            const payloadData = {
                fullName: nameVal,
                email: emailVal,
                message: messageVal,
                phone: "Not Collected",             // Fallback default parameters
                city: "In-Page Visitor",            // Fallback default parameters
                serviceType: "General Inquiry Form" // Fallback default parameters
            };

            // Execute network POST request to your live backend server port
            const response = await fetch("http://localhost:5000/api/consultation", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payloadData)
            });

            const result = await response.json();

            if (response.ok && result.success) {
                // Success execution path
                statusBox.style.display = "block";
                statusBox.style.backgroundColor = "#EDFBF3";
                statusBox.style.color = "#127E43";
                statusBox.style.border = "1px solid #CDFAEA";
                statusBox.textContent = "Your message has been sent successfully!";

                // Clear out inputs upon complete transmission sequence
                directContactForm.reset();
            } else {
                throw new Error(result.message || "Failed to deliver message.");
            }

        } catch (error) {
            console.error("Transmission Error Caught:", error);
            statusBox.style.display = "block";
            statusBox.style.backgroundColor = "#FFF0ED";
            statusBox.style.color = "#DE3614";
            statusBox.style.border = "1px solid #FFD3CB";
            statusBox.textContent = error.message || "Server unreachable. Please try again later.";
        } finally {
            // Restore button capabilities
            submitBtn.textContent = originalBtnText;
            submitBtn.disabled = false;
            submitBtn.style.opacity = "";
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const burgerBtn = document.getElementById('burgerBtn');
    const navMenu = document.getElementById('navMenu');
    const menuOverlay = document.getElementById('menuOverlay');
    const header = document.getElementById('header');
    const dropdownTriggers = document.querySelectorAll('.dropdown-trigger');

    // Safe Guard: Only run header scroll logic if header element exists
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 30) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // Responsive Mobile Drawer Open/Close Handler
    function toggleMobileMenu() {
        if (!navMenu || !menuOverlay || !burgerBtn) return; // Safety exit

        const isOpen = navMenu.classList.toggle('active');
        menuOverlay.classList.toggle('active', isOpen);

        const icon = burgerBtn.querySelector('i');
        if (icon) {
            if (isOpen) {
                icon.className = 'fa-solid fa-xmark';
                document.body.style.overflow = 'hidden';
            } else {
                icon.className = 'fa-solid fa-bars';
                document.body.style.overflow = '';
                closeAllDropdowns();
            }
        }
    }

    // Safe Guard: Only attach click events if BOTH components exist on the current page
    if (burgerBtn && menuOverlay) {
        burgerBtn.addEventListener('click', toggleMobileMenu);
        menuOverlay.addEventListener('click', toggleMobileMenu);
    }

    // Mobile Smart Accordion Collapse Logic
    if (dropdownTriggers.length > 0) {
        dropdownTriggers.forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                if (window.innerWidth <= 991) {
                    e.preventDefault();
                    const wrapper = trigger.parentElement;
                    const menu = wrapper ? wrapper.querySelector('.dropdown-menu') : null;

                    if (wrapper && menu) {
                        const isAlreadyOpen = wrapper.classList.contains('open');
                        closeAllDropdowns();

                        if (!isAlreadyOpen) {
                            wrapper.classList.add('open');
                            menu.style.maxHeight = menu.scrollHeight + "px";
                        }
                    }
                }
            });
        });
    }

    function closeAllDropdowns() {
        document.querySelectorAll('.nav-dropdown-wrapper').forEach(item => {
            item.classList.remove('open');
            const menu = item.querySelector('.dropdown-menu');
            if (menu) menu.style.maxHeight = null;
        });
    }

    window.addEventListener('resize', () => {
        if (window.innerWidth > 991 && navMenu && navMenu.classList.contains('active')) {
            toggleMobileMenu();
        }
    });

    const cards = document.querySelectorAll('.dp-cat-card');

    cards.forEach(card => {
        // Elegant tracking interaction for mouse movement
        card.addEventListener('mousemove', (e) => {
            if (window.innerWidth < 1024) return; // Only process on premium desktop viewports

            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left - (rect.width / 2);
            const y = e.clientY - rect.top - (rect.height / 2);

            // Super fine rotational tilt for a complex structural feel
            card.style.transform = `scale(1.015) rotateX(${y * -0.01}deg) rotateY(${x * 0.01}deg) translateY(-5px)`;
        });

        // Reset smooth placement on mouse leave
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });

        // Semantic Click Handling
        card.addEventListener('click', () => {
            const category = card.querySelector('.dp-card-title').textContent.trim();
            console.log(`Navigating gracefully to Dove Paints curated collection: ${category}`);
            // Custom implementation window.location.href = `/collections/${encodeURIComponent(category.toLowerCase())}`;
        });
    });

    const targetSection = document.querySelector('.dp-about-section');
  
  if (targetSection) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Add active animation layout triggers
          targetSection.classList.add('dp-animate-active');
          // Disconnect loop once processed to lock operational states
          sectionObserver.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.15 // Triggers smoothly when 15% visible on viewport frame
    });

    sectionObserver.observe(targetSection);
  }
});