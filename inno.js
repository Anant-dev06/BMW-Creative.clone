


// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15
  }
);

revealElements.forEach((element) => {
  observer.observe(element);
});



// LANGUAGE DROPDOWN

const languageBtn = document.getElementById("languageBtn");
const languageMenu = document.getElementById("languageMenu");
const selectedLanguage = document.getElementById("selectedLanguage");

languageBtn.addEventListener("click", () => {
    languageMenu.classList.toggle("show");
});

// CHANGE LANGUAGE LABEL

const languageOptions = document.querySelectorAll("[data-lang]");

languageOptions.forEach((option) => {
    option.addEventListener("click", () => {
        selectedLanguage.textContent = option.dataset.lang;
        languageMenu.classList.remove("show");
    });
});

// CLOSE DROPDOWN WHEN CLICKING OUTSIDE

document.addEventListener("click", (event) => {
    if (!event.target.closest(".language-wrapper")) {
        languageMenu.classList.remove("show");
    }
});

// LIGHT / DARK THEME

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
});


const backToTop = document.getElementById("backToTop");

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

