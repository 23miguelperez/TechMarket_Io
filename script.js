const productos = [
    { id: 1, nombre: "Teclado Mecánico", precio: 30, categoria: "perifericos" },
    { id: 2, nombre: "Ratón Gaming", precio: 20, categoria: "perifericos" },
    { id: 3, nombre: "Monitor 4K", precio: 200, categoria: "pantallas" },
    { id: 4, nombre: "Portátil Pro", precio: 800, categoria: "ordenadores" }
];

let carrito = [];

// 1. Mostrar productos dinámicamente
function renderProductos(filtro = 'todos') {
    const contenedor = document.getElementById('productos-lista');
    contenedor.innerHTML = '';
    
    const lista = filtro === 'todos' ? productos : productos.filter(p => p.categoria === filtro);

    lista.forEach(p => {
        const card = document.createElement('div');
        card.className = 'producto-card';
        card.innerHTML = `
            <h4>${p.nombre}</h4>
            <p class="price">$${p.precio}</p>
            <button class="btn-add" onclick="agregar(${p.id})">Añadir al carrito</button>
        `;
        contenedor.appendChild(card);
    });
}

// 2. Lógica del Carrito
function agregar(id) {
    const prod = productos.find(p => p.id === id);
    carrito.push(prod);
    actualizarCarrito();
}

function actualizarCarrito() {
    const lista = document.getElementById('lista-carrito');
    const totalUI = document.getElementById('total-precio');
    lista.innerHTML = '';
    
    let total = 0;
    carrito.forEach(p => {
        const li = document.createElement('li');
        li.innerHTML = `<span>${p.nombre}</span> <span>$${p.precio}</span>`;
        lista.appendChild(li);
        total += p.precio;
    });
    totalUI.textContent = `$${total}`;
}

// 3. Validación de Formulario
document.getElementById('form-compra').addEventListener('submit', function(e) {
    e.preventDefault();
    const erroresDiv = document.getElementById('errores');
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const p1 = document.getElementById('pass').value;
    const p2 = document.getElementById('pass2').value;
    
    let errores = [];
    if(!nombre || !email || !p1 || !p2) errores.push("Rellena todos los campos");
    if(!email.includes('@')) errores.push("Email no válido");
    if(p1 !== p2) errores.push("Las contraseñas no coinciden");

    if(errores.length > 0) {
        erroresDiv.innerHTML = errores.join(' | ');
    } else {
        alert("¡Compra exitosa!");
        carrito = [];
        actualizarCarrito();
        this.reset();
    }
});

// ESTO ASEGURA QUE LOS PRODUCTOS SE VEAN NADA MÁS CARGAR
document.addEventListener('DOMContentLoaded', () => {
    renderProductos();
});
