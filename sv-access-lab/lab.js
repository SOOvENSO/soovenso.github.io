const el=id=>document.getElementById(id);
const form=el('form'), verdict=x=>x?'Autorisé':'Refusé';
let batch=[];
function update(){
 const f=form.elements;
 const r=assess({org:f.org.value,owner:f.owner.value,role:f.role.value,action:f.action.value,active:f.active.checked,self:f.self.checked});
 el('trace').replaceChildren(...[['Attendu',r.expected,'Politique de référence'],['Version initiale',r.before,r.oldRule],['Version corrigée',r.after,r.newRule]].map(([label,ok,note])=>{
 const line=document.createElement('div');line.className='decision';const strong=document.createElement('strong'),em=document.createElement('em');strong.textContent=label;em.textContent=note;line.append(strong,verdict(ok),em);return line;}));
}
function draw(){
 const mode=el('filter').value;
 const shown=batch.filter(r=>mode==='all'||(mode==='allow'?r.expected:r.before!==r.expected));
 el('rows').replaceChildren(...shown.map(r=>{
 const tr=document.createElement('tr');
 for(const v of [r.org+' → '+r.owner+' · '+roles[r.role]+' · '+actions[r.action]+' · '+(r.active?'actif':'suspendu')+' · '+(r.self?'auteur':'tiers'),verdict(r.expected),verdict(r.before),verdict(r.after)]){
 const cell=tr.insertCell();cell.textContent=v;}
 const b=document.createElement('button');b.textContent='Examiner';b.onclick=()=>{
 const f=form.elements;for(const k of ['org','owner','role','action'])f[k].value=r[k];
 f.self.checked=r.self;f.active.checked=r.active;update();location.hash='atelier';f.org.focus();};tr.insertCell().append(b);return tr;}));
}
el('run').onclick=()=>{batch=suite();el('results').hidden=false;el('summary').textContent=batch.length+' cas évalués · '+batch.filter(r=>r.before!==r.expected).length+' écarts initiaux · '+batch.filter(r=>r.after!==r.expected).length+' écarts après correction';draw();};
el('filter').onchange=draw;
el('save').onclick=()=>{const report={laboratoire:'SV Access Lab',version:1,contexte:'Simulation locale',date:new Date().toISOString(),cas:batch};const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json'}));a.download='sv-access-audit.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);};
form.addEventListener('change',update);form.addEventListener('submit',e=>e.preventDefault());update();
const examples={
 identity:{org:'Atlas',owner:'Atlas',role:'reader',action:'read',active:false,self:false},
 boundary:{org:'Atlas',owner:'Rif',role:'finance',action:'read',active:true,self:false},
 approval:{org:'Atlas',owner:'Atlas',role:'manager',action:'approve',active:true,self:true}
};
for(const card of document.querySelectorAll('[data-case]')){
 card.addEventListener('click',()=>{
 const c=examples[card.dataset.case], f=form.elements;
 for(const k of ['org','owner','role','action']) f[k].value=c[k];
 f.active.checked=c.active;f.self.checked=c.self;update();
 });
}
