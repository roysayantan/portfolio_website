// Select the navigation menu and its button from the HTML.
const menu = document.getElementById("menu");
const menuButton = document.getElementById("menu-button");

// Open or close the mobile menu when the button is clicked.
menuButton.addEventListener("click", function () {
    menu.classList.toggle("open");

    // Check if the menu is open and update the button.
    const isOpen = menu.classList.contains("open");
    menuButton.setAttribute("aria-expanded", isOpen);

    if (isOpen) {
        menuButton.textContent = "Close";
    } else {
        menuButton.textContent = "Menu";
    }
});

// Close the mobile menu after a navigation link is clicked.
function closeMenu() {
    menu.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "Menu";
}
