// Variables y constantes
const gastosFijos = ["Luz", "Agua", "Internet"];
let totalFijo = 0;
let gastosVariables = [];
let totalVariable = 0;

// Función 1: Entrada de datos
function ingresarGastosFijos() {
  for (let i = 0; i < gastosFijos.length; i++) {
    let monto = parseFloat(prompt(`Ingrese el monto mensual para ${gastosFijos[i]}:`));
    if (!isNaN(monto)) {
      totalFijo += monto;
    } else {
      alert("Dato inválido. Se registrará como $0.");
    }
  }
  console.log("Total de gastos fijos:", totalFijo);
}

// Función 2: Procesamiento de datos
function ingresarGastosVariables() {
  let continuar = true;
  while (continuar) {
    let nombre = prompt("Ingrese el nombre del gasto variable:");
    let monto = parseFloat(prompt(`Ingrese el monto para ${nombre}:`));
    if (!isNaN(monto)) {
      gastosVariables.push({ nombre, monto });
      totalVariable += monto;
    } else {
      alert("Monto inválido. No se registrará.");
    }
    continuar = confirm("¿Desea ingresar otro gasto variable?");
  }
  console.log("Gastos variables ingresados:", gastosVariables);
}

// Función 3: Mostrar resultados
function mostrarResumen() {
  let total = totalFijo + totalVariable;
  alert(
    `Resumen del presupuesto mensual:\n` +
    `Gastos fijos: $${totalFijo}\n` +
    `Gastos variables: $${totalVariable}\n` +
    `Total estimado: $${total}`
  );
  console.log("Resumen completo:");
  console.log("Fijos:", totalFijo);
  console.log("Variables:", gastosVariables);
  console.log("Total:", total);
}

// Invocación de funciones
ingresarGastosFijos();
ingresarGastosVariables();
mostrarResumen();

function agregarGasto(categoria) {
  let continuar = true;
  while (continuar) {
    let nombre = prompt(`Ingrese el nombre del gasto en categoría "${categoria}":`);
    let monto = parseFloat(prompt(`Ingrese el monto para "${nombre}":`));
    if (!isNaN(monto)) {
      presupuesto[categoria].push({ nombre, monto });
    } else {
      alert("Monto inválido. No se registrará.");
    }
    continuar = confirm(`¿Desea agregar otro gasto en "${categoria}"?`);
  }
}

function calcularSubtotal(categoria) {
  return presupuesto[categoria].reduce((acc, gasto) => acc + gasto.monto, 0);
}

function mostrarResumenCompleto() {
  let resumen = "";
  let total = 0;

  for (let categoria in presupuesto) {
    let subtotal = calcularSubtotal(categoria);
    total += subtotal;
    resumen += `Categoría: ${categoria.toUpperCase()}\n`;
    presupuesto[categoria].forEach(gasto => {
      resumen += ` - ${gasto.nombre}: $${gasto.monto}\n`;
    });
    resumen += `Subtotal ${categoria}: $${subtotal}\n\n`;
  }

  alert(`Resumen completo del presupuesto:\n\n${resumen}TOTAL: $${total}`);
  console.log("Resumen detallado:", presupuesto);
}

function iniciarSimulador() {
  alert("Bienvenido al simulador de presupuesto de expensas consorciales.");
  let categorias = Object.keys(presupuesto);

  categorias.forEach(cat => {
    if (confirm(`¿Desea ingresar gastos en la categoría "${cat}"?`)) {
      agregarGasto(cat);
    }
  });

  mostrarResumenCompleto();
}

iniciarSimulador();