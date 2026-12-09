
const API_URL = 'https://fakestoreapi.com/products';

let productosGlobales = [];

fetch(API_URL)
    .then(response => response.json())
    .then(data => {
        productosGlobales = data
        dibujarProductos(productosGlobales);
        adjuntarEventos();
    })



     function crearCardProducto(producto) {
        const titulo = producto.title.substring(0, 20) + '...';
        return `
        <div class="producto">
         <img src="${producto.image}" alt="${producto.title}">
         <div class="producto-descripcion">
            <span>${producto.category}</span>
            <h5>${titulo}</h5>
            <h4>$${producto.price.toFixed(2)}</h4>
         </div>
         <a id="btn-ver-${producto.id}" class="ver-descripcion">Ver descripción</a>
         <a id="btn-agregar-${producto.id}" class="carrito"><i class="fal fa-shopping-cart"></i> Agregar</a>
        </div>
        `;
    }


function dibujarProductos(productos) {
    const contenedor = document.querySelector('.productos-container');
    contenedor.innerHTML = productos.map(p => crearCardProducto(p)).join("");
}


function adjuntarEventos() {
    productosGlobales.forEach(producto => {
        const boton = document.getElementById(`btn-agregar-${producto.id}`);
        if(boton) {
            boton.addEventListener('click', () => {
                agregarAlCarrito(producto);
            });
        }
        const btnVer = document.getElementById(`btn-ver-${producto.id}`);
        if(btnVer) {
            btnVer.addEventListener('click', () => {
                abrirModal(producto);
            });
        }
        })
}



function agregarAlCarrito(producto) {
    let carrito = JSON.parse(localStorage.getItem('carritoDeCompras')) || [];

    const indiceExistente = carrito.findIndex(
        item => item.id === producto.id
    );

    if (indiceExistente !== -1) {
        carrito[indiceExistente].cantidad++;
    } else {
        carrito.push({
            id: producto.id,
            title: producto.title,
            price: producto.price,
            image: producto.image,
            cantidad: 1
        });
    }

    localStorage.setItem('carritoDeCompras', JSON.stringify(carrito));

    alert(`Producto "${producto.title}" agregado al carrito.`);
}


function abrirModal(producto) {
    document.getElementById('modalImagen').src = producto.image;
    document.getElementById('modalImagen').alt = producto.title;
    document.getElementById('modalTitulo').textContent = producto.title;
    document.getElementById('modalDescripcion').textContent = producto.description;
    document.getElementById('modalPrecio').textContent = `$${producto.price.toFixed(2)}`;
    document.getElementById('overlayModal').classList.add('visible');
}

function cerrarModal() {
    document.getElementById('overlayModal').classList.remove('visible');
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('btnCerrarModal').addEventListener('click', cerrarModal);  
    document.getElementById('overlayModal').addEventListener('click', (e) => {  
        if (e.target === document.getElementById('overlayModal')) {
            cerrarModal();
        }
    });
})