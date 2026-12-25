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

let menuBtn = document.querySelector("#clBtn");
let mnContent = document.querySelector(".menu-content");
menuBtn.addEventListener("Click", () => {
    mnContent.style.display= "none";
})