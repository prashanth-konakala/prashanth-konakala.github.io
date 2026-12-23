const root=document.documentElement;const btn=document.getElementById('themeToggle');
const saved=localStorage.getItem('theme');if(saved){root.dataset.theme=saved;}
function label(){btn.textContent=root.dataset.theme==='dark'?'☀ Light':'🌙 Dark';}
label();
btn.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';localStorage.setItem('theme',root.dataset.theme);label();});
document.getElementById('year').textContent=new Date().getFullYear();
