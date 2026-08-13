function initNavigation(){
  var nav=document.getElementById('nav'),toggle=document.getElementById('navToggle'),links=document.getElementById('navLinks');
  if(!nav||!toggle||!links)return;
  function setH(){document.documentElement.style.setProperty('--nav-h',nav.offsetHeight+'px');}
  setH();window.addEventListener('resize',setH,{passive:true});
  function onScroll(){nav.classList.toggle('is-stuck',window.scrollY>40);}
  if(!nav.classList.contains('is-stuck')){onScroll();window.addEventListener('scroll',onScroll,{passive:true});}
  toggle.addEventListener('click',function(){
    var open=links.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded',String(open));
  });
  links.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click',function(){links.classList.remove('is-open');toggle.setAttribute('aria-expanded','false');});
  });
}
function initScrollReveal(){
  var items=document.querySelectorAll('.reveal');
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window)){
    items.forEach(function(el){el.classList.add('is-in');});return;
  }
  // stagger children for a cascading reveal
  items.forEach(function(el){
    var kids=el.querySelectorAll('.editorial article,.course,.teacher,.numlist li,.creds>div,.stack>*');
    Array.prototype.forEach.call(kids,function(k,i){
      k.classList.add('reveal-child');
      k.style.transitionDelay=(Math.min(i,8)*70)+'ms';
    });
  });
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target);}});
  },{threshold:.12});
  items.forEach(function(el){io.observe(el);});
}
function initCourseFilters(){
  var buttons=document.querySelectorAll('.filter'),cards=document.querySelectorAll('#courses .course');
  buttons.forEach(function(btn){
    btn.addEventListener('click',function(){
      buttons.forEach(function(b){b.classList.remove('is-active');});
      btn.classList.add('is-active');
      var f=btn.dataset.filter;
      cards.forEach(function(c){c.hidden=!(f==='all'||c.dataset.mode===f);});
    });
  });
}
function initTestimonials(){
  var slides=Array.prototype.slice.call(document.querySelectorAll('#slider .slide'));
  if(!slides.length)return;
  var i=0,count=document.getElementById('slideCount');
  function pad(n){return n<10?'0'+n:''+n;}
  function show(n){
    i=(n+slides.length)%slides.length;
    slides.forEach(function(s,idx){s.classList.toggle('is-active',idx===i);});
    count.textContent=pad(i+1)+' / '+pad(slides.length);
  }
  document.getElementById('prevSlide').addEventListener('click',function(){show(i-1);});
  document.getElementById('nextSlide').addEventListener('click',function(){show(i+1);});
  show(0);
}
function initContactForm(){
  var form=document.getElementById('contactForm');if(!form)return;
  var status=document.getElementById('formStatus');
  function setErr(name,msg){
    var el=form.querySelector('.err[data-for="'+name+'"]');if(el)el.textContent=msg||'';
  }
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var ok=true;
    ['nome','email','telefone','curso','mensagem'].forEach(function(n){
      var input=form.elements[n],v=(input.value||'').trim();
      if(!v){setErr(n,'Campo obrigatório');ok=false;return;}
      if(n==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){setErr(n,'E-mail inválido');ok=false;return;}
      if(n==='telefone'&&v.replace(/\D/g,'').length<10){setErr(n,'Telefone incompleto');ok=false;return;}
      setErr(n,'');
    });
    status.textContent=ok
      ? 'Dados válidos. O envio ainda não está ativo: este formulário é demonstrativo e aguarda integração. Use o telefone ou e-mail de contato.'
      : 'Revise os campos destacados.';
  });
}
function initBackToTop(){
  var btn=document.getElementById('toTop');
  if(!btn)return;
  function onScroll(){btn.classList.toggle('is-visible',window.scrollY>600);}
  onScroll();window.addEventListener('scroll',onScroll,{passive:true});
  btn.addEventListener('click',function(){window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});
}
function initYear(){var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();}
function initHeroSlides(){
  var root=document.getElementById('heroMedia');if(!root)return;
  var slides=Array.prototype.slice.call(root.querySelectorAll('.hero__slide'));
  var dots=document.getElementById('heroDots');
  function playAll(){slides.forEach(function(s){var v=s.querySelector('video');if(v){var p=v.play();if(p&&p.catch)p.catch(function(){});}});}
  if(slides.length<2){if(dots)dots.remove();playAll();return;}
  var i=0,timer=null,reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var buttons=slides.map(function(s,idx){
    var b=document.createElement('button');
    b.type='button';b.setAttribute('role','tab');b.setAttribute('aria-label','Mídia '+(idx+1));
    b.addEventListener('click',function(){show(idx);restart();});
    dots.appendChild(b);return b;
  });
  function show(n){
    i=(n+slides.length)%slides.length;
    slides.forEach(function(s,idx){
      var on=idx===i;
      s.classList.toggle('is-active',on);
      var v=s.querySelector('video');
      if(v){if(on){v.currentTime=0;var p=v.play();if(p&&p.catch)p.catch(function(){});}else{v.pause();}}
    });
    buttons.forEach(function(b,idx){b.setAttribute('aria-selected',String(idx===i));});
  }
  function duration(){
    var v=slides[i].querySelector('video');
    return v&&v.duration?Math.min(v.duration*1000,15000):6500;
  }
  function restart(){if(timer)clearTimeout(timer);if(reduce)return;timer=setTimeout(function(){show(i+1);restart();},duration());}
  show(0);restart();
}
document.addEventListener('DOMContentLoaded',function(){
  initNavigation();initHeroSlides();initScrollReveal();initCourseFilters();initTestimonials();initContactForm();initBackToTop();initYear();
});
