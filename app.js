(() => {
const KEY="zeugnisPlusDataV3";
const defaults=[
["Englisch","main",true],["Mathe","main",true],["Deutsch","main",true],["Spanisch","main",true],
["Bilingualer Unterricht","minor",true],["Sport","minor",true],["Musik","minor",true],["Kunst","minor",true],
["Politik und Wirtschaft","minor",true],["Ethik","minor",true],["Physik","minor",true],["Chemie","minor",true],
["Biologie","minor",false],["Geografie","minor",false],["Geschichte","minor",false]
];
const $=id=>document.getElementById(id);
const today=()=>new Date().toISOString().slice(0,10);
let data=load(), currentSubject=null, activeView="homeView";
function fresh(){return {subjects:defaults.map((d,i)=>({id:"s"+i,name:d[0],type:d[1],active:d[2],fiEnabled:false,vocabWeight:30,grades:[]})),school:"",year:""}}
function load(){try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&Array.isArray(x.subjects))return x}catch(e){}return fresh()}
function save(){localStorage.setItem(KEY,JSON.stringify(data))}
function numGrade(v){let s=String(v??"").trim().replace(",",".").replace(/−/g,"-");const m=s.match(/^([1-6])([+-])?$/);if(m){let n=+m[1];return n+(m[2]==="+"?-.3:m[2]==="-"?.3:0)}const n=Number(s);return Number.isFinite(n)&&n>=1&&n<=6?n:null}
function gradeText(n){if(n==null||!Number.isFinite(n))return "–";const base=Math.round(n*10)/10;const nearest=[1,1.3,1.7,2,2.3,2.7,3,3.3,3.7,4,4.3,4.7,5,5.3,5.7,6].reduce((a,b)=>Math.abs(b-base)<Math.abs(a-base)?b:a);const map={1:"1",1.3:"1−",1.7:"2+",2:"2",2.3:"2−",2.7:"3+",3:"3",3.3:"3−",3.7:"4+",4:"4",4.3:"4−",4.7:"5+",5:"5",5.3:"5−",5.7:"6+",6:"6"};return map[nearest]||String(base).replace(".",",")}
function avg(arr){const a=arr.filter(x=>Number.isFinite(x));return a.length?a.reduce((s,n)=>s+n,0)/a.length:null}
function fmt(n){return n==null?"–":n.toFixed(2).replace(".",",")+" ("+gradeText(n)+")"}
function subjectAvg(s){
 if(s.name==="Sport"){const t=avg(s.grades.filter(g=>g.kind==="theory"||g.kind==="practice").map(g=>g.value));return t}
 const w=avg(s.grades.filter(g=>g.kind==="written"||g.kind==="project").map(g=>g.value));
 const o=avg(s.grades.filter(g=>g.kind==="oral").map(g=>g.value));
 const v=avg(s.grades.filter(g=>g.kind==="vocab").map(g=>g.value));
 let oral=o;
 if(v!=null){const weight=Math.max(0,Math.min(100,Number(s.vocabWeight??30)))/100;oral=o==null?v:(o*(1-weight)+v*weight)}
 if(w==null&&oral==null)return null;if(w==null)return oral;if(oral==null)return w;
 const ow=s.type==="main"?.5:.67, ww=1-ow;return oral*ow+w*ww;
}
function activeSubjects(){return data.subjects.filter(s=>s.active)}
function overall(){return avg(activeSubjects().map(subjectAvg).filter(x=>x!=null))}
function fiAvg(subjects){const vals=subjects.flatMap(s=>s.fiEnabled?s.grades.map(g=>g.fi).filter(x=>x!=null):[]);return avg(vals)}
function render(){
 $("overall").textContent=fmt(overall());
 $("overallLabel").textContent=activeSubjects().length+" aktive Fächer · pausierte Fächer werden nicht mitgerechnet";
 $("overallFi").textContent=fiAvg(activeSubjects())==null?"–":fiAvg(activeSubjects()).toFixed(2).replace(".",",");
 $("subjects").innerHTML=data.subjects.map(s=>{const a=subjectAvg(s);return `<article class="subject-card ${s.active?"":"paused"}" data-open="${s.id}"><div class="subject-top"><span class="subject-name">${esc(s.name)}</span><span class="pill">${s.type==="main"?"Hauptfach":"Nebenfach"}${s.active?"":" · pausiert"}</span></div><div class="subject-grade">${fmt(a)}</div><div class="subject-meta">${s.grades.length} Einträge</div></article>`}).join("");
 document.querySelectorAll("[data-open]").forEach(el=>el.onclick=()=>openSubject(el.dataset.open));
 renderSettings();renderStats();renderCalendar();
}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function showView(id){activeView=id;["homeView","detailView","statsView","calendarView","settingsView"].forEach(v=>$(v).classList.toggle("hidden",v!==id));document.querySelectorAll("nav button").forEach(b=>b.classList.toggle("navactive",b.dataset.view===id));}
function openSubject(id){currentSubject=data.subjects.find(s=>s.id===id);if(!currentSubject)return;renderDetail();showView("detailView")}
function kindName(k){return ({written:"Arbeit / schriftlich",oral:"Mündlich",vocab:"Vokabeltest",project:"Projekt / praktische Arbeit",theory:"Theorie",practice:"Praxis",work:"Arbeitsverhalten",social:"Sozialverhalten"})[k]||k}
function openGrade(kind="written",g=null){$("gradeSubjectId").value=currentSubject.id;$("gradeId").value=g?.id||"";$("gradeDialogTitle").textContent=g?"Eintrag bearbeiten":"Eintrag hinzufügen";$("gradeKind").value=g?.kind||kind;$("gradeTitle").value=g?.title||"";$("gradeValue").value=g?g.raw:"";$("gradeFi").value=g?.fi??"";$("gradeDate").value=g?.date||today();updateGradeFields();$("gradeDialog").showModal()}
function updateGradeFields(){const sport=currentSubject?.name==="Sport";const kind=$("gradeKind").value;$("fiWrap").classList.toggle("hidden",!currentSubject?.fiEnabled);const opts=[...$("gradeKind").options];opts.forEach(o=>o.hidden=sport?!["theory","practice","work","social"].includes(o.value):["theory","practice","work","social"].includes(o.value))}
function renderDetail(){
 const s=currentSubject;$("detailName").textContent=s.name;$("detailGrade").textContent=fmt(subjectAvg(s));$("detailLabel").textContent=s.type==="main"?"Hauptfach · mündlich 50 % / schriftlich 50 %":"Nebenfach · mündlich 67 % / schriftlich 33 %";
 let groups=s.name==="Sport"?[["theory","Theorie"],["practice","Praxis"],["work","Arbeitsverhalten"],["social","Sozialverhalten"]]:[["oral","Mündlich"],["written","Schriftlich / Arbeiten"],["vocab","Vokabeltests"],["project","Projekte"]];
 const entries=s.grades.slice().sort((a,b)=>(b.date||"").localeCompare(a.date||""));
 $("detailContent").innerHTML=`<section class="panel"><div class="section-head"><h3>Leistungsdiagramm</h3></div><div class="chart-wrap">${radar(s,groups)}</div><div class="legend"><span><i class="dot"></i>Notenbild (nur Darstellung)</span></div><p class="hint">Das Diagramm dient dem Vergleich deiner Bereiche. Die Skala ist nur eine Visualisierung, keine offizielle Punkteskala.</p></section>
 ${s.name==="Sport"?`<section class="panel"><div class="note-warn">Bei Sport werden Theorie und Praxis für den angezeigten Durchschnitt verwendet. Arbeits- und Sozialverhalten werden separat angezeigt und nicht automatisch verrechnet, weil die genaue Grenzfallregel nicht festgelegt ist.</div></section>`:`<section class="panel"><h3>Berechnung</h3><p class="hint">${s.type==="main"?"Hauptfach: mündlicher Bereich 50 %, schriftlicher Bereich 50 %.":"Nebenfach: mündlicher Bereich 67 %, schriftlicher Bereich 33 %."} Vokabeltests zählen in den mündlichen Bereich. Ihr Anteil dort ist einstellbar.</p><label>Vokabeltests innerhalb der mündlichen Note: <strong id="vocabValue">${s.vocabWeight??30}%</strong><input id="vocabWeight" type="range" min="0" max="100" step="5" value="${s.vocabWeight??30}"></label></section>`}
 <section class="panel"><div class="section-head"><h3>Einträge</h3><button class="primary" id="addGrade">＋ Eintrag</button></div>${entries.length?entries.map(g=>`<div class="entry"><div><strong>${esc(g.title||kindName(g.kind))}</strong><small>${kindName(g.kind)} · ${g.date||"ohne Datum"}${g.fi!=null&&s.fiEnabled?" · FQ "+String(g.fi).replace(".",","):""}</small></div><div class="entry-actions"><strong>${esc(g.raw)}</strong><button class="delete" data-del="${g.id}" aria-label="Löschen">Löschen</button></div></div>`).join(""):`<div class="empty">Noch keine Einträge vorhanden.</div>`}</section>
 ${s.fiEnabled?`<section class="panel"><h3>Fehlerquotient</h3><p class="hint">Durchschnitt aller eingetragenen Fehlerquotienten: ${fiAvg([s])==null?"–":fiAvg([s]).toFixed(2).replace(".",",")}</p></section>`:""}`;
 $("addGrade").onclick=()=>openGrade(s.name==="Sport"?"theory":"written");
 document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{if(confirm("Diesen Eintrag wirklich löschen?")){s.grades=s.grades.filter(g=>g.id!==b.dataset.del);save();renderDetail();render()}});
 const vw=$("vocabWeight");if(vw)vw.oninput=()=>{$("vocabValue").textContent=vw.value+"%";s.vocabWeight=+vw.value;save();$("detailGrade").textContent=fmt(subjectAvg(s));render()};
}
function radar(s,groups){
 const vals=groups.map(([k])=>avg(s.grades.filter(g=>g.kind===k).map(g=>g.value)));
 const labels=groups.map(x=>x[1]);const n=labels.length,cx=160,cy=150,r=100;
 const pt=(i,rr)=>{const a=-Math.PI/2+i*2*Math.PI/n;return [cx+rr*Math.cos(a),cy+rr*Math.sin(a)]};
 let grid="";for(let level=1;level<=5;level++){const points=labels.map((_,i)=>pt(i,r*level/5).join(",")).join(" ");grid+=`<polygon points="${points}" fill="none" stroke="#38506f" stroke-width="1"/>`}
 let axes=labels.map((l,i)=>{const p=pt(i,r),t=pt(i,r+23);return `<line x1="${cx}" y1="${cy}" x2="${p[0]}" y2="${p[1]}" stroke="#38506f"/><text x="${t[0]}" y="${t[1]}" fill="#a9bbd4" font-size="10" text-anchor="middle" dominant-baseline="middle">${esc(l)}</text>`}).join("");
 const points=vals.map((v,i)=>{const p=pt(i,v==null?0:r*(6-v)/5);return p.join(",")}).join(" ");
 return `<svg viewBox="0 0 320 300" role="img" aria-label="Leistungsdiagramm">${grid}${axes}<polygon points="${points}" fill="#4d9aff55" stroke="#70b4ff" stroke-width="2"/>${vals.map((v,i)=>{const p=pt(i,v==null?0:r*(6-v)/5);return v==null?"":`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#8bc2ff"/>`}).join("")}<text x="${cx}" y="${cy+4}" fill="#8da5c8" font-size="9" text-anchor="middle">1–6</text></svg>`;
}
function renderSettings(){
 $("school").value=data.school||"";$("year").value=data.year||"";
 $("subjectSettings").innerHTML=data.subjects.map(s=>`<div class="toggle-row"><div><strong>${esc(s.name)}</strong><div class="muted small">${s.type==="main"?"Hauptfach":"Nebenfach"}</div></div><label><input class="switch" type="checkbox" data-active="${s.id}" ${s.active?"checked":""}> Aktiv</label><label><input class="switch" type="checkbox" data-fi="${s.id}" ${s.fiEnabled?"checked":""}> FQ</label></div>`).join("");
 document.querySelectorAll("[data-active]").forEach(c=>c.onchange=()=>{const s=data.subjects.find(x=>x.id===c.dataset.active);s.active=c.checked;save();render()});
 document.querySelectorAll("[data-fi]").forEach(c=>c.onchange=()=>{const s=data.subjects.find(x=>x.id===c.dataset.fi);s.fiEnabled=c.checked;save();render();if(currentSubject?.id===s.id)renderDetail()});
}
function renderStats(){
 const ss=activeSubjects().map(s=>({s,v:subjectAvg(s)})).filter(x=>x.v!=null);
 $("statsContent").innerHTML=ss.length?ss.map(({s,v})=>`<div class="barline"><span>${esc(s.name)}</span><div class="bar"><i style="width:${Math.max(0,Math.min(100,(6-v)/5*100))}%"></i></div><strong>${gradeText(v)}</strong></div>`).join(""):`<div class="empty">Noch keine Noten vorhanden.</div>`;
}
function renderCalendar(){
 const all=data.subjects.flatMap(s=>s.grades.map(g=>({...g,subject:s.name}))).sort((a,b)=>(a.date||"").localeCompare(b.date||""));
 $("calendarContent").innerHTML=all.length?all.map(g=>`<div class="entry"><div><strong>${esc(g.title||kindName(g.kind))}</strong><small>${esc(g.subject)} · ${kindName(g.kind)}</small></div><div class="entry-actions"><small>${g.date||"–"}</small><strong>${esc(g.raw)}</strong></div></div>`).join(""):`<div class="empty">Noch keine Einträge vorhanden.</div>`;
}
$("gradeKind").onchange=updateGradeFields;
$("gradeForm").onsubmit=e=>{e.preventDefault();const s=data.subjects.find(x=>x.id===$("gradeSubjectId").value);if(!s)return;const raw=$("gradeValue").value.trim(),value=numGrade(raw);if(value==null){alert("Bitte eine gültige Note von 1 bis 6 eingeben, zum Beispiel 1+, 2− oder 2,3.");return}
 const id=$("gradeId").value||("g"+Date.now());const g={id,kind:$("gradeKind").value,title:$("gradeTitle").value.trim(),raw,value,fi:$("gradeFi").value===""?null:Number($("gradeFi").value),date:$("gradeDate").value};const ix=s.grades.findIndex(x=>x.id===id);if(ix>=0)s.grades[ix]=g;else s.grades.push(g);save();$("gradeDialog").close();if(currentSubject){currentSubject=s;renderDetail()}render()};
$("cancelGrade").onclick=()=>$("gradeDialog").close();
$("settingsBtn").onclick=()=>{renderSettings();showView("settingsView")};
$("backHome").onclick=()=>showView("homeView");$("backSettings").onclick=()=>showView("homeView");
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>showView(b.dataset.view));
$("school").onchange=()=>{data.school=$("school").value;save()};$("year").onchange=()=>{data.year=$("year").value;save()};
$("exportBtn").onclick=()=>{const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="zeugnis-plus-sicherung.json";a.click();URL.revokeObjectURL(a.href)};
$("importFile").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const x=JSON.parse(await f.text());if(!Array.isArray(x.subjects))throw Error();data=x;save();render();alert("Sicherung importiert.")}catch(err){alert("Die Datei ist keine gültige Zeugnis+-Sicherung.")}};
render();showView("homeView");
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
})();