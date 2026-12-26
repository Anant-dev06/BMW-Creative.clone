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



// Menu animation

const OpBtn = document.querySelector("#opBtn");
const clBtn = document.querySelector("#clBtn");
const navD = document.querySelector("#nav-d-h1");
const mnBox = document.querySelector(".menu-content");

OpBtn.addEventListener("click", () => {

    mnBox.style.transform = "translateY(0%)";

    OpBtn.style.display = "none";
    clBtn.style.display = "block";

    navD.style.display = "none";

});

clBtn.addEventListener("click", () => {

    mnBox.style.transform = "translateY(-100%)";

    OpBtn.style.display = "block";
    clBtn.style.display = "none";

    navD.style.display = "block";

});
