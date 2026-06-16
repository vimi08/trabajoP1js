//Escribe un programa que pida un número y diga si es divisible por 2.

let num = parseInt(prompt("Ingresa un número:"));

if (isNaN(num)) {
  alert("Error: Debes ingresar un número válido."); // muestra un mensaje de error si el valor no es numérico
} else if (num % 2 === 0) {
  //Si el valor es válido, comprueba si el resto de dividirlo por 2 es cero
  alert("El " + num + " es divisible por 2");
} else {
  alert("El " + num + " no es divisible por 2");
}
