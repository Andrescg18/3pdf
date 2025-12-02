const $ = (sel) => document.querySelector(sel);

const input = $('#nombre'); 
const out = $('#out'); 
$('#btn').addEventListener('click', () => {
const nombre = input.value.trim();
out.textContent = nombre ? `Hola, ${nombre}!` : 'Escribe tu nombre';
});