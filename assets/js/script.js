const PRODUCTOS = [
    {
        id: 1,
        nombre: "Audífonos Pro Wireless",
        precio: 59990,
        categoria: "Audio",
        imagen: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60",
        descripcion: "Experimenta un sonido de alta fidelidad con cancelación de ruido activa. Batería de 24 horas y comodidad ergonómica.",
        specs: ["Bluetooth 5.2", "Cancelación de Ruido", "24h Batería"]
    },
    {
        id: 2,
        nombre: "SmartWatch Series 5",
        precio: 120000,
        categoria: "Wearables",
        imagen: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60",
        descripcion: "Monitorea tu salud, recibe notificaciones y paga desde tu muñeca. Resistente al agua y con GPS integrado.",
        specs: ["GPS Integrado", "Resistente al Agua", "Monitor Cardíaco"]
    },
    {
        id: 3,
        nombre: "Cámara DSLR 4K",
        precio: 450000,
        categoria: "Fotografía",
        imagen: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&auto=format&fit=crop&q=60",
        descripcion: "Captura momentos inolvidables con resolución 4K. Lente intercambiable y enfoque automático ultrarrápido.",
        specs: ["Sensor 24MP", "Video 4K", "WiFi Integrado"]
    },
    {
        id: 4,
        nombre: "Sneakers Urban Style",
        precio: 45990,
        categoria: "Moda",
        imagen: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=60",
        descripcion: "Diseño moderno y comodidad superior. Ideales para el uso diario o actividades deportivas ligeras.",
        specs: ["Suela de goma", "Tejido transpirable", "Diseño ligero"]
    },
    {
        id: 5,
        nombre: "Mochila Tech",
        precio: 35000,
        categoria: "Accesorios",
        imagen: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop&q=60",
        descripcion: "Lleva tu laptop y gadgets seguros. Material impermeable y compartimentos organizadores.",
        specs: ["Impermeable", "Para Laptop 15'", "Puerto USB"]
    },
    {
        id: 6,
        nombre: "Lentes de Sol Clásicos",
        precio: 25000,
        categoria: "Moda",
        imagen: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&auto=format&fit=crop&q=60",
        descripcion: "Protección UV400 con estilo atemporal. Marco resistente y lentes polarizados.",
        specs: ["Filtro UV400", "Polarizados", "Estuche incluido"]
    }
];

let carrito = [];
let productoSeleccionado = null;

function formatearPrecio(precio) {
    return '$' + precio.toLocaleString('es-CL');
}

function actualizarBadgeCarrito() {
    const badge = document.getElementById('cart-badge');
    if (carrito.length > 0) {
        badge.textContent = carrito.length;
        badge.classList.remove('hidden');
        badge.classList.add('flex');
    } else {
        badge.classList.add('hidden');
        badge.classList.remove('flex');
    }
}

function navegar(vista, productoId = null) {
    const appContent = document.getElementById('app-content');
    appContent.innerHTML = ''; 
    window.scrollTo(0, 0);

    document.getElementById('mobile-menu').classList.add('hidden');

    if (vista === 'inicio') {
        renderizarCatalogo(appContent);
    } else if (vista === 'detalle' && productoId) {
        productoSeleccionado = PRODUCTOS.find(p => p.id === productoId);
        renderizarDetalle(appContent, productoSeleccionado);
    } else if (vista === 'carrito') {
        renderizarCarrito(appContent);
    }

    lucide.createIcons();
}

function toggleMenuMovil() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
}

function agregarAlCarrito(productoId) {
    const producto = PRODUCTOS.find(p => p.id === productoId);
    if (producto) {
        carrito.push(producto);
        actualizarBadgeCarrito();
        mostrarModal();
    }
}

function mostrarModal() {
    const modal = document.getElementById('modal-container');
    modal.classList.remove('hidden');
    setTimeout(() => {
        cerrarModal();
    }, 2000);
}

function cerrarModal() {
    document.getElementById('modal-container').classList.add('hidden');
}

