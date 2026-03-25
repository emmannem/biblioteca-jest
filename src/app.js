const biblioteca = new BibliotecaService();

function agregarLibro() {
  const titulo = document.getElementById("titulo").value;
  const autor = document.getElementById("autor").value;

  if (!titulo || !autor) {
    alert("Debe completar todos los campos");
    return;
  }

  biblioteca.agregarLibro(Date.now, titulo, autor);

  mostrarLibros();

  limpiarFormulario();
}

function mostrarLibros() {
  const lista = document.getElementById("listaLibros");

  lista.innerHTML = "";

  biblioteca.libros.forEach((libro) => {
    const item = document.createElement("li");

    item.className = "list-group-item";

    item.textContent = `${libro.titulo} - ${libro.autor}`;

    lista.appendChild(item);
  });
}

function limpiarFormulario() {
  document.getElementById("titulo").value = "";
  document.getElementById("autor").value = "";
}
