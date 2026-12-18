const flower = document.querySelector('#flower');
for(let i=0;i<12;i++){
  const petal=document.createElementNS(flower.namespaceURI,'use');
  petal.setAttribute('href','#petal');
  petal.setAttribute('transform','rotate('+i*30+')');
  flower.append(petal);
}
const button=document.querySelector('#lang');
const cases=document.querySelector('#cases');
const fields={category:['Category','Categoría'],date:['Date','Fecha'],goal:['Goal','Objetivo'],audience:['Audience','Público'],role:['My contribution','Mi aporte'],team:['Team credits','Créditos'],tools:['Tools','Herramientas'],result:['Results','Resultados'],lesson:['Takeaway','Aprendizaje']};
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
    box.open=opened[i]??true;
    add(box,'summary',item.title);
    for(const [key,label] of Object.entries(fields)){
      if(!translate(item[key]))continue;
      const row=add(box,'p','');
      add(row,'b',label);
      row.append(translate(item[key]));
    }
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
