// Simple language menu toggle
document.addEventListener('DOMContentLoaded', function(){
  const btn = document.getElementById('langBtn');
  const menu = document.getElementById('langMenu');
  btn.addEventListener('click', ()=> menu.classList.toggle('hidden'));
  document.addEventListener('click', (e)=> {
    if(!btn.contains(e.target) && !menu.contains(e.target)) menu.classList.add('hidden');
  });
});
