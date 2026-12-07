/* ==========================================================================
   S.G.H Kanishka Chandrananda (sldreamspot) - Interactive Portfolio Scripts
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic Footer Year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Mobile Navigation Toggle
  const mobileToggle = document.getElementById("mobile-toggle");
  const navLinks = document.getElementById("nav-links");
  const navItems = document.querySelectorAll(".nav-link");

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      mobileToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navItems.forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        mobileToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Active Navbar Section Highlight on Scroll
  const sections = document.querySelectorAll("section[id]");
  const updateActiveNav = () => {
    const scrollY = window.scrollY + 120;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");
      const link = document.querySelector(`.nav-link[href="#${id}"]`);
      if (link) {
        if (scrollY >= top && scrollY < top + height) {
          navItems.forEach((item) => item.classList.remove("active"));
          link.classList.add("active");
        }
      }
    });
  };
  window.addEventListener("scroll", updateActiveNav, { passive: true });

  // 4. Hero Dynamic Role Text Transition
  const roles = [
    "Web Developer",
    "ATS Resume & CV Designer",
    "PDF to Editable Word Specialist",
    "Information Systems & Operations Specialist"
  ];
  const roleEl = document.getElementById("dynamic-role");
  let roleIndex = 0;

  if (roleEl) {
    setInterval(() => {
      roleEl.classList.add("fade-out");
      setTimeout(() => {
        roleIndex = (roleIndex + 1) % roles.length;
        roleEl.textContent = roles[roleIndex];
        roleEl.classList.remove("fade-out");
      }, 350);
    }, 3200);
  }

  // 5. IntersectionObserver Scroll-Reveal Animations
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
  }

  // 6. Portfolio Category Filter Tabs
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      const filter = btn.getAttribute("data-filter");
      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        if (filter === "all" || filter === category) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // 7. Project Preview Modal Data & Controls
  const projectDetails = {
    "proj-1": {
      category: "Web Development",
      title: "Single-Page Portfolio & Landing Page",
      desc: "Designed and coded a modern, fast-loading responsive landing page tailored for freelancers, consultants, and personal brands.",
      features: [
        "100% responsive across mobile, tablet, and desktop viewports",
        "Lightweight vanilla HTML5, CSS3, and ES6+ JavaScript (zero heavy frameworks)",
        "Direct WhatsApp inquiry buttons and SEO-ready semantic markup",
        "Deployed free on GitHub Pages with custom domain support"
      ]
    },
    "proj-2": {
      category: "Web Development",
      title: "Operations & Fleet MIS Dashboard",
      desc: "Structured Management Information System interface designed to organize personnel records, vehicle readiness, and equipment logistics.",
      features: [
        "Clean tabular reporting with structured SQLite / MySQL schema",
        "Role-friendly data views for rapid daily operational decision-making",
        "Built with Python, SQL, HTML5, CSS3, and modular UI components"
      ]
    },
    "proj-3": {
      category: "CV & Resume Design",
      title: "Executive ATS-Compliant Tech Resume",
      desc: "Engineered a clean, single-column resume format structured specifically to score high on modern Applicant Tracking Systems.",
      features: [
        "Strategic keyword alignment for IT, Operations, and Management roles",
        "Clean hierarchy without parser-breaking tables or hidden text boxes",
        "Delivered in both editable MS Word (.DOCX) and print-ready PDF"
      ]
    },
    "proj-4": {
      category: "CV & Resume Design",
      title: "Modern Two-Tone Career CV + Cover Letter",
      desc: "A visually refined two-column executive CV paired with a matching cover letter template for direct recruiter submissions.",
      features: [
        "Balanced typography and subtle accent color hierarchy",
        "Easy-to-edit paragraph styles in Microsoft Word",
        "Includes matching Cover Letter and LinkedIn summary guidelines"
      ]
    },
    "proj-5": {
      category: "PDF to Word & Formatting",
      title: "Scanned Contract & Table PDF to Editable Word",
      desc: "Converted complex multi-page PDF documents containing nested tables, headers, and signatures into clean, editable Word files.",
      features: [
        "100% manual layout verification—no messy OCR text boxes",
        "Exact recreation of borders, bullet lists, margins, and fonts",
        "Ready for immediate editing in MS Word or Google Docs"
      ]
    },
    "proj-6": {
      category: "PDF to Word & Formatting",
      title: "Corporate Report & Fillable Form Formatting",
      desc: "Transformed raw draft reports into polished corporate publications with automated navigation and interactive fillable PDF fields.",
      features: [
        "Automated Table of Contents, page numbering, and section headers",
        "Consistent brand color palette and clean data tables",
        "Interactive text fields, checkboxes, and dropdowns for PDF forms"
      ]
    }
  };

  const modal = document.getElementById("project-modal");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalFeatures = document.getElementById("modal-features");
  const closeModalBtns = [
    document.getElementById("modal-close"),
    document.getElementById("modal-close-btn")
  ];

  const openModal = (id) => {
    const data = projectDetails[id];
    if (!data || !modal) return;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalFeatures.innerHTML = data.features.map((f) => `<li>${f}</li>`).join("");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".open-modal-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.getAttribute("data-project-id"));
    });
  });

  closeModalBtns.forEach((btn) => {
    if (btn) btn.addEventListener("click", closeModal);
  });

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("open")) {
      closeModal();
    }
  });

  // 8. One-Click Email Copy
  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("dreamspotstore@gmail.com");
        copyEmailBtn.textContent = "Copied!";
        setTimeout(() => {
          copyEmailBtn.textContent = "Copy";
        }, 2000);
      } catch {
        copyEmailBtn.textContent = "dreamspotstore@gmail.com";
      }
    });
  }

  // 9. Client-Side Contact Form Validation
  const contactForm = document.getElementById("contact-form");
  const feedbackEl = document.getElementById("form-feedback");

  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      let isValid = true;

      const nameInput = document.getElementById("name");
      const emailInput = document.getElementById("email");
      const serviceInput = document.getElementById("service");
      const messageInput = document.getElementById("message");

      const errName = document.getElementById("error-name");
      const errEmail = document.getElementById("error-email");
      const errService = document.getElementById("error-service");
      const errMessage = document.getElementById("error-message");

      errName.textContent = "";
      errEmail.textContent = "";
      errService.textContent = "";
      errMessage.textContent = "";
      feedbackEl.className = "form-feedback";
      feedbackEl.textContent = "";

      if (nameInput.value.trim().length < 2) {
        errName.textContent = "Please enter your full name.";
        isValid = false;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailInput.value.trim())) {
        errEmail.textContent = "Please enter a valid email address.";
        isValid = false;
      }

      if (!serviceInput.value) {
        errService.textContent = "Please select a service.";
        isValid = false;
      }

      if (messageInput.value.trim().length < 10) {
        errMessage.textContent = "Please provide at least 10 characters describing your project.";
        isValid = false;
      }

      if (!isValid) return;

      const actionUrl = contactForm.getAttribute("action") || "";
      if (actionUrl.includes("YOUR_FORM_ID")) {
        // Fallback helpful message when Formspree placeholder ID has not been replaced yet
        feedbackEl.classList.add("success");
        feedbackEl.innerHTML =
          'Thank you, <strong>' +
          nameInput.value.trim() +
          '</strong>! Your inquiry is validated. For instant reply, click <a href="https://wa.me/94772567447?text=' +
          encodeURIComponent(
            `Hello Kanishka, my name is ${nameInput.value.trim()} (${emailInput.value.trim()}). Service: ${serviceInput.value}. Details: ${messageInput.value.trim()}`
          ) +
          '" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;color:#22d3ee;">here to send via WhatsApp</a>.';
        contactForm.reset();
        return;
      }

      try {
        const formData = new FormData(contactForm);
        const response = await fetch(actionUrl, {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" }
        });

        if (response.ok) {
          feedbackEl.classList.add("success");
          feedbackEl.textContent = "Thank you! Your inquiry has been sent successfully. I will reply shortly.";
          contactForm.reset();
        } else {
          throw new Error("Form submission failed");
        }
      } catch {
        feedbackEl.classList.add("error");
        feedbackEl.textContent =
          "Could not send via form endpoint. Please email dreamspotstore@gmail.com or message +94 77 256 7447 on WhatsApp.";
      }
    });
  }
});
