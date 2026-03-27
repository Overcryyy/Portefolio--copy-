document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll(".section");
  
    const reveal = () => {
      sections.forEach((section) => {
        const top = section.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
          section.classList.add("visible");
        }
      });
    };
  
    window.addEventListener("scroll", reveal);
    reveal();
  
    const carousels = document.querySelectorAll(".carousel");
  
    carousels.forEach((carousel) => {
      const track = carousel.querySelector(".carousel-track");
      const slides = Array.from(track.children);
      const nextButton = carousel.querySelector(".carousel-button.next");
      const prevButton = carousel.querySelector(".carousel-button.prev");
      const indicators = Array.from(carousel.querySelectorAll(".carousel-indicator"));
  
      let currentIndex = 0;
  
      const updateCarousel = () => {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
  
        indicators.forEach((indicator, index) => {
          indicator.classList.toggle("active", index === currentIndex);
        });
  
        if (prevButton) {
          prevButton.disabled = currentIndex === 0;
          prevButton.style.opacity = currentIndex === 0 ? "0.6" : "1";
        }
  
        if (nextButton) {
          nextButton.disabled = currentIndex === slides.length - 1;
          nextButton.style.opacity = currentIndex === slides.length - 1 ? "0.6" : "1";
        }
      };
  
      if (nextButton) {
        nextButton.addEventListener("click", () => {
          if (currentIndex < slides.length - 1) {
            currentIndex++;
            updateCarousel();
          }
        });
      }
  
      if (prevButton) {
        prevButton.addEventListener("click", () => {
          if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
          }
        });
      }
  
      indicators.forEach((indicator, index) => {
        indicator.addEventListener("click", () => {
          currentIndex = index;
          updateCarousel();
        });
      });
  
      updateCarousel();
    });
  });