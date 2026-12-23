document.querySelectorAll('.filter button').forEach(function(btn){
  btn.addEventListener('click',function(){
    document.querySelectorAll('.filter button').forEach(function(b){b.classList.remove('active')});
    btn.classList.add('active');
    var f=btn.dataset.filter;
    document.querySelectorAll('#blog [data-cat], section [data-cat]').forEach(function(card){
      if(card.closest('section') && card.querySelector('details')){}
    });
    document.querySelectorAll('[data-cat]').forEach(function(card){
      var inBlog = card.parentElement && card.parentElement.previousElementSibling && card.parentElement.previousElementSibling.classList.contains('filter');
      if(inBlog) card.classList.toggle('hidden', f!=='all' && card.dataset.cat!==f);
    });
  });
});
if(window.lucide) lucide.createIcons();
