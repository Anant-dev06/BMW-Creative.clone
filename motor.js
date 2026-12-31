const imgs = document.querySelectorAll(".img-b");

imgs.forEach((img) => {
    const overlay = img.querySelector(".over-b");
    const border = img.querySelector(".bdr-b");
    const para = img.querySelector(".ov-para");

    // Initial state
    gsap.set(overlay, { height: "15dvh" });
    gsap.set(border, {
        backgroundColor: "rgb(95, 106, 106)",
        marginTop: "2dvh"
    });
    gsap.set(para, {
        opacity: 0,
        y: 15,
        height: 0
    });

    function showContent() {
        gsap.to(overlay, {
            height: "25dvh",
            duration: 0.8,
            ease: "power3.out",
        });

        gsap.to(border, {
            backgroundColor: "blue",
            marginTop: "3dvh",
            duration: 0.7,
            ease: "power2.out"
        });

        gsap.to(para, {
            opacity: 1,
            y: 0,
            height: "auto",
            duration: 0.8,
            ease: "power3.out"
        });

    }

    function hideContent() {
        gsap.to(overlay, {
            height: "15dvh",
            duration: 0.8,
            ease: "power3.inOut"
        });

        gsap.to(border, {
            backgroundColor: "rgb(95, 106, 106)",
            marginTop: "2dvh",
            duration: 0.7,
            ease: "power2.inOut"
        });

        gsap.to(para, {
            opacity: 0,
            y: 15,
            height: 0,
            duration: 0.5,
            ease: "power2.in"
        });
    }

    // Desktop hover
    if (window.matchMedia("(min-width: 701px)").matches) {
        img.addEventListener("mouseenter", showContent);
        img.addEventListener("mouseleave", hideContent);
    }

    // Mobile click
    else {
        let isActive = false;

        img.addEventListener("click", () => {
            isActive = !isActive;

            if (isActive) {
                showContent();
            } else {
                hideContent();
            }
        });
    }
});

const open = document.querySelector("#menu");
const close = document.querySelector("#menu-close");
const mbox = document.querySelector("#lnk-box");
const nvbk = document.querySelector("#nav-links");
const rn = document.querySelector("#right-nav");

open.addEventListener("click", () => {

    open.style.display = "none";
    close.style.display = "block";
    rn.style.borderTop = "4px solid black";

    // Show menu
    gsap.fromTo(mbox,
        {
            y: "-100%",
            opacity: 0
        },
        {
            y: "0%",
            opacity: 1,
            duration: 0.8,
            ease: "power2.out"
        }
    );
});

close.addEventListener("click", () => {

    rn.style.borderTop = "none";

    // Hide menu
    gsap.to(mbox, {
        y: "-100%",
        opacity: 0,
        duration: 0.8,
        ease: "power2.in",
        onComplete: () => {
            open.style.display = "block";
            close.style.display = "none";
        }
    });

});

const lenis = new Lenis({
    duration: 1.2,
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 2,
    infinite: false,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);