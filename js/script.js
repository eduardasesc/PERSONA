
document.addEventListener("DOMContentLoaded", () => {

  const searchInput = document.querySelector("#searchInput");
  const categoryFilter = document.querySelector("#categoryFilter");
  const eventCards = document.querySelectorAll(".event-card");
  const emptyState = document.querySelector("#emptyState");

  function filterEvents() {
    const searchTerm = searchInput
      ? searchInput.value.toLowerCase().trim()
      : "";

    const selectedCategory = categoryFilter
      ? categoryFilter.value
      : "todos";

    let visibleEvents = 0;

    eventCards.forEach(card => {
      const cardText = card.textContent.toLowerCase();
      const cardCategory = card.dataset.category;

      const matchesSearch = cardText.includes(searchTerm);

      const matchesCategory =
        selectedCategory === "todos" ||
        cardCategory === selectedCategory;

      const shouldShow = matchesSearch && matchesCategory;

      card.hidden = !shouldShow;

      if (shouldShow) {
        visibleEvents++;
      }
    });

    if (emptyState) {
      emptyState.hidden = visibleEvents !== 0;
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", filterEvents);
  }

  if (categoryFilter) {
    categoryFilter.addEventListener("change", filterEvents);
  }

  filterEvents();

  const animatedElements = document.querySelectorAll(
    ".event-card, .section-heading, .about-section"
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, observerInstance) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observerInstance.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12
      }
    );

    animatedElements.forEach(element => {
      element.classList.add("reveal");
      observer.observe(element);
    });
  } else {
    animatedElements.forEach(element => {
      element.classList.add("visible");
    });
  }

  const footerYear = document.querySelector(".footer-year");

  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }


  const internalLinks = document.querySelectorAll(
    'a[href^="#"]'
  );

  internalLinks.forEach(link => {
    link.addEventListener("click", event => {
      const targetId = link.getAttribute("href");

      if (targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

});
