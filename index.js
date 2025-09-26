document.getElementById("formIMC").addEventListener("submit", function(e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const peso = parseFloat(document.getElementById("peso").value);
  const altura = parseFloat(document.getElementById("altura").value);

  const mensaje = document.getElementById("mensaje");

  if (isNaN(peso) || isNaN(altura) || altura <= 0) {
    mensaje.textContent = "⚠️ Por favor ingrese valores válidos.";
    return;
  }

  const imc = peso / (altura * altura);
  let clasificacion = "";
  let recomendacion = "";

  if (imc < 18.5) {
    clasificacion = "Peso bajo";
    recomendacion = "Se recomienda mejorar la alimentación y consultar un médico.";
  } else if (imc >= 18.5 && imc <= 24.9) {
    clasificacion = "Peso normal";
    recomendacion = "¡Felicidades! Mantén un estilo de vida saludable.";
  } else {
    clasificacion = "Sobrepeso";
    recomendacion = "Se recomienda hacer más ejercicio y mejorar la dieta.";
  }

  mensaje.textContent = `${nombre}, tu IMC es ${imc.toFixed(2)}. 
  Clasificación: ${clasificacion}. 
  ${recomendacion}`;
});
