document.addEventListener("DOMContentLoaded", () => {
  // --- Elements ---
  const filterBtns = document.querySelectorAll(".filter-btn");
  const galleryItems = document.querySelectorAll(".gallery-item");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.querySelector(".lightbox-img");
  const closeBtn = document.querySelector(".close-btn");
  const prevBtn = document.querySelector(".prev-btn");
  const nextBtn = document.querySelector(".next-btn");

  // State to track currently visible images for navigation
  let visibleItems = Array.from(galleryItems);
  let currentIndex = 0;

  // --- Filtering Functionality ---
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Update active button styles
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filterValue = btn.getAttribute("data-filter");

      visibleItems = []; // Reset visible list

      galleryItems.forEach((item) => {
        const itemCategory = item.getAttribute("data-cat");

        if (filterValue === "all" || filterValue === itemCategory) {
          item.style.display = "block";
          // Add animation for re-appearing items
          item.animate([{ opacity: 0 }, { opacity: 1 }], {
            duration: 300,
            fill: "forwards",
          });
          visibleItems.push(item); // Update list of currently showing items
        } else {
          item.style.display = "none";
        }
      });
    });
  });

  // --- Lightbox Functionality ---

  // Function to open lightbox
  function openLightbox(index) {
    currentIndex = index;
    const fullImgUrl = visibleItems[currentIndex].getAttribute("data-full");
    lightboxImg.src = fullImgUrl;
    lightbox.classList.add("show");
  }

  // Function to close lightbox
  function closeLightbox() {
    lightbox.classList.remove("show");
    setTimeout(() => {
      lightboxImg.src = "";
    }, 300); // Clear src after fade out
  }

  // Function to show next image
  function showNext() {
    currentIndex++;
    if (currentIndex >= visibleItems.length) {
      currentIndex = 0; // Loop back to start
    }
    openLightbox(currentIndex);
  }

  // Function to show previous image
  function showPrev() {
    currentIndex--;
    if (currentIndex < 0) {
      currentIndex = visibleItems.length - 1; // Loop to end
    }
    openLightbox(currentIndex);
  }

  // --- Event Listeners ---

  // Add click event to visible gallery items to open lightbox
  // We use event delegation on the container because items might be hidden/shown
  document.querySelector(".gallery-grid").addEventListener("click", (e) => {
    const clickedItem = e.target.closest(".gallery-item");
    // Only proceed if a gallery item was clicked and it's currently visible
    if (clickedItem && visibleItems.includes(clickedItem)) {
      const indexInVisible = visibleItems.indexOf(clickedItem);
      openLightbox(indexInVisible);
    }
  });

  // Close controls
  closeBtn.addEventListener("click", closeLightbox);
  // Close if clicking outside the image area
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Navigation controls
  nextBtn.addEventListener("click", (e) => {
    e.stopPropagation(); // Prevent triggering the background close click
    showNext();
  });
  prevBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    showPrev();
  });

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("show")) return; // Only if lightbox is open

    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") showNext();
    if (e.key === "ArrowLeft") showPrev();
  });
});
