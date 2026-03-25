const Libro = require("./modelo");

class BibliotecaService {
  constructor() {
    this.libros = [];
    this.prestamos = [];
  }

  agregarLibro(id, titulo, autor) {
    const libro = new Libro(id, titulo, autor);
    this.libros.push(libro);
    return libro;
  }

  buscarLibro(titulo) {
    return this.libros.find((l) => l.titulo === titulo);
  }

  prestarLibro(titulo, usuario) {
    const libro = this.buscarLibro(titulo);

    if (!libro) {
      throw new Error("Libro no encontrado");
    }

    if (!libro.disponible) {
      throw new Error("Libro no disponible");
    }

    libro.disponible = false;

    const prestamo = {
      libro: libro.titulo,
      usuario,
    };

    this.prestamos.push(prestamo);

    return prestamo;
  }

  obtenerPrestamos() {
    return this.prestamos;
  }

  obtenerLibros() {
    return this.libros;
  }
}

// Navegador
if (typeof window !== "undefined") {
  window.BibliotecaService = BibliotecaService;
}

// Jest
if (typeof module !== "undefined") {
  module.exports = BibliotecaService;
}
