/* Simulacre 3a prova Mossos d'Esquadra — adequació psicoprofessional
   Tot corre al navegador. Res surt del dispositiu. */
"use strict";

/* ---------- 1. ESTRUCTURA DEL QÜESTIONARI DE PERSONALITAT ---------- */
const FACTORS={
 DIR:{name:"Direcció de la feina",col:"#2f5d7c"},
 LID:{name:"Lideratge",col:"#7a4f73"},
 ACT:{name:"Activitat",col:"#9a6a1f"},
 SOC:{name:"Naturalesa social",col:"#3f7a4d"},
 EST:{name:"Estil de treball",col:"#4a6b86"},
 TEM:{name:"Temperament",col:"#9c4a3e"},
 SEG:{name:"Seguiment i autoritat",col:"#5b6b3a"}
};
const SCALES=[
{k:"N",f:"DIR",name:"Necessitat d'acabar la tasca",lo:55,hi:100,des:1,items:[
"Acabo sempre el que he començat.","Em costa deixar una feina a mitges.","No paro fins que la tasca està tancada.",
"Em quedo més estona si cal per acabar-ho.","Deixar un tema pendent em molesta.","Primer acabo i després descanso."]},
{k:"G",f:"DIR",name:"Treballador intens",lo:50,hi:100,des:1,items:[
"Treballo moltes hores sense notar-ho.","M'agrada tenir la jornada plena.","Faig més del que em demanen.",
"Faig esforços grans quan la feina ho demana.","Acabo el dia cansat de feina i em sento bé.","M'implico a fons en tot el que faig."]},
{k:"A",f:"DIR",name:"Necessitat d'assolir fites",lo:40,hi:92,des:0,items:[
"Em marco objectius exigents.","Vull millorar els meus resultats constantment.","Competeixo amb mi mateix.",
"Busco responsabilitats més grans.","No em conformo a fer-ho correcte: ho vull fer millor.","Em motiva superar una marca."]},
{k:"L",f:"LID",name:"Rol de lideratge",lo:35,hi:82,des:0,items:[
"Em veig dirigint un equip.","En un grup acostumo a portar jo la iniciativa.","Els altres em demanen que organitzi les coses.",
"Em trobo còmode al capdavant.","Assumeixo el comandament quan ningú ho fa.","M'agrada representar el grup davant dels altres."]},
{k:"P",f:"LID",name:"Necessitat de dirigir els altres",lo:25,hi:72,des:0,items:[
"M'agrada repartir tasques.","Em trobo còmode donant ordres.","Prefereixo supervisar que executar.",
"Em sento bé quan els altres segueixen el meu criteri.","M'agrada controlar com es fan les coses.","Corregeixo els altres quan ho fan malament."]},
{k:"I",f:"LID",name:"Facilitat per decidir",lo:45,hi:95,des:1,items:[
"Decideixo de pressa.","No em costa triar sense tenir tota la informació.","Em sento segura de les meves decisions.",
"Resolc sobre la marxa.","No dono voltes a una decisió ja presa.","Decideixo igual de bé sota pressió."]},
{k:"T",f:"ACT",name:"Ritme de treball",lo:40,hi:92,des:0,items:[
"Vaig de pressa en tot el que faig.","Em costa anar a poc a poc.","Porto diverses coses alhora.",
"Acabo abans que els altres.","M'impacienta esperar.","Mantinc un ritme alt tot el dia."]},
{k:"V",f:"ACT",name:"Vigor físic",lo:50,hi:100,des:0,items:[
"Necessito activitat física.","Em moc molt durant el dia.","Prefereixo feines de carrer a feines d'oficina.",
"M'agrada el cansament físic.","Faig esport sovint.","Em costa estar asseguda moltes hores."]},
{k:"O",f:"SOC",name:"Necessitat de proximitat afectiva",lo:30,hi:82,des:0,items:[
"Tinc relacions properes amb poca gent, però intenses.","M'importa molt l'opinió de la gent que estimo.",
"M'agrada que els companys em tinguin confiança.","Explico les meves coses a la gent propera.",
"Em cuido de les persones del meu entorn.","Necessito sentir-me acompanyada."]},
{k:"B",f:"SOC",name:"Necessitat de pertànyer al grup",lo:50,hi:100,des:1,items:[
"M'agrada formar part d'un equip estable.","Em sento millor en grup que sola.","Em fa patir quedar fora del grup.",
"M'adapto al que decideix el grup.","Faig pinya amb els companys.","Em costa treballar aïllada."]},
{k:"S",f:"SOC",name:"Extensió social",lo:45,hi:98,des:1,items:[
"Conec gent nova amb facilitat.","Em trobo còmoda entre desconeguts.","Parlo amb qualsevol sense esforç.",
"M'agraden els ambients amb molta gent.","Em presento jo mateixa quan arribo a un lloc nou.","Tinc facilitat per connectar amb la gent."]},
{k:"X",f:"SOC",name:"Necessitat de destacar",lo:0,hi:58,des:0,items:[
"M'agrada que es reconegui el que faig.","Em sento bé quan em feliciten davant dels altres.","M'agrada ser el centre d'atenció.",
"Busco que es noti la meva feina.","Em motiven els elogis.","M'agrada que em recordin per alguna cosa."]},
{k:"C",f:"EST",name:"Organització",lo:50,hi:100,des:1,items:[
"Tinc un sistema per a cada cosa.","Planifico abans d'actuar.","Em molesta el desordre.",
"Faig llistes del que he de fer.","Deixo el material sempre al seu lloc.","Preparo les coses amb antelació."]},
{k:"D",f:"EST",name:"Interès pel detall",lo:45,hi:98,des:1,items:[
"Reviso els detalls petits.","M'agraden les feines minucioses.","Detecto errors que els altres passen per alt.",
"Comprovo la informació dues vegades.","Em fixo en les dades i en les xifres.","Prefereixo la precisió a la rapidesa."]},
{k:"R",f:"EST",name:"Orientació teòrica",lo:25,hi:85,des:0,items:[
"M'agrada entendre el perquè de les coses.","Llegeixo sobre temes que m'interessen encara que no em calguin.",
"Analitzo abans de decidir.","Em motiven els problemes complicats.","M'interessa la part tècnica de la feina.",
"Busco informació abans d'opinar."]},
{k:"Z",f:"TEM",name:"Necessitat de canvi",lo:40,hi:92,des:0,items:[
"M'avorreix la rutina.","M'agraden les feines variades.","Busco situacions noves.",
"Porto bé que em canviïn els plans.","M'adapto ràpid a llocs nous.","Prefereixo els imprevistos a la monotonia."]},
{k:"E",f:"TEM",name:"Contenció emocional",lo:60,hi:100,des:1,items:[
"No se'm nota quan estic alterada.","Mantinc la calma en situacions tenses.","Em guardo les emocions per a mi.",
"Controlo el que dic quan m'enfado.","No reacciono en calent.","Em recupero ràpid d'un disgust."]},
{k:"K",f:"TEM",name:"Necessitat de mostrar fermesa",lo:35,hi:82,des:0,items:[
"Dic les coses clares encara que molestin.","No em fa por un enfrontament.","Em planto quan algú em passa per sobre.",
"Defenso la meva posició amb fermesa.","Sé dir que no.","M'imposo quan cal."]},
{k:"F",f:"SEG",name:"Suport a l'autoritat",lo:55,hi:100,des:1,items:[
"Respecto qui té el comandament.","Acato les ordres encara que no les comparteixi.","Confio en el criteri dels superiors.",
"Informo els meus caps del que passa.","No critico el comandament davant d'altres.","Em sembla bé que hi hagi jerarquia."]},
{k:"W",f:"SEG",name:"Necessitat de normes i supervisió",lo:50,hi:98,des:1,items:[
"Prefereixo normes clares a decidir pel meu compte.","M'agrada saber exactament què s'espera de mi.",
"Em sembla bé que supervisin la meva feina.","Treballo millor amb protocols definits.",
"Consulto abans de sortir-me del procediment.","Em sento còmoda amb instruccions detallades."]}
];
const DESI=["No he dit mai cap mentida.","Mai m'he enfadat amb ningú.","Sempre m'ha caigut bé tothom.",
"No he parlat mai malament d'un company.","No he sentit mai enveja.",
"Sempre faig el que és correcte, sense cap excepció.","No m'he saltat mai cap norma, ni la més petita.",
"Mai he arribat tard enlloc."];
const byK=k=>SCALES.find(s=>s.k===k);

