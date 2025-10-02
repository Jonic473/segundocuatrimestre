//creamos la funcion login
function login() {


    //capturamos el valor del input email
    let email = document.getElementById("email").value;

    //capturamos la info del password
    let password = document .getElementById("password").value;

    //imprimo el dato
    console.log(email);
    console.log(password);
    //verificamos si el email y el password son correctos
    if(email == "pepe@gmail.com" && password == "1234"){
        //alert("Login exitoso");   
        
        //redireccionamos a la pagina de perfil
        location.href = "perfil.html";
    }else{
        alert("Email o Password incorrecto");
        location.href = "error.html";
    }
    
}