//Escribe un programa que pida un número y nos diga si es divisible por 2, 3, 5 o 7 (solo hay que comprobar si lo es por uno de los cuatro)

let num = parseInt(prompt("Ingresa un número:"));

if (isNaN(num)) {
  // verifica si lo ingresado no es número
  alert("Error: Debes ingresar un número válido.");
} else if (num % 2 === 0) {
  // comenzamos a comprobar la divisibilidades
  alert("El " + num + " es divisible por 2");
} else if (num % 3 === 0) {
  alert("El " + num + " es divisible por 3");
} else if (num % 5 === 0) {
  alert("El " + num + " es divisible por 5");
} else if (num % 7 === 0) {
  alert("El " + num + " es divisible por 7");
} else {
  // si no es divisible por ninguno  lanza el msj
  alert("El " + num + " no es divisible por 2, 3, 5 ni 7");
}
