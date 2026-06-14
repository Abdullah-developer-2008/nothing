document.addEventListener("DOMContentLoaded", () => {

    // 1. Updated Database Matrix with Packaging Sizes
    const originalCatalogDatabase = [
        {
            id: 1,
            name: "Dove Red Oxide Primer",
            position: ["interior", "exterior"],
            type: ["paints", "metal"],
            range: "premium",
            price: "Rs. 925",
            img: "../images/exterior/premium/dovePrimerEi.jpeg",
            color: "#ffffff",
            desc: "Premium interior wall emulsion with high coverage and exceptional adhesion.",
            prices: { gallon: "Rs. 925", quarter: "Rs. 290", drum: "Rs. 3,500", dabbi: "Rs. 110" }
        },
        {
            id: 2,
            name: "Dove Weather Shield",
            position: "interior",
            type: ["paints", "waterproofing"],
            range: "premium",
            price: "Rs. 1,725",
            img: "../images/interior/premium/dovePremiumI.jpeg",
            color: "#ffffff",
            desc: "Maximum outdoor protection against harsh UV rays and rain weather conditions.",
            prices: { gallon: "Rs. 1,725", quarter: "Rs. 490", drum: "Rs. 6,500", dabbi: "Rs. 190" }
        },
        {
            id: 3,
            name: "Dove Golden Enamel",
            position: ["interior", "exterior"],
            type: ["paints", "wood", "metal"],
            range: "premium",
            price: "Rs. 2890",
            img: "../images/exterior/premium/dovePremiumEi.jpeg",
            color: "#ffffff",
            desc: "Smooth foundational putty for repairing structural wall cracks and imperfections.",
            prices: { gallon: "Rs. 2890", quarter: "Rs. 760", drum: "Rs. N/A", dabbi: "3000" }
        },
        {
            id: 4,
            name: "Dove Silver Enamel",
            position: ["interior", "exterior"],
            type: ["paints", "wood", "metal"],
            range: "premium",
            price: "Rs. 2400",
            img: "../images/exterior/premium/dovePremiumEi2.jpeg",
            color: "#ffffff",
            desc: "High-adhesion undercoat engineered to optimize paint mileage on raw masonry.",
            prices: { gallon: "Rs. 2400", quarter: "Rs. 640", drum: "Rs. N/A", dabbi: "Rs. 2400" }
        },
        {
            id: 5,
            name: "Dove Primer Exterior ",
            position: "interior",
            type: ["paints", "waterproofing"],
            range: "economy",
            price: "Rs. 1,350",
            img: "../images/interior/economy/DoveEconomyI.jpeg",
            color: "#ffffff",
            desc: "Heavy-duty outdoor foundational primer shield resisting alkaline damp attacks.",
            prices: { gallon: "Rs. 1,350", quarter: "Rs. 400", drum: "Rs. 5,100", dabbi: "Rs. 150" }
        },
        {
            id: 6,
            name: "Dove Synthetic Enamel",
            position: "exterior",
            type: ["paints", "waterproofing"],
            range: "economy",
            price: "Rs. 2,190",
            img: "../images/exterior/economy/doveEconomyEx.jpeg",
            color: "#ffffff",
            desc: "High-gloss protective coating layer perfectly tailored for wood and metal surfaces.",
            prices: { gallon: "Rs. 2,190", quarter: "Rs. 620", drum: "Rs. 8,200", dabbi: "Rs. 240" }
        },
        {
            id: 7,
            name: "Dove Silver Enamel",
            position: "interior",
            type: ["paints", "waterproofing"],
            range: "economy",
            price: "Rs. 2,400",
            img: "../images/interior/economy/doveInteriorEconomy.jpeg",
            color: "#ffffff",
            desc: "Specialty metallic paint layer providing brilliant specular reflectance to grilles.",
            prices: { gallon: "Rs. 2,400", quarter: "Rs. 680", drum: "Rs. 9,000", dabbi: "Rs. 260" }
        },
        {
            id: 8,
            name: "Dove Golden Enamel",
            position: "exterior",
            type: ["paints", "waterproofing"],
            range: "economy",
            price: "Rs. 2,890",
            img: "../images/exterior/economy/doveExeconomy.jpeg",
            color: "#ffffff",
            desc: "Luxury liquid gold protective sheen coat resistant to organic atmospheric weathering.",
            prices: { gallon: "Rs. 2,890", quarter: "Rs. 800", drum: "Rs. 11,000", dabbi: "Rs. 300" }
        },
        {
            id: 9,
            name: "Dove Red Oxide Primer (Eco)",
            position: "interior",
            type: ["paints", "waterproofing"],
            range: "economy",
            price: "Rs. 1,350",
            img: "../images/interior/economy/doveInterioreconomy3.jpeg",
            color: "#ffffff",
            desc: "Anti-corrosive traditional industrial gate primer layer stopping oxidation.",
            prices: { gallon: "Rs. 1,350", quarter: "Rs. 390", drum: "Rs. 5,000", dabbi: "Rs. 140" }
        },
        {
            id: 10,
            name: "Dove Undercoat White",
            position: "interior",
            type: ["paints", "waterproofing"],
            range: "economy",
            price: "Rs. 1,550",
            img: "../images/interior/economy/doveEconomyinterior.jpeg",
            color: "#ffffff",
            desc: "An opaque preparatory flat coating optimal for flawless topcoat transitions.",
            prices: { gallon: "Rs. 1,550", quarter: "Rs. 450", drum: "Rs. 5,800", dabbi: "Rs. 160" }
        },
        {
            id: 11,
            name: "Dove Wall Sealer",
            position: ["interior", "exterior"],
            type: ["paints", "waterproofing"],
            range: "premium",
            price: "Rs. 1,750",
            img: "../images/exterior/premium/doveInExPremium.jpeg",
            color: "#ffffff",
            desc: "Deeply penetrating chemical sealer that locks plaster substrates down against saltpetre.",
            prices: { gallon: "Rs. 1,750", quarter: "Rs. 500", drum: "Rs. 6,600", dabbi: "N/A" }
        },
        {
            id: 12,
            name: "Dove Clear Varnish",
            position: ["interior", "exterior"],
            type: ["paints", "waterproofing"],
            range: "premium",
            price: "Rs. 1,800",
            img: "../images/exterior/premium/doveInEX.jpeg",
            color: "#ffffff",
            desc: "Transparent protective wood coating emphasizing natural timber grain line styles.",
            prices: { gallon: "Rs. 1,800", quarter: "Rs. 520", drum: "Rs. 6,800", dabbi: "Rs. 190" }
        },
        {
            id: 13,
            name: "A-6 Economy Emulsion",
            position: ["interior", "exterior"],
            type: ["paints", "waterproofing", "metal", "wood"],
            range: "premium",
            price: "Rs. 1,800",
            img: "../images/exterior/premium/doveInExPre.jpeg",
            color: "#ffffff",
            desc: "Budget-friendly decorative wall finish. Excellent choice for rental assets.",
            prices: { gallon: "Rs. 1,800", quarter: "Rs. 520", drum: "Rs. 6,800", dabbi: "Rs. 190" }
        },
        {
            id: 14,
            name: "Regular Wall Filling",
            position: "exterior",
            type: ["paints", "waterproofing"],
            range: "premium",
            price: "Rs. 1,500",
            img: "../images/exterior/premium/doveExPre.jpeg",
            color: "#ffffff",
            desc: "Standard operational plaster smoothing putty designed for bulk setups.",
            prices: { gallon: "Rs. 1,500", quarter: "Rs. 450", drum: "Rs. 5,600", dabbi: "N/A" }
        },
        {
            id: 15,
            name: "Economy Exterior Primer",
            position: "exterior",
            type: ["paints", "waterproofing"],
            range: "premium",
            price: "Rs. 2,800",
            img: "../images/exterior/premium/doveExPremium.jpeg",
            color: "#ffffff",
            desc: "Cost-effective external priming solution ensuring proper top-coat adherence.",
            prices: { gallon: "Rs. 2,800", quarter: "Rs. 800", drum: "Rs. 10,500", dabbi: "Rs. 290" }
        },
        {
            id: 16,
            name: "Economy Weather Shield",
            position: "interior",
            type: ["paints", "waterproofing"],
            range: "premium",
            price: "Rs. 5,000",
            img: "../images/interior/premium/doveInPremium4.jpeg",
            color: "#ffffff",
            desc: "Affordable weather coating ensuring standard protection across boundary zones.",
            prices: { gallon: "Rs. 5,000", quarter: "Rs. 1,450", drum: "Rs. 18,500", dabbi: "Rs. 520" }
        }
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

    // Build micro-modal elements dynamically to clean up HTML
    const overlayElement = document.createElement("div");
    overlayElement.className = "product-details-overlay";
    overlayElement.id = "productDetailsOverlay";
    document.body.appendChild(overlayElement);

    // 3. Dynamic Inbound Deep-Link URL Router Interceptor Engine
    function processIncomingRouteParameters() {
        const urlParams = new URLSearchParams(window.location.search);
        const routeType = urlParams.get('type');

        if (!routeType || routeType === 'all') return;

        const targetCheckboxMap = {
            'interior': 'chk-interior',
            'exterior': 'chk-exterior',
            'wood': 'chk-wood',
            'metal': 'chk-metal',
            'waterproof': 'chk-waterproof'
        };

        const targetId = targetCheckboxMap[routeType];
        if (targetId && document.getElementById(targetId)) {
            document.getElementById(targetId).checked = true;
        }
    }

    // 4. Filtering Compound Engine Pipeline
    function processCatalogPipeline() {
        if (!productCatalogGrid) return;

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
                if (selectionValueValuesArray.length > 0) {
                    if (Array.isArray(product[categoryKey])) {
                        const hasMatch = product[categoryKey].some(item => selectionValueValuesArray.includes(item));
                        if (!hasMatch) return false;
                    } else {
                        // Match normalized lowercase comparisons to prevent accidental casing mismatch bugs
                        const targetValue = product[categoryKey].toLowerCase();
                        const trackingArray = selectionValueValuesArray.map(v => v.toLowerCase());
                        if (!trackingArray.includes(targetValue)) return false;
                    }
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
            cardMarkupNode.setAttribute("data-id", product.id);

            cardMarkupNode.innerHTML = `
                <div class="card-visual-media-box">
                    <img 
                        src="${product.img}" 
                        alt="${product.name}" 
                        class="product-card-img"
                        style="background-color: ${product.color || '#f3f4f6'};"
                        onerror="this.onerror=null; this.src='images/placeholder.jpg';"
                    />
                </div>
                <div class="card-textual-details">
                    <h4 class="card-product-title">${product.name}</h4>
                    <p class="card-product-desc">${product.desc}</p>
                    <div class="card-footer-pricing-row">
                        <span class="card-price-value">${product.price}</span>
                        <span class="card-view-details-indicator"><i class="fa-solid fa-expand"></i> View Tiers</span>
                    </div>
                </div>
            `;

            // Open overlay when clicking anywhere on the card
            cardMarkupNode.addEventListener("click", () => openQuickViewModal(product));
            productCatalogGrid.appendChild(cardMarkupNode);
        });
    }

    // 6. Micro-Modal Core Controller Engine
    function openQuickViewModal(product) {
        const messageTemplate = `Hello, I am interested in this product.\nProduct Name: ${product.name}\nBase Price: ${product.price}\n\nPlease verify structural tier availability.`;
        const whatsappUrl = `https://wa.me/923028341234?text=${encodeURIComponent(messageTemplate)}`;

        overlayElement.innerHTML = `
            <div class="modal-surface-container">
                <button class="modal-dismiss-btn" id="modalDismissBtn">×</button>
                
                <div class="modal-split-layout">
                    <div class="modal-media-wrapper">
                        <img src="${product.img}" alt="${product.name}" onerror="this.onerror=null; this.src='images/placeholder.jpg';">
                    </div>
                    
                    <div class="modal-content-wrapper">
                        <h3 class="modal-product-title">${product.name}</h3>
                        <p class="modal-product-desc">${product.desc}</p>
                        
                        <div class="pricing-matrix-matrix">
                            <div class="matrix-tier-row"><span><i class="fa-solid fa-bucket"></i> Quarter (1/4 Gallon)</span><strong class="price-highlight">${product.prices.quarter}</strong></div>
                            <div class="matrix-tier-row"><span><i class="fa-solid fa-paint-roller"></i> Gallon Pack</span><strong class="price-highlight">${product.prices.gallon}</strong></div>
                            <div class="matrix-tier-row"><span><i class="fa-solid fa-box-open"></i> Dabbi Small Size</span><strong class="price-highlight">${product.prices.dabbi}</strong></div>
                            <div class="matrix-tier-row border-highlight"><span><i class="fa-solid fa-warehouse"></i> Industrial Drum</span><strong class="price-highlight">${product.prices.drum}</strong></div>
                        </div>
                        
                        <a href="${whatsappUrl}" target="_blank" rel="noopener" class="modal-action-whatsapp">
                            <i class="fa-brands fa-whatsapp"></i> Order via WhatsApp
                        </a>
                    </div>
                </div>
            </div>
        `;

        overlayElement.classList.add("modal-visible-state");
        document.body.style.overflow = "hidden"; // Stifle root window scrolling actions

        // Event hooks layout
        overlayElement.querySelector("#modalDismissBtn").addEventListener("click", closeQuickViewModal);
        overlayElement.addEventListener("click", (e) => {
            if (e.target === overlayElement) closeQuickViewModal();
        });
    }

    function closeQuickViewModal() {
        overlayElement.classList.remove("modal-visible-state");
        document.body.style.overflow = "";
    }

    // 7. Safe Native Workspace Layout Control Listeners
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

    if (mobileFilterToggle && filterSidebar) {
        mobileFilterToggle.addEventListener("click", () => filterSidebar.classList.add("drawer-open-state"));
    }
    if (closeSidebarBtn && filterSidebar) {
        closeSidebarBtn.addEventListener("click", () => filterSidebar.classList.remove("drawer-open-state"));
    }

    // Global Key Listening Engine (ESC key handler closure)
    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeQuickViewModal();
    });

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