/* ---------- 2. BIODATA ---------- */
/* t: textarea (min = paraules mínimes) | s: escala 1-5 | sel: desplegable | txt: línia */
const BIO=[
{g:"Entorn personal i familiar",qs:[
 {id:"b_viu",t:"sel",q:"Amb qui vius actualment?",opts:["Amb els pares","Sola","Amb la parella","Amb companys de pis","Amb família (altres)"]},
 {id:"b_fam",t:"textarea",min:40,q:"Descriu el teu entorn familiar i com t'hi relaciones.",hint:"Qui el forma, com és el tracte, què has après de casa."},
 {id:"b_resp",t:"textarea",min:25,q:"Quines responsabilitats tens actualment fora de la feina?",hint:"Càrregues familiars, econòmiques, cura de persones, compromisos fixos."},
 {id:"b_suport",t:"textarea",min:25,q:"Com s'ho prenen a casa que vulguis entrar al cos?",hint:"El tribunal pregunta pel suport de l'entorn perquè afecta la permanència."}
]},
{g:"Trajectòria acadèmica",qs:[
 {id:"b_est",t:"textarea",min:30,q:"Per què vas triar els estudis que vas fer?",hint:"Decisió pròpia o d'altres, i si la tornaries a prendre."},
 {id:"b_pitjor",t:"textarea",min:30,q:"Què se't va donar pitjor als estudis i com ho vas resoldre?",hint:"Volen veure com reacciones davant d'una dificultat, no que tot anés bé."},
 {id:"b_form",t:"textarea",min:20,q:"Què has estudiat o après pel teu compte des que vas acabar?"}
]},
{g:"Experiència laboral",qs:[
 {id:"b_apres",t:"textarea",min:40,q:"A quina feina has après més i per què?"},
 {id:"b_sortida",t:"textarea",min:30,q:"Motiu real pel qual vas deixar l'última feina.",hint:"Si hi ha versió oficial i versió real, aquí va la real: és on es trenca la coherència."},
 {id:"b_dificil",t:"textarea",min:50,q:"Explica una situació laboral difícil i com la vas resoldre.",hint:"Situació, què vas fer tu concretament, i com va acabar."},
 {id:"b_conflicte",t:"textarea",min:40,q:"Un conflicte amb un cap o un company: què va passar i com va acabar?",hint:"Dir que no n'has tingut mai compta com a resposta evasiva."},
 {id:"b_companys",t:"textarea",min:30,q:"Com et descriurien els teus últims companys de feina?",hint:"Inclou també el que diguessin de millorable."}
]},
{g:"Activitats fora de la feina",qs:[
 {id:"b_esport",t:"textarea",min:25,q:"Quina activitat física fas i amb quina constància?"},
 {id:"b_vol",t:"textarea",min:20,q:"Has fet voluntariat, associacionisme o activitats de grup?",hint:"Si no n'has fet, digues-ho clar i què has fet en el seu lloc."},
 {id:"b_lliure",t:"textarea",min:25,q:"Què fas amb el teu temps lliure habitualment?"}
]},
{g:"Interessos professionals",hint:"Les bases diuen que el qüestionari del dia de la prova tracta sobre el currículum i els interessos professionals. Aquest bloc és la segona meitat.",qs:[
 {id:"i_coneix",t:"textarea",min:40,q:"Què has fet per conèixer de prop la feina de mosso/a?",hint:"Gent del cos amb qui has parlat, jornades, lectures, visites. Dir que no has fet res és una resposta."},
 {id:"i_espec",t:"textarea",min:40,q:"Quines especialitats o àmbits del cos t'interessen i per què?",hint:"Seguretat ciutadana, investigació, trànsit, ARRO, policia de proximitat, atenció a la víctima..."},
 {id:"i_dest",t:"sel",q:"Quin àmbit de destinació acceptaries?",opts:["Qualsevol punt de Catalunya","Preferiria la meva zona, però acceptaria qualsevol","Només àrea metropolitana","Només comarques properes a casa"]},
 {id:"i_torns",t:"sel",q:"Disponibilitat per a torns rotatius, nits i caps de setmana",opts:["Total","Alta, amb organització prèvia","Limitada per càrregues familiars","Limitada per altres motius"]},
 {id:"i_formacio",t:"textarea",min:25,q:"Quina formació vols fer un cop dins del cos?"},
 {id:"i_altres",t:"textarea",min:25,q:"Has participat en altres oposicions o processos selectius? Quins i com van acabar?",hint:"Ho contrastaran. Val més dir-ho tu."},
 {id:"i_llarg",t:"textarea",min:30,q:"Què esperes de la teva carrera dins del cos a llarg termini?"}
]},
{g:"Motivació",qs:[
 {id:"b_perque",t:"textarea",min:70,q:"Per què vols ser mossa d'esquadra?",hint:"La pregunta més treballada de l'entrevista. Concreta, sense frases fetes com ajudar la gent."},
 {id:"b_cos",t:"textarea",min:40,q:"Per què aquest cos i no la Guàrdia Urbana, la Policia Local o la Guàrdia Civil?"},
 {id:"b_aporta",t:"textarea",min:40,q:"Què hi aportaràs tu i què esperes que t'aporti a tu?"},
 {id:"b_quan",t:"textarea",min:25,q:"Des de quan hi penses i què has fet fins ara per aconseguir-ho?"},
 {id:"b_no",t:"textarea",min:30,q:"Què faràs si aquesta vegada no entres?"},
 {id:"b_5anys",t:"textarea",min:30,q:"Com et veus d'aquí a cinc anys dins del cos?"}
]},
{g:"Autoconeixement",qs:[
 {id:"b_forts",t:"textarea",min:50,q:"Tres punts forts teus, amb un exemple real de cadascun."},
 {id:"b_febles",t:"textarea",min:50,q:"Tres punts febles teus, amb un exemple real de cadascun.",hint:"Sóc perfeccionista o treballo massa no són punts febles: són respostes de manual i compten en contra."},
 {id:"b_error",t:"textarea",min:40,q:"Un error important que hagis comès i què en vas aprendre."},
 {id:"b_critica",t:"textarea",min:30,q:"Com portes que et corregeixin? Posa un exemple."}
]},
{g:"Disponibilitat i criteri",hint:"Respon 1 (gens d'acord) a 5 (molt d'acord). Aquestes respostes es creuaran amb el teu perfil del test.",qs:[
 {id:"x_sola",t:"s",q:"Prefereixo treballar sola abans que en equip."},
 {id:"x_ordre",t:"s",q:"Em costa acatar una ordre que no comparteixo."},
 {id:"x_mobil",t:"s",q:"Estic disposada a viure lluny de casa el temps que faci falta."},
 {id:"x_torns",t:"s",q:"Porto bé els torns de nit i els caps de setmana treballant."},
 {id:"x_avorrir",t:"s",q:"He deixat feines o estudis perquè m'avorrien."},
 {id:"x_norma",t:"s",q:"Si una norma em sembla absurda, busco la manera de no aplicar-la."},
 {id:"x_nervis",t:"s",q:"Quan em pressionen, se'm nota als nervis."},
 {id:"x_manar",t:"s",q:"M'agradaria arribar a comandar un equip dins del cos."},
 {id:"x_critica",t:"s",q:"Em costa que em corregeixin davant d'altra gent."},
 {id:"x_detall",t:"s",q:"La paperassa i els informes se'm fan pesats."}
]}
];

