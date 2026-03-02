// Navegador con historial usando pilas
// Cada vez que el usuario visita una página, la url actual se empuja en la pila
// "atrás" y la nueva dirección se convierte en la actual. Cuando se va "atrás",
// la dirección actual pasa a la pila "adelante" y se recupera la última de la
// pila "atrás" (LIFO). Lo mismo ocurre en sentido inverso para "adelante".

class Navegador {
    constructor() {
        // pila para historial de páginas previas
        this.backStack = [];
        // pila para páginas a las que se puede avanzar después de retroceder
        this.forwardStack = [];
        // url de la pestaña actual (null si no hay ninguna)
        this.current = null;
    }

    // Navega a una nueva URL. Si ya había una página cargada, la
    // guardamos en la pila de "atrás" y se borra la pila de "adelante" porque
    // solo tiene sentido avanzar después de haber retrocedido.
    visitar(url) {
        if (this.current !== null) {
            this.backStack.push(this.current);
        }
        this.current = url;
        // cada nueva visita limpia el historial "adelante"
        this.forwardStack = [];
    }

    // Mueve una página hacia atrás en el historial. Al retroceder, la URL
    // actual se empuja en la pila "adelante" y se toma la última de la pila
    // "atrás" para convertirla en la actual. Devuelve la nueva URL actual o
    // null si no hay historial para retroceder.
    atras() {
        if (this.backStack.length === 0) {
            return null; // nada a donde retroceder
        }
        this.forwardStack.push(this.current);
        this.current = this.backStack.pop();
        return this.current;
    }

    // Recorre el historial en sentido "adelante" después de haber ido atrás.
    // La URL actual se empuja en la pila "atrás" y se recupera la última de la
    // pila "adelante". Si no hay nada para avanzar, devuelve null.
    adelante() {
        if (this.forwardStack.length === 0) {
            return null; // nada a donde avanzar
        }
        this.backStack.push(this.current);
        this.current = this.forwardStack.pop();
        return this.current;
    }

    obtenerURLActual() {
        return this.current;
    }
}

// Ejemplo de uso simple
if (require.main === module) {
    const nav = new Navegador();
    nav.visitar('https://example.com');
    nav.visitar('https://openai.com');
    nav.visitar('https://github.com');

    console.log('Actual:', nav.obtenerURLActual());
    console.log('Atrás:', nav.atras());
    console.log('Atrás:', nav.atras());
    console.log('Adelante:', nav.adelante());
    console.log('Actual:', nav.obtenerURLActual());
}

module.exports = Navegador;
