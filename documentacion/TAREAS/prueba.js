function busquedaLineal(arr, elementoBuscado) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === elementoBuscado) {
            return i; // Se encontró el elemento, devuelve el índice
        }
    }
    return -1; // El elemento no se encontró en el arreglo
}

// Ejemplo de uso
const arreglo = [10, 5, 8, 3, 1, 6, 9];
const elemento = 6;
const resultado = busquedaLineal(arreglo, elemento);

if (resultado !== -1) {
    console.log(`El elemento ${elemento} se encuentra en el índice ${resultado}.`);
} else {
    console.log(`El elemento ${elemento} no se encuentra en el arreglo.`);
}



