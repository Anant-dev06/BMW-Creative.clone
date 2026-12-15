// Register GSAP plugin
gsap.registerPlugin(ScrollTrigger);

// Initialize Lenis
const lenis = new Lenis({
    duration: 1.2,
    smoothWheel: true,
});

// Sync Lenis with ScrollTrigger
lenis.on("scroll", ScrollTrigger.update);

// Animation loop
gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});

// Disable GSAP lag smoothing
gsap.ticker.lagSmoothing(0);

document.querySelectorAll('a[href="#section2"]').forEach((link) => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        lenis.scrollTo("#section2");
    });
});



//LOADER 
const main = document.querySelector("#main");
const loader = document.querySelector("#loader");
const video = document.querySelector("#loader-video");

function unlockScroll() {
    lenis.start();
    document.body.style.overflow = "";
}

function hideLoader() {
    if (!loader) {
        if (main) main.style.opacity = "1";
        unlockScroll();
        return;
    }

    gsap.to(loader, {
        opacity: 0,
        duration: 1,
        onComplete() {
            loader.remove();

            if (main) main.style.opacity = "1";

            unlockScroll();
        }
    });
}

if (!sessionStorage.getItem("loaderShown") && loader) {
    lenis.stop();
    document.body.style.overflow = "hidden";

    if (video) video.playbackRate = 2;

    window.addEventListener("load", () => {
        sessionStorage.setItem("loaderShown", "true");
        setTimeout(hideLoader, 2500);
    }, { once: true });
} else {
    loader?.remove();

    if (main) main.style.opacity = "1";

    unlockScroll();
}


// crosoul

document.querySelectorAll("#mainCard").forEach((mainCard) => {
    const section = mainCard.closest(".card-section") || mainCard.parentElement;

    const prevBtn = section.querySelector("#prevBtn");
    const nextBtn = section.querySelector("#nextBtn");

    if (!prevBtn || !nextBtn) return;

    function getCardStep() {
        const card = mainCard.querySelector(".s-card");
        if (!card) return 0;

        const gap = parseFloat(getComputedStyle(mainCard).columnGap) || 0;

        return card.getBoundingClientRect().width + gap;
    }

    function updateButtons() {
        const maxScroll = mainCard.scrollWidth - mainCard.clientWidth;

        prevBtn.disabled = mainCard.scrollLeft <= 2;
        nextBtn.disabled = mainCard.scrollLeft >= maxScroll - 2;
    }

    prevBtn.addEventListener("click", () => {
        mainCard.scrollBy({
            left: -getCardStep(),
            behavior: "smooth"
        });
    });

    nextBtn.addEventListener("click", () => {
        mainCard.scrollBy({
            left: getCardStep(),
            behavior: "smooth"
        });
    });

    mainCard.addEventListener("scroll", updateButtons);
    window.addEventListener("resize", updateButtons);

    updateButtons();
});



// Time line animation and effect
const timelineItems = document.querySelectorAll(".f-time");
timelineItems.forEach(item => {

    const button = item.querySelector(".f-box");

    const content = item.querySelector(".f-item");

    const downArrow = item.querySelector(".ri-arrow-down-line");
    const upArrow = item.querySelector(".ri-arrow-up-long-line");


    // Initial state
    gsap.set(content, {
        height: 0,
        opacity: 0,
        overflow: "hidden",
        display: "none"
    });

    upArrow.style.display = "none";


    button.addEventListener("click", () => {

        const isOpen = content.style.display === "block";


        if (!isOpen) {

            // OPEN CONTENT
            content.style.display = "block";

            gsap.fromTo(content,
                {
                    height: 0,
                    opacity: 0
                },
                {
                    height: "100dvh",
                    opacity: 1,
                    duration: 0.8,
                    ease: "power2.out"
                }
            );


            // DOWN → UP
            downArrow.style.display = "none";
            upArrow.style.display = "block";


        } else {

            // CLOSE CONTENT
            gsap.to(content, {
                height: 0,
                opacity: 0,
                duration: 0.8,
                ease: "power2.inOut",

                onComplete: () => {
                    content.style.display = "none";
                }
            });


            // UP → DOWN
            upArrow.style.display = "none";
            downArrow.style.display = "block";

        }

    });

});



//menu animation part

const menuBtn = document.getElementById("menu-btn");
const menuClose = document.getElementById("menu-close");
const menuBox = document.getElementById("menu-box");
const menuLinks = document.querySelectorAll("#menu-item a");

function openMenu() {
    menuBox.classList.add("active");
    menuBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
}

function closeMenu() {
    menuBox.classList.remove("active");
    menuBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
}

menuBtn.addEventListener("click", openMenu);
menuClose.addEventListener("click", closeMenu);

menuLinks.forEach(link => {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeMenu();
    }
});





const footer = document.querySelector("#bmw-footer");

const footerLeft = document.querySelector(".footer-left");
const footerRight = document.querySelector(".footer-right");

// Reveal footer content when it enters viewport
const footerObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            footerLeft.classList.add("show");
            footerRight.classList.add("show");

            footerObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

footerObserver.observe(footer);


// Automatically update copyright year
document.querySelector("#footer-year").textContent =
    new Date().getFullYear();


// Back to top
document.querySelector("#back-to-top").addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
