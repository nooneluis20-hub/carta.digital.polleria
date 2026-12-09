// Datos de A'LEÑA
const negocio = {
    nombre: "A'LEÑA",
    titulo: "El sabor de un buen pollo a la brasa",
    descripcion: "Pollo doradito, papas crocantes y sabor para compartir.",
    telefono: "51922015537",
    direccion: "Ubicación exacta en Google Maps",
    moneda: "S/"
};

// Enlace para que los clientes abran la ubicación en Google Maps.
const enlaceUbicacion =
    "https://maps.app.goo.gl/wNgNmBH9VkQhDhPF6";

// Enlace largo de inserción para mostrar el mapa en la página.
const enlaceMapaInsertado =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d487.7399539507571!2d-75.2292123980388!3d-12.04905058874082!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x910e9619ea994da3%3A0xa4ef0193a99e215e!2sPizza%20Planet!5e0!3m2!1ses-419!2spe!4v1796687061706!5m2!1ses-419!2spe";

// Productos de ejemplo: reemplaza nombres, precios y fotos por los de tu carta.
const productos = [
    {
        nombre: "1/4 de pollo a la brasa",
        categoria: "Platos",
        incluye: [
            "Papas fritas",
            "Ensalada",
            "Cremas",
        ],
        precio: "14.00",
        imagen: "PLATOS/pollo.jpg"
    },
    {
        nombre: "1/4 de pollo a la brasa",
        categoria: "Platos",
        incluye: [
            "Papas fritas",
            "Ensalada",
            "Cremas",
            "+1 gaseosa"
        ],
        precio: "16.00",
        imagen: "PLATOS/promosion.jpg"
    },
    {
        nombre: "1/4 de pollo a la brasa chaufero",
        categoria: "Platos",
        incluye: [
            "Papas fritas",
            "Ensalada",
            "Cremas",
            "Arroz chaufa"
        ],
        precio: "17.00",
        imagen: "PLATOS/chaufero.jpg"
    },
    {
        nombre: "2/8 de pollo a la brasa",
        categoria: "Platos",
        incluye: [
            "Papas fritas",
            "Ensalada",
            "Cremas",
        ],
        precio: "18.00",
        imagen: "PLATOS/octavo.jpg"
    },
    {
        nombre: "1/4 de pollo broaster",
        categoria: "Platos",
        incluye: [
            "Papas fritas",
            "Ensalada",
            "Cremas",
        ],
        precio: "18.00",
        imagen: "PLATOS/broaster.jpg"
    },
    {
        nombre: "1/4 de pollo broaster a lo mostro",
        categoria: "Platos",
        incluye: [
            "Papas fritas",
            "Ensalada",
            "Cremas",
            "Arroz chaufa",
        ],
        precio: "21.00",
        imagen: "PLATOS/mostro-broaster.jpg"
    },
    {
        nombre: "2/8 de pollo broaster",
        categoria: "Platos",
        incluye: [
            "Papas fritas",
            "Ensalada",
            "Cremas",
        ],
        precio: "20.00",
        imagen: "PLATOS/octavo-broaster.jpg"
    },
    {
        nombre: "Alitas broaster con chaufa",
        categoria: "Platos",
        incluye: [
            "2 Alitas broaster",
            "Papas fritas",
            "Arroz chaufa",
            "Ensalada",
            "Cremas",
            "+1 gaseosa",
        ],
        precio: "17.00",
        imagen: "PLATOS/alitas-chaufa.jpg"
    },
    {
        nombre: "Alitas broaster con papas fritas",
        categoria: "Platos",
        incluye: [
            "2 Alitas broaster",
            "Papas fritas",
            "Ensalada",
            "Cremas",
            "+1 gaseosa",
        ],
        precio: "17.00",
        imagen: "PLATOS/alitas-broaster.jpg"
    },
    {
        nombre: "Chaufa de pollo",
        categoria: "Platos",
        incluye: [
            "Arroz chaufa",
            "Wuantan",
            "Refresco",
        ],
        precio: "12.00",
        imagen: "PLATOS/arroz-chaufa.jpg"
    },
    {
        nombre: "Lomo saltado",
        categoria: "Platos",
        incluye: [
            "Lomo saltado",
            "Refresco",
        ],
        precio: "12.00",
        imagen: "PLATOS/lomo-saltado.jpg"
    },
    {
        nombre: "Mixto Arroz chaufa con Lomo saltado",
        categoria: "Platos",
        incluye: [
            "+1 Baso de Refresco",
        ],
        precio: "14.00",
        imagen: "PLATOS/chaufa-lomo.jpg"
    },
    {
        nombre: "Pechuga a la plancha",
        categoria: "Platos",
        incluye: [
            "Papas fritas",
            "Ensalada",
            "Cremas",
        ],
        precio: "15.00",
        imagen: "PLATOS/pechuga-plancha.jpg"
    },
    {
        nombre: "Pechuga a la plancha con arroz chaufa",
        categoria: "Platos",
        incluye: [
            "Papas fritas",
            "Arroz chaufa",
            "Ensalada",
            "Cremas",
        ],
        precio: "18.00",
        imagen: "PLATOS/pechuga-chaufa.jpg"
    },
    {
        nombre: "Parrilla mixta",
        categoria: "Platos",
        incluye: [
            "Papas fritas",
            "Ensalada",
            "Cremas",
        ],
        precio: "20.00",
        imagen: "PLATOS/parrilla-mixta.jpg"
    },
    {
        nombre: "Parrilla de carne",
        categoria: "Platos",
        incluye: [
            "Papas fritas",
            "Ensalada",
            "Cremas",
        ],
        precio: "16.00",
        imagen: "PLATOS/parrilla-carne.jpg"
    },
    {
        nombre: "1 Pollo entero a la brasa",
        categoria: "Promociones",
        incluye: [
            "Papas fritas",
            "Ensalada",
            "Cremas",
            "+1 gaseosa de litro y medio",
        ],
        precio: "63.00",
        imagen: "PLATOS/pollo-entero.jpg"
    },
    {
        nombre: "1 Pollo entero a la brasa + Arroz chaufa",
        categoria: "Promociones",
        incluye: [
            "Papas fritas",
            "Arroz chaufa",
            "Ensalada",
            "Cremas",
            "+1 gaseosa de litro y medio",
        ],
        precio: "73.00",
        imagen: "PLATOS/pollo-entero+chaufa.jpg"
    },
    {
        nombre: "Salchipapas",
        categoria: "Platos",
        incluye: [
            "+1 baso de refresco",
        ],
        precio: "12.00",
        imagen: "PLATOS/salchipapas.jpg"
    },
    {
        nombre: "Salchibrasa",
        categoria: "Platos",
        incluye: [
            "1/4 de pollo a la brasa",
            "Salchipapas clasica",
            "ensalada",
            "cremas",
            "+1 baso de refresco",
        ],
        precio: "17.00",
        imagen: "PLATOS/salchibrasa.jpeg"
    },
    
    {
        nombre: "Porción de alitas broaster",
        categoria: "Guarniciones",
        incluye: [
            "3 Alitas Broaster",
        ],
        precio: "12.00",
        imagen: "PLATOS/porcion-alitas.jpeg"
    },
    {
        nombre: "Porción de wuantan",
        categoria: "Guarniciones",
        incluye: [
            "3 Wuantan",
        ],
        precio: "5.00",
        imagen: "PLATOS/porcion-wuantan.jpeg"
    },
    {
        nombre: "Porción de papas fritas",
        categoria: "Guarniciones",
        incluye: [
            "Papas fritas",
        ],
        precio: "10.00",
        imagen: "PLATOS/porcion-papas.jpeg"
    },
    {
        nombre: "Porción de arroz chaufa",
        categoria: "Guarniciones",
        incluye: [
            "Arroz chaufa",
        ],
        precio: "5.00",
        imagen: "PLATOS/porcion-chaufa.jpeg"
    },
    {
        nombre: "Porción de ensalada",
        categoria: "Guarniciones",
        incluye: [
            "Ensalada",
        ],
        precio: "5.00",
        imagen: "PLATOS/porcion-ensalada.jpeg"
    },

    {
        nombre: "Caldo de Gallina con presa grande",
        categoria: "Caldos",
        incluye: [
            "Huevo",
            "Cancha",
        ],
        precio: "10.00",
        imagen: "CALDOS/presa-grande.jpeg"
    },
    {
        nombre: "Caldo de Gallina con presa mediana",
        categoria: "Caldos",
        incluye: [
            "Huevo",
            "Cancha",
        ],
        precio: "8.00",
        imagen: "CALDOS/presa-mediana.jpeg"
    },
    {
        nombre: "Caldo de Gallina con presa chica",
        categoria: "Caldos",
        incluye: [
            "Huevo",
            "Cancha",
        ],
        precio: "6.00",
        imagen: "CALDOS/presa-chica.jpeg"
    },
    {
        nombre: "Caldo de Gallina solo",
        categoria: "Caldos",
        incluye: [
            "Huevo",
            "Cancha",
        ],
        precio: "5.00",
        imagen: "CALDOS/caldo-solo.jpeg"
    },

    {
        nombre: "Gaseosa personal",
        categoria: "Bebidas",
        precio: "3.00",
        imagen: "BEBIDAS/gaseosa-personal.jpg"
    },
    {
        nombre: "Gaseosa medio litro 1/2",
        categoria: "Bebidas",
        precio: "4.00",
        imagen: "BEBIDAS/gaseosa-medio-litro.webp"
    },
    {
        nombre: "Gaseosa de 1 Litro",
        categoria: "Bebidas",
        precio: "8.00",
        imagen: "BEBIDAS/gaseosa-litro.webp"
    },
    {
        nombre: "Gaseosa de 1.5 Litros",
        categoria: "Bebidas",
        precio: "10.00",
        imagen: "BEBIDAS/gaseosa-litro-medio.webp"
    },
    {
        nombre: "Gaseosa de 3 Litros",
        categoria: "Bebidas",
        precio: "15.00",
        imagen: "BEBIDAS/gaseosa-tres-litros.webp"
    },

    {
        nombre: "Vaso de chicha morada",
        categoria: "Bebidas",
        precio: "2.50",
        imagen: "BEBIDAS/chicha-vaso.jpg"
    },
    {
        nombre: "Chicha morada 1/2 jarra",
        categoria: "Bebidas",
        precio: "4.50",
        imagen: "BEBIDAS/chicha-media-jarra.png"
    },
    {
        nombre: "Chicha morada 1 litro",
        categoria: "Bebidas",
        precio: "9.00",
        imagen: "BEBIDAS/chicha-jarra.jpeg"
    },
    {
        nombre: "Limonada 1/2 jarra",
        categoria: "Bebidas",
        precio: "5.00",
        imagen: "BEBIDAS/limonada-media-jarra.jpeg"
    },
    {
        nombre: "Limonada una jarra",
        categoria: "Bebidas",
        precio: "10.00",
        imagen: "BEBIDAS/limonada-jarra.jpeg"
    }
];

