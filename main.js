
//EJERCICIO 1
// Pedir datos
let n1 = parseFloat(prompt("Ingresa la nota 1:"));
let n2 = parseFloat(prompt("Ingresa la nota 2:"));
let n3 = parseFloat(prompt("Ingresa la nota 3:"));
let n4 = parseFloat(prompt("Ingresa la nota 4:"));

// Calcular
let promedio = (n1 + n2 + n3 + n4) / 4;

// EJERCICIO 2
// Mostrar resultado
console.log("El promedio es: " + promedio);
let baseR = parseFloat(prompt("Base del rectángulo:"));
let alturaR = parseFloat(prompt("Altura del rectángulo:"));

let areaRectangulo = baseR * alturaR;

console.log("El área del rectángulo es: " + areaRectangulo);

// EJERCICIO 3
let baseT = parseFloat(prompt("Base del triángulo:"));
let alturaT = parseFloat(prompt("Altura del triángulo:"));

let areaTriangulo = (baseT * alturaT) / 2;

console.log("El área del triángulo es: " + areaTriangulo);

// EJERCICIO 4 

let radio = parseFloat(prompt("Ingresa el radio del círculo:"));
const PI = 3.14;

let areaCirculo = PI * (radio * radio); 

console.log("El área del círculo es: " + areaCirculo);

// EJERCICIO 5
let numeros = [2, 6, 1, 8];
let suma = 0;

for (let i = 0; i < numeros.length; i++) {
    suma += numeros[i];
}

let promedioSuma = suma / numeros.length;
console.log("Promedio: " + promedioSuma);

//EJERCICIO 6
let lista = [1, 2, 5, 8, 9, 12, 2, 3];
let sumaPares = 0;

for (let i = 0; i < lista.length; i++) {
    if (lista[i] % 2 === 0) {
        sumaPares += lista[i];
    }
}

console.log("La suma de los pares es: " + sumaPares);

//EJERCICIO 7
const library = [
    { author: 'Bill Gates', title: 'The Road Ahead', Status: true },
    { author: 'Steve Jobs', title: 'Walter Isaacson', Status: true },
    { author: 'Suzanne Collins', title: 'Mockingjay', Status: false }
];

for (let i = 0; i < library.length; i++) {
    // VERIFICA
    if (library[i].Status === true) {
        console.log("Libro: " + library[i].title + " | Autor: " + library[i].author);
    }
} 

// EJERCICIO 8
let arreglo1 = [2, 5, 2, 3, 7, 2];
let arreglo2 = [1, 5, 3, 3];

let arregloNuevo = arreglo1.concat(arreglo2);

console.log("Arreglo Nuevo:", arregloNuevo);

// VALIDACION
if (arregloNuevo.length >= 10) {
    console.log(true);
} else {
    console.log(false);
}

// EJERICICIO 9 
let listaA = [2, 5, 2];
let listaB = [1, 5, 3];

let listaUnida = listaA.concat(listaB); 

let listaMultiplicada = []; 

for (let i = 0; i < listaUnida.length; i++) {
    listaMultiplicada[i] = listaUnida[i] * 2;
}

console.log("Resultado final:", listaMultiplicada);

//EJERCICIO 10
let nota = parseFloat(prompt("Ingresa una calificación (1-10):"));

if (nota < 1 || nota > 10 || isNaN(nota)) {
    console.error("Error: El número no está en el rango de 1 a 10.");
} else {
    if (nota < 6) {
        console.log("reprobado");
    } else if (nota >= 6 && nota <= 8) {
        console.log("regular");
    } else if (nota === 9) {
        console.log("bien");
    } else if (nota === 10) {
        console.log("excelente");
    }
} 

// EJERCICIO 11
let num1 = parseInt(prompt("Lotería: Ingresa el primer número (1-50):"));
let num2 = parseInt(prompt("Lotería: Ingresa el segundo número (1-50):"));

for (let i = 1; i <= 50; i++) {
    
    if (i === num1 || i === num2) {
        console.log("¡Lotería!");
    } 
    else {
        console.log(i);
    }
}

//EJERCICIO 12
for (let i = 1; i <= 100; i++) {
    
    //PARA 3 Y 5
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    } 
    // PARA 3
    else if (i % 3 === 0) {
        console.log("Fizz");
    } 
    // PARA 5
    else if (i % 5 === 0) {
        console.log("Buzz");
    } 
    // NINGUNO , SOLO IMPRIME NUMERO 
    else {
        console.log(i);
    }
} 

// EJERCICIO 13
let antiguedad = parseInt(prompt("Ingrese los años de antigüedad:"));
let bono = 0;

if (antiguedad > 0 && antiguedad <= 5) {
    bono = antiguedad * 100;
} else if (antiguedad > 5) {
    bono = 1000;
}

console.log("El bono que recibirá es: $" + bono)

// EJERCICIO 14

let salario = 1500;

for (let año = 1; año <= 6; año++) {

    salario = salario + (salario * 0.10);
    console.log("Salario en el año " + año + ": $" + salario.toFixed(2));
}

console.log("Salario final al cabo de 6 años: $" + salario.toFixed(2));

// EJERCICIO 15
let palabras = ["manzana", "banana", "cereza", "uva", "fresa"];
let palabraMasLarga = "";

