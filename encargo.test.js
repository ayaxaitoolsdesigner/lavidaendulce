const {test} = require('node:test');
const assert = require('node:assert/strict');
const {prepare, madridDate} = require('./dist/encargo.js');
const today = '2026-12-12';
test('Admite una idea sin fecha, raciones, nombre ni foto',()=>{
  const {message} = prepare({idea:'  Un pulpo  '}, today);
  assert.match(message,/Un pulpo/);
  assert.doesNotMatch(message,/undefined|Fecha|Referencia|Personas|Sabores/);
});
test('El borrador conserva los detalles y usa el WhatsApp del obrador',()=>{
  const data = {idea:'Espacio & mar', reference:'Bajo el mar', name:'Ana', 
    flavour:'Limón + nata', notes:'Evitar #frutos secos', date:today, people:'12'};
  const {url, message} = prepare(data, today);
  const target = new URL(url);
  assert.equal(target.origin+target.pathname,'https://wa.me/34618871441');
  assert.equal(target.searchParams.get('text'),message);
  for(const field of ['Ana','Espacio & mar','Bajo el mar','Limón + nata','Evitar #frutos secos','12/12/2026','Personas: 12'])
    assert.ok(message.includes(field),field);
});
test('La idea requiere contenido y las raciones son enteros positivos',()=>{
  assert.equal(prepare({idea:'   '},today).error,'idea');
  for(const people of ['0','-1','1.25','uno'])
    assert.equal(prepare({idea:'Circo',people},today).error,'people');
});
test('Rechaza fechas inexistentes o pasadas y usa la fecha de Cartagena',()=>{
  for(const date of ['2026-12-11','2027-02-29','mañana'])
    assert.equal(prepare({idea:'Rosas', date},today).error,'date');
  assert.equal(madridDate(new Date('2026-12-11T23:05:00Z')),today);
  assert.equal(madridDate(new Date('2026-06-11T22:05:00Z')),'2026-06-12');
});
