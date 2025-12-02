try {

await navigator.clipboard.writeText(texto);

const textoOriginal = boton.textContent;
boton.textContent = '¡Copiado!';
boton.style.backgroundColor = '#4CAF50';

setTimeout(() => {
boton.textContent = textoOriginal;
boton.style.backgroundColor = '';
}, 2000);
} catch (error) {

console.error('Error al copiar:', error);

boton.textContent = 'Error al copiar';
boton.style.backgroundColor = '#f44336';
setTimeout(() => {
boton.textContent = 'Copiar';
boton.style.backgroundColor = '';
}, 2000);
}
};          

document.getElementById('copiar-btn').onclick = (event) => {
const textoACopiar = document.getElementById('texto-fuente').value;
copiarTexto(textoACopiar, event.target);
};