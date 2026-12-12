const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');

function node(){
  const childrenBySelector=new Map();
  return {children:[],value:'',append(child){this.children.push(child)},
    querySelector(selector){
      if(!childrenBySelector.has(selector))childrenBySelector.set(selector,node());
      return childrenBySelector.get(selector);
    },
    querySelectorAll(){return []},close(){this.open=false},showModal(){this.open=true},
    setCustomValidity(){},focus(){},scrollIntoView(){},setAttribute(){},
    getBoundingClientRect(){return {top:0}},classList:{toggle(){}}};
}
function launch(){
  const document=node();
  document.createElement=node;
  const form=document.querySelector('form');
  form.elements=Object.fromEntries(['name','date','people','idea','notes','flavour'].map(n=>[n,node()]));
  const context={document,location:{},scrollY:0,window:{addEventListener(){}},createShowcase(){},
    FormData:class {constructor(form){return Object.entries(form.elements).map(([k,n])=>[k,n.value])}}};
  for(const name of ['encargo','catalog','landing'])
    vm.runInNewContext(fs.readFileSync('dist/'+name+'.js','utf8'),context);
  return {document,form,grid:document.querySelector('.pictures'),expand:document.querySelector('#load')};
}
test('La galería abre con ocho fotos y permite consultar las dieciséis publicaciones distintas',()=>{
  const {document,grid,expand,form}=launch();
  assert.equal(grid.children.length,8);
  expand.onclick();
  assert.equal(grid.children.length,16);
  const links=new Set();
  for(const photo of grid.children){
    photo.onclick();
    const modal=document.querySelector('#image');
    assert.ok(fs.existsSync('dist/'+modal.querySelector('img').src));
    modal.querySelector('#choose').onclick();
    form.onsubmit({preventDefault(){}});
    const message=document.querySelector('#review').querySelector('p').textContent;
    const link=message.match(/https:\/\/www.instagram.com\/lavidaendulce_byvero\/p\/[\w-]{11}\//);
    assert.ok(link);
    links.add(link[0]);
  }
  assert.equal(links.size,16);
});
test('Cambiar o quitar una foto respeta la idea escrita y actualiza el mensaje',()=>{
  const {document,grid,form}=launch();
  form.elements.idea.value='Cumple de Sofía';
  for(const photo of grid.children.slice(0,2)){
    photo.onclick();
    document.querySelector('#image').querySelector('#choose').onclick();
  }
  const draft=document.querySelector('#review').querySelector('p');
  form.onsubmit({preventDefault(){}});
  assert.match(draft.textContent,/Bluey/);
  assert.doesNotMatch(draft.textContent,/Stitch/);
  form.querySelector('.reference').querySelector('button').onclick();
  form.onsubmit({preventDefault(){}});
  assert.match(draft.textContent,/Cumple de Sofía/);
  assert.doesNotMatch(draft.textContent,/Referencia/);
});