// Actualiza los textos de la página.
document.title = `Carta Digital | ${negocio.nombre}`;
document.querySelector("#nombre-polleria").textContent = negocio.nombre;
document.querySelector("#nombre-polleria-pie").textContent = negocio.nombre;
document.querySelector("#titulo-banner").textContent = negocio.titulo;
document.querySelector("#texto-banner").textContent = negocio.descripcion;
document.querySelector("#direccion").textContent = negocio.direccion;

// Muestra el mapa insertado y configura el botón para abrir Maps.
document.querySelector("#mapa").src = enlaceMapaInsertado;

const botonMapa = document.querySelector("#enlace-mapa");
botonMapa.href = enlaceUbicacion;
botonMapa.target = "_blank";
botonMapa.rel = "noopener";

// Configura llamada y WhatsApp.
const telefonoLimpio = negocio.telefono.replace(/\D/g, "");

document.querySelector("#telefono").textContent =
    `Teléfono: +${telefonoLimpio}`;

document.querySelector("#enlace-llamar").href =
    `tel:+${telefonoLimpio}`;

document.querySelector("#enlace-whatsapp").href =
    `https://wa.me/${telefonoLimpio}?text=${encodeURIComponent(
        "Hola, vi su carta digital y quisiera realizar un pedido."
    )}`;

