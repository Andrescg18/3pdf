const quitarTildes = (texto) => {
return texto
.normalize('NFD')

.replace(/\p{Diacritic}/gu, '');
};

const textoOriginal = "José María Azñar";
const textoNormalizado = quitarTildes(textoOriginal);
console.log(textoOriginal);

console.log(textoNormalizado);