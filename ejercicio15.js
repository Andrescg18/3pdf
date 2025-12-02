const numeros = [64, 34, 25, 12, 22, 11, 90];

const numerosAscendente = numeros.toSorted((a, b) => a - b);
console.log('Original:', numeros);

console.log('Ascendente:', numerosAscendente); 

const numerosDescendente = [...numeros].sort((a, b) => b - a);
console.log('Descendente:', numerosDescendente); 

const estudiantes = [
{ nombre: 'Ana', edad: 23, promedio: 8.5 },
{ nombre: 'Carlos', edad: 21, promedio: 9.2 },
{ nombre: 'María', edad: 22, promedio: 7.8 }
];

const porEdad = [...estudiantes].sort((a, b) => a.edad - b.edad);

const porPromedio = [...estudiantes].sort((a, b) => b.promedio - a.promedio);

const porNombre = [...estudiantes].sort((a, b) => a.nombre.localeCompare(b.nombre));