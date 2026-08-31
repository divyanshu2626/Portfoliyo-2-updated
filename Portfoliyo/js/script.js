/* =========================================================
   DIVYANSHU PORTFOLIO
   Theme Switcher
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const themeToggle = document.getElementById("theme-toggle");
    const themeToggleText =
        document.querySelector(".theme-toggle-text");
    const themeIcon =
        document.querySelector(".theme-icon");

    /* ---------------------------------------------
       Check saved theme
       --------------------------------------------- */

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        enableDarkMode();
    } else {
        enableLightMode();
    }


    /* ---------------------------------------------
       Theme Toggle
       --------------------------------------------- */

    if (themeToggle) {

        themeToggle.addEventListener("click", () => {

            const currentTheme =
                document.documentElement.getAttribute(
                    "data-theme"
                );

            if (currentTheme === "dark") {
                enableLightMode();
            } else {
                enableDarkMode();
            }

        });

    }


    /* ---------------------------------------------
       Enable Dark Mode
       --------------------------------------------- */

    function enableDarkMode() {

        document.documentElement.setAttribute(
            "data-theme",
            "dark"
        );

        localStorage.setItem(
            "theme",
            "dark"
        );

        updateThemeButton(true);
    }


    /* ---------------------------------------------
       Enable Light Mode
       --------------------------------------------- */

    function enableLightMode() {

        document.documentElement.setAttribute(
            "data-theme",
            "light"
        );

        localStorage.setItem(
            "theme",
            "light"
        );

        updateThemeButton(false);
    }


    /* ---------------------------------------------
       Update Button
       --------------------------------------------- */

    function updateThemeButton(isDarkMode) {

        if (!themeToggle) {
            return;
        }

        themeToggle.setAttribute(
            "aria-pressed",
            isDarkMode ? "true" : "false"
        );


        if (isDarkMode) {

            themeToggle.setAttribute(
                "aria-label",
                "Switch to light mode"
            );

            if (themeToggleText) {
                themeToggleText.textContent =
                    "Light Mode";
            }

            if (themeIcon) {
                themeIcon.textContent = "☀";
            }

        } else {

            themeToggle.setAttribute(
                "aria-label",
                "Switch to dark mode"
            );

            if (themeToggleText) {
                themeToggleText.textContent =
                    "Dark Mode";
            }

            if (themeIcon) {
                themeIcon.textContent = "◐";
            }

        }

    }

});