for (let i = 0; i < palabras.length; i++) {

    if (palabras[i].length > palabraMasLarga.length) {
        palabraMasLarga = palabras[i];
    }
}

console.log("La palabra más larga es: " + palabraMasLarga);

// EJERCICIO 16
let cartas = [1, 2, 3, 4, 2, 3, 5, 6, 7, 8, 1, 9, 10, 10];
let unicas = [];

for (let i = 0; i < cartas.length; i++) {
    let yaExiste = false;

    for (let j = 0; j < unicas.length; j++) {
        if (cartas[i] === unicas[j]) {
            yaExiste = true; 
            break;
        }
    }

   
    if (yaExiste === false) {
        unicas[unicas.length] = cartas[i];
    }
}

console.log("Cartas únicas:", unicas);
console.log("Total únicas:", unicas.length);

// EJERCICIO 17
// Precio base del helado
let precioHelado = 50;
let topping = prompt("¿Qué topping deseas? (oreo, kitkat, brownie o ninguno):").toLowerCase();

switch (topping) {
    case "oreo":
        precioHelado = precioHelado + 10;
        console.log("Elegiste Oreo. El costo total es: " + precioHelado + " MXN");
        break;

    case "kitkat":
        precioHelado = precioHelado + 15;
        console.log("Elegiste KitKat. El costo total es: " + precioHelado + " MXN");
        break;

    case "brownie":
        precioHelado = precioHelado + 20;
        console.log("Elegiste Brownie. El costo total es: " + precioHelado + " MXN");
        break;

    case "ninguno":
    case "":
        console.log("Helado sin topping. El costo es: " + precioHelado + " MXN");
        break;

    default:
        console.log("No tenemos este topping, lo sentimos.");
        break;
        console.log("El precio del helado sin ningún topping es: " + precioHelado + " MXN");
        break;
}
// EJERCICIO 18

let costoMensual = 0;
let duracionMeses = 0;
let descuento = 0;


let nivel = prompt("Elige tu programa: Course, Carrera o Master").toLowerCase();

switch (nivel) {
    case "course":
        costoMensual = 4999;
        duracionMeses = 2;
        break;
    case "carrera":
        costoMensual = 3999;
        duracionMeses = 6;
        break;
    case "master":
        costoMensual = 2999;
        duracionMeses = 12;
        break;
    default:
        console.log("Nivel no válido. Por favor reinicia el programa.");
        break;
}

if (costoMensual > 0) {
    let beca = prompt("¿Cuentas con alguna beca? (Facebook, Google, Jesua o ninguna)").toLowerCase();

    // DESCUENTO
    if (beca === "facebook") {
        descuento = 0.20; 
    } else if (beca === "google") {
        descuento = 0.15; 
    } else if (beca === "jesua") {
        descuento = 0.50;
    } else {
        descuento = 0;
    }

    // DESCUENTO FINAL
    let ahorroMensual = costoMensual * descuento;
    let pagoMensualFinal = costoMensual - ahorroMensual;
    let costoTotalContrato = pagoMensualFinal * duracionMeses;

    // RESULTADO FINAL
    console.log("--- Resumen de tu Inscripción ---");
    console.log("Programa elegido: " + nivel.toUpperCase());
    console.log("Costo mensual original: $" + costoMensual + " MXN");
    console.log("Pago mensual con descuento: $" + pagoMensualFinal.toFixed(2) + " MXN");
    console.log("Duración del programa: " + duracionMeses + " meses");
    console.log("Costo total por todo el programa: $" + costoTotalContrato.toFixed(2) + " MXN");
}

// EJERCICIO 19

let numero = [];
let entrada;

do {
  
    entrada = prompt("Ingresa un número (0 para terminar):");
    
 
    let num = parseFloat(entrada);

    
    if (num !== 0) {
        numero[numero.length] = num; 
    }

} while (entrada !== "0"); 

console.log("Lista de números capturados:");
console.log(numero);

// EJERCICIO 20 
let tipoVehiculo = prompt("Ingrese el tipo de vehículo (coche, moto o autobús):").toLowerCase();
let kmsRecorridos = parseFloat(prompt("Ingrese los kilómetros recorridos:"));
let litrosConsumidos = parseFloat(prompt("Ingrese los litros consumidos:"));

let precioKilometro = 0;
let extraPorLitros = 0;

if (tipoVehiculo === "coche") {
    precioKilometro = 0.20;
} else if (tipoVehiculo === "moto") {
    precioKilometro = 0.10;
} else if (tipoVehiculo === "autobús" || tipoVehiculo === "autobus") {
    precioKilometro = 0.5;
} else {
    console.log("Vehículo no reconocido.");
}

if (litrosConsumidos >= 0 && litrosConsumidos <= 100) {
    extraPorLitros = 5;
} else if (litrosConsumidos > 100) {
    extraPorLitros = 10;
}

// total a pagar = (precio kilometro x kms recorridos) + extra por litros consumidos
let totalAPagar = (precioKilometro * kmsRecorridos) + extraPorLitros;

// RESULTADO FINAL
if (precioKilometro > 0) {
    console.log("--- Resumen de Cobro ---");
    console.log("Vehículo: " + tipoVehiculo);
    console.log("Precio por Km: $" + precioKilometro);
    console.log("Extra por litros: $" + extraPorLitros);
    console.log("Total a pagar: $" + totalAPagar.toFixed(2));
}