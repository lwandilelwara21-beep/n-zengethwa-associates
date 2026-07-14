document.addEventListener("DOMContentLoaded", () => {
  const loader = document.querySelector(".loader");
  const menuToggle = document.querySelector(".menu-toggle");
  const siteNav = document.querySelector(".site-nav");
  const navLinks = document.querySelectorAll(".site-nav a");
  const revealItems = document.querySelectorAll(".reveal");
  const counters = document.querySelectorAll(".stat-number");
  const faqItems = document.querySelectorAll(".faq-item");
  const scrollTopBtn = document.querySelector(".scroll-top");
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  setTimeout(() => {
    loader?.classList.add("hidden");
  }, 900);

  menuToggle?.addEventListener("click", () => {
    const isOpen = siteNav?.classList.toggle("open");
    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      siteNav?.classList.remove("open");
      menuToggle?.classList.remove("active");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");

          if (entry.target.id) {
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
            });
          }

          if (entry.target.querySelector(".stat-number") && !entry.target.dataset.counted) {
            entry.target.dataset.counted = "true";
            animateCounters();
          }
        }
      });
    },
    { threshold: 0.2 }
  );

  revealItems.forEach((item) => observer.observe(item));

  function animateCounters() {
    counters.forEach((counter, index) => {
      const target = Number(counter.dataset.count || 0);
      const suffix = counter.dataset.suffix || "";
      const duration = 1400 + index * 150;
      const startTime = performance.now();

      const tick = (currentTime) => {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const currentValue = Math.floor(progress * target);
        counter.textContent = `${currentValue}${suffix}`;

        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          counter.textContent = `${target}${suffix}`;
        }
      };

      requestAnimationFrame(tick);
    });
  }

  faqItems.forEach((item) => {
    const button = item.querySelector(".faq-question");
    button?.addEventListener("click", () => {
      const isActive = item.classList.contains("active");
      faqItems.forEach((faq) => faq.classList.remove("active"));
      if (!isActive) {
        item.classList.add("active");
      }
    });
  });

  window.addEventListener("scroll", () => {
    scrollTopBtn?.classList.toggle("show", window.scrollY > 500);
  });

  scrollTopBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
