// Catálogo: cada producto tiene una descripción corta.
const productos = [
  { nombre: 'Paracetamol 500 mg', descripcion: 'Analgésico y antipirético de uso común.', precio: 12.5, icono: '💊', tinte: 'verde' },
  { nombre: 'Ibuprofeno 400 mg', descripcion: 'Antiinflamatorio para dolores comunes.', precio: 15, icono: '💊', tinte: 'menta' },
  { nombre: 'Vitamina C', descripcion: 'Suplemento para el día a día.', precio: 28, icono: '🍊', tinte: 'agua' },
  { nombre: 'Alcohol en gel', descripcion: 'Higiene de manos, presentación de 250 ml.', precio: 18, icono: '🧴', tinte: 'verde' },
  { nombre: 'Suero oral', descripcion: 'Sales de rehidratación oral.', precio: 10, icono: '🥤', tinte: 'menta' },
  { nombre: 'Termómetro digital', descripcion: 'Lectura rápida y fácil de usar.', precio: 35, icono: '🌡️', tinte: 'agua' },
];

const lista = document.getElementById('lista-productos');
const select = document.getElementById('producto');

select.innerHTML = '<option value="">Elige un producto</option>';

productos.forEach((p) => {
  const card = document.createElement('article');
  card.className = 'product-card glass';

  const img = document.createElement('div');
  img.className = `product-img tint-${p.tinte}`;
  img.textContent = p.icono;
  img.setAttribute('aria-hidden', 'true');

  const info = document.createElement('div');
  info.className = 'product-info';
  const h3 = document.createElement('h3');
  h3.textContent = p.nombre;
  const desc = document.createElement('p');
  desc.textContent = p.descripcion;
  info.append(h3, desc);

  const footer = document.createElement('div');
  footer.className = 'product-footer';
  const price = document.createElement('span');
  price.className = 'price';
  price.textContent = `Bs ${p.precio.toFixed(2)}`;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn btn-primary';
  btn.textContent = 'Pedir';
  btn.addEventListener('click', () => {
    select.value = p.nombre;
    document.getElementById('pedido').scrollIntoView({ behavior: 'smooth' });
  });
  footer.append(price, btn);

  card.append(img, info, footer);
  lista.append(card);

  const opt = document.createElement('option');
  opt.value = opt.textContent = p.nombre;
  select.append(opt);
});

// Formulario: confirma en pantalla (no guarda datos en ningún servidor).
document.getElementById('form-pedido').addEventListener('submit', (e) => {
  e.preventDefault();
  const nombre = document.getElementById('nombre').value.trim();
  document.getElementById('mensaje').textContent = `¡Gracias, ${nombre}! Te contactaremos pronto.`;
  e.target.reset();
});
