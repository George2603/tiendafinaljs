let productos = [];
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Elementos del DOM
const productoSelect = document.getElementById("productoSelect");
const cantidadInput = document.getElementById("cantidadInput");
const agregarBtn = document.getElementById("agregarBtn");
const vaciarBtn = document.getElementById("vaciarBtn");
const carritoLista = document.getElementById("carritoLista");
const totalTexto = document.getElementById("total");
const mensajeError = document.getElementById("mensajeError");

// Cargar productos desde JSON
fetch("productos.json")
  .then((response) => response.json())
  .then((data) => {
    productos = data;
    cargarProductos();
    mostrarCarrito();
  });

// Cargar productos en el select
function cargarProductos() {
  productoSelect.innerHTML = "";

  productos.forEach((prod, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = `${prod.nombre} - $${prod.precio}`;
    productoSelect.appendChild(option);
  });
}

// Mostrar carrito
function mostrarCarrito() {
  carritoLista.innerHTML = "";
  let total = 0;

  carrito.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.nombre} x ${item.cantidad} = $${item.precio * item.cantidad}`;
    carritoLista.appendChild(li);
    total += item.precio * item.cantidad;
  });

  totalTexto.textContent = `Total: $${total}`;
}

// Guardar en localStorage
function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

// Evento agregar
agregarBtn.addEventListener("click", () => {
  const productoIndex = productoSelect.value;
  const cantidad = parseInt(cantidadInput.value);

  if (!cantidad || cantidad <= 0) {
    mensajeError.textContent = "Ingresá una cantidad válida";
    return;
  }

  mensajeError.textContent = "";

  const producto = productos[productoIndex];

  carrito.push({
    nombre: producto.nombre,
    precio: producto.precio,
    cantidad: cantidad,
  });

  guardarCarrito();
  mostrarCarrito();
  cantidadInput.value = "";
});

// Evento vaciar
vaciarBtn.addEventListener("click", () => {
  carrito = [];
  guardarCarrito();
  mostrarCarrito();
});
