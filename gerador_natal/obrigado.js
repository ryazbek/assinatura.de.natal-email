document.addEventListener("DOMContentLoaded", function () {
    const howToContainer = document.getElementById("howToContainer");
    const toggleButton = document.getElementById("toggleHowTo");

    toggleButton.addEventListener("click", function () {
        const aberto = howToContainer.style.display === "block";
        howToContainer.style.display = aberto ? "none" : "block";
        toggleButton.textContent = aberto ? "Como adicionar ao Outlook?" : "Ocultar passo a passo";
    });
});
