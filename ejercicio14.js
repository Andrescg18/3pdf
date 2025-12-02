function eliminarDuplicados1(array) {
return [...new Set(array)];
}

function eliminarDuplicados2(array) {
return Array.from(new Set(array));
}

function eliminarDuplicadosObjetos(array, propiedad) {
const vistos = new Set();
return array.filter(item => {
const valor = item[propiedad];
if (vistos.has(valor)) {
return false;
}
vistos.add(valor);
return true;
});
}

const numeros = [1, 2, 2, 3, 4, 4, 5];
const nombres = ['Ana', 'Juan', 'Ana', 'María', 'Juan'];
const usuarios = [
{ id: 1, nombre: 'Ana' },
{ id: 2, nombre: 'Juan' },
{ id: 1, nombre: 'Ana' }, 
{ id: 3, nombre: 'María' }
];
console.log(eliminarDuplicados1(numeros)); 
console.log(eliminarDuplicados2(nombres)); 
console.log(eliminarDuplicadosObjetos(usuarios, 'id')); 