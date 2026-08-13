// =========================================
// SISTEMA DE INVENTARIO - GUIA 3 ADSO
// Arreglos, objetos, métodos y JSON
// =========================================


// =========================================
// 1. ARREGLO DE OBJETOS
// =========================================

let productos = [
    {
        id: 1,
        nombre: "Mouse inalámbrico",
        categoria: "Periféricos",
        precio: 45000,
        stock: 12,
        estado: "Disponible"
    },
    {
        id: 2,
        nombre: "Teclado mecánico",
        categoria: "Periféricos",
        precio: 120000,
        stock: 5,
        estado: "Disponible"
    },
    {
        id: 3,
        nombre: "Monitor 24 pulgadas",
        categoria: "Monitores",
        precio: 650000,
        stock: 3,
        estado: "Bajo"
    },
    {
        id: 4,
        nombre: "Memoria USB 64GB",
        categoria: "Almacenamiento",
        precio: 35000,
        stock: 20,
        estado: "Disponible"
    }
];

let contadorId = 5;


// =========================================
// 2. REFERENCIAS AL DOM
// =========================================

const formulario = document.querySelector("#formProducto");

const inputNombre = document.querySelector("#nombre");
const inputCategoria = document.querySelector("#categoria");
const inputPrecio = document.querySelector("#precio");
const inputStock = document.querySelector("#stock");

const mensajeFormulario = document.querySelector("#mensajeFormulario");

const busqueda = document.querySelector("#busqueda");
const filtroCategoria = document.querySelector("#filtroCategoria");
const filtroStock = document.querySelector("#filtroStock");
const ordenamiento = document.querySelector("#ordenamiento");

const tablaBody = document.querySelector("#tablaBody");
const estadoVacio = document.querySelector("#estadoVacio");
const contadorResultados = document.querySelector("#contadorResultados");

const totalProductos = document.querySelector("#totalProductos");
const totalUnidades = document.querySelector("#totalUnidades");
const valorInventario = document.querySelector("#valorInventario");
const productosStockBajo = document.querySelector("#productosStockBajo");

const btnMostrarJSON = document.querySelector("#btnMostrarJSON");
const btnLimpiarFiltros = document.querySelector("#btnLimpiarFiltros");


// =========================================
// 3. FUNCIÓN PARA DETERMINAR EL ESTADO
// =========================================

function obtenerEstado(stock) {

    if (stock === 0) {
        return "Agotado";
    }

    if (stock <= 5) {
        return "Bajo";
    }

    return "Disponible";
}


// =========================================
// 4. FUNCIÓN PARA FORMATEAR PRECIOS
// =========================================

function formatearPrecio(valor) {

    return new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0
    }).format(valor);
}


// =========================================
// 5. MOSTRAR PRODUCTOS
// =========================================

function mostrarProductos(lista = productos) {

    tablaBody.innerHTML = "";

    contadorResultados.textContent =
        `${lista.length} producto${lista.length !== 1 ? "s" : ""}`;


    if (lista.length === 0) {

        estadoVacio.style.display = "block";

        return;
    }


    estadoVacio.style.display = "none";


    lista.forEach((producto) => {

        const fila = document.createElement("tr");

        let claseEstado = "available";

        if (producto.estado === "Bajo") {
            claseEstado = "low";
        }

        if (producto.estado === "Agotado") {
            claseEstado = "empty";
        }


        fila.innerHTML = `
            <td>#${producto.id}</td>

            <td>
                <strong>${producto.nombre}</strong>
            </td>

            <td>${producto.categoria}</td>

            <td>${formatearPrecio(producto.precio)}</td>

            <td>${producto.stock}</td>

            <td>
                <span class="status ${claseEstado}">
                    ${producto.estado}
                </span>
            </td>

            <td>
                <button
                    class="btn-delete"
                    onclick="eliminarProducto(${producto.id})"
                >
                    Eliminar
                </button>
            </td>
        `;

        tablaBody.appendChild(fila);
    });
}


// =========================================
// 6. ACTUALIZAR ESTADÍSTICAS
// =========================================

function actualizarEstadisticas(lista = productos) {

    totalProductos.textContent = productos.length;


    // reduce para calcular todas las unidades
    const unidades = productos.reduce((total, producto) => {

        return total + producto.stock;

    }, 0);


    totalUnidades.textContent = unidades;


    // reduce para calcular el valor total del inventario
    const valorTotal = productos.reduce((total, producto) => {

        return total + (producto.precio * producto.stock);

    }, 0);


    valorInventario.textContent = formatearPrecio(valorTotal);


    // filter para encontrar productos con stock bajo
    const stockBajo = productos.filter((producto) => {

        return producto.stock > 0 && producto.stock <= 5;

    });


    productosStockBajo.textContent = stockBajo.length;
}


// =========================================
// 7. AGREGAR PRODUCTO
// =========================================

