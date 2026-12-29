'use strict';
const one=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const rows=all('tbody tr'),levels=all('.levels button'),q=one('input'),form=one('select'),none=one('#empty');
let level='全部',timer;
const norm=s=>s.toLowerCase().replace(/[\s.·，。、“”\-（）]/g,'');
const aliases={3:'世赛 世界职业院校技能大赛 世界职校技能大赛 WVCSC 世职赛',4:'世赛 世界职业院校技能大赛 世界职校技能大赛 WVCSC 世职赛',6:'机械创新 慧鱼',15:'国创赛 创新创业',19:'金砖赛 金砖大赛 BRICS 机械产品数字化设计与制造',23:'中望杯 ZW3D'};
const index=rows.map(r=>{
 const id=Number(r.id.slice(-3)),date=r.querySelector('time').dateTime;
 const more=[8,9,12,13,14].includes(id)?'高教杯 成图大赛 先进成图':'';
 const content=r.querySelector('summary').textContent+' '+r.querySelector('dl').textContent+' '+[...r.querySelectorAll('li a')].map(a=>a.textContent).join(' ');
 return norm([r.id,content,date,date.slice(0,4)+'年',r.dataset.state,r.dataset.form,r.dataset.level,aliases[id]||'',more,r.dataset.form==='团队'?'团体':'',r.dataset.level==='国家级'?'国赛':r.dataset.level==='省级'?'省赛':''].join(' '));
});
function terms(raw){
 return raw.normalize('NFKC').toLowerCase().replace(/柯文熹|ke\s*wenxi|深圳职业技术大学|深职大|获奖记录|获奖档案|获得的|有哪些|的奖项/g,' ')
 .replace(/(高教杯|金砖大赛|金砖赛|世赛|国创赛|机械创新|中望杯|20\d\d年?|全国赛|国赛|省赛|个人|团队|团体|一等奖|二等奖|三等奖|金奖|优胜奖)/g,' $1 ')
 .split(/[\s,，、/]+/).map(norm).filter(Boolean);
}
function filter(){
 const keys=terms(q.value);
 let count=0;
 rows.forEach((r,j)=>{
  r.hidden=!((level==='全部'||level===r.dataset.level||level===r.dataset.state)&&(!form.value||form.value===r.dataset.form)&&keys.every(key=>index[j].includes(key)));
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
document.addEventListener('keydown',e=>{
 if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.target.matches('input,textarea,select')&&!one('dialog').open){
  e.preventDefault();q.focus({preventScroll:true});one('#awards').scrollIntoView();q.select()
 }
});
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

