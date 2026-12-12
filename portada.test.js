const {test} = require('node:test');
const assert = require('node:assert/strict');
const {move, swipe} = require('./dist/controls.js');
test('Se puede pasar de la última tarta a la primera y volver',()=>{
  assert.equal(move(3,1,4),0);
  assert.equal(move(0,-1,4),3);
  assert.equal(move(1,1,4),2);
});
test('Un toque o un gesto vertical no cambia de tarta',()=>{
  assert.equal(swipe(12,1),0);
  assert.equal(swipe(-65,98),0);
  assert.equal(swipe(-70,4),1);
  assert.equal(swipe(65,0),-1);
});
