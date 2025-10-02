
// Es un comentario de una sola linea

/*
Esto es un comentario de varias lineas de ejemplo
*/


//variables: un espacio en la memoria de la ram para uso del programa
 let nombre = "pepe"

 //let: palabra reservada para declarar variables

 //funcion para imprimir en consola
 console.log(nombre)



 //Funciones: bloques de codigo que se pueden reutilizar
 function name(params) {
    
 }                

 //1. Funcion nativa de JavaScript

 function arquero(guantes, ropa){
    // todo lo que el arquero hace va aca
    console.log("el arquero se pone los guantes");
    console.log("mi nombre es " + nombre);
 }
 
 //se ejecuta la funcion cuando la llamamos
 arquero();


 // 2. Funcion con parametros
 // variables
 let numeroUno = 50;
 let numeroDos = 30;

 function calcular(a, b) {

   // creamos una variable llamada suma 
   let suma = a + b;

   // imprimimos el resultado en consola 
   console.log("El resultado de la suma es= " + suma);

   return suma; // opcional, devuelve el resultado de la funcion 
   
 }

 // ejecutamos la funcion calcular
 calcular(numeroUno, numeroDos);             

 // 3. funciones de ventanas

 // 3.1 Funcion de Alerta
 alert("Hola Tonotos")

 // 3.2 Funcion de confirmacion 
 confirm("Adios tonotos")

 // 3.3 Prompt: introduce datos por teclado
 prompt("¿cual es tu edad")

 let numero = prompt("introduce un numero")

 console.log (numero);

 // Funcion que pasa a entero los datos de el user
 numero = parseInt (numero)


let otroNumero = prompt("introduce otro numero")

otroNumero = parseInt(otroNumero)

console.log(numero + otroNumero)







 






















