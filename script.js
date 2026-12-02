// =================================
// 1. DARK MODE
// =================================

const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function () {
    const isDark =
        document.documentElement.getAttribute("data-theme") === "dark";

    if (isDark) {
        document.documentElement.removeAttribute("data-theme");

        themeButton.textContent = "☾ Dark mode";
        themeButton.setAttribute("aria-pressed", "false");
        themeButton.setAttribute("aria-label", "Dark mode асаах");
    } else {
        document.documentElement.setAttribute("data-theme", "dark");

        themeButton.textContent = "☀ Light mode";
        themeButton.setAttribute("aria-pressed", "true");
        themeButton.setAttribute("aria-label", "Light mode асаах");
    }
});


// =================================
// 2. FLIP CARDS
// =================================

const galleryCards = document.querySelectorAll(".gallery-card");

galleryCards.forEach(function (card) {
    const flipButtons = card.querySelectorAll(".flip-button");

    flipButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const isFlipped = card.classList.toggle("is-flipped");

            flipButtons.forEach(function (flipButton) {
                flipButton.setAttribute(
                    "aria-pressed",
                    String(isFlipped)
                );
            });
        });
    });
});