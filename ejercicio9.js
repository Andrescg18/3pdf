:root {
--bg-color: #ffffff;
--text-color: #333333;
--border-color: #dddddd;
}
[data-theme="dark"] {
--bg-color: #1a1a1a;
--text-color: #ffffff;
--border-color: #444444;
}
body {
background-color: var(--bg-color);
color: var(--text-color);
transition: all 0.3s ease;
}


const temaGuardado = localStorage.getItem('tema') || 'light';
document.documentElement.setAttribute('data-theme', temaGuardado);
const toggleBtn = document.getElementById('theme-toggle');

function actualizarBoton() {
const temaActual = document.documentElement.getAttribute('data-theme');
toggleBtn.textContent = temaActual === 'dark' ? 'Modo Claro' : 'Modo Oscuro';