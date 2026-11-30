// =====================================================
// TALLER PRÁCTICO: JAVASCRIPT PURO
// Lenguaje de Programación Front End 
// Estudiante: Luis Castro
// =====================================================


// =====================================================
// EJERCICIO 1. Variables y tipos de datos
// =====================================================
console.log("===== EJERCICIO 1: Variables y tipos de datos =====");

let nombre = "Luis";
let apellido = "Castro";
let edad = 20;
let notaParcial1 = 8.5;
let notaParcial2 = 9;
let matriculado = true;

console.log("Nombre:", nombre, "| Tipo:", typeof nombre);
console.log("Apellido:", apellido, "| Tipo:", typeof apellido);
console.log("Edad:", edad, "| Tipo:", typeof edad);
console.log("Nota primer parcial:", notaParcial1, "| Tipo:", typeof notaParcial1);
console.log("Nota segundo parcial:", notaParcial2, "| Tipo:", typeof notaParcial2);
console.log("Matriculado:", matriculado, "| Tipo:", typeof matriculado);

let promedio = (notaParcial1 + notaParcial2) / 2;
console.log("Promedio de notas:", promedio, "| Tipo:", typeof promedio);


// =====================================================
// EJERCICIO 2. Objetos y concatenación
// =====================================================
console.log("\n===== EJERCICIO 2: Objetos y concatenación =====");

let producto = {
    nombre: "Camiseta deportiva",
    precio: 15.99,
    stock: 40,
    categoria: "Ropa"
};

// Nombre y precio
console.log("Nombre del producto:", producto.nombre);
console.log("Precio del producto:", producto.precio);

// Toda la información del objeto
console.log("Información completa del objeto:");
console.log(producto);

// Mensaje con concatenación (+)
let mensajeConcatenado = "El producto " + producto.nombre + " de la categoría " +
    producto.categoria + " cuesta $" + producto.precio + " y hay " +
    producto.stock + " unidades disponibles.";
console.log("Concatenación:", mensajeConcatenado);

// Mensaje con template literals (` `)
let mensajeTemplate = `El producto ${producto.nombre} de la categoría ${producto.categoria} cuesta $${producto.precio} y hay ${producto.stock} unidades disponibles.`;
console.log("Template literal:", mensajeTemplate);


// =====================================================
// EJERCICIO 3. Operadores y conversiones
// =====================================================
console.log("\n===== EJERCICIO 3: Operadores y conversiones =====");

let numero1 = "25";
let numero2 = 10;

// Suma sin convertir: el + con un string concatena
let sumaSinConvertir = numero1 + numero2;
console.log("Suma sin convertir:", sumaSinConvertir, "| Tipo:", typeof sumaSinConvertir);

// Conversión con Number()
let numero1Convertido = Number(numero1);
console.log("numero1 convertido:", numero1Convertido, "| Tipo:", typeof numero1Convertido);

// Suma después de la conversión
let sumaConvertida = numero1Convertido + numero2;
console.log("Suma después de convertir:", sumaConvertida, "| Tipo:", typeof sumaConvertida);

// Conversión a String con toString()
let resultadoTexto = sumaConvertida.toString();
console.log("Resultado convertido a String:", resultadoTexto, "| Tipo:", typeof resultadoTexto);

// Operadores de asignación compuestos
let acumulador = sumaConvertida;   // 35
acumulador += 5;                   // 40
console.log("Después de += 5:", acumulador);
acumulador -= 10;                  // 30
console.log("Después de -= 10:", acumulador);
acumulador *= 2;                   // 60
console.log("Después de *= 2:", acumulador);
acumulador /= 3;                   // 20
console.log("Después de /= 3:", acumulador, "| Tipo:", typeof acumulador);


// =====================================================
// EJERCICIO 4. Condicionales
// =====================================================
console.log("\n===== EJERCICIO 4: Condicionales =====");

let promedioEstudiante = 10;

// if / else if / else
// Se evalúa primero el 10, porque 10 también es >= 7
if (promedioEstudiante === 10) {
    console.log("Promedio:", promedioEstudiante, "-> Excelente desempeño");
} else if (promedioEstudiante >= 7) {
    console.log("Promedio:", promedioEstudiante, "-> Aprobado");
} else {
    console.log("Promedio:", promedioEstudiante, "-> Reprobado");
}

// Operador ternario
let estado = promedioEstudiante >= 7 ? "Aprobado" : "Reprobado";
console.log("Con operador ternario:", estado);

