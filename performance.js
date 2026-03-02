// Comparativa de rendimiento: insertar 100,000 elementos al inicio vs al final de un Array
// Este script mide dos estrategias de inserción para mostrar cómo el costo
// varía cuando se realiza un `push` (óptimo, O(1) amortizado) frente a un
// `unshift` (cada inserción desplaza todos los elementos existentes, O(n)).

function compararTiempo() {
    const N = 100000; // número de inserciones a realizar
    let arr = [];

    console.time('Push - fin');
    // agregar al final con push: cada operación es constante en promedio
    for (let i = 0; i < N; i++) {
        arr.push(i);
    }
    console.timeEnd('Push - fin');

    arr = [];
    console.time('Unshift - inicio');
    // insertar al principio con unshift: cada elemento existente debe moverse
    for (let i = 0; i < N; i++) {
        arr.unshift(i);
    }
    console.timeEnd('Unshift - inicio');
}

if (require.main === module) {
    compararTiempo();
}

module.exports = compararTiempo;
