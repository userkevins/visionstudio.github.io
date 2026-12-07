function cislo(copyText, event) {

    navigator.clipboard.writeText(copyText);

    const popup = document.createElement('div');
    popup.className = 'popup';
    popup.textContent = 'Zkopírováno do schránky';

    const rect = event.target.getBoundingClientRect();

    popup.style.left = rect.left + rect.width / 2 + 'px';
    popup.style.top = rect.top - 10 + 'px';

    document.body.appendChild(popup);

    setTimeout(() => {
        popup.remove();
    }, 1000);
    }

function openFullscreen(image) {
    const overlay = document.getElementById("fullscreenOverlay");
    const fullscreenImage = document.getElementById("fullscreenImage");

    fullscreenImage.src = image.src;
    overlay.style.display = "flex";
}

function closeFullscreen() {
    const overlay = document.getElementById("fullscreenOverlay");
    overlay.style.display = "none";
}

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeFullscreen();
    }
});