// =========================
// MENU DEL RESTAURANTE
// =========================

const menu = [
  { nombre: 'Bruschetta Clásica', descripcion: 'Pan tostado con tomate y albahaca fresca', precio: 4500, categoria: 'Entrada' },
  { nombre: 'Tabla de Quesos', descripcion: 'Selección de quesos importados con mermelada', precio: 7800, categoria: 'Entrada' },
  { nombre: 'Lomo al Vino Tinto', descripcion: 'Lomo de res en reducción de vino tinto', precio: 15500, categoria: 'Plato Fuerte' },
  { nombre: 'Pasta Carbonara', descripcion: 'Pasta con tocino, huevo y queso parmesano', precio: 10200, categoria: 'Plato Fuerte' },
  { nombre: 'Salmón a la Plancha', descripcion: 'Filete de salmón con vegetales al vapor', precio: 13800, categoria: 'Plato Fuerte' },
  { nombre: 'Tiramisú', descripcion: 'Postre italiano con café y mascarpone', precio: 5200, categoria: 'Postre' },
  { nombre: 'Cheesecake de Maracuyá', descripcion: 'Cheesecake cremoso con coulis de maracuyá', precio: 4800, categoria: 'Postre' },
];

// =========================
// RESERVAS
// =========================
const reservas = [];

// =========================
// CARGA INICIAL
// =========================
document.addEventListener('DOMContentLoaded', function () {
  renderMenu();

  // Botones de filtro
  document.getElementById('btnTodos').addEventListener('click', () => {
  renderMenu();
  marcarActivo('btnTodos');
});
  document.getElementById('btnEntrada').addEventListener('click', () => filtrarCategoria('Entrada'));
  document.getElementById('btnPlato').addEventListener('click', () => filtrarCategoria('Plato Fuerte'));
  document.getElementById('btnPostre').addEventListener('click', () => filtrarCategoria('Postre'));

  // Validación en tiempo real
  document.getElementById('form-reserva').addEventListener('input', validarFormulario);

  // Envío del formulario
  document.getElementById('form-reserva').addEventListener('submit', function (e) {
    e.preventDefault();
    agregarReserva();
  });
});

function marcarActivo(idBoton) {

  document.querySelectorAll('.botones-filtro button')
    .forEach(boton => boton.classList.remove('activo'));

  document.getElementById(idBoton).classList.add('activo');
}

// =========================
// RENDER DEL MENÚ
// =========================
function renderMenu(lista = menu) {
  const contenedor = document.getElementById('contenedorMenu');
  contenedor.innerHTML = '';

  // Recorremos cada plato
  lista.forEach(plato => {
    const card = document.createElement('div');
    card.classList.add('card-plato');

    card.innerHTML = `
      <h3>${plato.nombre}</h3>
      <p>${plato.descripcion}</p>
      <p><strong>₡${plato.precio}</strong></p>
      <p><em>${plato.categoria}</em></p>
    `;

    contenedor.appendChild(card);
  });
}

// =========================
// FILTRAR POR CATEGORÍA
// =========================
function filtrarCategoria(categoria) {

  const filtrados = menu.filter(plato => plato.categoria === categoria);
  renderMenu(filtrados);

  // Quitar color activo a todos
  document.querySelectorAll('.botones-filtro button').forEach(boton => {
    boton.classList.remove('activo');
  });

  // Mantener coloreado el botón correspondiente
  if (categoria === 'Entrada') {
    document.getElementById('btnEntrada').classList.add('activo');
  }

  if (categoria === 'Plato Fuerte') {
    document.getElementById('btnPlato').classList.add('activo');
  }

  if (categoria === 'Postre') {
    document.getElementById('btnPostre').classList.add('activo');
  }

}

// =========================
// VALIDACIÓN DEL FORMULARIO
// =========================
function validarFormulario() {

  let valido = true;

  const nombre = document.getElementById('nombre').value.trim();
  const correo = document.getElementById('correo').value.trim();
  const fecha = document.getElementById('fecha').value;
  const personas = parseInt(document.getElementById('personas').value);

  // limpiar errores
  document.getElementById('errorNombre').innerText = '';
  document.getElementById('errorCorreo').innerText = '';
  document.getElementById('errorFecha').innerText = '';
  document.getElementById('errorPersonas').innerText = '';

  // REGEX nombre (solo letras y espacios)
  const regexNombre = /^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$/;

  if (nombre.length < 5 || !regexNombre.test(nombre)) {
    document.getElementById('errorNombre').innerText =
      'Nombre inválido (mínimo 5 letras, solo letras y espacios)';
    valido = false;
  }

  // REGEX correo (más correcto)
  const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!regexCorreo.test(correo)) {
    document.getElementById('errorCorreo').innerText =
      'Correo inválido';
    valido = false;
  }

  // FECHA NO PASADA
  const hoy = new Date().toISOString().split('T')[0];

  if (!fecha || fecha < hoy) {
    document.getElementById('errorFecha').innerText =
      'La fecha no puede ser pasada';
    valido = false;
  }

  // PERSONAS 1 - 20
  if (!personas || personas < 1 || personas > 20) {
    document.getElementById('errorPersonas').innerText =
      'Entre 1 y 20 personas';
    valido = false;
  }

  // botón
  document.getElementById('btnReservar').disabled = !valido;

  return valido;
}

// =========================
// AGREGAR RESERVA
// =========================
function agregarReserva() {

  if (!validarFormulario()) return;

  // Crear objeto reserva
  const reserva = {
    nombre: document.getElementById('nombre').value,
    correo: document.getElementById('correo').value,
    fecha: document.getElementById('fecha').value,
    hora: document.getElementById('hora').value,
    personas: parseInt(document.getElementById('personas').value),
    comentarios: document.getElementById('comentarios').value
  };

  // Guardar en array
  reservas.push(reserva);

  // Actualizar UI
  actualizarTabla();
  actualizarResumen();

  // Mensaje
  document.getElementById('mensaje').innerText = "Reserva agregada correctamente ✔️";

  // Limpiar formulario
  document.getElementById('form-reserva').reset();

  // Deshabilitar botón nuevamente
  document.getElementById('btnReservar').disabled = true;
}

// =========================
// ACTUALIZAR TABLA
// =========================
function actualizarTabla() {

  const tbody = document.getElementById('tablaReservas');
  tbody.innerHTML = '';

  reservas.forEach(reserva => {

    const fila = document.createElement('tr');

    // Resaltar si hay 6 o más personas
    fila.innerHTML = `
      <td>${reserva.nombre}</td>
      <td>${reserva.correo}</td>
      <td>${reserva.fecha}</td>
      <td>${reserva.hora}</td>
      <td>${reserva.personas}</td>
    `;
    
    if (parseInt(reserva.personas) >= 6) {
      fila.classList.add('fila-reserva');
    }

    tbody.appendChild(fila);
  });
}

// =========================
// RESUMEN DE RESERVAS
// =========================
function actualizarResumen() {

  const resumen = document.getElementById('resumen');

  const totalReservas = reservas.length;

  const totalPersonas = reservas.reduce((acc, r) => {
    return acc + parseInt(r.personas);
  }, 0);

  let mayor = null;

  reservas.forEach(r => {
    if (!mayor || r.personas > mayor.personas) {
      mayor = r;
    }
  });

  resumen.innerHTML = `
    <h3>Resumen de Reservas</h3>
    <p>Total de reservas: ${totalReservas}</p>
    <p>Total de personas: ${totalPersonas}</p>
    <p>Mayor grupo: ${
      mayor ? `${mayor.nombre} (${mayor.personas} personas)` : 'N/A'
    }</p>
  `;
}
