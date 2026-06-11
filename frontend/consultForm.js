document.addEventListener("DOMContentLoaded", () => {

    // 1. Element Selector Caching Engine
    const openConsultationBtn = document.getElementById("openConsultationBtn");
    const closeConsultationBtn = document.getElementById("closeConsultationBtn");
    const consultModalOverlay = document.getElementById("consultModalOverlay");
    const consultModalSystem = document.getElementById("consultModalSystem");
    const consultationForm = document.getElementById("consultationForm");
    const consultStatusMsg = document.getElementById("consultStatusMsg");

    // Form Required Field Handles Registry
    const inputName = document.getElementById("consultName");
    const inputPhone = document.getElementById("consultPhone");
    const inputCity = document.getElementById("consultCity");
    const inputService = document.getElementById("consultService");

    /**
     * 2. Modal Activation Management Routines
     */
    function launchFormPopup() {
        consultationForm.reset();
        clearNotificationBanner();
        
        consultModalSystem.classList.add("modal-active");
        document.body.style.overflow = "hidden"; // Freeze background layout view context leaks
    }

    function dismissFormPopup() {
        consultModalSystem.classList.remove("modal-active");
        document.body.style.overflow = ""; // Re-enable window layout view scrolling
    }

    function clearNotificationBanner() {
        consultStatusMsg.className = "consult-status-msg";
        consultStatusMsg.innerHTML = "";
        consultStatusMsg.style.display = "none";
    }

    /**
     * 3. Interactive Submission Data Pipeline & Validation Verification
     */
    function evaluateSubmission(event) {
        event.preventDefault(); // Stop native page reload loops
        clearNotificationBanner();

        // Standard string processing sweeps
        const nameText = inputName.value.trim();
        const phoneText = inputPhone.value.trim();
        const cityText = inputCity.value.trim();
        const selectedService = inputService.value;

        let detectedErrors = [];

        // Operational Check Requirements Checklist Validation Matrix
        if (!nameText) detectedErrors.push("Full Name string entry field is required.");
        if (!phoneText) detectedErrors.push("Phone Number field entry value is required.");
        if (!cityText) detectedErrors.push("City location verification parameter is required.");
        if (!selectedService) detectedErrors.push("Please prioritize a Service Type classification.");

        // Error Pipeline Execution Condition
        if (detectedErrors.length > 0) {
            consultStatusMsg.classList.add("msg-error");
            consultStatusMsg.innerHTML = detectedErrors.join("<br>");
            consultStatusMsg.style.display = "block";
            return;
        }

        // Success State Core Response Execution Routine
        consultStatusMsg.classList.add("msg-success");
        consultStatusMsg.textContent = "Your request has been submitted successfully!";
        consultStatusMsg.style.display = "block";
        
        consultationForm.reset();
        
        // Clean dismissal closure delay interval sequence
        setTimeout(() => {
            dismissFormPopup();
        }, 2200);
    }

    /**
     * 4. UI Interactive Subscriptions Hub
     */
    if (openConsultationBtn) {
        openConsultationBtn.addEventListener("click", (e) => {
            e.preventDefault(); 
            launchFormPopup(); 
        });
    }
    
    if (closeConsultationBtn) closeConsultationBtn.addEventListener("click", dismissFormPopup);
    if (consultModalOverlay) consultModalOverlay.addEventListener("click", dismissFormPopup);

    // Escape Key Dismissal Handler Hook
    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && consultModalSystem.classList.contains("modal-active")) {
            dismissFormPopup();
        }
    });

    consultationForm.addEventListener("submit", evaluateSubmission);

    /**
     * 3. Connected Submission Data Pipeline & Validation Verification
     */
    async function evaluateSubmission(event) {
        event.preventDefault(); // Stop native page reload loops
        clearNotificationBanner();

        // Standard string processing sweeps
        const nameText = inputName.value.trim();
        const phoneText = inputPhone.value.trim();
        const cityText = inputCity.value.trim();
        const selectedService = inputService.value;
        const messageText = document.getElementById("consultMessage").value.trim();
        const emailText = document.getElementById("consultEmail").value.trim();

        let detectedErrors = [];

        // Operational Check Requirements Checklist Validation Matrix
        if (!nameText) detectedErrors.push("Full Name string entry field is required.");
        if (!phoneText) detectedErrors.push("Phone Number field entry value is required.");
        if (!cityText) detectedErrors.push("City location verification parameter is required.");
        if (!selectedService) detectedErrors.push("Please prioritize a Service Type classification.");

        // Error Pipeline Execution Condition
        if (detectedErrors.length > 0) {
            consultStatusMsg.classList.add("msg-error");
            consultStatusMsg.innerHTML = detectedErrors.join("<br>");
            consultStatusMsg.style.display = "block";
            return;
        }

        // --- NEW: CONNECTED BACKEND TRANSMISSION ENGINE ---
        
        // Cache the submit button to show a visual loading state
        const submitBtn = consultationForm.querySelector(".consult-submit-btn");
        const originalBtnText = submitBtn.textContent;
        
        try {
            // Provide immediate interactive UX feedback
            submitBtn.textContent = "Sending Request...";
            submitBtn.style.opacity = "0.7";
            submitBtn.disabled = true;

            // Gather structural payload matching your Node.js key definitions
            const formData = {
                fullName: nameText,
                phone: phoneText,
                email: emailText,
                city: cityText,
                serviceType: selectedService,
                message: messageText
            };

            // Execute the fetch network stream
            const response = await fetch("http://localhost:5000/api/consultation", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();

            if (response.ok && result.success) {
                // Success State Core Response Execution Routine
                consultStatusMsg.classList.add("msg-success");
                consultStatusMsg.textContent = "Your request has been submitted successfully!";
                consultStatusMsg.style.display = "block";
                
                consultationForm.reset();
                
                // Clean dismissal closure delay interval sequence
                setTimeout(() => {
                    dismissFormPopup();
                }, 2500);
            } else {
                // Handle edge-case validation rejections passed from the backend
                throw new Error(result.message || "Failed to submit request.");
            }

        } catch (error) {
            console.error("Network Communication Error:", error);
            
            // Render user-friendly system processing error notification
            consultStatusMsg.classList.add("msg-error");
            consultStatusMsg.textContent = error.message || "Unable to reach server. Please check your connection and try again.";
            consultStatusMsg.style.display = "block";
        } finally {
            // Restore operational capabilities to the button
            submitBtn.textContent = originalBtnText;
            submitBtn.style.opacity = "";
            submitBtn.disabled = false;
        }
    }
});