function createShowcase(openPhoto) {
  const hero = document.querySelector('.hero');
  const scene = hero.querySelector('.scene');
  const photo = scene.querySelector('.photo');
  const replay = scene.querySelector('.replay');
  const caption = hero.querySelector('.title');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const player = createPlayer(photo,reduce,replay);
  let current = 0;
  let previous, pointer;
  let moved = false;
  const dots = cakes.map((cake,i)=>{
    const dot = document.createElement('button');
    dot.setAttribute('aria-label','Mostrar '+cake.title);
    dot.onclick = ()=>change(i-current);
    hero.querySelector('.dots').append(dot);
    return dot;
  });

  function show(index, delay=0) {
    const cake = cakes[index];
    hero.dataset.theme = cake.photo;
    photo.innerHTML = `<svg viewBox="${cake.view}" aria-hidden="true">
      <defs><clipPath id="mask-${index}"><path clip-rule="evenodd" d="${cake.shape}"/></clipPath></defs>
      <image width="${cake.width}" height="640" href="fotos/${cake.photo}.jpg" clip-path="url(#mask-${index})"/>
    </svg>`;
    player.play(cake,delay);
    photo.setAttribute('aria-label',(replay.hidden?'Ver foto. ':'Repetir animación. ')+cake.alt);
    caption.textContent = cake.title;
    caption.setAttribute('aria-label','Ver foto de '+cake.title+', '+(index+1)+' de '+cakes.length);
    dots.forEach((dot,i)=>dot.setAttribute('aria-current',String(i===index)));
  }

  function change(delta) {
    if (!delta) return;
    previous?.remove();
    const direction = Math.sign(delta);
    current = move(current,delta,cakes.length);
    if (reduce.matches || !photo.animate) return show(current);
    // Congela el gesto en el punto exacto en que se inicia el giro.
    const outgoing = document.createElement('div');
    outgoing.className = 'photo departing';
    outgoing.setAttribute('aria-hidden','true');
    const active = photo.querySelector('canvas') || photo.querySelector('svg');
    const layer = active.cloneNode(true);
    if (active.tagName==='CANVAS') layer.getContext('2d').drawImage(active,0,0);
    outgoing.append(layer);
    scene.append(outgoing);
    previous = outgoing;
    outgoing.animate([
      {transform:getComputedStyle(photo).transform,opacity:getComputedStyle(photo).opacity},
      {transform:`translate(${-23*direction}%,-14%) rotate(${-21*direction}deg) scale(.87)`,opacity:.9,offset:.55},
      {transform:`translate(${-95*direction}%,-52%) rotate(${-58*direction}deg) scale(.41)`,opacity:0}
    ],{duration:420,easing:'cubic-bezier(.5,0,.84,.6)',fill:'forwards'}).onfinish=()=>outgoing.remove();
    show(current,590);
    photo.getAnimations().forEach(a=>a.cancel());
    photo.animate([
      {transform:`translate(${85*direction}%,44%) rotate(${49*direction}deg) scale(.55)`,opacity:0},
      {transform:`translate(${12*direction}%,6%) rotate(${9*direction}deg) scale(.94)`,opacity:1,offset:.42},
      {transform:`translate(-1%,-1%) rotate(${-2*direction}deg) scale(1.02)`,offset:.78},
      {transform:'none',opacity:1}
    ],{duration:565,delay:222,easing:'cubic-bezier(.19,.62,.35,1)',fill:'backwards'});
    scene.querySelector('.toppings').animate([
      {transform:'none'},{transform:`rotate(${-28*direction}deg) scale(.69)`,opacity:0,offset:.43},
      {transform:`rotate(${30*direction}deg) scale(1.14)`,opacity:0,offset:.46},{transform:'none',opacity:1}
    ],{duration:780,easing:'ease-in-out'});
    caption.animate([{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:390,delay:170,fill:'backwards'});
  }
  hero.querySelectorAll('[data-dir]').forEach(button=>{
    button.onclick=()=>change(Number(button.dataset.dir));
  });
  document.addEventListener('keydown',event=>{
    if (event.altKey || event.metaKey || event.ctrlKey || event.target.closest('dialog,form') ||
        hero.getBoundingClientRect().bottom < innerHeight*.5) return;
    if (event.key==='ArrowRight') change(1);
    if (event.key==='ArrowLeft') change(-1);
  });
  scene.onpointerdown = event=>{
    moved=false;
    pointer=event.isPrimary && event.button===0 ? event : null;
    if(pointer) event.target.setPointerCapture?.(event.pointerId);
  };
  scene.onpointercancel=()=>{pointer=null};
  scene.onpointerup = event=>{
    if (event.pointerId!==pointer?.pointerId) return;
    const direction = swipe(event.clientX-pointer.clientX,event.clientY-pointer.clientY);
    pointer=null;
    if(direction){moved=true;change(direction)}
  };
  scene.addEventListener('click',event=>{
    if (moved && event.detail) {
      event.stopPropagation();
      event.preventDefault();
      moved=false;
    }
  },true);
  photo.onclick = ()=>replay.hidden ? openPhoto(cakes[current]) : player.play(cakes[current]);
  caption.onclick = ()=>openPhoto(cakes[current]);
  reduce.addEventListener('change',()=>{
    previous?.remove();
    scene.getAnimations({subtree:true}).forEach(a=>a.cancel());
    show(current);
  });
  show(0);
  for(const cake of cakes) new Image().src='fotos/'+cake.photo+'.jpg';
}
