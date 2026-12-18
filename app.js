const $=id=>document.getElementById(id);
let data=JSON.parse(localStorage.getItem('zeugnisPlus')||'null')||{school:'FES Pfungstadt',year:'8',subjects:[]};
let current=null;
const defaults=['Deutsch','Mathematik','Englisch','Französisch','Latein','Biologie','Chemie','Physik','Geschichte','Erdkunde','Politik und Wirtschaft','Religion / Ethik','Kunst','Musik','Sport'];
function save(){localStorage.setItem('zeugnisPlus',JSON.stringify(data))}
function num(v){return Number(String(v).replace(',','.'))}
function avg(arr){return arr.length?arr.reduce((s,x)=>s+x.value,0)/arr.length:null}
function fmt(v){return v===null?'–':v.toFixed(2).replace('.',',')}
function gradeLabel(v){if(v===null)return '–';let n=Math.round(v);return String(Math.max(1,Math.min(6,n)))}
function allGrades(){return data.subjects.flatMap(s=>s.grades||[])}
function overall(){return avg(allGrades())}
function fiAverage(){let a=allGrades().filter(g=>g.fi!==null&&g.fi!==undefined);return a.length?avg(a.map(g=>({value:g.fi}))):null}
function show(id){['home','detail','settings'].forEach(x=>$(x).classList.toggle('hidden',x!==id));}
function renderHome(){
 $('overall').textContent=overall()===null?'–':fmt(overall())+' ('+gradeLabel(overall())+')';
 $('overallLabel').textContent=allGrades().length?`${allGrades().length} eingetragene Bewertungen`:'Noch keine Noten eingetragen';
 $('overallFi').textContent=fiAverage()===null?'–':fmt(fiAverage());
 $('subjects').innerHTML='';
 data.subjects.forEach(s=>{let a=avg(s.grades||[]),b=document.createElement('button');b.className='subject';b.innerHTML=`<div class="name">${esc(s.name)}</div><div class="grade">${a===null?'–':fmt(a)+' ('+gradeLabel(a)+')'}</div><div class="meta">${(s.grades||[]).length} Einträge</div>`;b.onclick=()=>openSubject(s.id);$('subjects').appendChild(b)});
 if(!data.subjects.length)$('subjects').innerHTML='<div class="empty">Füge dein erstes Fach hinzu.</div>';
}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function openSubject(id){current=data.subjects.find(s=>s.id===id);if(!current)return;let a=avg(current.grades||[]);$('detailName').textContent=current.name;$('detailGrade').textContent=a===null?'–':fmt(a)+' ('+gradeLabel(a)+')';renderDetail();show('detail')}
function renderDetail(){
 let gs=current.grades||[],written=gs.filter(g=>g.kind==='written'||g.kind==='vocab'),oral=gs.filter(g=>g.kind==='oral'),wa=avg(written),oa=avg(oral),fis=gs.filter(g=>g.fi!==null&&g.fi!==undefined),fia=avg(fis.map(g=>({value:g.fi})));
 let isLang=current.type==='language';
 $('detailContent').innerHTML=`<section class="panel"><h3>Notenübersicht</h3><div class="metric"><span>Schriftlich</span><strong>${wa===null?'–':fmt(wa)+' ('+gradeLabel(wa)+')'}</strong></div><div class="metric"><span>Mündlich</span><strong>${oa===null?'–':fmt(oa)+' ('+gradeLabel(oa)+')'}</strong></div>${!isLang?`<div class="metric"><span class="hint">Zusatzinformation · Fehlerindex</span><strong class="hint">${fia===null?'–':fmt(fia)}</strong></div>`:''}<p class="hint">Die Gewichtung von mündlich und schriftlich ist noch nicht festgelegt. Der angezeigte Fachwert ist deshalb vorläufig.</p></section>
 ${isLang?`<section class="panel"><h3>Sprach-Attribute</h3><p class="hint">Listening · Writing · Reading · Vocabulary · Grammar · Speaking</p><p class="hint">Die Radar-Auswertung wird ergänzt, sobald wir die Zuordnung von Aufgaben zu Attributen festgelegt haben.</p></section>`:''}
 <section class="panel"><div class="panelhead"><h3>Vergangene Arbeiten</h3><button onclick="addGrade('${current.id}')">＋ Eintrag</button></div>${gs.length?gs.slice().reverse().map(g=>`<div class="entry"><div>${kindName(g.kind)}<small>${g.date||'Ohne Datum'}${g.fi!==null&&g.fi!==undefined?' · FI '+fmt(g.fi):''}</small></div><strong>${fmt(g.value)} (${gradeLabel(g.value)})</strong></div>`).join(''):'<div class="empty">Noch keine Einträge.</div>'}</section>
 <section class="panel"><h3>Hausaufgaben</h3><p class="hint">Die Hausaufgabenverwaltung kommt als nächster Entwicklungsschritt.</p></section>`;
}
function kindName(k){return k==='oral'?'Mündlich':k==='vocab'?'Vokabeltest':'Schriftliche Arbeit'}
function addGrade(id){$('gradeSubjectId').value=id;$('gradeDate').value=new Date().toISOString().slice(0,10);$('gradeFi').value='';$('gradeValue').value='';$('gradeDialog').showModal()}
$('addSubject').onclick=()=>$('subjectDialog').showModal();
$('subjectForm').onsubmit=e=>{if(e.submitter?.id!=='saveSubject')return;let name=$('subjectName').value.trim();if(!name)return;data.subjects.push({id:crypto.randomUUID(),name,type:$('subjectType').value,grades:[]});save();renderHome();$('subjectName').value=''};
$('gradeForm').onsubmit=e=>{if(e.submitter?.id!=='saveGrade')return;let s=data.subjects.find(x=>x.id===$('gradeSubjectId').value),v=num($('gradeValue').value),f=$('gradeFi').value.trim();if(!s||!Number.isFinite(v)||v<1||v>6)return;s.grades.push({kind:$('gradeKind').value,value:v,fi:f===''?null:num(f),date:$('gradeDate').value});save();renderHome();if(current)openSubject(current.id)};
$('backHome').onclick=()=>{show('home');renderHome()};
$('settingsBtn').onclick=()=>{ $('school').value=data.school;$('year').value=data.year;show('settings')};
$('backSettings').onclick=()=>{data.school=$('school').value;data.year=$('year').value;save();show('home')};
$('navHome').onclick=()=>{show('home');renderHome()};
$('navStats').onclick=()=>alert('Die ausführliche Statistik kommt in einem späteren Schritt.');
$('navCalendar').onclick=()=>alert('Der Klassenarbeitskalender kommt in einem späteren Schritt.');
$('gradeKind').onchange=()=>{$('fiWrap').style.display=current?.type==='language'?'none':'block'};
renderHome();if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});