const {test}=require('node:test');
const assert=require('node:assert/strict');
const {pose,playTime}=require('./dist/gestos.js');

test('El saludo y la apertura de las pinzas tienen ritmos diferentes',()=>{
  const states=Array.from({length:100},(_,i)=>pose(i/30));
  assert.ok(states.some(s=>s.wave>0.85 && s.snap<0.1));
  assert.ok(states.some(s=>s.snap>0.85));
  assert.ok(states.every(s=>Number.isFinite(s.wave)&&s.snap>=0&&s.snap<=1));
});
test('El unicornio abre los ojos, guiña uno y vuelve a la posición inicial',()=>{
  assert.equal(pose(0).eye,0);
  assert.equal(pose(1.25).eye,1);
  assert.equal(pose(1.76).wink,1);
  assert.equal(pose(1.76).eye,1);
  assert.equal(pose(4).eye,0);
});
test('La animación tiene un final y respeta el movimiento reducido',()=>{
  assert.equal(playTime(1,true),null);
  assert.equal(playTime(-1,false),0);
  assert.equal(playTime(2.4,false),2.4);
  assert.equal(playTime(4.5,false),null);
});