/* ---------- 3. CURRÍCULUM ---------- */
const CVF=[
 {id:"cv_nom",t:"txt",q:"Nom i cognoms"},
 {id:"cv_naix",t:"date",q:"Data de naixement"},
 {id:"cv_pob",t:"txt",q:"Població"},
 {id:"cv_cat",t:"sel",q:"Nivell de català acreditat",opts:["C1 o superior","B2","B1","Cap acreditat","Pendent de prova"]},
 {id:"cv_perm",t:"txt",q:"Permisos de conduir i any d'obtenció",hint:"Per exemple: B (2019), A2 (2023)"},
 {id:"cv_idio",t:"txt",q:"Altres idiomes i nivell",hint:"Puntuen com a mèrit a la fase de concurs."}
];
const CVREP=[
 {id:"vl",title:"Vida laboral (informe de l'INSS)",hint:"Copia aquí els períodes tal com surten a l'informe de la Seguretat Social. La pàgina els comparara amb el que has posat a experiència laboral.",fields:[["empresa","Empresa segons l'informe"],["ini","Alta (AAAA-MM)"],["fi","Baixa (AAAA-MM, buit si continua)"]]},
 {id:"est",title:"Estudis",fields:[["titol","Titulació"],["centre","Centre"],["ini","Inici (AAAA-MM)"],["fi","Fi (AAAA-MM)"]]},
 {id:"exp",title:"Experiència laboral",fields:[["empresa","Empresa"],["lloc","Lloc de treball"],["func","Funcions principals"],["ini","Inici (AAAA-MM)"],["fi","Fi (AAAA-MM, buit si hi segueixes)"],["motiu","Motiu de sortida"]]},
 {id:"cur",title:"Formació complementària",fields:[["curs","Curs"],["hores","Hores"],["any","Any"]]},
 {id:"act",title:"Esport, voluntariat i associacionisme",fields:[["act","Activitat"],["des","Des de (AAAA)"],["freq","Freqüència"]]}
];

/* ---------- 4. ESTAT ---------- */
const KEY="simulacre-mossos-v1";
const blank=()=>({step:0,cv:{},rep:{vl:[],est:[],exp:[],cur:[],act:[]},bio:{},an:[],ai:[],pn:0,pi:0,t0:null,tEnd:null});
let S=blank();
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]));
function save(){
  try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
  try{window.claude&&window.claude.hot&&window.claude.hot.snapshot(()=>S)}catch(e){}
}
function load(d){
  if(d&&d.step!==undefined)return Object.assign(blank(),d);
  try{const r=localStorage.getItem(KEY);if(r)return Object.assign(blank(),JSON.parse(r))}catch(e){}
  return blank();
}
const words=t=>String(t||"").trim().split(/\s+/).filter(Boolean).length;

/* ---------- 5. CONSTRUCCIÓ DELS TESTS ---------- */
function buildN(){
  const q=[];
  for(let i=0;i<6;i++)SCALES.forEach(s=>q.push({t:s.items[i],k:s.k}));
  DESI.forEach((t,i)=>q.splice(Math.floor((i+1)*q.length/(DESI.length+1)),0,{t:t,k:"DS"}));
  return q;
}
function buildI(){
  const pool=[];
  for(let i=5;i>=0;i--)SCALES.forEach(s=>pool.push({t:s.items[i],k:s.k}));
  DESI.forEach(t=>pool.push({t:t,k:"DS"}));
  const T=[];
  for(let i=0;i+2<pool.length;i+=3)T.push([pool[i],pool[i+1],pool[i+2]]);
  return T;
}
const QN=buildN(),QI=buildI();

/* ---------- 6. PASSOS ---------- */
const STEPS=[
 {id:"intro",name:"Instruccions"},
 {id:"cv",name:"Currículum i vida laboral"},
 {id:"bio",name:"Qüestionari del dia"},
 {id:"pn",name:"Test · format normatiu"},
 {id:"pi",name:"Test · format ipsatiu"},
 {id:"rep",name:"Informe"}
];
function chrome(){
  const i=S.step;
  $("steps").innerHTML=STEPS.map((s,j)=>'<i class="'+(j<i?"done":(j===i?"on":""))+'"></i>').join("");
  $("stepname").textContent=STEPS[i].name;
  let extra="";
  if(S.t0&&i>0&&i<STEPS.length-1){const m=Math.round((Date.now()-S.t0)/60000);extra=m+" min de sessió"}
  if(i===3)extra=(S.pn+1)+" / "+QN.length;
  if(i===4)extra=(S.pi+1)+" / "+QI.length;
  $("stepmeta").textContent=extra;
  $("top").classList.toggle("hidden",i===0);
}
function go(n){
  S.step=Math.max(0,Math.min(STEPS.length-1,n));
  if(S.step>0&&!S.t0)S.t0=Date.now();
  if(S.step===STEPS.length-1){S.tEnd=S.tEnd||Date.now();}
  save();draw();window.scrollTo(0,0);
}

/* ---------- 7. RENDER ---------- */
function field(f,val,onto){
  const id=f.id;
  let inp="";
  if(f.t==="textarea"){
    inp='<textarea id="'+id+'" data-f="'+onto+'">'+esc(val)+'</textarea>'+
        '<div class="wc" id="wc_'+id+'"></div>';
  }else if(f.t==="s"){
    inp='<div class="lik" data-scale="'+id+'" data-f="'+onto+'">'+
      [1,2,3,4,5].map(v=>'<button type="button" data-v="'+v+'" class="'+(+val===v?"on":"")+'">'+v+'</button>').join("")+
      '</div><div class="likleg"><span>Gens</span><span>Molt</span></div>';
  }else if(f.t==="sel"){
    inp='<select id="'+id+'" data-f="'+onto+'"><option value="">Tria...</option>'+
      f.opts.map(o=>'<option'+(val===o?" selected":"")+'>'+esc(o)+'</option>').join("")+'</select>';
  }else{
    inp='<input id="'+id+'" data-f="'+onto+'" type="'+(f.t==="date"?"date":"text")+'" value="'+esc(val)+'">';
  }
  return '<div class="field"><label for="'+id+'">'+esc(f.q)+
    (f.hint?'<span class="hint">'+esc(f.hint)+'</span>':"")+'</label>'+inp+'</div>';
}
function wcPaint(){
  document.querySelectorAll(".wc").forEach(el=>{
    const id=el.id.slice(3),ta=$(id);if(!ta)return;
    const f=allBio().find(x=>x.id===id);const n=words(ta.value);
    const min=f&&f.min?f.min:0;
    el.textContent=n+" paraules"+(min?" · mínim recomanat "+min:"");
    el.classList.toggle("low",min>0&&n<min);
  });
}
const allBio=()=>BIO.reduce((a,g)=>a.concat(g.qs),[]);

