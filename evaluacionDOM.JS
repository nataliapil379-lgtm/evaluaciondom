
const titulo = document.querySelector("#titulo"); 
console.log(titulo);

const mensaje = document.querySelector("#mensaje"); 
console.log(mensaje);

const producto = document.querySelector("#producto"); 
console.log(producto);

const precio = document.querySelector("#precio"); 
console.log(precio);

const stock = document.querySelector("#stock"); 
console.log(stock);


// ETAPA 2-MODIFICAR CONTENIDO Y ATRIBUTOS

//MODIFICAR titulo
titulo.textContent="storeApp-gestion de inventario";

//modificar mensaje
mensaje.textContent="producto registrado correctamente";

//modificar producto
producto.textContent="laptop lenovo thinkpad";


//ATRIBUTOS

console.log("ID del producto:", producto.dataset.id);
console.log("Precio:", producto.dataset.precio);


// Agregar atributo data-stock
producto.dataset.stock = "5";

console.log("Stock:", producto.dataset.stock);

//eliminar atributo

producto.removeAttribute("titulo");


// ETAPA 3

// 3.1 — Padding de 30px
producto.style.padding = "30px";

// 3.2 y 3.3 — Destacar
const btnDestacar = document.querySelector("#btnDestacar");

btnDestacar.addEventListener("click", function () {
    producto.classList.toggle("destacada");

    console.log(
        "¿Producto destacado?:",
        producto.classList.contains("destacada")
    );
});

// 3.4 — Desactivar
const btnDesactivar = document.querySelector("#btnDesactivar");

btnDesactivar.addEventListener("click", function () {
    producto.classList.add("inactiva");
});

// 3.5 — Comprobar si está destacada
console.log(
    "¿Producto destacado?:",
    producto.classList.contains("destacada")
);