function renderizarCatalogo(container) {
    let html = `
                <h2 class="text-3xl font-bold text-gray-800 mb-8 border-b pb-4">Nuestros Productos</h2>
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            `;

    PRODUCTOS.forEach(producto => {
        html += `
                    <div class="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 flex flex-col h-full border border-gray-100">
                        <div class="h-64 overflow-hidden relative group">
                            <img src="${producto.imagen}" alt="${producto.nombre}" class="w-full h-full object-cover transform group-hover:scale-110 transition duration-500">
                            <div class="absolute top-2 right-2 bg-white px-2 py-1 rounded-md text-xs font-bold text-gray-700 shadow-sm">
                                ${producto.categoria}
                            </div>
                        </div>
                        <div class="p-6 flex flex-col flex-grow">
                            <div class="flex justify-between items-start mb-2">
                                <h3 class="text-xl font-semibold text-gray-900 leading-tight">${producto.nombre}</h3>
                                <span class="flex items-center text-yellow-500 text-sm font-bold">
                                    <i data-lucide="star" class="w-4 h-4 mr-1 fill-current"></i> 4.8
                                </span>
                            </div>
                            <p class="text-gray-500 text-sm mb-4 line-clamp-2 flex-grow">${producto.descripcion}</p>
                            <div class="mt-auto">
                                <span class="block text-2xl font-bold text-slate-900 mb-4">${formatearPrecio(producto.precio)}</span>
                                <div class="grid grid-cols-2 gap-3">
                                    <button onclick="navegar('detalle', ${producto.id})" class="w-full py-2 px-4 border border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition">
                                        Ver Detalles
                                    </button>
                                    <button onclick="agregarAlCarrito(${producto.id})" class="w-full py-2 px-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition flex justify-center items-center gap-2">
                                        <i data-lucide="shopping-cart" class="w-4 h-4"></i> Comprar
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
    });

    html += `</div>`;
    container.innerHTML = html;
}

function renderizarDetalle(container, producto) {
    let specsHtml = producto.specs.map(spec =>
        `<li class="flex items-center text-gray-600"><span class="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>${spec}</li>`
    ).join('');

    let html = `
                <button onclick="navegar('inicio')" class="flex items-center text-gray-600 hover:text-blue-600 mb-6 transition">
                    <i data-lucide="arrow-left" class="w-5 h-5 mr-2"></i> Volver al catálogo
                </button>
                
                <div class="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
                    <div class="grid grid-cols-1 md:grid-cols-2">
                        <div class="h-96 md:h-auto bg-gray-100 relative">
                            <img src="${producto.imagen}" alt="${producto.nombre}" class="w-full h-full object-cover">
                        </div>
                        <div class="p-8 md:p-12 flex flex-col justify-center">
                            <span class="text-blue-600 font-bold tracking-wider uppercase text-sm mb-2">${producto.categoria}</span>
                            <h1 class="text-4xl font-bold text-gray-900 mb-4">${producto.nombre}</h1>
                            <p class="text-3xl font-bold text-slate-800 mb-6">${formatearPrecio(producto.precio)}</p>
                            <p class="text-gray-600 text-lg mb-8 leading-relaxed">${producto.descripcion}</p>
                            
                            <div class="mb-8">
                                <h4 class="font-bold text-gray-900 mb-3">Especificaciones:</h4>
                                <ul class="space-y-2">
                                    ${specsHtml}
                                </ul>
                            </div>

                            <button onclick="agregarAlCarrito(${producto.id})" class="w-full md:w-auto bg-slate-900 text-white py-4 px-8 rounded-xl text-lg font-bold hover:bg-slate-800 transition shadow-lg transform active:scale-95 flex justify-center items-center gap-3">
                                <i data-lucide="shopping-cart"></i> Agregar al Carrito
                            </button>
                        </div>
                    </div>
                </div>
            `;
    container.innerHTML = html;
}

function renderizarCarrito(container) {
    let contenidoHtml = '';

    if (carrito.length === 0) {
        contenidoHtml = `
                    <div class="text-center py-20 bg-gray-50 rounded-xl border-dashed border-2 border-gray-300">
                        <i data-lucide="shopping-cart" class="w-16 h-16 mx-auto text-gray-300 mb-4"></i>
                        <p class="text-xl text-gray-500">Tu carrito está vacío</p>
                    </div>
                `;
    } else {
        let itemsHtml = carrito.map(item => `
                    <div class="flex items-center p-4 border-b last:border-0 hover:bg-gray-50">
                        <img src="${item.imagen}" alt="${item.nombre}" class="w-20 h-20 object-cover rounded-md">
                        <div class="ml-6 flex-grow">
                            <h4 class="font-bold text-gray-900">${item.nombre}</h4>
                            <p class="text-gray-500">${item.categoria}</p>
                        </div>
                        <p class="font-bold text-lg">${formatearPrecio(item.precio)}</p>
                    </div>
                `).join('');

        const total = carrito.reduce((acc, item) => acc + item.precio, 0);

        contenidoHtml = `
                    <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        ${itemsHtml}
                        <div class="p-6 bg-gray-50 flex justify-between items-center">
                            <span class="text-xl font-bold text-gray-800">Total:</span>
                            <span class="text-2xl font-bold text-blue-600">${formatearPrecio(total)}</span>
                        </div>
                    </div>
                `;
    }

    let html = `
                <div class="max-w-4xl mx-auto min-h-[60vh]">
                    <button onclick="navegar('inicio')" class="flex items-center text-gray-600 hover:text-blue-600 mb-6 transition">
                        <i data-lucide="arrow-left" class="w-5 h-5 mr-2"></i> Seguir Comprando
                    </button>
                    <h2 class="text-3xl font-bold text-gray-800 mb-6">Tu Carrito de Compras</h2>
                    ${contenidoHtml}
                </div>
            `;
    container.innerHTML = html;
}

document.addEventListener('DOMContentLoaded', () => {
    navegar('inicio');
    lucide.createIcons(); 
});
