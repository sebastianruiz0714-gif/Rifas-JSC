// Configuración básica
const TOTAL_NUMEROS = 100; // puedes cambiarlo a 999, 1000, etc.

const numbersGrid = document.getElementById("numbers-grid");
const cartList = document.getElementById("cart-list");
const cartEmpty = document.getElementById("cart-empty");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const btnComprar = document.getElementById("btn-comprar");
const btnAleatorios = document.getElementById("btn-aleatorios");
const btnEmpezar = document.getElementById("btn-empezar");
const inputPrecio = document.getElementById("precio-numero");
const cartMessage = document.getElementById("cart-message");

let carrito = new Set(); // almacenamos números seleccionados

// Utilidades
function getPrecio() {
  const valor = parseFloat(inputPrecio.value);
  return isNaN(valor) || valor < 0 ? 0 : valor;
}

function actualizarResumen() {
  const cantidad = carrito.size;
  const total = cantidad * getPrecio();

  cartCount.textContent = cantidad.toString();
  cartTotal.textContent = `USD ${total.toFixed(2)}`;

  btnComprar.disabled = cantidad === 0 || getPrecio() === 0;
  cartEmpty.style.display = cantidad === 0 ? "block" : "none";
}

function renderCarrito() {
  cartList.innerHTML = "";
  const numerosOrdenados = Array.from(carrito).sort((a, b) => a - b);

  numerosOrdenados.forEach((num) => {
    const li = document.createElement("li");
    li.className = "cart-item";
    li.innerHTML = `
      <span>N° ${num.toString().padStart(2, "0")}</span>
      <button class="cart-remove" data-numero="${num}">Quitar</button>
    `;
    cartList.appendChild(li);
  });

  actualizarResumen();
}

function toggleNumero(numero) {
  if (carrito.has(numero)) {
    carrito.delete(numero);
  } else {
    carrito.add(numero);
  }
  syncSelectionUI();
  renderCarrito();
}

function syncSelectionUI() {
  const celdas = numbersGrid.querySelectorAll(".number-cell");
  celdas.forEach((cell) => {
    const num = Number(cell.dataset.numero);
    if (carrito.has(num)) {
      cell.classList.add("selected");
    } else {
      cell.classList.remove("selected");
    }
  });
}

function generarGrid() {
  numbersGrid.innerHTML = "";
  for (let i = 1; i <= TOTAL_NUMEROS; i++) {
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "number-cell";
    cell.dataset.numero = String(i);
    cell.textContent = i.toString().padStart(2, "0");
    cell.addEventListener("click", () => toggleNumero(i));
    numbersGrid.appendChild(cell);
  }
}

function agregarAleatorios(cantidad) {
  const disponibles = [];
  for (let i = 1; i <= TOTAL_NUMEROS; i++) {
    if (!carrito.has(i)) disponibles.push(i);
  }
  if (disponibles.length === 0) return;

  for (let i = 0; i < cantidad && disponibles.length > 0; i++) {
    const idx = Math.floor(Math.random() * disponibles.length);
    const num = disponibles.splice(idx, 1)[0];
    carrito.add(num);
  }
  syncSelectionUI();
  renderCarrito();
}

function confirmarCompra() {
  if (carrito.size === 0) return;
  const numeros = Array.from(carrito).sort((a, b) => a - b);
  const total = (carrito.size * getPrecio()).toFixed(2);

  // Aquí es donde podrías integrar tu pasarela de pago real.
  // Por ahora solo mostraremos un mensaje de demo.
  cartMessage.textContent = `Compra simulada: ${numeros.length} números (${numeros
    .map((n) => n.toString().padStart(2, "0"))
    .join(", ")}) por USD ${total}. Personaliza esta parte para conectar tu pago real.`;

  // Si quieres vaciar el carrito luego de "comprar", descomenta:
  // carrito.clear();
  // syncSelectionUI();
  // renderCarrito();
}

// Eventos
btnAleatorios.addEventListener("click", () => agregarAleatorios(5));

btnComprar.addEventListener("click", () => {
  confirmarCompra();
});

inputPrecio.addEventListener("change", () => {
  actualizarResumen();
});

if (btnEmpezar) {
  btnEmpezar.addEventListener("click", () => {
    const section = document.getElementById("numeros");
    section?.scrollIntoView({ behavior: "smooth" });
  });
}

cartList.addEventListener("click", (e) => {
  const target = e.target;
  if (target instanceof HTMLElement && target.matches(".cart-remove")) {
    const numero = Number(target.dataset.numero);
    carrito.delete(numero);
    syncSelectionUI();
    renderCarrito();
  }
});

// Año del footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear().toString();
}

// Inicialización
generarGrid();
renderCarrito();


