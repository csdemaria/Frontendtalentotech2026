document.addEventListener('DOMContentLoaded', () => {
    cargarProductosCarrito();

    const tabla = document.querySelector('#tabla_carrito');

    tabla.addEventListener('click', (e) => {
        const boton = e.target.closest('.remove-btn');

        if (boton) {
            const id = Number(boton.dataset.id);

            let carrito = JSON.parse(localStorage.getItem('carritoDeCompras')) || [];

            carrito = carrito.filter(producto => producto.id !== id);

            localStorage.setItem('carritoDeCompras', JSON.stringify(carrito));

            tabla.innerHTML = '';
            cargarProductosCarrito();
        }
    });
});

function cargarProductosCarrito(){
    const carrito = JSON.parse(localStorage.getItem('carritoDeCompras')) || [];
    const tabla = document.querySelector('#tabla_carrito');

    let subtotal = 0;

    if (carrito.length === 0){
        tabla.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 20px;">
                    Tu carrito está vacío. Agregá productos desde la 
                    <a href="tienda.html">tienda</a> o desde el 
                    <a href="../index.html">home</a>.
                </td>
            </tr>`;
    } else {
        carrito.forEach(producto => {
            tabla.innerHTML += creaFilaProducto(producto);
            subtotal += producto.price * producto.cantidad;
        });
    }

    actualizarTotal(subtotal);

}

function creaFilaProducto(producto){
    const subtotalProducto = producto.price * producto.cantidad
    const titulo = producto.title.substring(0, 20) + '...';
    return `
        <tr>
            <td>
                <button class="remove-btn" data-id="${producto.id}">
                    x
                </button>
            </td>
            <td>
                <img src="${producto.image}" alt="${producto.title}" style="height:80px; width:auto; object-fit:contain;">
            </td>
            <td>${titulo}</td>
            <td>$${producto.price.toFixed(2)}</td>
            <td>
                <input type="number" value="${producto.cantidad}" min="1" class="cantidad-producto" data-id="${producto.id}">
            </td>
            <td>$${subtotalProducto}</td>
        </tr>
    `;
}


function actualizarTotal(subtotal){
    document.querySelector('#subtotal_carrito').textContent = `$${subtotal.toFixed(2)}`;
    document.querySelector('#envio_carrito').textContent = `$0.00`;
    document.querySelector('#total_carrito').textContent = `$${subtotal.toFixed(2)}`;
    
}