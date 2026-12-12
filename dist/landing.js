const instagramPost = {
  mar:'DgiACwSCe6t',castillo:'DgnYjG9CXFb',flores:'DgAWnMBx13T',unicornio:'DgP5zyUx0q2',
  tropical:'DgIdj-sRPBc',arcoiris:'DgSenvJNbrv',baloncesto:'Df7mxFAxkL-',musica:'DgYVBRXxyYo',
  juguetes:'DgNtT5TRFPS',heroes:'DgGbGryRXU_',numeros:'DN-_crfjHNz',pokemon:'DLvSuRrsoHO',
  robots:'DG_AQ7IsR7c',primero:'DG-70besmF_',ariel:'DExUt5IMbp-',hielo:'DEpvwGQseWh'
};
const gallery = [
  ['tropical','Stitch','Tarta turquesa con Stitch y rosas de crema'],
  ['arcoiris','Bluey y Bingo','Arcoíris sobre una tarta de Bluey y Bingo'],
  ['musica','Arta','Tarta rosa de Arta con coronas y corazones'],
  ['baloncesto','Space Jam','Tarta de baloncesto con una canasta'],
  ['juguetes','Toy Story','Tarta en forma de seis con los juguetes de Toy Story'],
  ['heroes','Henry Danger','Tarta de cómic en azul y amarillo'],
  ['primero','Safari','Animales de safari para un primer cumpleaños'],
  ['robots','Wall·E y Eva','Tarta con dos robots entre estrellas'],
  ['numeros','Treinta','Tarta de números con galletas y chocolate'],
  ['pokemon','Pokémon','Tarta de Pokémon con Pikachu'],
  ['ariel','La Sirenita','Tarta con un vestido de rosas de crema verde agua'],
  ['hielo','Frozen','Tarta con un castillo de hielo']
].map(([photo,title,alt])=>({photo,title,alt}));

function setupConsultation() {
  const form=document.querySelector('form');
  const preview=document.querySelector('#review');
  const reference=form.querySelector('.reference');
  const fields=form.elements;
  let selected=null;
  fields.date.min=madridDate();
  fields.date.onfocus=()=>fields.date.min=madridDate();
  const errors = {
    idea:'Cuéntanos qué temática te gustaría.',
    date:'Elige una fecha válida a partir de hoy.',
    people:'Indica un número entero de personas mayor que cero.'
  };
  form.oninput=event=>event.target.setCustomValidity('');
  form.querySelectorAll('.suggestions button').forEach(button=>{
    button.onclick=()=>{
      fields.flavour.value=button.textContent;
      fields.flavour.focus();
    };
  });
  function select(cake) {
    const idea=fields.idea;
    if(!idea.value.trim() || idea.value===selected?.title) idea.value=cake?.title || '';
    selected=cake;
    idea.setCustomValidity('');
    reference.hidden=!selected;
    if(selected){
      reference.querySelector('img').src='fotos/'+cake.photo+'.jpg';
      reference.querySelector('span').textContent='Referencia · '+cake.title;
    }
  }
  reference.querySelector('button').onclick=()=>{select(null);fields.idea.focus()};
  form.onsubmit=event=>{
    event.preventDefault();
    const values=Object.fromEntries(new FormData(form));
    if(selected) values.reference=selected.title+' https://www.instagram.com/lavidaendulce_byvero/p/'+instagramPost[selected.photo]+'/';
    const result=prepare(values,madridDate());
    if(result.error){
      fields[result.error].setCustomValidity(errors[result.error]);
      form.reportValidity();
      return;
    }
    preview.querySelector('p').textContent=result.message;
    preview.querySelector('a').href=result.url;
    preview.showModal();
  };
  preview.querySelector('#edit').onclick=()=>preview.close();
  return select;
}

function setupGallery(select) {
  const grid=document.querySelector('.pictures');
  const load=document.querySelector('#load');
  const dialog=document.querySelector('#image');
  function open(cake) {
    const image=dialog.querySelector('img');
    image.src='fotos/'+cake.photo+'.jpg';
    image.alt=cake.alt;
    dialog.querySelector('h3').textContent=cake.title;
    dialog.querySelector('#choose').onclick=()=>{
      select(cake);
      dialog.close();
      location.hash='encargos';
      document.querySelector('#encargos').scrollIntoView();
    };
    dialog.showModal();
  }
  function display(list) {
    for(const cake of list){
      const button=document.createElement('button');
      button.className='picture';
      button.innerHTML=`<img loading="lazy" src="fotos/${cake.photo}.jpg" alt="${cake.alt}"><span><svg aria-hidden="true"><use href="#expand"/></svg></span>`;
      button.onclick=()=>open(cake);
      grid.append(button);
    }
  }
  display(gallery.slice(0,8));
  load.onclick=()=>{
    const firstNew=grid.children.length;
    display(gallery.slice(8).concat(cakes));
    load.hidden=true;
    grid.children[firstNew].focus({preventScroll:true});
    grid.children[firstNew].scrollIntoView({block:'center'});
  };
  return open;
}
document.querySelectorAll('dialog').forEach(dialog=>{
  dialog.querySelector('.close').onclick=()=>dialog.close();
  dialog.onclick=event=>{
    if(event.target!==dialog)return;
    const rect=dialog.getBoundingClientRect();
    if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom) dialog.close();
  };
});
createShowcase(setupGallery(setupConsultation()));

const header=document.querySelector('header');
const sections=[document.querySelector('.hero'),document.querySelector('#tartas'),document.querySelector('#encargos')];
const links=header.querySelectorAll('nav a');
function updateHeader(){
  header.classList.toggle('scrolled',scrollY>24);
  const index=sections.findLastIndex(section=>section.getBoundingClientRect().top<=header.offsetHeight+55);
  links.forEach((a,i)=>a.setAttribute('aria-current',i===Math.max(0,index)?'location':'false'));
}
updateHeader();
window.addEventListener('scroll',updateHeader,{passive:true});
