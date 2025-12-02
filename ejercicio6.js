const frutas = ['Manzana', 'Plátano', 'Naranja', 'Uva', 'Fresa', 'Kiwi', 'Mango'];

const inputBusqueda = document.getElementById('busqueda');
const listaContainer = document.getElementById('lista');

function mostrarFrutas(frutasFiltradas) {
listaContainer.innerHTML = frutasFiltradas
.map(fruta => `
<li>${fruta}</li>
`).join('');
}