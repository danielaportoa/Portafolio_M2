# Portafolio_M2

Nombre del Proyecto Tienda Tech - E-commerce Frontend

📖 Descripción del Proyecto

Este proyecto consiste en el desarrollo del Frontend para una tienda de comercio electrónico (E-commerce). El objetivo principal es crear una interfaz de usuario intuitiva y responsiva que permita a los clientes visualizar productos, ver sus detalles y simular un proceso de compra.

Este repositorio representa la Fase 1 del proyecto final, enfocada en la maquetación, la navegación y la lógica visual utilizando React.

🚀 Funcionalidades Principales

Barra de Navegación (Navbar): Navegación fluida entre el inicio y el carrito.

Catálogo de Productos: Visualización de productos en formato de tarjetas (grid) con imagen, precio y título.

Página de Detalle: Vista individual para cada producto con descripción ampliada y especificaciones.

Carrito de Compras: Contador dinámico de artículos agregados y vista resumen del carrito.

Diseño Responsivo: Adaptable a dispositivos móviles y escritorio.

🛠️ Tecnologías Empleadas

HTML5 Estructura Semántica Base del DOM y contenedores principales.
Tailwind CSS: Framework de utilidades para el estilizado rápido y responsivo.
JavaScript (ES6+): Lógica de estado y manejo de eventos.

Documentación Técnica: ShopOnline

1. Visión General del Proyecto

ShopOnline es una aplicación de comercio electrónico del lado del cliente (Frontend) diseñada como una Single Page Application (SPA). Su objetivo es simular la experiencia de compra completa —desde la exploración de productos hasta la gestión del carrito— sin depender de un servidor Backend para la lógica de presentación.

El proyecto destaca por su arquitectura "Zero-Build", funcionando directamente en el navegador sin necesidad de compiladores como Webpack o Vite.

2. Stack Tecnológico

Tecnología

Rol en el Proyecto

Justificación

HTML5

Estructura Semántica

Base del DOM y contenedores principales.

Tailwind CSS (CDN)

Estilos y Diseño

Permite un diseño rápido, responsivo y moderno mediante clases utilitarias sin escribir CSS tradicional.

JavaScript (ES6)

Lógica y Control

Maneja el estado, el enrutamiento simulado y la manipulación del DOM.

Lucide Icons

Iconografía

Provee iconos vectoriales (SVG) ligeros para mejorar la UI.

3. Arquitectura del Software

3.1 Estructura del Archivo (index.html)

El código es monolítico (todo en un archivo) para facilitar la portabilidad, dividido en cuatro secciones lógicas:

Head & Estilos: Importación de librerías y definiciones CSS críticas (animaciones).

Estructura Estática: Elementos que persisten en todas las vistas (Navbar, Modal, Footer).

Contenedor Dinámico (#app-content): El área donde JavaScript inyecta las diferentes "páginas" (Vistas).

Lógica (Script): Definición de datos, estado y funciones.

3.2 Gestión del Estado (State Management)

La aplicación utiliza un patrón de estado centralizado simple mediante variables globales:

carrito: Array [] que almacena los objetos de productos seleccionados.

productoSeleccionado: Objeto o null que guarda temporalmente el producto que el usuario está viendo en detalle.

4. Descripción de Módulos y Funciones

4.1 Módulo de Datos

Los productos no se obtienen de una API real, sino que se simulan mediante una constante PRODUCTOS (Array de objetos JSON). Esto permite que la aplicación sea autónoma.

4.2 Sistema de Navegación (Enrutamiento)

A diferencia de los enlaces HTML tradicionales (<a href="...">), la navegación se controla mediante JavaScript para evitar la recarga de la página.

Función navegar(vista, productoId):

Limpia el contenedor principal (innerHTML = '').

Evalúa qué vista renderizar (inicio, detalle, carrito).

Ejecuta la función de renderizado correspondiente.

Reinicializa los iconos de Lucide para que aparezcan en el nuevo contenido inyectado.

4.3 Funciones de Renderizado

Estas funciones generan cadenas de texto HTML (Template Strings) con los datos incrustados y las insertan en el DOM.

renderizarCatalogo(container): Itera sobre el array PRODUCTOS y crea las tarjetas (cards) de la cuadrícula.

renderizarDetalle(container, producto): Genera la vista inmersiva del producto específico seleccionado.

renderizarCarrito(container):

Si el carrito está vacío, muestra un mensaje amigable.

Si tiene ítems, genera la lista y calcula el total usando reduce().

4.4 Lógica de Negocio (Carrito)

agregarAlCarrito(productoId): Busca el producto por ID y lo empuja al array carrito. Luego dispara las actualizaciones visuales (Badge y Modal).

actualizarBadgeCarrito(): Controla la visibilidad del pequeño contador rojo sobre el icono del carrito en el menú.

4.5 Interfaz de Usuario (UI)

Modal: Se controla mediante clases CSS (hidden). Se utiliza setTimeout para cerrarlo automáticamente después de 2 segundos, mejorando la experiencia de usuario (UX).

Menú Móvil: Un toggle simple que muestra u oculta el menú vertical en pantallas pequeñas.

5. Guía de Mantenimiento

Agregar nuevos productos

Para añadir más ítems a la tienda, no es necesario tocar el HTML. Simplemente agrega un nuevo objeto al array PRODUCTOS en la sección <script>:

{
    id: 7, // Asegúrate que el ID sea único
    nombre: "Nuevo Producto",
    precio: 10000,
    categoria: "Categoría",
    imagen: "URL_DE_LA_IMAGEN",
    descripcion: "Descripción corta...",
    specs: ["Caract 1", "Caract 2"]
},


Cambiar colores o estilos

Busca las clases de Tailwind (ej: bg-slate-900) y reemplázalas por los colores deseados según la documentación de Tailwind CSS.

Autor: [Tu Nombre]
Fecha: Noviembre 2024

👤 Autor

Daniela Porto Aguilera

GitHub: @danielaportoa

Este proyecto es parte del portafolio del curso de Talento Digital.










