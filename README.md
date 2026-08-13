# Sistema de Inventario — Guía 3 ADSO

## Descripción

Sistema web de gestión de inventario desarrollado como proyecto integrador de la Guía 3 del Trimestre 2 del programa de Análisis y Desarrollo de Software (ADSO).

El proyecto permite registrar y administrar productos utilizando JavaScript, arreglos de objetos y estructuras de datos en memoria.

La aplicación implementa operaciones de registro, visualización, búsqueda, filtrado, ordenamiento, cálculo de estadísticas y conversión de datos a formato JSON.

## Tecnologías utilizadas

* HTML5
* CSS3
* JavaScript
* JSON
* DOM (Document Object Model)

## Estructura del proyecto

```text
guia-3-trimestre-2/
│
├── index.html
├── README.md
│
├── css/
│   └── styles.css
│
└── js/
    └── app.js
```

## Funcionalidades

### Registro de productos

Permite agregar nuevos productos mediante un formulario con los siguientes datos:

* Nombre
* Categoría
* Precio
* Stock
* Estado

El formulario valida que los campos obligatorios estén completos y que el precio y el stock tengan valores válidos.

### Listado de productos

Los productos registrados se almacenan en un arreglo de objetos y se muestran dinámicamente en una tabla HTML.

### Búsqueda

Permite buscar productos por nombre utilizando texto ingresado por el usuario.

### Filtros

La aplicación permite filtrar los productos por:

* Categoría
* Estado del stock

### Ordenamiento

Los productos pueden ordenarse por:

* Nombre
* Precio de menor a mayor
* Precio de mayor a menor
* Stock de menor a mayor

### Estadísticas

El sistema muestra:

* Cantidad total de productos.
* Cantidad total de unidades.
* Valor total del inventario.
* Cantidad de productos con stock bajo.

Para realizar cálculos se utiliza el método `reduce()`.

### JSON

La aplicación permite convertir el arreglo de productos a formato JSON mediante `JSON.stringify()` y posteriormente recuperar los datos mediante `JSON.parse()`.

La información se muestra en la consola del navegador como prueba de la conversión.

## Métodos de JavaScript utilizados

Durante el desarrollo se utilizaron diferentes métodos para trabajar con arreglos de objetos:

* `push()` para agregar productos.
* `forEach()` para recorrer y mostrar productos.
* `filter()` para búsquedas y filtros.
* `sort()` para ordenar información.
* `reduce()` para realizar cálculos.
* `JSON.stringify()` para convertir datos a JSON.
* `JSON.parse()` para recuperar los datos desde JSON.

## Ejecución

1. Descargar o clonar el proyecto.
2. Abrir la carpeta `guia-3-trimestre-2` en Visual Studio Code.
3. Abrir el archivo `index.html`.
4. Ejecutar el proyecto utilizando Live Server o abrir directamente el archivo HTML en un navegador.
5. Utilizar el formulario para registrar productos y probar las diferentes funcionalidades.

## Almacenamiento

Los datos se manejan únicamente en memoria durante la ejecución de la página.

No se utiliza `LocalStorage`, ya que la persistencia de datos corresponde a la siguiente guía de aprendizaje.

## Objetivo académico

El proyecto tiene como objetivo aplicar los conceptos de arreglos, objetos, arreglos de objetos, manipulación de colecciones, DOM y JSON en una aplicación web funcional.

También prepara las bases necesarias para trabajar posteriormente con persistencia mediante `LocalStorage`.

## Autor

Proyecto académico desarrollado para el programa de Análisis y Desarrollo de Software (ADSO), Trimestre 2.

## Estado del proyecto

Proyecto funcional y preparado para pruebas, evidencias y sustentación.
