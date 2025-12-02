function contarPalabras(texto) {

const textoLimpio = texto
.toLowerCase()

.replace(/[^\w\sáéíóúñü]/g, '')
.trim();

const palabras = textoLimpio
.split(/\s+/)

.filter(palabra => palabra.length > 0); 

const frecuencias = new Map();
palabras.forEach(palabra => {
if (frecuencias.has(palabra)) {
frecuencias.set(palabra, frecuencias.get(palabra) + 1);
} else {
frecuencias.set(palabra, 1);
}
});

return Array.from(frecuencias.entries())
.sort((a, b) => b[1] - a[1])

.map(([palabra, frecuencia]) => ({

palabra,
frecuencia,
porcentaje: ((frecuencia / palabras.length) * 100).toFixed(1)
}));
}

function mostrarAnalisis(texto) {
const resultados = contarPalabras(texto);
const container = document.getElementById('resultados');
container.innerHTML = `