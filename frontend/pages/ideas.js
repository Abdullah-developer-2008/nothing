document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Comprehensive Room Ideas Mock Database Matrix
    const ideasDatabase = [
        { title: "Soft Beige Bedroom", category: "bedroom", tag: "Calm", combo: "Soft Beige + Linen White", mood: "Relaxing", img: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=600", desc: "A cozy and warm bedroom setting using soft earthy shades. Perfect for spaces that get plenty of evening sunlight." },
        { title: "Modern Blue Bedroom", category: "bedroom", tag: "Modern", combo: "Classic Navy + Ice White", mood: "Fresh", img: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=600", desc: "A striking deep blue feature wall positioned behind the bed frame to add clean contemporary style." },
        { title: "Warm Cream Lounge", category: "living", tag: "Warm", combo: "Almond Greige + Soft Brown", mood: "Cozy", img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=600", desc: "An inviting design built around main shared walls. Pairs beautifully with linen fabrics and wooden finishes." },
        { title: "Slate Minimalist Lounge", category: "living", tag: "Modern", combo: "Slate Grey + Pure White", mood: "Minimalist", img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=600", desc: "A sophisticated high-contrast design. Great for spaces with large windows and plenty of daylight." },
        { title: "Royal Velvet Arch", category: "drawing", tag: "Elegant", combo: "Deep Burgundy + Ivory Silk", mood: "Luxury", img: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&q=80&w=600", desc: "An upscale design style optimized for hosting guests. Complements classic molding and warm accent lights." },
        { title: "Crisp Minimalist Kitchen", category: "kitchen", tag: "Modern", combo: "Pure White + Slate Industrial", mood: "Fresh", img: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=600", desc: "A bright, exceptionally clean layout. Keeps high-traffic cooking spaces feeling open and tidy." },
        { title: "Spa Seafoam Escape", category: "bathroom", tag: "Calm", combo: "Soft Turquoise + Ice Tint", mood: "Relaxing", img: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&q=80&w=600", desc: "A restorative tone that transforms family bathrooms into an airy, refreshing resort wellness setting." },
        { title: "Deep Focus Workspace", category: "office", tag: "Elegant", combo: "Classic Navy + Pebble Grey", mood: "Productive", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600", desc: "A structured, deep setup designed to reduce visual distractions and boost evening workflow focus." },
        { title: "Modern Nordic Villa", category: "exterior", tag: "Modern", combo: "Graphite Core + Cedar Wood", mood: "Bold", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600", desc: "A high-durability modern charcoal look that provides clean contrast against natural landscape textures." }
    ];

    // 2. DOM Elements Caching
    const ideasCardsGrid = document.getElementById("ideasCardsGrid");
    const ideasTabsRow = document.getElementById("ideasTabsRow");
    const ideaTabButtons = document.querySelectorAll(".idea-tab-btn");

    // Modal elements
    const ideaDetailModal = document.getElementById("ideaDetailModal");
    const ideaModalOverlay = document.getElementById("ideaModalOverlay");
    const ideaModalCloseBtn = document.getElementById("ideaModalCloseBtn");
    
    const modalIdeaImg = document.getElementById("modalIdeaImg");
    const modalIdeaTitle = document.getElementById("modalIdeaTitle");
    const modalIdeaMood = document.getElementById("modalIdeaMood");
    const modalIdeaColors = document.getElementById("modalIdeaColors");
    const modalIdeaDesc = document.getElementById("modalIdeaDesc");

    /**
     * 3. Filter Processing Engine & Card Template Renderer
     */
    function filterAndRender(categoryKey) {
        // Apply brief transition opacity fade
        ideasCardsGrid.style.opacity = "0.2";
        
        setTimeout(() => {
            ideasCardsGrid.innerHTML = "";
            
            // Filter entries using key check logic. If "all", fetch every record.
            const targetItems = categoryKey === "all" 
                ? ideasDatabase 
                : ideasDatabase.filter(item => item.category === categoryKey);

            // Edge fallback check: generate messaging if category grid array comes back blank
            if (targetItems.length === 0) {
                ideasCardsGrid.innerHTML = `<p class="no-ideas-msg" style="grid-column: 1/-1; text-align: center; color: #A19E9A; padding: 40px 0;">No ideas available for this category yet.</p>`;
                ideasCardsGrid.style.opacity = "1";
                return;
            }

            targetItems.forEach(item => {
                const cardNode = document.createElement("div");
                cardNode.className = "idea-card";
                cardNode.setAttribute("data-room", item.category);
                
                cardNode.innerHTML = `
                    <div class="idea-img-frame">
                        <img src="${item.img}" alt="${item.title}" class="idea-actual-img" loading="lazy">
                        <span class="idea-card-tag">${item.tag}</span>
                    </div>
                    <div class="idea-meta-box">
                        <h3 class="idea-room-title">${item.title}</h3>
                        <p class="idea-room-desc">${item.desc}</p>
                        <div class="idea-colors-footer">
                            <span class="idea-colors-label">Suggested Paint</span>
                            <span class="idea-colors-value">${item.combo}</span>
                        </div>
                    </div>
                `;
                
                cardNode.addEventListener("click", () => showIdeaModal(item));
                ideasCardsGrid.appendChild(cardNode);
            });

            ideasCardsGrid.style.opacity = "1";
        }, 120);
    }

    /**
     * 4. Incoming URL Query Router Guard
     */
    function processIncomingRouteParameter() {
        const urlParams = new URLSearchParams(window.location.search);
        const targetRoom = urlParams.get("room"); // Grabs parameters like 'living' or 'bathroom'

        if (targetRoom) {
            const matchingTab = document.querySelector(`.idea-tab-btn[data-category="${targetRoom}"]`);
            
            if (matchingTab) {
                // Remove existing active states and apply to current item
                ideaTabButtons.forEach(btn => btn.classList.remove("active-idea-tab"));
                matchingTab.classList.add("active-idea-tab");
                
                filterAndRender(targetRoom);
                return;
            }
        }
        
        // Fallback catch: If route parameters are clean, empty, or misspelled, load "all" cards
        ideaTabButtons.forEach(btn => btn.classList.remove("active-idea-tab"));
        document.querySelector('.idea-tab-btn[data-category="all"]').classList.add("active-idea-tab");
        filterAndRender("all");
    }

    /**
     * 5. Modal Window Visual Handlers
     */
    function showIdeaModal(item) {
        modalIdeaImg.src = item.img;
        modalIdeaImg.alt = item.title;
        modalIdeaTitle.textContent = item.title;
        modalIdeaMood.textContent = `${item.mood} Feel`;
        modalIdeaColors.textContent = item.combo;
        modalIdeaDesc.textContent = item.desc;

        ideaDetailModal.classList.add("modal-visible");
        document.body.style.overflow = "hidden"; // Block page content scroll-leak
    }

    function dismissIdeaModal() {
        ideaDetailModal.classList.remove("modal-visible");
        document.body.style.overflow = ""; // Restore viewport scrolling
    }

    /**
     * 6. Live Interactive Event Listeners
     */
    ideasTabsRow.addEventListener("click", (e) => {
        const clickedTab = e.target.closest(".idea-tab-btn");
        if (!clickedTab) return;

        ideaTabButtons.forEach(btn => btn.classList.remove("active-idea-tab"));
        clickedTab.classList.add("active-idea-tab");

        const targetCategory = clickedTab.getAttribute("data-category");
        filterAndRender(targetCategory);

        // Update URL parameter string without triggering an active page refresh cycle
        const updatedPath = targetCategory === "all" ? window.location.pathname : `?room=${targetCategory}`;
        window.history.pushState({ path: updatedPath }, "", updatedPath);
    });

    // Close Modals Hooks
    ideaModalCloseBtn.addEventListener("click", dismissIdeaModal);
    ideaModalOverlay.addEventListener("click", dismissIdeaModal);
    window.addEventListener("keydown", (e) => { if (e.key === "Escape") dismissIdeaModal(); });

    // Initialize the route tracking runtime entry pipeline
    processIncomingRouteParameter();
});