// Prueba con varios promedios usando ternario anidado
let promediosPrueba = [10, 8.5, 7, 6.9, 4];
promediosPrueba.forEach(function (p) {
    let resultado = p === 10 ? "Excelente desempeño" : p >= 7 ? "Aprobado" : "Reprobado";
    console.log("Promedio " + p + " -> " + resultado);
});


// =====================================================
// EJERCICIO 5. Switch
// =====================================================
console.log("\n===== EJERCICIO 5: Switch =====");

let mes = 11;
let nombreMes;

switch (mes) {
    case 1:
        nombreMes = "Enero";
        break;
    case 2:
        nombreMes = "Febrero";
        break;
    case 3:
        nombreMes = "Marzo";
        break;
    case 4:
        nombreMes = "Abril";
        break;
    case 5:
        nombreMes = "Mayo";
        break;
    case 6:
        nombreMes = "Junio";
        break;
    case 7:
        nombreMes = "Julio";
        break;
    case 8:
        nombreMes = "Agosto";
        break;
    case 9:
        nombreMes = "Septiembre";
        break;
    case 10:
        nombreMes = "Octubre";
        break;
    case 11:
        nombreMes = "Noviembre";
        break;
    case 12:
        nombreMes = "Diciembre";
        break;
    default:
        nombreMes = "Número de mes no válido. Ingrese un valor del 1 al 12.";
}

console.log("Mes " + mes + ": " + nombreMes);


// =====================================================
// EJERCICIO 6. Estructuras repetitivas
// =====================================================
console.log("\n===== EJERCICIO 6: Estructuras repetitivas =====");

// Del 1 al 20 con for
console.log("--- Números del 1 al 20 con for ---");
for (let i = 1; i <= 20; i++) {
    console.log(i);
}

// Del 1 al 20 con while
console.log("--- Números del 1 al 20 con while ---");
let j = 1;
while (j <= 20) {
    console.log(j);
    j++;
}

// Del 1 al 20 con do while
console.log("--- Números del 1 al 20 con do while ---");
let k = 1;
do {
    console.log(k);
    k++;
} while (k <= 20);

// Solo números pares
console.log("--- Números pares del 1 al 20 ---");
for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

// Suma del 1 al 20
let suma = 0;
for (let i = 1; i <= 20; i++) {
    suma += i;
}
console.log("--- Suma de los números del 1 al 20 ---");
console.log("Suma total:", suma);

// Tabla del 5
console.log("--- Tabla de multiplicar del 5 ---");
for (let i = 1; i <= 12; i++) {
    console.log(`5 x ${i} = ${5 * i}`);
}


// =====================================================
// EJERCICIO 7. Arreglos
// =====================================================
console.log("\n===== EJERCICIO 7: Arreglos =====");

let productos = ["Camiseta", "Pantaloneta", "Medias", "Zapatos", "Gorra", "Chompa"];

console.log("Arreglo completo:", productos);
console.log("Tercer elemento:", productos[2]);

productos.push("Mochila");
console.log("Después de push('Mochila'):", productos);

productos.pop();
console.log("Después de pop():", productos);

productos.shift();
console.log("Después de shift():", productos);

productos.unshift("Uniforme");
console.log("Después de unshift('Uniforme'):", productos);

console.log("--- Recorrido con forEach ---");
productos.forEach(function (item, indice) {
    console.log(indice + 1 + ". " + item);
});


// =====================================================
// EJERCICIO 8. Funciones - Calculadora
// =====================================================
console.log("\n===== EJERCICIO 8: Funciones - Calculadora =====");

function calculadora(primerNumero, segundoNumero, operador) {
    let resultado;

    switch (operador) {
        case "+":
            resultado = primerNumero + segundoNumero;
            break;
        case "-":
            resultado = primerNumero - segundoNumero;
            break;
        case "*":
            resultado = primerNumero * segundoNumero;
            break;
        case "/":
            if (segundoNumero === 0) {
                resultado = "Error: no se puede dividir entre cero";
            } else {
                resultado = primerNumero / segundoNumero;
            }
            break;
        default:
            resultado = "Error: operador '" + operador + "' no válido";
    }

    return resultado;
}

console.log("15 + 5 =", calculadora(15, 5, "+"));
console.log("20 - 8 =", calculadora(20, 8, "-"));
console.log("7 * 6 =", calculadora(7, 6, "*"));
console.log("50 / 4 =", calculadora(50, 4, "/"));
console.log("10 / 0 =", calculadora(10, 0, "/"));
console.log("9 % 2 =", calculadora(9, 2, "%"));
