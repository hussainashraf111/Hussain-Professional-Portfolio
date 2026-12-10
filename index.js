 const spotlight = document.querySelector(".cursor-spotlight");

document.addEventListener("mousemove", (e) => {
    spotlight.style.setProperty("--x", e.clientX + "px");
    spotlight.style.setProperty("--y", e.clientY + "px");
});
if (window.innerWidth > 768) {
    document.addEventListener("mousemove", (e) => {
        spotlight.style.setProperty("--x", e.clientX + "px");
        spotlight.style.setProperty("--y", e.clientY + "px");
    });
}

const sections = document.querySelectorAll(
    "#about, #skills, #projects, #contact"
);

const navLinks = document.querySelectorAll(".nav-con a");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navLinks.forEach(link => {
                link.classList.remove("active");
            });

            const activeLink = document.querySelector(
                `.nav-con a[href="#${entry.target.id}"]`
            );

            if (activeLink) {
                activeLink.classList.add("active");
            }

        }

    });

}, {
    threshold: 0.3
});

sections.forEach(section => {
    observer.observe(section);
});





const trigger = document.getElementById("podTrigger");
const overlay = document.getElementById("contactOverlay");
const closeBtn = document.getElementById("closeContact");
const section = document.getElementById("contact");

let isOpening = false;
let previousBodyOverflow = "";


/* Pod tilts toward the mouse in 3D */
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {

    section.addEventListener("mousemove", (e) => {

        if (isOpening) return;

        const rect = trigger.getBoundingClientRect();

        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;

        const x = Math.max(-1, Math.min(1,
            (e.clientX - cx) / (window.innerWidth / 2)
        ));

        const y = Math.max(-1, Math.min(1,
            (e.clientY - cy) / (window.innerHeight / 2)
        ));

        section.style.setProperty("--rx", (x * 30) + "deg");
        section.style.setProperty("--ry", (-y * 15) + "deg");

    });

    section.addEventListener("mouseleave", () => {

        section.style.setProperty("--rx", "0deg");
        section.style.setProperty("--ry", "0deg");

    });

}


trigger.addEventListener("click", () => {

    if (isOpening) return;

    isOpening = true;

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

   function openContact() {
    overlay.classList.add("active");
    overlay.setAttribute("aria-hidden", "false");
previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
    section.classList.remove("teleport");
    isOpening = false;
}


    if (reduceMotion) {
        openContact();
        return;
    }

  const podTilt = section.querySelector(".pod-tilt");

let animationFinished = false; 
let animationFallback = null;

function finishAnimation(e) {
    if (e && e.animationName !== "timeJump") return;
    if (animationFinished) return;

    animationFinished = true;

    podTilt.removeEventListener("animationend", finishAnimation);
    podTilt.removeEventListener("animationcancel", finishAnimation);

  if (animationFallback !== null) {
    clearTimeout(animationFallback);
}
    openContact();
}

podTilt.addEventListener("animationend", finishAnimation);
podTilt.addEventListener("animationcancel", finishAnimation);

section.classList.add("teleport");

// Backup: agar animation event fire na ho toh bhi contact panel khul jayega.
animationFallback = setTimeout(() => {
    finishAnimation();
}, 1500);


});

function closeContact() {
    overlay.classList.remove("active");
    overlay.setAttribute("aria-hidden", "true");

 document.body.style.overflow = previousBodyOverflow;
    trigger.focus();
}

closeBtn.addEventListener("click", closeContact);

overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
        closeContact();
    }
});





const focusableElements = `
    a[href],
    button:not([disabled]),
    input:not([disabled]),
    textarea:not([disabled]),
    select:not([disabled]),
    [tabindex]:not([tabindex="-1"])
`;

document.addEventListener("keydown", (e) => {

    if (!overlay.classList.contains("active")) return;

    if (e.key === "Escape") {
        closeContact();
        return;
    }

    if (e.key !== "Tab") return;

    const elements = [...overlay.querySelectorAll(focusableElements)]
        .filter(el => el.getClientRects().length > 0);

    if (!elements.length) return;

    const first = elements[0];
    const last = elements[elements.length - 1];

    if (!overlay.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
    }

    else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
    }

    else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
    }

});

