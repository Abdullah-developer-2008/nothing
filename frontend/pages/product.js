document.addEventListener("DOMContentLoaded", () => {

    // 1. Immutable Zarnish Price List Dataset Catalog Matrix
    const originalCatalogDatabase = [
        { id: 1, name: "Dove Premium Emulsion", position: "interior", type: "paints", range: "premium", price: "Rs. 925", color: "#FAF9F6", desc: "Premium interior wall emulsion with high coverage. Price based on 1 Gallon pack." },
        { id: 2, name: "Dove Weather Shield", position: "exterior", type: "paints", range: "premium", price: "Rs. 1,725", color: "#EAE6DF", desc: "Maximum outdoor protection against harsh UV rays and rain weather conditions." },
        { id: 3, name: "Dove Wall Filling", position: "interior", type: "paints", range: "premium", price: "Rs. 650", color: "#F3F4F6", desc: "Smooth foundational putty for repairing structural wall cracks and imperfections." },
        { id: 4, name: "Dove Interior Primer", position: "interior", type: "paints", range: "premium", price: "Rs. 850", color: "#FFFFFF", desc: "High-adhesion undercoat engineered to optimize paint mileage on raw masonry." },
        { id: 5, name: "Dove Exterior Primer", position: "exterior", type: "paints", range: "premium", price: "Rs. 1,350", color: "#F8F9FA", desc: "Heavy-duty outdoor foundational primer shield resisting alkaline damp attacks." },
        { id: 6, name: "Dove Synthetic Enamel", position: "interior", type: "metal", range: "premium", price: "Rs. 2,190", color: "#D1D5DB", desc: "High-gloss protective coating layer perfectly tailored for wood and metal surfaces." },
        { id: 7, name: "Dove Silver Enamel", position: "exterior", type: "metal", range: "premium", price: "Rs. 2,400", color: "#E5E7EB", desc: "Specialty metallic paint layer providing brilliant specular reflectance to grilles." },
        { id: 8, name: "Dove Golden Enamel", position: "interior", type: "metal", range: "premium", price: "Rs. 2,890", color: "#FCD34D", desc: "Luxury liquid gold protective sheen coat resistant to organic atmospheric weathering." },
        { id: 9, name: "Dove Red Oxide Primer", position: "exterior", type: "metal", range: "premium", price: "Rs. 1,350", color: "#991B1B", desc: "Anti-corrosive traditional industrial gate primer layer stopping oxidation." },
        { id: 10, name: "Dove Undercoat White", position: "interior", type: "paints", range: "premium", price: "Rs. 1,550", color: "#F9FAFB", desc: "An opaque preparatory flat coating optimal for flawless topcoat transitions." },
        { id: 11, name: "Dove Wall Sealer", position: "interior", type: "waterproofing", range: "premium", price: "Rs. 1,750", color: "#EFF6FF", desc: "Deeply penetrating chemical sealer that locks plaster substrates down against saltpetre." },
        { id: 12, name: "Dove Clear Varnish", position: "interior", type: "wood", range: "premium", price: "Rs. 1,800", color: "#D97706", desc: "Transparent protective wood coating emphasizing natural timber grain line styles." },
        { id: 13, name: "A-6 Economy Emulsion", position: "interior", type: "paints", range: "economy", price: "Rs. 1,800", color: "#FAF5FF", desc: "Budget-friendly decorative wall finish. Excellent choice for rental assets." },
        { id: 14, name: "Regular Wall Filling", position: "interior", type: "paints", range: "economy", price: "Rs. 1,500", color: "#F3F4F6", desc: "Standard operational plaster smoothing putty designed for bulk interior setups." },
        { id: 15, name: "Economy Exterior Primer", position: "exterior", type: "paints", range: "economy", price: "Rs. 2,800", color: "#F9FAFB", desc: "Cost-effective external priming solution ensuring proper top-coat adherence." },
        { id: 16, name: "Economy Weather Shield", position: "exterior", type: "paints", range: "economy", price: "Rs. 5,000", color: "#EBF8FF", desc: "Affordable weather coating ensuring standard protection across boundary zones." }
    ];

    // 2. Element Cache Bindings Register
    const productCatalogGrid = document.getElementById("productCatalogGrid");
    const resultCountDisplay = document.getElementById("resultCountDisplay");
    const emptyStateFallback = document.getElementById("emptyStateFallback");
    const viewMoreActionBtn = document.getElementById("viewMoreActionBtn");
    const clearFiltersBtn = document.getElementById("clearFiltersBtn");
    const filterCheckboxes = document.querySelectorAll(".filter-checkbox");

    const mobileFilterToggle = document.getElementById("mobileFilterToggle");
    const filterSidebar = document.getElementById("filterSidebar");
    const closeSidebarBtn = document.getElementById("closeSidebarBtn");

    let isViewAllActive = false;
    const initialViewThresholdLimit = 10;

    // ==========================================================================
    // 3. Dynamic Inbound Deep-Link URL Router Interceptor Engine
    // ==========================================================================
    function processIncomingRouteParameters() {
        const urlParams = new URLSearchParams(window.location.search);
        const routeType = urlParams.get('type');

        if (!routeType || routeType === 'all') {
            return;
        }

        // Add safety checks `&& document.getElementById(...)` to avoid routing crashes
        if (routeType === 'interior' && document.getElementById('chk-interior')) {
            document.getElementById('chk-interior').checked = true;
        } else if (routeType === 'exterior' && document.getElementById('chk-exterior')) {
            document.getElementById('chk-exterior').checked = true;
        } else if (routeType === 'wood' && document.getElementById('chk-wood')) {
            document.getElementById('chk-wood').checked = true;
        } else if (routeType === 'metal' && document.getElementById('chk-metal')) {
            document.getElementById('chk-metal').checked = true;
        } else if (routeType === 'waterproof' && document.getElementById('chk-waterproof')) {
            document.getElementById('chk-waterproof').checked = true;
        }
    }

    // 4. Filtering Compound Engine Pipeline
    function processCatalogPipeline() {
        if (!productCatalogGrid) return; // Exit if not on catalog page

        const selectedGroupCriteria = { position: [], type: [], range: [] };
        let activeFiltersCount = 0;

        filterCheckboxes.forEach(checkbox => {
            if (checkbox.checked) {
                const criteriaCategoryKey = checkbox.getAttribute("data-category");
                selectedGroupCriteria[criteriaCategoryKey].push(checkbox.value);
                activeFiltersCount++;
            }
        });

        const computedFilteredOutput = originalCatalogDatabase.filter(product => {
            for (const [categoryKey, selectionValueValuesArray] of Object.entries(selectedGroupCriteria)) {
                if (selectionValueValuesArray.length > 0 && !selectionValueValuesArray.includes(product[categoryKey])) {
                    return false;
                }
            }
            return true;
        });

        if (viewMoreActionBtn) {
            if (isViewAllActive || computedFilteredOutput.length <= initialViewThresholdLimit) {
                viewMoreActionBtn.classList.add("hidden-state");
            } else {
                viewMoreActionBtn.classList.remove("hidden-state");
            }
        }

        const renderLimiterThreshold = isViewAllActive ? computedFilteredOutput.length : initialViewThresholdLimit;
        const visibleSliceSubset = computedFilteredOutput.slice(0, renderLimiterThreshold);

        renderShowroomInterfaceView(visibleSliceSubset, computedFilteredOutput.length, activeFiltersCount);
    }

    // 5. Interface DOM Card Renderer
    function renderShowroomInterfaceView(visibleDatasetItems, grossFilteredTotalCount, activeFiltersCount) {
        if (!productCatalogGrid) return;
        productCatalogGrid.innerHTML = "";

        if (visibleDatasetItems.length === 0) {
            if (emptyStateFallback) emptyStateFallback.style.display = "block";
            if (resultCountDisplay) resultCountDisplay.textContent = "No products found matching active selections.";
            return;
        }

        if (emptyStateFallback) emptyStateFallback.style.display = "none";

        if (resultCountDisplay) {
            if (activeFiltersCount > 0) {
                resultCountDisplay.textContent = `Displaying ${grossFilteredTotalCount} matched formulations below`;
            } else {
                resultCountDisplay.textContent = `Showing all ${visibleDatasetItems.length} core products profile available`;
            }
        }

        visibleDatasetItems.forEach(product => {
            const cardMarkupNode = document.createElement("article");
            cardMarkupNode.className = "product-show-card";

            const messageTemplate = `Hello, I am interested in this product.\nProduct Name: ${product.name}\nPrice: ${product.price}\n\nPlease give me more details.`;
            const encodedText = encodeURIComponent(messageTemplate);
            const targetPhoneNumber = "923028341234"; 
            const whatsappUrl = `https://wa.me/${targetPhoneNumber}?text=${encodedText}`;

            cardMarkupNode.innerHTML = `
                <div class="card-visual-media-box">
                    <div class="visual-swatch-blob" style="background-color: ${product.color};"></div>
                </div>
                <div class="card-textual-details">
                    <h4 class="card-product-title">${product.name}</h4>
                    <p class="card-product-desc">${product.desc}</p>
                    <div class="card-footer-pricing-row">
                        <span class="card-price-value">${product.price}</span>
                        <a href="${whatsappUrl}" target="_blank" rel="noopener" class="card-cta-whatsapp-btn">
                            <i class="fa-brands fa-whatsapp"></i> WhatsApp
                        </a>
                    </div>
                </div>
            `;
            productCatalogGrid.appendChild(cardMarkupNode);
        });
    }

    // ==========================================================================
    // 6. Safe Native Workspace Layout Control Listeners
    // ==========================================================================
    if (filterCheckboxes.length > 0) {
        filterCheckboxes.forEach(checkbox => {
            checkbox.addEventListener("change", () => processCatalogPipeline());
        });
    }

    if (viewMoreActionBtn) {
        viewMoreActionBtn.addEventListener("click", () => {
            isViewAllActive = true;
            processCatalogPipeline();
        });
    }

    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener("click", () => {
            filterCheckboxes.forEach(checkbox => checkbox.checked = false);
            isViewAllActive = false;
            processCatalogPipeline();
        });
    }

    // --- CRITICAL FIXED LINE: Safeguarded Sidebar Actions ---
    if (mobileFilterToggle && filterSidebar) {
        mobileFilterToggle.addEventListener("click", () => filterSidebar.classList.add("drawer-open-state"));
    }
    if (closeSidebarBtn && filterSidebar) {
        closeSidebarBtn.addEventListener("click", () => filterSidebar.classList.remove("drawer-open-state"));
    }

    // --- Boot Engine Operations Sequence ---
    processIncomingRouteParameters(); 
    processCatalogPipeline();        
});

// ==========================================================================
// Global Nav Header Execution Script Block
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    const burgerBtn = document.getElementById('burgerBtn');
    const navMenu = document.getElementById('navMenu');
    const menuOverlay = document.getElementById('menuOverlay');
    const header = document.getElementById('header');
    const dropdownTriggers = document.querySelectorAll('.dropdown-trigger');

    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 30) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    function toggleMobileMenu() {
        if (!navMenu || !menuOverlay || !burgerBtn) return; 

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

    if (burgerBtn && menuOverlay) {
        burgerBtn.addEventListener('click', toggleMobileMenu);
        menuOverlay.addEventListener('click', toggleMobileMenu);
    }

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
});