function drawCV(){
  let h='<h1>Currículum i vida laboral</h1><p class="muted">El dia de la prova s\'entrega l\'informe de vida laboral de l\'INSS i s\'omple un qüestionari sobre el currículum. Demana l\'informe abans i copia\'n els períodes aquí: la pàgina els creuarà amb la teva experiència i et marcarà què no quadra.</p><div class="card">';
  h+=CVF.map(f=>field(f,S.cv[f.id]||"","cv")).join("")+'</div>';
  CVREP.forEach(r=>{
    h+='<h3>'+r.title+'</h3><div class="card" id="rep_'+r.id+'">'+
       (r.hint?'<p class="muted">'+esc(r.hint)+'</p>':"")+repHtml(r)+
       '<button class="btn ghost small" data-add="'+r.id+'">+ Afegir</button></div>';
  });
  h+=navHtml();
  $("view").innerHTML=h;wcPaint();
}
function repHtml(r){
  const rows=S.rep[r.id]||[];
  if(!rows.length)return '<p class="muted">Encara no hi ha res.</p>';
  return rows.map((row,i)=>'<div class="rep"><button class="del" data-del="'+r.id+':'+i+'" title="Esborrar">&times;</button>'+
    r.fields.map(f=>'<div class="field"><label>'+esc(f[1])+'</label><input data-rep="'+r.id+':'+i+':'+f[0]+'" value="'+esc(row[f[0]]||"")+'"></div>').join("")+
    '</div>').join("");
}
function drawBio(){
  let h='<h1>Qüestionari del dia de la prova</h1><p class="muted">Les bases el descriuen com un qüestionari sobre aspectes del currículum i els interessos professionals, que serveix de suport a la prova. Els opositors en diuen biodata. No hi ha cap model oficial publicat: el tribunal el dona el mateix dia. Això és una reconstrucció a partir del que fixen les bases i de les competències que s\'avaluen.</p><p class="muted" style="border-left:3px solid var(--warn);padding-left:12px">El que escriguis aquí no et puntua, però orienta el que et preguntaran a l\'entrevista mesos després. Escriu només el que puguis sostenir.</p>';
  BIO.forEach(g=>{
    h+='<h3>'+esc(g.g)+'</h3><div class="card">'+
       (g.hint?'<p class="muted">'+esc(g.hint)+'</p>':"")+
       g.qs.map(f=>field(f,S.bio[f.id]||"","bio")).join("")+'</div>';
  });
  h+=navHtml();
  $("view").innerHTML=h;wcPaint();
}
function drawPN(){
  const q=QN[S.pn],a=S.an[S.pn];
  $("view").innerHTML='<div class="q">'+esc(q.t)+'</div><div class="lik" id="likN">'+
    [1,2,3,4,5,6,7].map(v=>'<button type="button" data-v="'+v+'" class="'+(a===v?"on":"")+'">'+v+'</button>').join("")+
    '</div><div class="likleg"><span>Gens d\'acord</span><span>Molt d\'acord</span></div>'+
    navHtml(a===undefined);
}
function drawPI(){
  const t=QI[S.pi],a=S.ai[S.pi]||{};
  $("view").innerHTML=t.map((s,j)=>'<div class="stmt"><p>'+esc(s.t)+'</p><div class="picks">'+
    '<button class="pick most'+(a.most===j?" on":"")+'" data-pk="most:'+j+'">La que MÉS</button>'+
    '<button class="pick least'+(a.least===j?" on":"")+'" data-pk="least:'+j+'">La que MENYS</button>'+
    '</div></div>').join("")+navHtml(!(a.most!==undefined&&a.least!==undefined));
}
function paintTriplet(){
  const a=S.ai[S.pi]||{};
  document.querySelectorAll("#view .stmt").forEach((el,j)=>{
    const m=el.querySelector(".pick.most"),l=el.querySelector(".pick.least");
    if(m)m.classList.toggle("on",a.most===j);
    if(l)l.classList.toggle("on",a.least===j);
  });
  const nx=document.querySelector("[data-nav='1']");
  if(nx)nx.disabled=!(a.most!==undefined&&a.least!==undefined);
}
function navHtml(disabled){
  const last=S.step===STEPS.length-2;
  return '<div class="nav">'+
    '<button class="btn ghost" data-nav="-1" style="flex:0 0 34%">Enrere</button>'+
    '<button class="btn" data-nav="1"'+(disabled?" disabled":"")+'>'+(last?"Generar l'informe":"Continuar")+'</button></div>';
}
function draw(){
  chrome();
  const id=STEPS[S.step].id;
  if(id==="intro")drawIntro();
  else if(id==="cv")drawCV();
  else if(id==="bio")drawBio();
  else if(id==="pn")drawPN();
  else if(id==="pi")drawPI();
  else drawReport();
}

