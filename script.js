const btnDica = document.getElementById("btnDica");
const textoDica = document.getElementById("textoDica");
btnDica.addEventListener("click", function()
{ if (textoDica.style.display === "block")
    {textoDica.style.display = "none";
        btnDica.textContent = "Ver dica de segurança";}
    else{textoDica.style.display = "block";
    btnDica.textContent = "Esconder dica de segurança"
    }});

 const checks = document.querySelectorAll(".check-epi");
 const contadorEpi = document.getElementById("contadorEpi");

 function atualizarContador()
    {const marcados = document.querySelectorAll(".check-epi:checked").length;
        contadorEpi.textContent = "EPIs conferidos: "+ marcados + " de " + checks.length;}
        checks.forEach(function(check){check.addEventListener("change", atualizarContador);});
        
