// Coordenadas en píxeles de las fotos. El catálogo conserva los originales.
function paintCake(ctx, image, cake, t) {
  const {sin,cos,PI}=Math;
  const {live,wave,snap,eye,wink,blink}=pose(t);
  const line=(d,fill,stroke,width=1)=>{
    const shape=new Path2D(d);
    if(fill){ctx.fillStyle=fill;ctx.fill(shape,'evenodd')}
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke(shape)}
  };
  function spot(x,y,w,h,fill,stroke,width=1) {
    ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,2*PI);
    if(fill){ctx.fillStyle=fill;ctx.fill()}
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}
  }
  function at(x,y,angle,paint) {
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);paint();ctx.restore();
  }
  function part(d) {
    ctx.save();ctx.clip(new Path2D(d),'evenodd');ctx.drawImage(image,0,0);ctx.restore();
  }
  function hinge(d,x,y,angle,dx=0,dy=0) {
    at(x+dx,y+dy,angle,()=>{ctx.translate(-x,-y);part(d)});
  }
  function gradient(y,h,...colors) {
    const g=ctx.createLinearGradient(0,y,0,y+h);
    colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));
    return g;
  }
  function star(x,y,r,angle=0) {
    if(r<=.1)return;
    at(x,y,angle,()=>{
      ctx.scale(r,r);
      line('M0 -1Q.1 -.1 .8 0Q.1 .1 0 1Q-.1 .1 -.8 0Q-.1 -.1 0 -1','#fff4ba','#ce8a28',.095);
    });
  }
  function heart(x,y,size) {
    if(size<=0)return;
    at(x,y,-.15,()=>{
      ctx.scale(size,size);
      line('M0 .86C-2 -.42 -.5 -1.42 0 -.49C.5 -1.42 2 -.42 0 .86',gradient(-1,2,'#ffb1b8','#ea3169'),'#fff4ea',.09);
      spot(-.47,-.38,.12,.1,'#fffe');
    });
  }
  function whale() {
    // La cola gira desde su base mientras el cuerpo permanece en el bizcocho.
    hinge('M276 199L278 169Q249 169 242 144L278 141 286 148 300 142 327 152Q317 173 292 171Q296 191 331 197L323 222 277 242Z',294,207,.31*live*sin(7*t));
    part('M276 199Q323 202 342 191Q344 161 361 165Q373 167 370 193L384 192Q385 171 396 172Q401 155 413 162Q422 169 416 202Q437 244 409 270L397 279 325 279 296 267 278 251Z');
    if(blink>.12){
      spot(357,229,6,6,'#a4cbe3');
      line('M352 230Q357 225 362 230',null,'#34243e',2.2);
    }
    for(let i=0;i<7;i++){
      const p=(t-.32-i*.275)/1.21;
      if(p<0||p>1)continue;
      const r=(8+(i%3)*3)*Math.pow(sin(PI*p),.43);
      const x=356+14*sin(i*1.6+p*5)+28*p;
      const y=188-80*p;
      spot(x,y,r,r,'#87d8f165','#449ebcc9',1.25);
      spot(x-.31*r,y-.38*r,r*.23,r*.17,'#ffffffe6');
      line('M'+(x-.64*r)+' '+(y+.35*r)+' q'+(.44*r)+' '+(.59*r)+' '+(1.04*r)+' '+(.3*r),null,'#fff9',1.5);
    }
  }
  function octopus() {
    // La punta del tentáculo se mueve más que la unión con la cabeza.
    const nod=.138*live*sin(5*t);
    at(96,241-7*live, nod,()=>{
      ctx.translate(-96,-241);
      const tipX=39+12*wave,tipY=229-55*wave;
      const curve='M99 216C69 260 '+(tipX+8)+' '+(tipY-34+wave*50)+' '+tipX+' '+tipY;
      line(curve,null,'#fff6ee',18);
      line(curve,null,'#957a95',14);
      line(curve,null,gradient(178,58,'#e3d6fa','#d4c7e2','#beadc9'),11.5);
      spot(tipX-1,tipY-1,3.5,2,'#fff8');
      part('M85 241L85 223C81 209 67 204 66 185C66 146 136 131 134 206Q143 211 153 191C167 168 183 193 175 196Q166 187 154 216Q148 232 125 228L141 241 127 251 108 236Q108 254 92 267L76 267Q74 252 85 241Z');
      if(wink>.25){
        spot(115,177,4.1,5.3,'#ccc0d9');
        line('M111 178Q115 173 119 177',null,'#493149',1.7);
      }
    });
  }
  function crab(){
    const lift=live*(.5+.5*cos(t*7));
    const turn=.32*live*sin(7*t)-.24*snap;
    at(246,279-lift*8,.07*live*cos(t*6),()=>{
      ctx.translate(-246,-279);
      for(const side of [-1,1]){
        at(side<0?219:278,252,side*turn,()=>{
          ctx.scale(side,1);
          line('M-3 7Q5 -8 17 -13',null,'#ad3c15',10);
          line('M-3 7Q5 -8 17 -13',null,'#ff833c',7);
          at(16,-12,.22*snap,()=>{
            line('M0 10C-26 8 -27 -36 -3 -37L1 -15C7 -17 12 -23 15 -31C29 -17 26 9 0 10',gradient(-36,45,'#ffad60','#fb6b26','#d74018'),'#fff6ea',2.8);
            line('M-12 -26Q-17 -20 -15 -10',null,'#ffd9a3',3);
            at(2,-13,-.62*snap,()=>{
              line('M0 5L12 -19Q24 -10 17 2Q10 10 0 5','#ff762d');
            });
          });
        });
      }
      part('M199 270L212 250 222 240Q228 211 243 231L254 231Q267 212 275 241L289 259 300 275 277 284 212 280Z');
      if(snap>.5)line('M237 243Q244 255 250 246Q243 247 237 243','#612537');
    });
  }
  function sea(){
    line('M74 279Q37 243 56 194Q77 207 79 246Q87 216 110 202Q113 237 104 258L130 239L131 277Z',gradient(198,70,'#b3dcea','#458bad','#216477'),'#fff5eb',2);
    line('M96 272Q98 246 132 230Q137 249 156 252L139 284Z',gradient(220,65,'#71c6d6','#317c9a'));
    line('M179 270Q225 251 261 265Q281 258 323 263L313 292H184Z','#bf6a30');
    part('M136 269L170 227 165 205 180 197 164 154Q182 153 205 191L217 199 217 181 230 164Q234 163 240 173L245 171 254 192 271 189 276 203 267 249 216 266 173 280Z');
    whale();
    octopus();
    crab();
    hinge('M114 290L111 273 132 268Q112 246 141 249Q143 230 166 232L176 227 182 235Q211 234 217 260L203 292 164 299Z',167,291,.12*live*cos(8*t),0,-5*wave);
    part('M70 443L70 384 71 354Q61 325 71 305L71 267 86 262 100 265 119 270 139 284 171 293 200 289 218 272 264 281 303 268 348 276 393 279 409 270L412 289 410 315 412 366 412 437Q447 452 443 488Q434 550 307 571Q165 597 67 525Q17 485 70 443Z');
    if(live>.1){
      line('M184 509Q190 '+(509+10*live)+' 198 510',null,'#6e2928',2*live);
      if(blink>.28){
        spot(178,500,6,6,'#ffc586');spot(205,502,6,6,'#ffc586');
        line('M173 500q5 -5 10 0M200 502q5 -5 10 0',null,'#562027',2);
      }
    }
  }
  function unicorn() {
    part(cake.shape);
    for(const side of [-1,1]){
      const open=eye*(1-(side>0?wink:0));
      if(open<.04)continue;
      at(242+side*46,360,0,()=>{
        ctx.scale(side,open);
        line('M-25 8Q-15 -13 7 -3L19 2Q16 28 -2 28Q-20 27 -25 8', '#fff8ee','#322032',1.8);
        const look=3*sin(t*4)*side;
        spot(-3+look,11,15,17,gradient(-7,35,'#130e24','#532959','#c877ad'));
        spot(-3+look,10,10.5,13,'#120e22');
        spot(-3+look-5*side,5,4.6,4.6,'white');
        spot(-3+look+5*side,14,2.1,2.1,'#fff6fe');
      });
    }
    if(eye>.01){
      line('M233 391Q241 '+(391+11*eye)+' 251 391',null,'#622435',2.4*eye);
      spot(187,392,13*eye,5*eye,'#ff778b60');
      spot(296,392,13*eye,5*eye,'#ff778b60');
    }
    for(let i=0;i<5;i++){
      const p=(t-1.6-i*.17)/1.06;
      if(p>0&&p<1)heart(323+40*sin(4*p+i*.69)*p+65*p,381-151*p,(i%2?12:19)*sin(PI*p)**.51);
    }
    for(let i=0;i<5;i++)star(233+21*sin(t*5+i*2.7),236-31*i,live*(9+8*sin(i*1.6+t*7)),.16*t);
  }
  function castle(){
    const flags=[[254,145,38,19],[196,185,29,17],[311,187,28,16]];
    ctx.save();
    const cut=new Path2D();cut.rect(0,0,495,640);
    for(const [x,y,w,h] of flags)cut.rect(x,y-3,w+4,h+8);
    ctx.clip(cut,'evenodd');part(cake.shape);ctx.restore();
    for(const [x,y,w,h] of flags){
      const offset=live*6*sin(t*7+x);
      at(x,y,0,()=>{
        const edge=n=>'C'+[w*.3,n-offset,w*.65,n+offset*2,w,n+offset].join(' ');
        line('M0 0'+edge(0)+'l-7 '+(h/2)+' 7 '+(h/2)+'C'+[w*.65,h+offset*2,w*.3,h-offset,0,h].join(' ')+'Z',gradient(0,h,'#ab4875','#e496bb','#b86590'),'#8a506c',.8);
      });
    }
    for(const [i,x] of [197,252,307].entries()){
      const y=x===252?225:259;
      ctx.save();ctx.globalAlpha*=live*(.5+.45*sin(t*5-i*1.75));
      ctx.shadowColor='#ffbf27';ctx.shadowBlur=19;
      spot(x,y,7,10,'#fff499');ctx.restore();
      line('M'+x+' '+(y-10)+'v20m-7 -8h14',null,'#aa642f',1.8);
    }
    for(let i=0;i<15;i++){
      const p=(t-.08*i)/2.12;
      if(p<=0||p>=1)continue;
      const a=PI*p*2.22;
      star(248+154*cos(a),361-243*p+24*sin(a),Math.max(0,1-i/15)*(i===0?19:8)*sin(PI*p)**.4,a*.3);
    }
  }
  function flowers(){
    part(cake.shape);
    const x=314-148*Math.pow(sin(PI*(t-.55)/2.85),2);
    const y=253+108*Math.pow(sin(PI*(t-.55)/2.85),2)-43*Math.abs(sin(PI*(t-.55)/1.425))+5*sin(9*t);
    if(live>.01)at(x,y,.23*cos(5*t),()=>{
      ctx.scale(live*(-Math.tanh(13*(t-1.947))),live);
      ctx.shadowColor='#6e450930';ctx.shadowBlur=8;ctx.shadowOffsetY=6;
      line('M20 5l14 3-13 6','#553124');
      spot(0,4,26,20,gradient(-17,42,'#fff092','#ffc838','#e3881e'),'#713a28',1.5);
      ctx.shadowColor='transparent';
      line('M0 -15Q10 -1 0 23M14 -12Q24 1 13 19',null,'#5b3324',6);
      for(const side of [-1,1])at(1,-11,side*.54+.35*sin(t*37),()=>{
        spot(0,-12,9,16,'#e1faffda','#73a3ba',1.4);
        line('M0 -2L0 -22',null,'#91c6db',1);
      });
      spot(-19,1,16,16,gradient(-15,30,'#ffe686','#f2a63b'),'#643124',1.5);
      line('M-26 -13Q-25 -22 -34 -21M-17 -15Q-16 -23 -10 -23',null,'#5b3324',1.6);
      spot(-34,-21,2.3,2.3,'#562d1d');spot(-10,-23,2.3,2.3,'#562d1d');
      for(const i of [-27,-15]){
        spot(i,0,3.3,4.4,'#352123');spot(i-1,-1.7,1.3,1.3,'#fff');
      }
      spot(-10,6,3,2,'#ee7774');line('M-24 6Q-21 11 -17 6',null,'#5b3324',1.4);
    });
    for(const i of [0,1,2])star(172+53*cos(2*i+1),418+51*sin(2*i+1),live*10*Math.max(0,sin(t*4+i)),t*.2);
  }
  ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
  if(t<=0||t>=3.55)part(cake.shape);
  else if(cake.photo==='mar'){
    // Fundido breve entre los adornos recortados y la foto real.
    if(live<1){part(cake.shape);ctx.globalAlpha*=live}
    sea();
  }
  else if(cake.photo==='unicornio')unicorn();
  else if(cake.photo==='castillo')castle();
  else if(cake.photo==='flores')flowers();
  else part(cake.shape);
  ctx.restore();
}
if(typeof module!=='undefined') module.exports=paintCake;
