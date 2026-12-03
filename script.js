/**
 * Portfolio interaction controller
 * Handles scroll-reveal animations and mobile navigation drawer state.
 */
document.addEventListener("DOMContentLoaded", () => {
    initScrollReveal();
    initMobileMenu();
});

function initScrollReveal() {
    const revealElements = document.querySelectorAll(".reveal");
    if (!revealElements.length) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
        revealElements.forEach((el) => el.classList.add("is-visible"));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            });
        },
        {
            threshold: 0.1,
            rootMargin: "0px 0px -30px 0px"
        }
    );

    revealElements.forEach((el) => observer.observe(el));
}

function initMobileMenu() {
    const menuButton = document.getElementById("menuButton");
    const menuIcon = document.getElementById("menuIcon");
    const navLinks = document.getElementById("navLinks");
    if (!menuButton || !menuIcon || !navLinks) return;

    const setMenuOpen = (isOpen) => {
        navLinks.classList.toggle("is-open", isOpen);
        menuIcon.classList.toggle("is-open", isOpen);
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
        document.body.style.overflow = isOpen ? "hidden" : "";
    };

    menuButton.addEventListener("click", () => {
        const currentlyOpen = navLinks.classList.contains("is-open");
        setMenuOpen(!currentlyOpen);
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            if (navLinks.classList.contains("is-open")) {
                setMenuOpen(false);
            }
        });
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && navLinks.classList.contains("is-open")) {
            setMenuOpen(false);
            menuButton.focus();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 900 && navLinks.classList.contains("is-open")) {
            setMenuOpen(false);
        }
    });
}
