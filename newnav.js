document.addEventListener("DOMContentLoaded", () => {
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const navMenu = document.getElementById("navMenu");
  const navOverlay = document.getElementById("navOverlay");
  const dropdownItems = document.querySelectorAll(".has-dropdown");

  const openOrderModalBtn = document.getElementById("openOrderModal");
  const closeOrderModalBtn = document.getElementById("closeOrderModal");
  const orderModal = document.getElementById("orderModal");
  const orderForm = document.getElementById("orderForm");
  const formFeedback = document.getElementById("formFeedback");

  // Mobile Menu Drawer Handlers
  function openMobileMenu() {
    navMenu.classList.add("is-open");
    hamburgerBtn.classList.add("is-active");
    navOverlay.classList.add("is-visible");
    hamburgerBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeMobileMenu() {
    navMenu.classList.remove("is-open");
    hamburgerBtn.classList.remove("is-active");
    navOverlay.classList.remove("is-visible");
    hamburgerBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  hamburgerBtn.addEventListener("click", () => {
    const isOpen = navMenu.classList.contains("is-open");
    if (isOpen) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });

  navOverlay.addEventListener("click", closeMobileMenu);

  // Dropdown Toggle (Supports Desktop Click/Keyboard & Mobile Accordion)
  dropdownItems.forEach((item) => {
    const toggleBtn = item.querySelector(".dropdown-toggle");

    toggleBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      const willOpen = !item.classList.contains("active");

      // Close all other dropdowns first
      dropdownItems.forEach((otherItem) => {
        otherItem.classList.remove("active");
        const otherBtn = otherItem.querySelector(".dropdown-toggle");
        if (otherBtn) {
          otherBtn.setAttribute("aria-expanded", "false");
        }
      });

      if (willOpen) {
        item.classList.add("active");
        toggleBtn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Close open dropdowns when clicking anywhere outside
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".has-dropdown")) {
      dropdownItems.forEach((item) => {
        item.classList.remove("active");
        const toggleBtn = item.querySelector(".dropdown-toggle");
        if (toggleBtn) {
          toggleBtn.setAttribute("aria-expanded", "false");
        }
      });
    }
  });

  // Close mobile drawer when any navigation link is clicked
  document.querySelectorAll(".nav-menu a").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth < 1120) {
        closeMobileMenu();
      }
    });
  });

  // Reset mobile drawer on desktop resize
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1120 && navMenu.classList.contains("is-open")) {
      closeMobileMenu();
    }
  });

  // Order Now / Request a Quote Modal Handlers
  function openModal() {
    closeMobileMenu();
    orderModal.classList.add("is-open");
    orderModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    orderModal.classList.remove("is-open");
    orderModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    formFeedback.textContent = "";
  }

  openOrderModalBtn.addEventListener("click", openModal);
  closeOrderModalBtn.addEventListener("click", closeModal);

  orderModal.addEventListener("click", (event) => {
    if (event.target === orderModal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (orderModal.classList.contains("is-open")) {
        closeModal();
      }
      if (navMenu.classList.contains("is-open")) {
        closeMobileMenu();
      }
    }
  });

  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formFeedback.textContent = "Thank you! Your order/quote request has been received.";
    setTimeout(() => {
      orderForm.reset();
      closeModal();
    }, 1600);
  });
});