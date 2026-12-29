'use strict';
const one=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const rows=all('tbody tr'),levels=all('.levels button'),q=one('input'),form=one('select'),none=one('#empty');
let level='全部',timer;
const norm=s=>s.toLowerCase().replace(/[\s.·，。、“”\-（）]/g,'');
const index=rows.map(r=>norm(r.id+' '+r.textContent+' '+r.querySelector('time').dateTime+' '+r.dataset.state));
function filter(){
 const term=norm(q.value);
 let count=0;
 rows.forEach((r,j)=>{
  r.hidden=!((level==='全部'||level===r.dataset.level||level===r.dataset.state)&&(!form.value||form.value===r.dataset.form)&&index[j].includes(term));
  if(!r.hidden)count++;
 });
 levels.forEach(b=>b.setAttribute('aria-pressed',String(level===b.textContent)));
 one('.count').textContent=count===23?'共 23 条':count+' / 23 条';
 none.hidden=!!count;
}
function reset(){level='全部';q.value='';form.value='';filter()}
levels.forEach(b=>b.onclick=()=>{level=b.textContent;filter()});
q.oninput=form.onchange=filter;one('#empty button').onclick=reset;
one('.filters').hidden=false;
function focusRow(){
 const r=rows.find(el=>el.id===location.hash.slice(1));
 if(!r)return;
 if(r.hidden)reset();
 r.querySelector('details').open=true;
 requestAnimationFrame(()=>r.scrollIntoView({block:'start',behavior:'instant'}));
}
window.addEventListener('hashchange',focusRow);
window.addEventListener('load',focusRow);
all('a[href^="#KWX-"]').forEach(a=>a.onclick=()=>{if(a.hash===location.hash)focusRow()});
all('a[href="#awards"]').forEach(a=>a.onclick=reset);
all('tr[id]').forEach(r=>r.addEventListener('click',e=>{
 if(e.target.closest('details,button,a')||window.getSelection().toString())return;
 const d=r.querySelector('details');d.open=!d.open;
}));
all('[data-copy]').forEach(b=>b.onclick=async()=>{
 try{
  await navigator.clipboard.writeText(b.dataset.copy);
  const el=one('#toast');
  el.textContent=b.textContent.includes('链接')?'记录链接已复制':'引用已复制';
  clearTimeout(timer);timer=setTimeout(()=>el.textContent='',2100)
 }catch{
  const area=one('textarea');area.value=b.dataset.copy;one('dialog').showModal();area.select()
 }
});
const nav=all('nav a');
function mark(){
 let current=nav[0];
 for(const a of nav.slice(1))if(one(a.hash).getBoundingClientRect().top<=one('header').offsetHeight+70)current=a;
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)current=nav.at(-1);
 for(const a of nav){
  a.classList.toggle('on',a===current);
  if(a===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')
 }
}
addEventListener('scroll',mark,{passive:true});addEventListener('resize',mark);mark();

