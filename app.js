let carrito = [];
let maderaSeleccionada = "Roble Claro";
let precioActualPersonalizado = 89900;

const inputAlto = document.getElementById('input-alto');
const inputAncho = document.getElementById('input-ancho');
const inputFondo = document.getElementById('input-fondo');

const valAlto = document.getElementById('val-alto');
const valAncho = document.getElementById('val-ancho');
const valFondo = document.getElementById('val-fondo');

const cubo = document.getElementById('cubo');
const resumenDimensiones = document.getElementById('resumen-dimensiones');
const precioFinal = document.getElementById('precio-final');

const caraIzq = document.getElementById('cara-izq');
const caraDer = document.getElementById('cara-der');
const caraSup = document.getElementById('cara-sup');
const caraInf = document.getElementById('cara-inf');

function actualizarSimulador3D() {
    const altoPx = parseInt(inputAlto.value) * 2.5;
    const anchoPx = parseInt(inputAncho.value) * 2.5;
    const fondoPx = parseInt(inputFondo.value) * 2.5;

    valAlto.innerText = inputAlto.value;
    valAncho.innerText = inputAncho.value;
    valFondo.innerText = inputFondo.value;

    resumenDimensiones.innerText =
        `Medidas: ${inputAncho.value}cm x ${inputAlto.value}cm x ${inputFondo.value}cm (${maderaSeleccionada})`;

    cubo.style.setProperty('--profundidad-px', `${fondoPx}px`);
    cubo.style.setProperty('--ancho-px', `${anchoPx}px`);
    cubo.style.setProperty('--alto-px', `${altoPx}px`);

    cubo.style.width = `${anchoPx}px`;
    cubo.style.height = `${altoPx}px`;

    caraIzq.style.transform = `rotateY(-90deg) translateZ(${anchoPx / 2}px)`;
    caraDer.style.transform = `rotateY(90deg) translateZ(${anchoPx / 2 - fondoPx}px)`;
    caraSup.style.transform = `rotateX(90deg) translateZ(${altoPx / 2}px)`;
    caraInf.style.transform = `rotateX(-90deg) translateZ(${altoPx / 2 - fondoPx}px)`;

    const costoBaseCarpinteria = 45000;

    const volumenCm3 =
        (parseInt(inputAlto.value) *
        parseInt(inputAncho.value) *
        parseInt(inputFondo.value)) / 1000;

    precioActualPersonalizado =
        Math.round(costoBaseCarpinteria + (volumenCm3 * 480));

    precioFinal.innerText =
        '$' + precioActualPersonalizado.toLocaleString('es-CO');
}

function cambiarMadera(colorBase, colorOscuro, nombre, boton) {
    document.documentElement.style.setProperty('--color-madera-base', colorBase);

    document.documentElement.style.setProperty('--color-madera-oscura', colorOscuro);

    maderaSeleccionada = nombre;

    boton.parentElement
        .querySelectorAll('.btn-madera')
        .forEach(b => b.classList.remove('active'));

    boton.classList.add('active');

    actualizarSimulador3D();
}

function agregarAlCarrito(nombre, precio, esPersonalizado) {
    document.getElementById('sidebar-carrito').style.display = 'block';

    const itemExistente =
        carrito.find(item => item.nombre === nombre);

    if (itemExistente) {
        itemExistente.cantidad += 1;
    } else {
        carrito.push({
            nombre,
            precio,
            cantidad: 1,
            personalizado: esPersonalizado
        });
    }

    renderizarCarrito();
}

function agregarPersonalizado() {
    const nombreUnico =
        `Cubo Medidas (${inputAncho.value}x${inputAlto.value}x${inputFondo.value}cm)`;

    agregarAlCarrito(
        nombreUnico,
        precioActualPersonalizado,
        true
    );
}

function alterarCantidad(nombre, cambio) {
    const item = carrito.find(i => i.nombre === nombre);

    if (!item) return;

    item.cantidad += cambio;

    if (item.cantidad <= 0) {
        carrito = carrito.filter(i => i.nombre !== nombre);
    }

    renderizarCarrito();
}

function renderizarCarrito() {
    const contenedor =
        document.getElementById('contenedor-items');

    const nota =
        document.getElementById('nota-advertencia');

    contenedor.innerHTML = '';

    if (carrito.length === 0) {
        contenedor.innerHTML =
            '<p class="carrito-vacio">No has agregado productos aún.</p>';

        document.getElementById('cart-subtotal').innerText = '$0';
        document.getElementById('cart-envio').innerText = '$0';
        document.getElementById('cart-total').innerText = '$0';

        nota.style.display = 'none';

        return;
    }

    let subtotal = 0;
    let tienePersonalizado = false;

    carrito.forEach(item => {
        subtotal += (item.precio * item.cantidad);

        if (item.personalizado) {
            tienePersonalizado = true;
        }

        const div = document.createElement('div');

        div.className = 'item-carrito';

        div.innerHTML = `
            <div class="item-detalles">
                <h4>${item.nombre}</h4>
                <p>$${item.precio.toLocaleString('es-CO')}</p>
            </div>

            <div class="controles-cantidad">
                <button class="btn-cantidad"
                    onclick="alterarCantidad('${item.nombre}', -1)">
                    -
                </button>

                <span>${item.cantidad}</span>

                <button class="btn-cantidad"
                    onclick="alterarCantidad('${item.nombre}', 1)">
                    +
                </button>
            </div>
        `;

        contenedor.appendChild(div);
    });

    const precioEnvio = 12000;
    const totalFinal = subtotal + precioEnvio;

    document.getElementById('cart-subtotal').innerText =
        '$' + subtotal.toLocaleString('es-CO');

    document.getElementById('cart-envio').innerText =
        '$' + precioEnvio.toLocaleString('es-CO');

    document.getElementById('cart-total').innerText =
        '$' + totalFinal.toLocaleString('es-CO');

    nota.style.display =
        tienePersonalizado ? 'block' : 'none';
}

inputAlto.addEventListener('input', actualizarSimulador3D);
inputAncho.addEventListener('input', actualizarSimulador3D);
inputFondo.addEventListener('input', actualizarSimulador3D);

actualizarSimulador3D();