function ejecutarEjercicio() {
  // Obtener los valores ingresados
  let num1 = Number(document.getElementById("numero1").value);
  let num2 = Number(document.getElementById("numero2").value);

  let suma = num1 + num2;
  let mensaje = "La suma es: " + suma + "<br>";

  if (suma > 10) {
    mensaje += "La suma es mayor a 10.";
  } else {
    mensaje += "La suma NO es mayor a 10.";
  }

  // Mostrar en la consola
  console.log(mensaje);

  // Mostrar en la pantalla
  document.getElementById("resultado").innerHTML = mensaje;
}
