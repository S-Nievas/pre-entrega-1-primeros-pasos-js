// Simulador sencillo de presupuesto de viaje.

const nombre = prompt("¿Cómo te llamás?");
const destino = prompt("¿A qué destino querés viajar?");
const diasTexto = prompt("¿Cuántos días durará el viaje?");
const presupuestoDiarioTexto = prompt("¿Cuánto estimás gastar por día en pesos?");

if (
  nombre === null ||
  destino === null ||
  diasTexto === null ||
  presupuestoDiarioTexto === null
) {
  const mensajeCancelacion = "Cancelaste la carga de datos. No se calculó el presupuesto.";
  console.log(mensajeCancelacion);
  alert(mensajeCancelacion);
} else {
  const nombreLimpio = nombre.trim();
  const destinoLimpio = destino.trim();
  const cantidadDias = parseInt(diasTexto, 10);
  const presupuestoPorDia = parseFloat(presupuestoDiarioTexto);
  let mensajeResultado = "";

  if (nombreLimpio === "" || destinoLimpio === "") {
    mensajeResultado = "Ingresá tu nombre y un destino para continuar.";
  } else if (
    !Number.isInteger(cantidadDias) ||
    cantidadDias <= 0 ||
    !Number.isFinite(presupuestoPorDia) ||
    presupuestoPorDia < 0
  ) {
    mensajeResultado =
      "Revisá los datos: los días deben ser un número entero mayor que cero y el presupuesto diario debe ser un número igual o mayor que cero.";
  } else {
    const presupuestoTotal = cantidadDias * presupuestoPorDia;
    const presupuestoFormateado = presupuestoTotal.toLocaleString("es-AR", {
      style: "currency",
      currency: "ARS",
      maximumFractionDigits: 2,
    });

    mensajeResultado =
      "Hola, " +
      nombreLimpio +
      ". Para tu viaje a " +
      destinoLimpio +
      " de " +
      cantidadDias +
      " días, el presupuesto estimado es " +
      presupuestoFormateado +
      ".";
  }

  console.log(mensajeResultado);
  alert(mensajeResultado);
}