formulario.addEventListener("submit", (evento) => {

    evento.preventDefault();


    const nombre = inputNombre.value.trim();
    const categoria = inputCategoria.value;
    const precio = Number(inputPrecio.value);
    const stock = Number(inputStock.value);


    // Validaciones

    if (nombre === "") {

        mostrarMensaje(
            "El nombre del producto es obligatorio.",
            "error"
        );

        inputNombre.focus();

        return;
    }


    if (categoria === "") {

        mostrarMensaje(
            "Debes seleccionar una categoría.",
            "error"
        );

        inputCategoria.focus();

        return;
    }


    if (precio <= 0 || Number.isNaN(precio)) {

        mostrarMensaje(
            "El precio debe ser mayor que cero.",
            "error"
        );

        inputPrecio.focus();

        return;
    }


    if (stock < 0 || Number.isNaN(stock)) {

        mostrarMensaje(
            "El stock debe ser mayor o igual a cero.",
            "error"
        );

        inputStock.focus();

        return;
    }


    // Crear objeto producto

    const nuevoProducto = {

        id: contadorId++,

        nombre: nombre,

        categoria: categoria,

        precio: precio,

        stock: stock,

        estado: obtenerEstado(stock)

    };


    // Agregar objeto al arreglo

    productos.push(nuevoProducto);


    // Actualizar interfaz

    mostrarProductos();
    actualizarEstadisticas();


    mostrarMensaje(
        "Producto agregado correctamente.",
        "success"
    );


    formulario.reset();
});


// =========================================
// 8. MOSTRAR MENSAJES
// =========================================

function mostrarMensaje(texto, tipo) {

    mensajeFormulario.textContent = texto;

    mensajeFormulario.className = `form-message ${tipo}`;


    setTimeout(() => {

        mensajeFormulario.textContent = "";

        mensajeFormulario.className = "form-message";

    }, 3000);
}


// =========================================
// 9. BUSCAR Y FILTRAR
// =========================================

function obtenerProductosFiltrados() {

    let resultado = [...productos];


    // filter para buscar por nombre

    const textoBusqueda = busqueda.value
        .trim()
        .toLowerCase();


    if (textoBusqueda !== "") {

        resultado = resultado.filter((producto) => {

            return producto.nombre
                .toLowerCase()
                .includes(textoBusqueda);

        });
    }


    // filter para categoría

    if (filtroCategoria.value !== "Todas") {

        resultado = resultado.filter((producto) => {

            return producto.categoria === filtroCategoria.value;

        });
    }


    // filter para estado del stock

    if (filtroStock.value === "Disponible") {

        resultado = resultado.filter((producto) => {

            return producto.stock > 5;

        });
    }


    if (filtroStock.value === "Bajo") {

        resultado = resultado.filter((producto) => {

            return producto.stock > 0 && producto.stock <= 5;

        });
    }


    return resultado;
}


// =========================================
// 10. ORDENAMIENTO
// =========================================

function ordenarProductos(lista) {

    const tipoOrden = ordenamiento.value;


    if (tipoOrden === "nombreAsc") {

        return [...lista].sort((a, b) => {

            return a.nombre.localeCompare(b.nombre);

        });
    }


    if (tipoOrden === "precioAsc") {

        return [...lista].sort((a, b) => {

            return a.precio - b.precio;

        });
    }


    if (tipoOrden === "precioDesc") {

        return [...lista].sort((a, b) => {

            return b.precio - a.precio;

        });
    }


    if (tipoOrden === "stockAsc") {

        return [...lista].sort((a, b) => {

            return a.stock - b.stock;

        });
    }


    return lista;
}


// =========================================
// 11. ACTUALIZAR TABLA SEGÚN CONTROLES
// =========================================

function actualizarVista() {

    let resultado = obtenerProductosFiltrados();

    resultado = ordenarProductos(resultado);

    mostrarProductos(resultado);
}


// =========================================
// 12. EVENTOS DE BÚSQUEDA Y FILTROS
// =========================================

busqueda.addEventListener("input", actualizarVista);

filtroCategoria.addEventListener("change", actualizarVista);

filtroStock.addEventListener("change", actualizarVista);

ordenamiento.addEventListener("change", actualizarVista);


// =========================================
// 13. ELIMINAR PRODUCTO
// =========================================

function eliminarProducto(id) {

    const confirmar = confirm(
        "¿Estás seguro de que deseas eliminar este producto?"
    );


    if (!confirmar) {
        return;
    }


    productos = productos.filter((producto) => {

        return producto.id !== id;

    });


    mostrarProductos();

    actualizarEstadisticas();


    mostrarMensaje(
        "Producto eliminado correctamente.",
        "success"
    );
}


// =========================================
// 14. MOSTRAR JSON
// =========================================

btnMostrarJSON.addEventListener("click", () => {

    // Convertir arreglo de objetos a texto JSON

    const productosJSON = JSON.stringify(
        productos,
        null,
        2
    );


    console.log("========== DATOS EN JSON ==========");

    console.log(productosJSON);


    // Recuperar nuevamente los datos

    const productosRecuperados =
        JSON.parse(productosJSON);


    console.log("========== DATOS RECUPERADOS ==========");

    console.log(productosRecuperados);


    alert(
        "Conversión JSON realizada correctamente. Revisa la consola del navegador."
    );
});


// =========================================
// 15. LIMPIAR FILTROS
// =========================================

btnLimpiarFiltros.addEventListener("click", () => {

    busqueda.value = "";

    filtroCategoria.value = "Todas";

    filtroStock.value = "Todos";

    ordenamiento.value = "ninguno";


    actualizarVista();
});


// =========================================
// 16. INICIALIZAR APLICACIÓN
// =========================================

mostrarProductos();

actualizarEstadisticas();


// =========================================
// FIN DEL SISTEMA
// =========================================