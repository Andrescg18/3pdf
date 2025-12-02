let n = 0;

const c = document.getElementById('count');

const paint = () => (c.textContent = n);

document.getElementById('mas').onclick = () => {
n++; 
paint(); 
};
document.getElementById('menos').onclick = () => {
n--; 
paint(); 
};
document.getElementById('reset').onclick = () => {
n = 0; 
paint(); 
};