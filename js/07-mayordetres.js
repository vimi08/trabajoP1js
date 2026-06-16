//Escribe un programa que pida 3 números y escriba en la pantalla el mayor de los tres

let num1 = parseInt(prompt("Ingresa el primer número:")); // Abre una ventana para pedir el primer valor y lo convierte a número entero
if (isNaN(num1)) {
  // verifica si lo ingresado no es un num
  if (isNaN(num1)) {
    alert("⚠️ Error: El primer valor no es un número. Intenta de nuevo.");
  } else {
    // si el primer numero es válido continúa
    let num2 = parseInt(prompt("Ingresa el segundo número:"));
    if (isNaN(num2)) {
      alert("⚠️ Error: El segundo valor no es un número. Intenta de nuevo.");
    } else {
      let num3 = parseInt(prompt("Ingresa el tercer número:"));
      if (isNaN(num3)) {
        alert("⚠️ Error: El tercer valor no es un número. Intenta de nuevo.");
      } else {
        // si los tres números son válidos, pasa a compararlos
        if (num1 >= num2 && num1 >= num3) {
          // comprueba si el primero es mayor o igual que los otros dos
          alert("El " + num1 + " es el número más grande");
        } else if (num2 >= num1 && num2 >= num3) {
          // vuelve a comparar pero esta vez el segundo
          alert("El " + num2 + " es el número más grande");
        } else {
          //si ninguno de los dos anteriores cumple , mostrará que es el ultimo  es el mayor
          alert("El " + num3 + " es el número más grande");
        }
      }
    }
  }
}
