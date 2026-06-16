//Añadir al ejercicio anterior que nos diga por cuál de los cuatro es divisible ,hay que decir todos por los que es divisible


let num = parseInt(prompt("Ingresa un número:"));

if (isNaN(num)) {
  alert("Error: Debes ingresar un número válido.");
} else {
  let divisores = []; // lista para guardar los divisores

  if (num % 2 === 0) divisores.push(2);
  if (num % 3 === 0) divisores.push(3);
  if (num % 5 === 0) divisores.push(5);
  if (num % 7 === 0) divisores.push(7);

  if (divisores.length > 0) {
    alert("El " + num + " es divisible por " + divisores.join(" y por "));
  } else {
    alert("El " + num + " no es divisible por 2, 3, 5 ni 7");
  }
}
