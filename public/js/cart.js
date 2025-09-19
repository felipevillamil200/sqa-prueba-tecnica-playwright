function addToCart(nombre, precio) {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  carrito.push({ nombre, precio });
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

function renderCart() {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  const itemsList = document.getElementById("items");
  const totalEl = document.getElementById("total");
  const emptyEl = document.getElementById("empty");

  if (!itemsList || !totalEl || !emptyEl) return;

  itemsList.innerHTML = "";

  if (carrito.length === 0) {
    emptyEl.style.display = "block";
    totalEl.textContent = "Total: 0";
    return;
  }

  emptyEl.style.display = "none";
  let total = 0;

  carrito.forEach((p, index) => {
    const li = document.createElement("li");
    li.setAttribute("data-testid", "producto");

    const nombreEl = document.createElement("span");
    nombreEl.className = "nombre";
    nombreEl.innerText = p.nombre;

    const precioEl = document.createElement("span");
    precioEl.className = "precio";
    precioEl.innerText = p.precio;

    const btnEliminar = document.createElement("button");
    btnEliminar.innerText = "Eliminar";
    btnEliminar.addEventListener("click", () => {
      carrito.splice(index, 1);
      localStorage.setItem("carrito", JSON.stringify(carrito));
      renderCart();
    });

    li.appendChild(nombreEl);
    li.appendChild(precioEl);
    li.appendChild(btnEliminar);
    itemsList.appendChild(li);

    total += p.precio;
  });

  totalEl.textContent = `Total: ${total}`;
}

function initProductPage() {
  const botones = document.querySelectorAll('[aria-label="Agregar al carrito"]');
  botones.forEach((boton) => {
    boton.addEventListener("click", () => {
      const productoEl = boton.parentElement;
      const nombre = productoEl.querySelector(".nombre").innerText;
      const precio = parseFloat(productoEl.querySelector(".precio").innerText);
      addToCart(nombre, precio);
      // alert(`${nombre} agregado al carrito`); // desactivado para tests
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("items")) {
    renderCart();
  } else {
    initProductPage();
  }
});

