/* ===== mídia leve: vídeo só carrega quando visível e se a conexão permitir ===== */
function saveData(){
  var c=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
  if(!c)return false;
  if(c.saveData)return true;
  return /(^|-)2g$/.test(c.effectiveType||'');
}
function loadVideo(v){
  if(!v)return;
  if(saveData())return; /* mantém apenas o poster */
  var src=v.getAttribute('data-src');
  if(src&&!v.src){v.src=src;v.removeAttribute('data-src');v.load();}
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var p=v.play();if(p&&p.catch)p.catch(function(){});
}
function initLazyVideo(){
  var videos=Array.prototype.slice.call(document.querySelectorAll('video[data-src]'));
  if(!videos.length)return;
  if(!('IntersectionObserver' in window)){videos.forEach(loadVideo);return;}
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      var v=e.target;
      if(e.isIntersecting){loadVideo(v);}
      else if(!v.paused){v.pause();} /* não gasta CPU/rede fora da tela */
    });
  },{rootMargin:'200px 0px'});
  videos.forEach(function(v){io.observe(v);});
}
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
/* Número de WhatsApp da Embriosul — atualize aqui (formato internacional, só dígitos) */
var WA_NUMBER='5541999999999';
function waLink(msg){return 'https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent(msg);}
function initWhatsAppLinks(){
  document.querySelectorAll('[data-wa]').forEach(function(a){
    var ctx=a.getAttribute('data-wa')||'';
    a.href=waLink('Olá! Vim pelo site da Embriosul'+(ctx?' — '+ctx:'')+'. Gostaria de saber sobre valores, datas e vagas.');
    a.target='_blank';a.rel='noopener';
  });
}
function initContactForm(){
  var form=document.getElementById('contactForm');if(!form)return;
  var status=document.getElementById('formStatus');
  var LIMITS={nome:100,email:255,telefone:20,cidade:80,formacao:80,curso:120,mensagem:1000};
  function setErr(name,msg){
    var el=form.querySelector('.err[data-for="'+name+'"]');if(el)el.textContent=msg||'';
  }
  function val(n){var i=form.elements[n];return i?(i.value||'').trim():'';}
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var ok=true;
    ['nome','email','telefone','curso','mensagem'].forEach(function(n){
      var v=val(n);
      if(!v){setErr(n,'Campo obrigatório');ok=false;return;}
      if(v.length>LIMITS[n]){setErr(n,'Texto muito longo');ok=false;return;}
      if(n==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){setErr(n,'E-mail inválido');ok=false;return;}
      if(n==='telefone'&&v.replace(/\D/g,'').length<10){setErr(n,'Telefone incompleto');ok=false;return;}
      setErr(n,'');
    });
    if(!ok){status.textContent='Revise os campos destacados.';return;}
    var msg='Olá! Vim pelo site da Embriosul.\n'
      +'Nome: '+val('nome')+'\n'
      +'E-mail: '+val('email')+'\n'
      +'WhatsApp: '+val('telefone')+'\n'
      +(val('cidade')?'Cidade: '+val('cidade')+'\n':'')
      +(val('formacao')?'Formação: '+val('formacao')+'\n':'')
      +'Curso de interesse: '+val('curso')+'\n'
      +'Mensagem: '+val('mensagem');
    status.textContent='Abrindo o WhatsApp com seus dados. Se a janela não abrir, toque no botão flutuante de WhatsApp.';
    window.open(waLink(msg),'_blank','noopener');
  });
}
function initHeroVideoControl(){
  var media=document.getElementById('heroMedia');if(!media)return;
  var v=media.querySelector('video');if(!v)return;
  var btn=document.createElement('button');
  btn.type='button';btn.className='vidpause';btn.setAttribute('aria-label','Pausar vídeo de fundo');btn.textContent='❙❙';
  media.appendChild(btn);
  btn.addEventListener('click',function(){
    if(v.paused){var p=v.play();if(p&&p.catch)p.catch(function(){});btn.textContent='❙❙';btn.setAttribute('aria-label','Pausar vídeo de fundo');}
    else{v.pause();btn.textContent='▶';btn.setAttribute('aria-label','Reproduzir vídeo de fundo');}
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
  function playAll(){slides.forEach(function(s){var v=s.querySelector('video');if(v)loadVideo(v);});}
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
      if(v){if(on){try{v.currentTime=0;}catch(e){}loadVideo(v);}else{v.pause();}}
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

/* ===== Lightbox: galeria de fotos e depoimentos em vídeo ===== */
function initLightbox(){
  var triggers=document.querySelectorAll('[data-lightbox],[data-video]');
  if(!triggers.length)return;
  var box=document.createElement('div');
  box.className='lightbox';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.hidden=false;
  box.innerHTML='<button class="lightbox__close" type="button" aria-label="Fechar">✕</button><div class="lightbox__stage"></div><p class="lightbox__cap"></p>';
  document.body.appendChild(box);
  var stage=box.querySelector('.lightbox__stage'),cap=box.querySelector('.lightbox__cap'),last=null;
  function close(){
    box.classList.remove('is-open');stage.innerHTML='';cap.textContent='';
    document.documentElement.style.overflow='';
    if(last&&last.focus)last.focus();
  }
  function open(el){
    last=el;stage.innerHTML='';
    var caption=el.getAttribute('data-caption')||'';
    var video=el.getAttribute('data-video');
    if(video){
      var v=document.createElement('video');
      v.src=video;v.controls=true;v.autoplay=true;v.playsInline=true;
      var poster=el.getAttribute('data-poster');if(poster)v.poster=poster;
      stage.appendChild(v);
    }else{
      var img=document.createElement('img');
      img.src=el.getAttribute('data-lightbox');img.alt=caption;
      stage.appendChild(img);
    }
    cap.textContent=caption;
    box.classList.add('is-open');
    document.documentElement.style.overflow='hidden';
    box.querySelector('.lightbox__close').focus();
  }
  triggers.forEach(function(t){t.addEventListener('click',function(){open(t);});});
  box.querySelector('.lightbox__close').addEventListener('click',close);
  box.addEventListener('click',function(e){if(e.target===box)close();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&box.classList.contains('is-open'))close();});
}
document.addEventListener('DOMContentLoaded',function(){
  initNavigation();initLazyVideo();initHeroSlides();initScrollReveal();initCourseFilters();initTestimonials();initContactForm();initWhatsAppLinks();initHeroVideoControl();initBackToTop();initYear();initLightbox();
});
