'use strict';
const $ = (id) => document.getElementById(id);
const clave = $('clave'); const confirmar = $('confirmar');
function revisar() {
  const v = clave.value;
  const puntos = [v.length >= 12, v.length >= 16, /[a-z]/.test(v) && /[A-Z]/.test(v), /\d|[^\w\s]/.test(v)].filter(Boolean).length;
  $('fuerza').value = puntos; $('fuerza-texto').textContent = v ? ['Muy débil', 'Débil', 'Aceptable', 'Buena', 'Fuerte'][puntos] : '';
  confirmar.setCustomValidity(confirmar.value && confirmar.value !== v ? 'Las contraseñas no coinciden' : '');
}
clave.addEventListener('input', revisar); confirmar.addEventListener('input', revisar);
$('ver').addEventListener('change', (e) => { clave.type = confirmar.type = e.target.checked ? 'text' : 'password'; });
$('registro').addEventListener('submit', (e) => {
  e.preventDefault();
  const nombre = new FormData(e.target).get('nombre').trim();
  e.target.reset(); revisar();
  $('resultado').textContent = `¡Listo, ${nombre}! El formulario es válido. No se envió ningún dato.`;
});
