(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = document.querySelectorAll(".editorial-section, .page-cta, .project-feature, .creative-slot, .evidence-grid article");
  if (!reduced && window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    revealItems.forEach((el) => {
      gsap.fromTo(el, { y: 28, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: .8, ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true }
      });
    });
    const stages = document.querySelector(".stage-list");
    const progress = document.querySelector(".stage-progress i");
    if (stages && progress) {
      gsap.to(progress, { scaleX: 1, ease: "none", scrollTrigger: {
        trigger: stages, start: "top 75%", end: "bottom 70%", scrub: true
      }});
      document.querySelectorAll(".stage-item").forEach(item => {
        ScrollTrigger.create({ trigger: item, start: "top 65%", end: "bottom 40%",
          onEnter: () => item.classList.add("is-active"),
          onEnterBack: () => item.classList.add("is-active"),
          onLeave: () => item.classList.remove("is-active"),
          onLeaveBack: () => item.classList.remove("is-active")
        });
      });
    }
  } else {
    revealItems.forEach(el => el.classList.add("is-visible"));
  }


  // Digitora project inquiry form: submit directly to Supabase.
  const form = document.querySelector("#project-form");
  if (form) {
    const params = new URLSearchParams(location.search);
    const packageName = params.get("package");
    const service = params.get("service");
    if (packageName) {
      const field = form.querySelector('[name="Project description"]');
      if (field) field.value = `I'm interested in the ${packageName.replaceAll("-", " ")} package.\n\n`;
    }
    if (service) {
      const select = form.querySelector('[name="Service"]');
      const map = { brand: "Brand & Identity", creative: "Creative & CGI", automation: "AI & Automation" };
      if (select && map[service]) select.value = map[service];
    }
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const status = document.querySelector("#form-status");
      const submitButton = document.querySelector("#form-submit");
      const config = window.DIGITORA_SUPABASE_CONFIG;
      if (!config?.url || !config?.publishableKey) {
        if (status) status.textContent = "The enquiry form is temporarily unavailable. Please email contact@digitoraag.com.";
        console.error("Missing Digitora Supabase configuration.");
        return;
      }
      const formData = new FormData(form);
      const lead = {
        full_name: String(formData.get("Full name") || "").trim(),
        email: String(formData.get("Email") || "").trim(),
        business: String(formData.get("Business") || "").trim() || null,
        service: String(formData.get("Service") || "").trim() || null,
        budget: String(formData.get("Budget") || "").trim() || null,
        timeline: String(formData.get("Timeline") || "").trim() || null,
        project_description: String(formData.get("Project description") || "").trim(),
        additional_information: String(formData.get("Additional information") || "").trim() || null
      };
      if (submitButton) { submitButton.disabled = true; submitButton.textContent = "SUBMITTING..."; }
      if (status) status.textContent = "Sending your enquiry...";
      try {
        const response = await fetch(`${config.url}/rest/v1/leads`, {
          method: "POST",
          headers: { "Content-Type": "application/json", "apikey": config.publishableKey, "Prefer": "return=minimal" },
          body: JSON.stringify(lead)
        });
        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`Supabase returned ${response.status}: ${errorText}`);
        }
        form.reset();
        if (status) status.textContent = "Thank you. Your enquiry has been received. Our team will contact you soon.";
      } catch (error) {
        console.error("Digitora enquiry submission failed:", error);
        if (status) status.textContent = "We couldn't submit your enquiry. Please try again or email contact@digitoraag.com.";
      } finally {
        if (submitButton) { submitButton.disabled = false; submitButton.textContent = "SUBMIT PROJECT ENQUIRY ↗"; }
      }
    });
  }

})();
