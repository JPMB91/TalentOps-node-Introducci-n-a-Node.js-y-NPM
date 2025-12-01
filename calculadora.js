// Ejercicio: Crea un programa que tome argumentos desde la línea de comandos para realizar operaciones matemáticas.
//Por ejemplo: node calculadora.js sumar 5 3 debería mostrar 8.

class Calculadora {
  sumar(a, b) {
    const resultado = a + b;

    return resultado;
  }

  restar(a, b) {
    const resultado = a - b;

    return resultado;
  }

  multiplicar(a, b) {
    const resultado = a * b;
    return resultado;
  }

  dividir(a, b) {
    if (b === 0) {
      const resultado = "No se puede dividir por cero";
      return resultado;
    }
    const resultado = a / b;
    return resultado;
  }
}

// Uso de la calculadora
const calc = new Calculadora();

console.log("----------- CALCULADORA ---------");

const operacion = process.argv[2];
const primerNumero = parseFloat(process.argv[3]);
const segundoNumero = parseFloat(process.argv[4]);
let resultado = null;

switch (operacion.toLowerCase()) {
  case "sumar":
    if (typeof primerNumero === "number" && typeof segundoNumero === "number") {
      resultado = calc.sumar(primerNumero, segundoNumero);
      console.log(resultado);
    }
    break;

  case "restar":
    if (typeof primerNumero === "number" && typeof segundoNumero === "number") {
      resultado = calc.restar(primerNumero, segundoNumero);
      console.log(resultado);
    }
    break;

  case "multiplicar":
    if (typeof primerNumero === "number" && typeof segundoNumero === "number") {
      resultado = calc.multiplicar(primerNumero, segundoNumero);
      console.log(resultado);
    }
    break;

  case "dividir":
    if (!isNaN(primerNumero) && !isNaN(segundoNumero)) {
      resultado = calc.dividir(primerNumero, segundoNumero);
      console.log(resultado);
    }
    break;

  default:
    console.log("Operacion no válida");
    console.log("Operaciones válidas: sumar, restar, multiplicar, dividir");
    break;
}
