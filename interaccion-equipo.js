

function cambiarImagen(elemento) {
    // cambiar la foto por la de Elena
    elemento.src = "Imagenes/Elena.jpg";

  
    document.getElementById("tituloGaleria").innerText = "Mg. Elena Rozas Prado";
    document.getElementById("descripcionGaleria").innerText = "Especialista en la integración de sistemas contables digitales masivos y la transición operativa hacia el sistema SIRE de SUNAT.";
}

function restablecerImagen(elemento) {
    // regresar la foto a la de Carlos
    elemento.src = "Imagenes/Carlos.jpg";

    
    document.getElementById("tituloGaleria").innerText = "Dr. Carlos Altamira M.";
    document.getElementById("descripcionGaleria").innerText = "Especialista en planeamiento fiscal estratégico y auditorías definitivas con más de 15 años de trayectoria en la región Cusco.";
}