/* ---------- 8. PUNTUACIÓ ---------- */
function scoreN(){
  const acc={},des=[],all=[];SCALES.forEach(s=>acc[s.k]=[]);
  QN.forEach((q,i)=>{const v=S.an[i];if(v===undefined)return;all.push(v);
    if(q.k==="DS")des.push(v);else acc[q.k].push(v)});
  const pct={},mad={};
  SCALES.forEach(s=>{const a=acc[s.k];const m=a.length?a.reduce((x,y)=>x+y,0)/a.length:4;
    pct[s.k]=Math.round((m-1)/6*100);
    mad[s.k]=a.length?a.reduce((x,y)=>x+Math.abs(y-m),0)/a.length:0});
  const dm=des.length?des.reduce((x,y)=>x+y,0)/des.length:1;
  return{pct:pct,
    desi:Math.round((dm-1)/6*100),
    inc:SCALES.reduce((x,s)=>x+mad[s.k],0)/SCALES.length/3,
    mid:all.length?all.filter(v=>v===4).length/all.length:0,
    ext:all.length?all.filter(v=>v===1||v===7).length/all.length:0,
    agr:all.length?all.reduce((x,y)=>x+y,0)/all.length:4,
    done:all.length};
}
function scoreI(){
  const acc={},cnt={};SCALES.forEach(s=>{acc[s.k]=[];cnt[s.k]=0});
  let dM=0,dsn=0,done=0;
  QI.forEach((t,i)=>{const a=S.ai[i]||{};
    if(a.most!==undefined&&a.least!==undefined)done++;
    t.forEach((s,j)=>{const v=a.most===j?1:(a.least===j?-1:0);
      if(s.k==="DS"){dsn++;if(v===1)dM++;return}
      acc[s.k].push(v)})});
  const pct={},mad={};
  SCALES.forEach(s=>{const a=acc[s.k],n=a.length||1,r=a.reduce((x,y)=>x+y,0);
    pct[s.k]=Math.round((r+n)/(2*n)*100);
    const m=r/n;mad[s.k]=a.reduce((x,y)=>x+Math.abs(y-m),0)/n});
  return{pct:pct,desi:Math.round(dM/(dsn||1)*100),
    inc:SCALES.reduce((x,s)=>x+mad[s.k],0)/SCALES.length/1.4,done:done};
}
/* ---------- 9. CREUAMENTS ---------- */
function monthsBetween(a,b){
  const pa=/^(\d{4})-(\d{1,2})/.exec(a||""),pb=/^(\d{4})-(\d{1,2})/.exec(b||"");
  if(!pa||!pb)return null;
  return (+pb[1]-+pa[1])*12+(+pb[2]-+pa[2]);
}
function cvGaps(){
  const now=new Date(),cur=now.getFullYear()+"-"+String(now.getMonth()+1).padStart(2,"0");
  const iv=[];
  ["est","exp"].forEach(k=>(S.rep[k]||[]).forEach(r=>{
    if(/^\d{4}-\d{1,2}/.test(r.ini||""))iv.push([r.ini.slice(0,7),/^\d{4}-\d{1,2}/.test(r.fi||"")?r.fi.slice(0,7):cur]);
  }));
  iv.sort((a,b)=>a[0]<b[0]?-1:1);
  const out=[];let end=null;
  iv.forEach(x=>{
    if(end){const g=monthsBetween(end,x[0]);if(g!==null&&g>=5)out.push([end,x[0],g])}
    if(!end||x[1]>end)end=x[1];
  });
  if(end){const g=monthsBetween(end,cur);if(g!==null&&g>=5)out.push([end,cur,g])}
  return out;
}
function vlCheck(){
  const out=[],mb=monthsBetween;
  const vl=(S.rep.vl||[]).filter(r=>/^\d{4}-\d{1,2}/.test(r.ini||""));
  const ex=(S.rep.exp||[]).filter(r=>/^\d{4}-\d{1,2}/.test(r.ini||""));
  if(!vl.length)return out;
  const near=(a,b)=>{const d=mb(a.slice(0,7),b.slice(0,7));return d!==null&&Math.abs(d)<=2};
  vl.forEach(v=>{
    const m=ex.find(e=>near(e.ini,v.ini));
    if(!m)out.push({sev:"bad",txt:"A la vida laboral hi ha un període que comença el "+v.ini.slice(0,7)+
      (v.empresa?" ("+v.empresa+")":"")+" que no apareix a la teva experiència laboral."});
    else{
      const f1=/^\d{4}-\d{1,2}/.test(v.fi||"")?v.fi.slice(0,7):null,
            f2=/^\d{4}-\d{1,2}/.test(m.fi||"")?m.fi.slice(0,7):null;
      if(f1&&f2&&Math.abs(mb(f1,f2))>2)
        out.push({sev:"warn",txt:"La data de baixa de "+(m.empresa||v.empresa||"una feina")+" no coincideix: vida laboral "+f1+", currículum "+f2+"."});
    }
  });
  ex.forEach(e=>{
    if(!vl.some(v=>near(v.ini,e.ini)))
      out.push({sev:"warn",txt:(e.empresa||"Una feina del currículum")+" no apareix a la vida laboral. Si era autònoma, fora d'Espanya o sense contracte, tingues preparada l'explicació."});
  });
  return out;
}
function bioIssues(){
  const out=[];
  allBio().forEach(f=>{
    if(f.t!=="textarea")return;
    const v=S.bio[f.id]||"",n=words(v);
    if(!n)out.push({id:f.id,sev:"bad",txt:"Sense respondre: “"+f.q+"”"});
    else if(f.min&&n<Math.ceil(f.min*0.6))out.push({id:f.id,sev:"warn",txt:"Massa curta ("+n+" paraules): “"+f.q+"”"});
  });
  const feb=(S.bio.b_febles||"").toLowerCase();
  if(feb&&/perfeccionis|massa exigent|treballo massa|m'implico massa|too much/.test(feb))
    out.push({id:"b_febles",sev:"bad",txt:"Els punts febles són de manual (perfeccionista / treballo massa). El tribunal ho llegeix com a falta d'autocrítica."});
  const conf=(S.bio.b_conflicte||"").toLowerCase();
  if(conf&&/mai|cap|no n'he tingut|no he tingut|ninguno|nunca/.test(conf)&&words(conf)<25)
    out.push({id:"b_conflicte",sev:"warn",txt:"Dir que no has tingut mai cap conflicte es puntua com a resposta evasiva."});
  return out;
}
function crossChecks(pn,pi){
  const c=[],b=S.bio,P=k=>Math.round((pn.pct[k]+pi.pct[k])/2);
  const hi=(id,v)=>+b[id]>=(v||4), lo=(id,v)=>b[id]&&+b[id]<=(v||2);
  if(hi("x_sola")&&P("B")>=65)c.push(["Dius que prefereixes treballar sola, però el test et situa alt en necessitat de pertànyer al grup ("+P("B")+").","Una de les dues és la que has contestat pensant què convenia. Decideix quina és la certa i sostén-la a l'entrevista."]);
  if(hi("x_ordre")&&P("F")>=70)c.push(["Dius que et costa acatar ordres que no comparteixes i alhora puntues molt alt en suport a l'autoritat ("+P("F")+").","És la contradicció que més es busca. Prepara la versió matisada: acato i després ho plantejo pel canal correcte."]);
  if(hi("x_avorrir")&&P("N")>=70)c.push(["Reconeixes haver deixat coses per avorriment, però el test et dona constància alta ("+P("N")+").","Et demanaran exemples concrets de coses acabades. Tingues-ne tres preparats amb dates."]);
  if(hi("x_norma")&&P("W")>=65)c.push(["Dius que busques la manera de no aplicar una norma absurda i puntues alt en necessitat de normes ("+P("W")+").","En un cos policial aquesta resposta és la que més pesa. Reformula-la: discrepar sí, incomplir no."]);
  if(hi("x_nervis")&&P("E")>=70)c.push(["Dius que se't noten els nervis sota pressió, però el test et dona contenció emocional alta ("+P("E")+").","Reconeix la tensió i explica què fas per gestionar-la: això puntua millor que negar-la."]);
  if(lo("x_mobil")&&P("Z")>=65)c.push(["Poca disposició a la mobilitat amb necessitat de canvi alta ("+P("Z")+").","La primera destinació no es tria. Tingues clara la resposta real, perquè la comprovaran."]);
  if(hi("x_manar")&&P("P")>=70)c.push(["Vols comandar i puntues alt en necessitat de dirigir els altres ("+P("P")+").","Legítim, però a l'escala bàsica es busca qui executa. Enquadra-ho com a objectiu a llarg termini, no com a expectativa d'entrada."]);
  if(hi("x_detall")&&P("D")>=65)c.push(["Dius que la paperassa se't fa pesada i puntues alt en interès pel detall ("+P("D")+").","Bona part de la feina és redactar. Prepara un exemple de feina minuciosa que hagis fet bé."]);
  if(hi("x_critica")&&P("E")>=70)c.push(["Et costa la crítica en públic però dones contenció emocional alta.","A l'acadèmia es corregeix en públic constantment. Prepara com ho gestiones."]);
  return c;
}
function divergence(pn,pi){
  const d=[];
  SCALES.filter(s=>s.des).forEach(s=>{
    const g=pn.pct[s.k]-pi.pct[s.k];
    if(g>=22)d.push([s,g]);
  });
  return d.sort((a,b)=>b[1]-a[1]);
}

/* ---------- 11. RODA ---------- */
function arcPath(cx,cy,r0,r1,a0,a1){
  const px=(r,a)=>[(cx+r*Math.cos(a)).toFixed(2),(cy+r*Math.sin(a)).toFixed(2)];
  const A=px(r1,a0),B=px(r1,a1),C=px(r0,a1),D=px(r0,a0);
  return "M"+A[0]+" "+A[1]+"A"+r1+" "+r1+" 0 0 1 "+B[0]+" "+B[1]+
         "L"+C[0]+" "+C[1]+"A"+r0+" "+r0+" 0 0 0 "+D[0]+" "+D[1]+"Z";
}
function wheelSvg(p,p2){
  const cx=205,cy=205,r0=54,rM=170,st=2*Math.PI/SCALES.length;let g="";
  SCALES.forEach((s,i)=>{
    const a0=-Math.PI/2+i*st+0.013,a1=a0+st-0.026,col=FACTORS[s.f].col;
    g+='<path d="'+arcPath(cx,cy,r0,rM,a0,a1)+'" fill="var(--soft)"/>';
    g+='<path d="'+arcPath(cx,cy,r0+(rM-r0)*s.lo/100,r0+(rM-r0)*s.hi/100,a0,a1)+'" fill="var(--band)"/>';
    g+='<path d="'+arcPath(cx,cy,r0,r0+(rM-r0)*p[s.k]/100,a0,a1)+'" fill="'+col+'" opacity=".85"/>';
    if(p2){const r=r0+(rM-r0)*p2[s.k]/100;
      g+='<path d="'+arcPath(cx,cy,r-1.2,r+1.2,a0,a1)+'" fill="var(--ink)" opacity=".55"/>'}
    const am=(a0+a1)/2;
    g+='<text x="'+(cx+(rM+15)*Math.cos(am)).toFixed(1)+'" y="'+(cy+(rM+15)*Math.sin(am)+4).toFixed(1)+
       '" text-anchor="middle" font-size="13" font-weight="700" fill="'+col+'">'+s.k+'</text>';
  });
  g+='<circle cx="'+cx+'" cy="'+cy+'" r="'+r0+'" fill="var(--card)" stroke="var(--line)"/>';
  g+='<text x="'+cx+'" y="'+(cy-2)+'" text-anchor="middle" font-size="11" fill="var(--dim)">perfil</text>';
  g+='<text x="'+cx+'" y="'+(cy+13)+'" text-anchor="middle" font-size="11" fill="var(--dim)">combinat</text>';
  return g;
}
/* ---------- 12. PLA DE TREBALL ---------- */
function plan(items){
  const d0=new Date(),dx=new Date("2027-01-23T00:00:00");
  const days=Math.max(1,Math.round((dx-d0)/86400000));
  const wk=[];
  const sev=x=>({bad:0,warn:1,ok:2})[x.sev];
  const pick=(src,n)=>items.filter(x=>x.src===src&&x.sev!=="ok").sort((a,b)=>sev(a)-sev(b)).slice(0,n);
  const phrase=t=>{
    let m=/^Sense respondre: (.+)$/.exec(t);
    if(m)return "Respondre bé "+m[1];
    m=/^Massa curta \(\d+ paraules\): (.+)$/.exec(t);
    if(m)return "Ampliar la resposta de "+m[1];
    return t;
  };
  const top=[].concat(pick("contra",3),pick("perfil",3),pick("control",2),pick("cv",2),pick("bio",3)).map(x=>phrase(x.txt));
  wk.push({t:"Ara — el currículum i la documentació",li:[
    "Quadra les dates del currículum. Cada buit de més de quatre mesos, amb una explicació preparada i amb dades concretes.",
    "Demana l'informe de vida laboral a la Seguretat Social, copia'n els períodes al simulacre i mira què no quadra.",
    "Mira a la convocatòria què s'ha de portar el dia de la prova i tingues-ho llest amb antelació, no l'última nit."]});
  wk.push({t:"Les properes setmanes — el biodata",li:[
    "El que escriguis el dia de la prova queda fixat i és el guió de l'entrevista, que arriba setmanes o mesos després. Escriu només allò que puguis sostenir d'aquí a tres mesos.",
    "Reescriu les respostes que t'han quedat curtes o buides. Cap per sota del mínim recomanat.",
    "Tres exemples teus escrits i memoritzats: una dificultat resolta, un conflicte i un error propi. Situació, què vas fer tu i com va acabar.",
    "Informa't de debò sobre la feina: funcions, especialitats, destinacions. El bloc d'interessos professionals es nota molt quan està buit."
  ].concat(top.length?top:["Cap punt crític al perfil: consolida el que ja tens."])});
  wk.push({t:"Última setmana — tècnica de test",li:[
    "Repeteix el test en els dos formats i compara'ls: si el perfil et balla, és que encara contestes pensant què convé.",
    "Entrena el ritme. Primera reacció i endavant: donar-hi voltes és el que descol·loca el perfil.",
    "Repassa què fa un mosso de l'escala bàsica: funcions, especialitats, destinacions."]});
  wk.push({t:"Dia 23 — la prova",li:[
    "Porta la documentació ordenada, el currículum i l'informe de vida laboral.",
    "Al test: ritme ràpid, primera reacció, i cap frase absoluta donada per bona.",
    "Al qüestionari de currículum i al biodata: escriu el que sigui veritat i sostenible, no el que sembli més lluït."]});
  wk.push({t:"Just en sortir — el pas que més rendeix",li:[
    "El mateix dia, abans que se t'oblidi, escriu tot el que recordis haver posat al biodata i al qüestionari de currículum.",
    "No te'n pots endur cap còpia i et preguntaran sobre allò mesos després. Qui arriba sense recordar què va escriure és qui es contradiu.",
    "Guarda-ho. Quan surti la llista de convocades, aquell paper és per on començar a preparar la segona part."]});
  return{days:days,wk:wk};
}

/* ---------- 12b. EXPORTAR LES RESPOSTES ---------- */
function fullText(){
  const L=[],d=new Date().toLocaleDateString("ca-ES");
  L.push("RESPOSTES DEL SIMULACRE DE LA 3a PROVA — "+d,"");
  const dmp=$("dump");
  if(dmp&&dmp.value)L.push(dmp.value.trim(),"");
  L.push("== CURRÍCULUM ==");
  CVF.forEach(f=>{const v=S.cv[f.id];if(v)L.push(f.q+": "+v)});
  CVREP.forEach(r=>{
    const rows=(S.rep[r.id]||[]).filter(x=>Object.keys(x).some(k=>x[k]));
    if(!rows.length)return;
    L.push("","-- "+r.title);
    rows.forEach(row=>L.push("   "+r.fields.map(f=>f[1]+": "+(row[f[0]]||"—")).join(" | ")));
  });
  L.push("","== BIODATA ==");
  BIO.forEach(g=>{
    L.push("","-- "+g.g.toUpperCase());
    g.qs.forEach(f=>{
      const v=S.bio[f.id];
      if(f.t==="s")L.push(f.q+"   ["+(v?v+"/5":"sense respondre")+"]");
      else L.push("",f.q,(v&&String(v).trim())?String(v).trim():"(sense respondre)");
    });
  });
  return L.join("\n");
}

/* ---------- 13. INFORME ---------- */
function drawReport(){
  const pn=scoreN(),pi=scoreI();
  const P={};SCALES.forEach(s=>P[s.k]=Math.round((pn.pct[s.k]+pi.pct[s.k])/2));
  const gaps=cvGaps(),bi=bioIssues(),cc=crossChecks(pn,pi),dv=divergence(pn,pi);
  const mins=S.t0&&S.tEnd?Math.round((S.tEnd-S.t0)/60000):null;
  const items=[];
  let h='<h1>Informe del simulacre</h1><p class="muted">'+
    (pn.done+" de "+QN.length+" afirmacions · "+pi.done+" de "+QI.length+" tripletes")+
    (mins?" · "+mins+" min de sessió":"")+'</p>';

  /* roda */
  h+='<div class="card"><h2>La roda</h2><p class="muted">Barra de color: perfil combinat. Marca fosca: el teu resultat al format ipsatiu. Franja clara: zona de referència per a una funció policial.</p>'+
     '<svg id="wheel" viewBox="0 0 410 410" role="img" aria-label="Roda de resultats">'+wheelSvg(P,pi.pct)+'</svg>'+
     '<div class="leg">'+SCALES.map(s=>'<div><i style="background:'+FACTORS[s.f].col+'"></i>'+s.k+' · '+esc(s.name)+'</div>').join("")+'</div></div>';

  /* escales */
  h+='<div class="card"><h2>Escales</h2>';
  Object.keys(FACTORS).forEach(f=>{
    h+='<h3>'+FACTORS[f].name+'</h3>';
    SCALES.filter(s=>s.f===f).forEach(s=>{
      const v=P[s.k],ok=v>=s.lo&&v<=s.hi;
      if(!ok)items.push({src:"perfil",sev:v<s.lo?"bad":"warn",txt:s.name+" "+(v<s.lo?"per sota":"per sobre")+" de la referència ("+v+")"});
      h+='<div class="bar"><div class="lab"><b>'+s.k+' · '+esc(s.name)+'</b><em style="color:'+(ok?"var(--ok)":"var(--bad)")+'">'+v+'</em></div>'+
         '<div class="track"><div class="zone" style="left:'+s.lo+'%;width:'+(s.hi-s.lo)+'%"></div>'+
         '<div class="val2" style="left:calc('+pi.pct[s.k]+'% - 3px)"></div>'+
         '<div class="val" style="left:calc('+v+'% - 5px)"></div></div></div>';
    });
  });
  h+='</div>';

  /* controls */
  const c=[];
  const dsAvg=Math.round((pn.desi+pi.desi)/2);
  if(dsAvg>=70)c.push(["bad","Desitjabilitat social molt alta ("+dsAvg+")","Has donat per bones frases que ningú pot complir. A l'examen real això invalida la lectura del perfil i el tribunal entra a l'entrevista buscant la contradicció."]);
  else if(dsAvg>=50)c.push(["warn","Desitjabilitat social elevada ("+dsAvg+")","Massa respostes complaents. Vigila les frases absolutes: mai, sempre, ningú, cap."]);
  else c.push(["ok","Desitjabilitat social correcta ("+dsAvg+")","No has caigut en les frases impossibles."]);
  const incAvg=(pn.inc+pi.inc)/2;
  if(incAvg>0.55)c.push(["bad","Coherència interna baixa","Dins d'una mateixa escala et contradius. Passa quan vas alternant entre com ets i què creus que busquen."]);
  else if(incAvg>0.35)c.push(["warn","Coherència interna intermèdia","Certa oscil·lació, dins del que és habitual."]);
  else c.push(["ok","Coherència interna alta","Respons des d'un criteri estable."]);
  if(pn.mid>0.3)c.push(["warn","Tendència central alta ("+Math.round(pn.mid*100)+"% de 4)","Massa respostes al mig: el perfil queda pla i no diu res."]);
  if(pn.ext>0.45)c.push(["warn","Respostes extremes ("+Math.round(pn.ext*100)+"%)","Massa 1 i 7: es llegeix com a rigidesa o com a poca reflexió."]);
  if(pn.agr>5.6)c.push(["warn","Aquiescència ("+pn.agr.toFixed(1)+"/7 de mitjana)","Dius que sí a gairebé tot. És un patró que els controls detecten."]);
  if(dv.length)c.push(["bad","Divergència entre els dos formats","En "+dv.map(d=>d[0].k).join(", ")+" puntues molt més alt al format normatiu que a l'ipsatiu. Quan t'obliguen a triar, el tret desapareix: senyal clàssic d'inflar la resposta en les escales que queden bé."]);
  c.forEach(x=>{if(x[0]!=="ok")items.push({src:"control",sev:x[0],txt:x[1]})});
  h+='<div class="card"><h2>Indicadors de control</h2>'+
     c.map(x=>'<div class="flag '+x[0]+'"><b>'+esc(x[1])+'</b><span>'+esc(x[2])+'</span></div>').join("")+'</div>';

  /* currículum i biodata */
  h+='<div class="card"><h2>Currículum, vida laboral i qüestionari</h2>';
  const vlc=vlCheck();
  if(vlc.length){vlc.slice(0,10).forEach(x=>{items.push({src:"cv",sev:x.sev,txt:x.txt});
    h+='<div class="flag '+x.sev+'"><b>'+esc(x.txt)+'</b></div>'});
  }else if((S.rep.vl||[]).length){
    h+='<div class="flag ok"><b>La vida laboral quadra amb el currículum</b><span>Cada període de l\'informe té el seu lloc al que has escrit.</span></div>';
  }else{
    h+='<div class="flag warn"><b>No has introduït la vida laboral</b><span>Demana l\'informe a la Seguretat Social i copia\'n els períodes: és el document contra el qual contrastaran el que escriguis.</span></div>';
  }
  if(gaps.length){gaps.forEach(g=>{
    items.push({src:"cv",sev:"bad",txt:"Buit al currículum de "+g[2]+" mesos ("+g[0]+" a "+g[1]+")"});
    h+='<div class="flag bad"><b>Buit de '+g[2]+' mesos: '+g[0]+' → '+g[1]+'</b><span>Els buits de dates es pregunten sempre. Prepara què vas fer, amb dades.</span></div>'});
  }else h+='<div class="flag ok"><b>Sense buits de dates rellevants</b><span>La cronologia queda tancada.</span></div>';
  if(bi.length){bi.slice(0,12).forEach(x=>{items.push({src:"bio",sev:x.sev,txt:x.txt});
    h+='<div class="flag '+x.sev+'"><b>'+esc(x.txt)+'</b></div>'});
    if(bi.length>12)h+='<p class="muted">I '+(bi.length-12)+' punts més del biodata per completar.</p>';
  }else h+='<div class="flag ok"><b>Biodata complet</b><span>Totes les respostes arriben al mínim recomanat.</span></div>';
  h+='</div>';

  /* contradiccions */
  h+='<div class="card"><h2>Contradiccions entre el que escrius i el test</h2>';
  if(cc.length){cc.forEach(x=>{items.push({src:"contra",sev:"bad",txt:x[0]});
    h+='<div class="flag bad"><b>'+esc(x[0])+'</b><span>'+esc(x[1])+'</span></div>'});
  }else h+='<div class="flag ok"><b>Cap contradicció detectada</b><span>El que dius de tu i el que diu el test van en la mateixa direcció. És exactament el que es busca.</span></div>';
  h+='</div>';

  /* pla */
  const pl=plan(items);
  h+='<div class="card"><h2>Pla de treball</h2><p class="muted">Queden '+pl.days+' dies per al 23 de gener.</p>'+
     pl.wk.map(w=>'<div class="wk"><b>'+esc(w.t)+'</b><ul>'+w.li.map(l=>'<li>'+esc(l)+'</li>').join("")+'</ul></div>').join("")+'</div>';

  /* resum */
  const txt="SIMULACRE 3a PROVA MOSSOS — "+new Date().toLocaleDateString("ca-ES")+
   (mins?" ("+mins+" min)":"")+"\n\nESCALES (combinat | normatiu | ipsatiu | referència)\n"+
   SCALES.map(s=>"- "+s.k+" "+s.name+": "+P[s.k]+" | "+pn.pct[s.k]+" | "+pi.pct[s.k]+" | "+s.lo+"-"+s.hi+
     (P[s.k]<s.lo?"  << BAIXA":(P[s.k]>s.hi?"  >> ALTA":""))).join("\n")+
   "\n\nCONTROL\n- Desitjabilitat social: "+dsAvg+"/100 (N "+pn.desi+" / I "+pi.desi+")"+
   "\n- Incoherència: "+incAvg.toFixed(2)+"\n- Respostes al mig: "+Math.round(pn.mid*100)+"%  extremes: "+Math.round(pn.ext*100)+"%  mitjana: "+pn.agr.toFixed(2)+"/7"+
   (dv.length?"\n- Divergència N>I a: "+dv.map(d=>d[0].k+" (+"+d[1]+")").join(", "):"")+
   "\n\nCURRÍCULUM\n"+(gaps.length?gaps.map(g=>"- Buit de "+g[2]+" mesos: "+g[0]+" a "+g[1]).join("\n"):"- Sense buits rellevants")+
   "\n\nVIDA LABORAL\n"+(vlc.length?vlc.map(x=>"- ["+x.sev+"] "+x.txt).join("\n"):((S.rep.vl||[]).length?"- Quadra amb el currículum":"- No introduïda"))+
   "\n\nBIODATA\n"+(bi.length?bi.map(x=>"- ["+x.sev+"] "+x.txt).join("\n"):"- Complet")+
   "\n\nCONTRADICCIONS\n"+(cc.length?cc.map(x=>"- "+x[0]).join("\n"):"- Cap")+
   "\n\nPLA\n"+pl.wk.map(w=>w.t+"\n"+w.li.map(l=>"  · "+l).join("\n")).join("\n")+"\n";
  h+='<div class="card"><h2>Resum per enviar</h2><p class="muted">Copia això i envia-ho per repassar-ho amb algú. No conté el text del biodata, només els resultats.</p>'+
     '<textarea class="dump" id="dump" readonly>'+esc(txt)+'</textarea>'+
     '<button class="btn ghost small" id="copy" style="margin-top:10px">Copia l\'informe</button></div>';
  h+='<div class="card"><h2>Les teves respostes</h2>'+
     '<p class="muted">Aquest botó copia-ho tot de cop: els resultats del test, el currículum amb la vida laboral i totes les respostes del qüestionari. És el que has d\'enviar a qui t\'estigui ajudant a preparar la prova, perquè pugui llegir les teves respostes al costat del teu perfil. Ho copies i ho envies tu: d\'aquesta pàgina no surt res sol.</p>'+
     '<button class="btn ghost small" id="copyall">Copia totes les meves respostes</button>'+
     '<textarea class="dump" id="dumpall" readonly hidden style="margin-top:10px"></textarea></div>';
  h+='<div class="row2"><button class="btn ghost" data-nav="-1">Tornar a l\'entrevista</button>'+
     '<button class="btn ghost" id="reset">Esborrar-ho tot i començar</button></div>';
  $("view").innerHTML=h;
}
/* ---------- 14. INTRO ---------- */
function drawIntro(){
  const prog=(S.an.filter(x=>x!==undefined).length||0)+(S.ai.filter(Boolean).length||0)+
    Object.keys(S.bio).length+Object.keys(S.cv).length;
  $("view").innerHTML='<span class="tag">Simulacre del dia de la prova</span>'+
  '<h1>Test de competències<br>Mossos d\'Esquadra</h1>'+
  '<p class="muted">Currículum, vida laboral, qüestionari del dia i test de personalitat en els dos formats. Entre 60 i 90 minuts.</p>'+
  '<div class="card"><h2>Què hi ha el dia de la prova</h2>'+
  '<p>Segons la base 6.1.3 de la convocatòria 46/26, aquell dia es fan tres coses: entregar l\'informe de vida laboral de l\'INSS, omplir un qüestionari sobre el currículum i els interessos professionals, i fer el test de competències.</p>'+
  '<p>Res d\'això et puntua per separat. La qualificació d\'apte o no apte surt al final, integrant el test amb l\'entrevista, que arriba setmanes o mesos després. El test, diuen les bases, és un element previ per orientar el contingut de l\'entrevista.</p>'+
  '<p class="muted" style="margin:0">Dit d\'una altra manera: el que escriguis aquell dia decideix per on t\'entraran després.</p></div>'+
  '<div class="card"><h2>Els passos</h2><ol style="margin:0;padding-left:18px">'+
  '<li style="margin-bottom:6px"><strong>Currículum i vida laboral</strong> — creua els períodes de l\'informe de l\'INSS amb la teva experiència i marca el que no quadra.</li>'+
  '<li style="margin-bottom:6px"><strong>Qüestionari del dia</strong> — currículum i interessos professionals, reconstruït a partir de les bases.</li>'+
  '<li style="margin-bottom:6px"><strong>Test normatiu</strong> — 128 afirmacions amb escala d\'1 a 7.</li>'+
  '<li style="margin-bottom:6px"><strong>Test ipsatiu</strong> — 42 tripletes: la que més i la que menys.</li>'+
  '<li><strong>Informe</strong> — perfil, contradiccions i pla fins al dia de la prova.</li></ol></div>'+
  '<div class="card"><h2>Abans de començar</h2><ul style="margin:0;padding-left:18px">'+
  '<li style="margin-bottom:6px">Demana l\'informe de vida laboral a la Seguretat Social i tingues-lo a mà.</li>'+
  '<li style="margin-bottom:6px">Al test, <strong>primera reacció</strong>. Pensar què convé és el que activen els controls.</li>'+
  '<li style="margin-bottom:6px">Al qüestionari, respon tu mateixa. Una resposta brillant que no et representa es desmunta mesos després.</li>'+
  '<li>Tot es desa <strong>només al teu mòbil</strong>. No s\'envia res enlloc.</li></ul></div>'+
  '<p class="muted" style="border-left:3px solid var(--warn);padding-left:12px">No és el test oficial de Talogy ni fa servir els seus barems, i el qüestionari del dia no és públic: això és una reconstrucció a partir de les bases. Serveix per entrenar el format, la coherència i el que hauràs d\'escriure.</p>'+
  '<button class="btn" data-nav="1">'+(prog?"Continuar on ho vaig deixar":"Començar el simulacre")+'</button>'+
  (prog?'<button class="btn ghost" id="reset">Esborrar-ho tot i començar de nou</button>':"");
}

/* ---------- 15. ESDEVENIMENTS ---------- */
document.addEventListener("input",e=>{
  const t=e.target,f=t.dataset.f;
  if(t.dataset.rep){
    const p=t.dataset.rep.split(":");
    (S.rep[p[0]][+p[1]]||{})[p[2]]=t.value;save();return;
  }
  if(f==="cv"){S.cv[t.id]=t.value;save()}
  else if(f==="bio"){S.bio[t.id]=t.value;wcPaint();save()}
});
document.addEventListener("change",e=>{
  const t=e.target,f=t.dataset.f;
  if(f==="cv"){S.cv[t.id]=t.value;save()}
  else if(f==="bio"){S.bio[t.id]=t.value;save()}
});
document.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  /* escales 1-5 del biodata */
  const box=b.closest(".lik");
  if(box&&box.dataset.scale){
    S.bio[box.dataset.scale]=+b.dataset.v;save();
    box.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));
    return;
  }
  /* likert del test normatiu */
  if(box&&box.id==="likN"){
    S.an[S.pn]=+b.dataset.v;save();
    if(S.pn<QN.length-1){S.pn++;draw()}else draw();
    return;
  }
  if(b.dataset.pk){
    const p=b.dataset.pk.split(":"),k=p[0],j=+p[1],a=S.ai[S.pi]||{};
    if(a[k]===j)delete a[k];else{a[k]=j;const o=k==="most"?"least":"most";if(a[o]===j)delete a[o]}
    S.ai[S.pi]=a;save();paintTriplet();return;
  }
  if(b.dataset.add){const r=b.dataset.add;S.rep[r].push({});save();draw();
    window.scrollTo(0,document.body.scrollHeight);return}
  if(b.dataset.del){const p=b.dataset.del.split(":");S.rep[p[0]].splice(+p[1],1);save();draw();return}
  if(b.dataset.nav){
    const d=+b.dataset.nav,id=STEPS[S.step].id;
    if(id==="pn"&&d>0&&S.pn<QN.length-1){S.pn++;save();draw();return}
    if(id==="pn"&&d<0&&S.pn>0){S.pn--;save();draw();return}
    if(id==="pi"&&d>0&&S.pi<QI.length-1){S.pi++;save();draw();return}
    if(id==="pi"&&d<0&&S.pi>0){S.pi--;save();draw();return}
    go(S.step+d);return;
  }
  if(b.id==="copy"){
    const ta=$("dump");
    (navigator.clipboard?navigator.clipboard.writeText(ta.value):Promise.reject())
      .then(()=>{b.textContent="Copiat"})
      .catch(()=>{ta.removeAttribute("readonly");ta.select();b.textContent="Selecciona i copia"});
    return;
  }
  if(b.id==="copyall"){
    const t=fullText(),ta=$("dumpall");
    ta.value=t;
    (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject())
      .then(()=>{b.textContent="Copiat — ja ho pots enganxar"})
      .catch(()=>{ta.hidden=false;ta.removeAttribute("readonly");ta.focus();ta.select();
        b.textContent="Selecciona el text de sota i copia'l"});
    return;
  }
  if(b.id==="reset"){
    if(b.dataset.sure!=="1"){
      b.dataset.sure="1";b.textContent="Segur? Torna a prémer per esborrar-ho tot";
      setTimeout(()=>{if(b.isConnected){b.dataset.sure="";b.textContent="Esborrar-ho tot i començar de nou"}},6000);
      return;
    }
    S=blank();try{localStorage.removeItem(KEY)}catch(e){}
    save();draw();window.scrollTo(0,0);return;
  }
});
/* ---------- 16. ARRENCADA ---------- */
function boot(d){S=load(d);draw()}
try{window.claude&&window.claude.hot&&window.claude.hot.snapshot(()=>S)}catch(e){}
if(window.claude&&window.claude.hot&&window.claude.hot.ready)window.claude.hot.ready(boot);
else boot(null);
