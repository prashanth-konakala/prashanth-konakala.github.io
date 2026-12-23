// Blog filter
document.querySelectorAll('.filter button').forEach(function(btn){
  btn.addEventListener('click',function(){
    document.querySelectorAll('.filter button').forEach(function(b){b.classList.remove('active')});
    btn.classList.add('active');
    var f=btn.dataset.filter;
    document.querySelectorAll('[data-cat]').forEach(function(card){
      card.classList.toggle('hidden', f!=='all' && card.dataset.cat!==f);
    });
  });
});
// Expand/collapse all case studies helper via summary click is native <details>;
// add keyboard-friendly toggle text update
document.querySelectorAll('details.card').forEach(function(d){
  d.addEventListener('toggle',function(){
    var t=d.querySelector('.toggle-hint');
    if(t) t.textContent=d.open?'Click to collapse':'Click to expand case study';
  });
});
