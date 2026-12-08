
// Accessible mobile navigation

const menuToggle = document.querySelector("button.hamburger");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    // Open and close the navigation menu

    menuToggle.addEventListener("click", () => {

        const isExpanded =
            menuToggle.getAttribute("aria-expanded") === "true";

        menuToggle.setAttribute(
            "aria-expanded",
            String(!isExpanded)
        );

        navLinks.classList.toggle("active", !isExpanded);

    });

    // Allow keyboard users to close the menu with Escape

    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" &&
            menuToggle.getAttribute("aria-expanded") === "true"
        ) {

            menuToggle.setAttribute("aria-expanded", "false");

            navLinks.classList.remove("active");

            menuToggle.focus();

        }

    });

    // Reset the mobile menu when switching to desktop

    const desktopView = window.matchMedia("(min-width: 769px)");

    desktopView.addEventListener("change", (event) => {

        if (event.matches) {

            menuToggle.setAttribute("aria-expanded", "false");

            navLinks.classList.remove("active");

        }

    });

}

// Move keyboard focus directly to the main content
// when the skip navigation link is activated

const skipLink = document.querySelector(".skip-link");
const mainContent = document.querySelector("#main-content");

if (skipLink && mainContent) {

    skipLink.addEventListener("click", () => {

        mainContent.focus();

    });

}