// Crea las categorías a partir de los productos.
const contenedorCategorias = document.querySelector("#categorias");
const contenedorProductos = document.querySelector("#productos");

const categorias = [
    "Todo",
    ...new Set(productos.map((producto) => producto.categoria))
];

const iconosCategorias = {
    Todo: "✦",
    Platos: "♨",
    Caldos: "🍲",
    Bebidas: "🥤",
    Promociones: "🔥",
    Guarniciones: "🍟"
    
};

// Muestra los productos de la categoría seleccionada.
function mostrarProductos(categoriaElegida) {
    contenedorProductos.replaceChildren();

    const productosFiltrados = productos.filter((producto) => {
        return (
            categoriaElegida === "Todo" ||
            producto.categoria === categoriaElegida
        );
    });

    productosFiltrados.forEach((producto) => {
        const tarjeta = document.createElement("article");
        tarjeta.className = "producto";

        const contenedorFoto = document.createElement("div");
        contenedorFoto.className = "producto-foto";

        const precio = document.createElement("span");
        precio.className = "producto-precio";
        precio.textContent = `${negocio.moneda} ${producto.precio}`;

        const imagen = document.createElement("img");
        imagen.src = producto.imagen;
        imagen.alt = producto.nombre;
        imagen.loading = "lazy";

        const sinFoto = document.createElement("div");
        sinFoto.className = "producto-sin-foto";

        const icono = document.createElement("span");
        icono.textContent =
            producto.categoria === "Bebidas" ? "🥤" : "🍗";

        const mensaje = document.createElement("span");
        mensaje.textContent = "Agrega la foto del producto";

        sinFoto.append(icono, mensaje);

        imagen.onerror = () => {
            contenedorFoto.classList.add("sin-foto");
            imagen.remove();
        };

        contenedorFoto.append(imagen, sinFoto, precio);

        const info = document.createElement("div");
        info.className = "producto-info";

        const categoria = document.createElement("p");
        categoria.className = "producto-categoria";
        categoria.textContent = producto.categoria;

        const nombre = document.createElement("h3");
        nombre.textContent = producto.nombre;

        if (producto.incluye && producto.incluye.length > 0) {
            const lista = document.createElement("ul");
            lista.className = "producto-incluye";

            producto.incluye.forEach((elemento) => {
                const item = document.createElement("li");
                item.textContent = elemento;
                lista.append(item);
            });

            info.append(nombre, lista);
        } else {
            const descripcion = document.createElement("p");
            descripcion.className = "producto-descripcion";
            descripcion.textContent = producto.descripcion || "";

            info.append(nombre, descripcion);
        }

        tarjeta.append(contenedorFoto, info);
        contenedorProductos.append(tarjeta);
    });
}

// Crea los botones “Todo”, “Platos” y “Bebidas”.
categorias.forEach((categoria, indice) => {
    const boton = document.createElement("button");
    boton.className = "boton-categoria";
    boton.type = "button";
    boton.setAttribute("aria-pressed", String(indice === 0));

    const icono = document.createElement("span");
    icono.className = "categoria-icono";
    icono.textContent = iconosCategorias[categoria] || "✦";

    const texto = document.createElement("span");
    texto.textContent = categoria;

    boton.append(icono, texto);

    if (indice === 0) {
        boton.classList.add("activo");
    }

    boton.addEventListener("click", () => {
        document.querySelectorAll(".boton-categoria").forEach((elemento) => {
            elemento.classList.remove("activo");
            elemento.setAttribute("aria-pressed", "false");
        });

        boton.classList.add("activo");
        boton.setAttribute("aria-pressed", "true");

        mostrarProductos(categoria);
    });

    contenedorCategorias.append(boton);
});

// Al abrir la página, muestra todos los productos.
mostrarProductos("Todo");