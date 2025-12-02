function procesarUsuario(userData = {}) {

const {
nombre = 'Usuario Anónimo',
edad = 0,
email = 'no-email@ejemplo.com',
activo = false,
preferencias = {
tema: 'claro',
idioma: 'español'
}
} = userData;

const {
tema = 'claro',
idioma = 'español'
} = preferencias;
return {
nombre,
edad,
email,
activo,
configuracion: `${tema} - ${idioma}`
};
}

console.log(procesarUsuario()); 
console.log(procesarUsuario({ nombre: 'Juan', edad: 25 })); 
console.log(procesarUsuario({
nombre: 'Ana',
preferencias: { tema: 'oscuro' }
}));