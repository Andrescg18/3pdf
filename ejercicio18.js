async function saludarAsync(nombre) {

const saludo = await new Promise(resolve => {
setTimeout(() => resolve(`¡Hola, ${nombre}!`), 1000);
});
return saludo; 
}

function obtenerDatosPromises() {
return fetch('/api/usuario/1')
.then(response => response.json())
.then(usuario => {
return fetch(`/api/posts/${usuario.id}`);
})
.then(response => response.json())
.then(posts => {
console.log('Posts obtenidos:', posts);
return posts;
})
.catch(error => {
console.error('Error:', error);
throw error;
});
}

async function obtenerDatosAsync() {
try {
const response = await fetch('/api/usuario/1');
const usuario = await response.json();
const postsResponse = await fetch(`/api/posts/${usuario.id}`);
const posts = await postsResponse.json();
console.log('Posts obtenidos:', posts);
return posts;
} catch (error) {
console.error('Error:', error);
throw error;
}
}