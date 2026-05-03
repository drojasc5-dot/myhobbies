// Espera a que cargue todo
document.addEventListener("DOMContentLoaded", function(){

    window.mostrar = function(id){
        document.querySelectorAll("section").forEach(sec=>{
            sec.classList.remove("active");
        });

        document.getElementById(id).classList.add("active");
    }

    // Formulario
    const form = document.getElementById("formulario");

    form.addEventListener("submit", function(e){
        e.preventDefault();
        document.getElementById("msg").innerText = "Formulario enviado 🚀";
    });

});