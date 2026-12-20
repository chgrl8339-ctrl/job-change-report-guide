(function(){
  var tabs=[].slice.call(document.querySelectorAll('.tabs .tab'));
  var panels=[].slice.call(document.querySelectorAll('.panel'));
  function go(n){
    n=String(n);
    tabs.forEach(function(t){
      var on=t.getAttribute('data-t')===n;
      t.className='tab'+(on?' on':'');
      t.setAttribute('aria-selected',on?'true':'false');
    });
    panels.forEach(function(p){p.className='panel'+(p.id==='tab'+n?' on':'');});
    if(window.scrollY>80){window.scrollTo({top:0,behavior:'smooth'});}
  }
  tabs.forEach(function(t){t.addEventListener('click',function(){go(t.getAttribute('data-t'));});});

  [].slice.call(document.querySelectorAll('.chk li')).forEach(function(li){
    li.setAttribute('role','checkbox');
    li.setAttribute('tabindex','0');
    li.setAttribute('aria-checked','false');
    function tog(){
      var on=li.classList.toggle('on');
      li.setAttribute('aria-checked',on?'true':'false');
    }
    li.addEventListener('click',tog);
    li.addEventListener('keydown',function(e){
      if(e.key==='Enter'||e.key===' '){e.preventDefault();tog();}
    });
  });

  var cfgEl=document.getElementById('jc-calc-cfg');
  if(!cfgEl){return;}
  var L=JSON.parse(cfgEl.textContent);
  var p=document.getElementById('jc-prev');
  var n=document.getElementById('jc-next');
  var out=document.getElementById('jc-out');
  function upd(){
    var a=Number(p.value), b=Number(n.value);
    var msg, cls;
    if(a===b){ msg=L.same; cls='okmsg'; }
    else if(b===0){ msg=L.none_after; cls='warn'; }
    else { msg=L.diff; cls='warn'; }
    out.innerHTML='<div class="'+cls+'">'+msg+'</div>';
  }
  p.addEventListener('change', upd);
  n.addEventListener('change', upd);
  upd();
})();
