const BibliotecaService = require("../src/bibliotecaService");

describe("Pruebas Unitarias - BibliotecaService", () => {
  it("Debera agregar un libro correctamente al catalogo", () => {
    // Patrón AAA

    // Arrange(Preparar)
    const biblioteca = new BibliotecaService();

    // Act(Actuar)
    biblioteca.agregarLibro(1, "1984", "George Orwell");
    const libros = biblioteca.obtenerLibros();

    // Assert(Validar)
    expect(libros.length).toBe(1);
    expect(libros[0].titulo).toBe("1984");
    expect(libros[0].autor).toBe("George Orwell");
  });

  xit("Debera buscar un libro correctamente", () => {
    const biblioteca = new BibliotecaService();
    biblioteca.agregarLibro(1, "1984", "George Orwell");
    expect(biblioteca.buscarLibro("1984")).toBe;
    console.log(biblioteca.buscarLibro("1984"));
  });
});
