function createPlayer(stage, motion, replay) {
  let frameId, version = 0;
  let active;
  const enabled = !!window.Path2D && !!document.createElement('canvas').getContext('2d');
  function stop(){
    cancelAnimationFrame(frameId);
    version++;
    stage.querySelector('canvas')?.remove();
    stage.querySelector('svg')?.removeAttribute('hidden');
    replay.hidden=motion.matches || !enabled;
  }
  function play(cake, delay=0) {
    stop();
    active=cake;
    if(replay.hidden)return;
    const token=version;
    const img=new Image();
    const [x,y,w,h]=cake.view.split(' ').map(Number);
    img.onload=()=>{
      if(version!==token)return;
      const canvas=document.createElement('canvas');
      canvas.width=Math.round(2.5*w);
      canvas.height=Math.round(2.5*h);
      canvas.setAttribute('aria-hidden','true');
      const ctx=canvas.getContext('2d');
      ctx.scale(2,2);
      ctx.translate(w/8-x,h/8-y);
      const start=performance.now()+delay;
      let previous=-Infinity;
      function tick(now){
        if(version!==token)return;
        const t=playTime((now-start)/1000,motion.matches);
        if(t===null){stop();return}
        if(now>=start && now-previous>=1000/36){
          previous=now;
          ctx.clearRect(x-w/8,y-h/8,canvas.width/2,canvas.height/2);
          paintCake(ctx,img,cake,t);
          if(!canvas.isConnected){
            stage.append(canvas);
            stage.querySelector('svg').setAttribute('hidden','');
          }
        }
        frameId=requestAnimationFrame(tick);
      }
      frameId=requestAnimationFrame(tick);
    };
    img.src='fotos/'+cake.photo+'.jpg';
  }
  replay.onclick=()=>play(active);
  return {play};
}
