// Gestor de impresión/pedidos usando una cola simple (FIFO)
// La cola almacena peticiones y `procesarCola` las consume en orden de llegada.

class Cola {
    constructor() {
        // usamos un array interno; enqueue y dequeue respetan el orden
        this.items = [];
    }

    // Añade un elemento al final de la cola
    enqueue(element) {
        this.items.push(element);
    }

    // Extrae y devuelve el elemento al frente de la cola (el más antiguo).
    dequeue() {
        return this.items.shift();
    }

    // Indica si la cola está vacía
    isEmpty() {
        return this.items.length === 0;
    }

    // Devuelve el número de elementos en la cola
    size() {
        return this.items.length;
    }
}

// Simulador de procesamiento de peticiones
function procesarCola(cola) {
    while (!cola.isEmpty()) {
        const pet = cola.dequeue();
        console.log(`Procesando petición: ${JSON.stringify(pet)}`);
        // aquí se podría llamar a una API real o realizar un trabajo
    }
}

// ejemplo de uso
if (require.main === module) {
    const cola = new Cola();
    // simulamos peticiones que llegan de una API
    cola.enqueue({ id: 1, tipo: 'impresión', contenido: 'Documento A' });
    cola.enqueue({ id: 2, tipo: 'pedido', item: 'Taza' });
    cola.enqueue({ id: 3, tipo: 'impresión', contenido: 'Documento B' });

    console.log('Tamaño inicial de la cola:', cola.size());
    procesarCola(cola);
    console.log('Cola vacía:', cola.isEmpty());
}

module.exports = { Cola, procesarCola };
