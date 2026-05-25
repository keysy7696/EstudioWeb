

document.addEventListener("DOMContentLoaded", function() {
    var whatsappIcon = document.getElementById("whatsapp-icon");

    if (whatsappIcon) {
        // Registra el cursor pointer al pasar por encima
        whatsappIcon.addEventListener("mouseover", function() {
            this.style.cursor = "pointer";
        });
    }
});