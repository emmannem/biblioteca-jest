class Libro {
  constructor(id, titulo, autor) {
    this.id = id;
    this.titulo = titulo;
    this.autor = autor;
    this.disponible = true;
  }
}

// Navegador
if (typeof window !== "undefined") {
  window.Libro = Libro;
}

// Jest
if (typeof module !== "undefined") {
  module.exports = Libro;
}
