//Escribe un programa que pida una frase y escriba las vocales que aparecen

let frase = prompt("Ingresa tu frase favorita:");
let vocales = "";
let vocales = ""; // variable vacía donde se irán acumulando las vocales encontradas

for (let i = 0; i < frase.length; i++) {
  // recorre la frase letra por letra, desde la posición 0 hasta la última
  let letra = frase.charAt(i).toLowerCase(); // Obtiene la letra en la posición i y la convierte a minúscula
  if ("aeiou".includes(letra)) {
    vocales += letra; // Si es vocal, la agrega a la variable vocales
  }
}

if (vocales) {
  // Comprueba si se encontraron vocales
  alert("Las vocales encontradas son: " + vocales);
} else {
  alert("No se encontraron vocales en esta frase!");
}
