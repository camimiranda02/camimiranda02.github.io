const flower = document.querySelector('#flower');
for(let i=0;i<12;i++){
  const petal=document.createElementNS(flower.namespaceURI,'use');
  petal.setAttribute('href','#petal');
  petal.setAttribute('transform','rotate('+i*30+')');
  flower.append(petal);
}
const button=document.querySelector('#lang');
const cases=document.querySelector('#cases');
const fields={goal:['Objective','Objetivo'],audience:['Audience','Público'],role:['My contribution','Mi aporte'],strategy:['Approach','Estrategia'],channels:['Channels & materials','Canales y materiales'],date:['Date','Fecha'],tools:['Tools','Herramientas'],result:['Results','Resultados'],team:['Credits','Créditos'],lesson:['Takeaway','Aprendizaje']};
let spanish=false;
const translate=v=>Array.isArray(v)?v[Number(spanish)]||v[0]:v;
function add(parent,tag,label){
  const el=document.createElement(tag);
  el.textContent=translate(label);
  parent.append(el);
  return el;
}
function render(){
  const opened=[...cases.children].map(el=>el.open);
  cases.replaceChildren();
  campaigns.forEach((item,i)=>{
    if(!item.title)return;
    const box=add(cases,'details','');
    box.open=opened[i]??(i<3);
    box.id=item.id;
    const head=add(box,'summary','');
    add(head,'small','0'+(i+1)+' / '+item.org+' · '+translate(item.category));
    add(head,'span',item.title);
    const grid=add(box,'div','');
    grid.className='info';
    for(const [key,label] of Object.entries(fields)){
      if(!translate(item[key]))continue;
      const row=add(grid,'p','');row.className=key;
      add(row,'b',label);
      row.append(translate(item[key]));
    }
    const media=add(box,'div','');
    media.className='media';
    for(const clip of item.videos||[]){
      const fig=add(media,'figure','');
      
      const video=add(fig,'video','');
      video.controls=true;video.playsInline=true;video.preload='metadata';
      const caption=clip.label||item.title;
      video.setAttribute('aria-label',translate(caption));
      if(clip.poster)video.poster="media/"+clip.poster;
      video.onerror=()=>fig.remove();
      if(clip.captions){
        const track=add(video,'track','');
        track.kind='captions';track.srclang=clip.language||'en';
        track.src='media/'+clip.captions;
      }
      const cap=add(fig,'figcaption',caption); if(clip.description)add(cap,'span',clip.description);
      video.src='media/'+clip.file;
    }
    if(item.images?.length) gallery(media,item.images);
    box.ontoggle=()=>{if(!box.open)box.querySelectorAll('video').forEach(v=>v.pause())};
    for(const post of item.posts||[]){
      if(!/^https:\/\//i.test(post.url))continue;
      const link=add(box,'a',translate(post.label||['View original post','Ver publicación'])+' ↗');
      link.href=post.url; link.target='_blank'; link.rel='noopener noreferrer';
    }
  });
}
document.querySelectorAll('[data-es]').forEach(el=>el.dataset.en=el.textContent);
button.onclick=()=>{
  spanish=!spanish;
  document.documentElement.lang=spanish?'es':'en';
  button.textContent=spanish?'EN':'ES';
  button.setAttribute('aria-label',spanish?'English':'Español');
  document.querySelectorAll('[data-es]').forEach(el=>el.textContent=spanish?el.dataset.es:el.dataset.en);
  render();
};
render();

function gallery(media,photos){
  media.className='gallery';
  const dialog=add(media,'dialog','');
  dialog.setAttribute('aria-label',translate(['Event photos','Fotos del evento']));
  const close=add(dialog,'button',['Close ×','Cerrar ×']);
  close.onclick=()=>dialog.close();
  const large=add(dialog,'img','');
  const desc=add(dialog,'p','');
  desc.setAttribute('aria-live','polite');
  const controls=add(dialog,'div','');
  const prev=add(controls,'button',['← Previous','← Anterior']);
  const count=add(controls,'span','');
  const next=add(controls,'button',['Next →','Siguiente →']);
  let index=0;
  function show(n){
    index=(n+photos.length)%photos.length;
    const photo=photos[index];
    large.src=photo.src||'media/'+photo.file;
    large.alt=translate(photo.alt);
    desc.textContent=translate(photo.label);
    count.textContent=(index+1)+' / '+photos.length;
  }
  prev.onclick=()=>show(index-1);
  next.onclick=()=>show(index+1);
  dialog.onkeydown=e=>{
    if(e.key==='ArrowLeft')prev.onclick();
    if(e.key==='ArrowRight')next.onclick();
  };
  photos.slice(0,3).forEach((photo,i)=>{
    const card=add(media,'button','');
    card.className='photo';
    const img=add(card,'img','');
    img.src=photo.src||'media/'+photo.file;
    img.alt=translate(photo.alt);
    add(card,'span',photo.label);
    card.onclick=()=>{show(i);dialog.showModal()};
  });
  const all=add(media,'button',['View all '+photos.length+' photos ↗','Ver las '+photos.length+' fotos ↗']);
  all.className='allphotos';
  all.onclick=()=>{show(0);dialog.showModal()};
}
