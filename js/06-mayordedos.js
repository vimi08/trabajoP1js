//Escribe un programa que pida dos números y escriba en la pantalla cuál es el mayor.

let num1 = parseInt(prompt("Ingresa el primer número:"));
// se verifica si lo que se ingresará el usuario sera válido , sino muestra error
if (isNaN(num1)) {
  alert("Error: El primer valor no es un número. Intenta de nuevo.");
} else {
  let num2 = parseInt(prompt("Ingresa el segundo número:"));
  // se verifica si lo que se ingresará el usuario sera válido , sino muestra error
  if (isNaN(num2)) {
    alert("Error: El segundo valor no es un número. Intenta de nuevo.");
  }
  // comprobamos cual numero es el mayor o si son iguales
  else {
    if (num1 > num2) {
      alert("El " + num1 + " es el número más grande");
    } else if (num2 > num1) {
      alert("El " + num2 + " es el número más grande");
    } else {
      alert("Ambos números son iguales");
    }
  }
}
