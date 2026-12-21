const btnDica = document.getElementById("btnDica");
const textoDica = document.getElementById("textoDica");
btnDica.addEventListener("click", function()
{ if (textoDica.style.display === "block")
    {textoDica.style.display = "none";
        btnDica.textContent = "Ver dica de segurança";}
    else{textoDica.style.display = "block";
    btnDica.textContent = "Esconder dica de segurança"
    }});
