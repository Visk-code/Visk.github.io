document.getElementById("btn_login").addEventListener("click", Login);
document.getElementById("btn_register").addEventListener("click", Register);
window.addEventListener("resize", anchoPage);   

//Declarando variables
var formulario_login = document.querySelector(".Formulario-login");
var formulario_register = document.querySelector(".Formulario-Register");
var contenedor_login_register = document.querySelector(".contenedor__login-register");
var caja_trasera_login = document.querySelector(".caja_trasera-login");
var caja_register = document.querySelector(".caja_register");

    //FUNCIONES

function anchoPage(){

    if (window.innerWidth > 850){
        caja_register.style.display = "block";
        caja_trasera_login.style.display = "block";
    }else{
        caja_register.style.display = "block";
        caja_register.style.opacity = "1";
        caja_trasera_login.style.display = "none";
        formulario_login.style.display = "block";
        contenedor_login_register.style.left = "0px";
        formulario_register.style.display = "none";   
    }
}

anchoPage();

function Login(){
        if (window.innerWidth > 850){
            formulario_login.style.display = "block";
            contenedor_login_register.style.left = "10px";
            formulario_register.style.display = "none";
            caja_register.style.opacity = "1";
            caja_trasera_login.style.opacity = "0";
        }else{
            formulario_login.style.display = "block";
            contenedor_login_register.style.left = "0px";
            formulario_register.style.display = "none";
            caja_register.style.display = "block";
            caja_trasera_login.style.display = "none";
        }
}

function Register(){
        if (window.innerWidth > 850){
            formulario_register.style.display = "block";
            contenedor_login_register.style.left = "410px";
            formulario_login.style.display = "none";
            caja_register.style.opacity = "0";
            caja_trasera_login.style.opacity = "1";
        }else{
            formulario_register.style.display = "block";
            contenedor_login_register.style.left = "0px";
            formulario_login.style.display = "none";
            caja_register.style.display = "none";
            caja_trasera_login.style.display = "block";
            caja_trasera_login.style.opacity = "1";
        }
}
   