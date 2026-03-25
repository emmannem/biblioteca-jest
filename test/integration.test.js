const BibliotecaService = require("../src/bibliotecaService");
const Libro = require("../src/modelo");

describe("Pruebas de Integración - Biblioteca", () => {
  xtest("Debe crear y almacenar correctamente un objeto Libro", () => {
    const biblioteca = new BibliotecaService();

    biblioteca.agregarLibro(1, "El Quijote", "Miguel de Cervantes");

    const libros = biblioteca.obtenerLibros();

    expect(libros.length).toBe(1);

    expect(libros[0]).toBeInstanceOf(Libro);

    expect(libros[0].titulo).toBe("El Quijote");
    expect(libros[0].autor).toBe("Miguel de Cervantes");
  });
});
