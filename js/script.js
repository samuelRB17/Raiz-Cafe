// Funcionalidad adicional para el manual de marca Raíz
document.addEventListener("DOMContentLoaded", function() {
    console.log("Manual de Marca Raíz cargado correctamente.");
    
    // Smooth scrolling para los enlaces del navbar si es necesario ajustar más allá de Bootstrap
    document.querySelectorAll('a.nav-link').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70, // Ajuste para el navbar fijo
                    behavior: 'smooth'
                });
            }
        });
    });
});
