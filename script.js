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

        checks.forEach(function(check, index){
        if(localStorage.getItem("epi-" + index) === "true") {check.checked = true;}
        check.addEventListener("change", function() {localStorage.setItem("epi-" + index, check.checked); atualizarContador();});
        }); 
 
atualizarContador();

const btnTema = document.getElementById("btnTema");

if(localStorage.getItem("tema") === "dark"){
    document.body.classList.add("dark-mode");
    btnTema.textContent = "Modo claro";
}

btnTema.addEventListener("click", function(){
    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
         btnTema.textContent = "Modo claro";
         localStorage.setItem("tema", "dark");
        }
         else{
         btnTema.textContent = "Modo escuro";
        localStorage.setItem("tema", "light");
    }
});

const btnLimpar = document.getElementById("btnLimpar");

btnLimpar.addEventListener("click", function() {
    checks.forEach(function(check, index){
        check.checked = false;
        localStorage.removeItem("epi-" + index);
});
atualizarContador();
});
