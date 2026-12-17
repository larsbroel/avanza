{
/* ---------- content ---------- */
const B=[
 {k:'anki',n:'Cards',full:'Flashcards',d:'Spaced-repetition reviews, then new cards',go:'cards',gl:'Study cards'},
 {k:'input',n:'Watch & listen',full:'Comprehensible input',d:'Spanish you mostly understand',go:'listen',gl:'Pick a video'},
 {k:'grammar',n:'Grammar + output',full:'Grammar and output',d:'One grammar point, then write and speak with it',go:'practice',gl:'Practice'},
 {k:'immersion',n:'Immersion',full:'Immersion',d:'Spanish in daily life: talk, music, podcasts, phone',go:'methods',gl:'Ideas'}];
const M={
 anki:{why:'Builds vocabulary fast and keeps it. Ten minutes a day of reviews beats an hour once a week, because the app shows each card just before you would forget it.',
  how:['Do all due reviews first, every day, even on bad days.','Then learn the new cards (15 a day by default; change it in Progress → Settings).','Spanish → English cards come first. Once you know a word, its English → Spanish card unlocks and you type the answer.','Say every word out loud with the audio. Rate honestly: Forgot if you missed it, Struggled if it took effort, Got it if you knew it, Too easy if it was instant. The line under each button says when the card comes back.','Use "Skip words I know" for words you already know from Duolingo: they come back rarely, just to check.','Add your own cards from shows, conversations and the writing coach.'],
  free:['Everything is built in: the deck, the scheduling (FSRS, the same method modern Anki uses) and the audio.','"Write it out on paper" lists today\'s new words to copy by hand, which helps them stick.']},
 input:{why:'This is where most of the language actually gets acquired. Your brain learns grammar and pronunciation by hearing lots of Spanish it can follow, roughly 70 to 90% understood.',
  how:['Pick content just above your level: you follow the story, but not every word.','Spanish subtitles are fine early on; avoid English subtitles.','Don\'t pause to look up every word. Note one or two that keep coming back and add them as cards.','Rewatch a favourite episode: the second time you notice far more.','Mix video (for context) with audio-only (for pure listening).'],
  free:['The Watch & listen tab has a list of videos and podcasts by level, from Dreaming Spanish and Pocoyó up to series from Spain. Tick them off as you go; the minutes are logged for you.']},
 grammar:{why:'Input alone is slow at fixing details like verb endings, ser/estar and gender. A small daily dose of explicit grammar, used right away in your own sentences, makes speaking accurate and confident.',
  how:['Start with the day\'s test-out on the Today tab. 9 out of 10 means you skip the videos and worksheet and do a harder output task.','Learn the day\'s point, then drill it in Practice → Conjugation.','Write 5 to 10 sentences in the Writing coach and read the corrected version out loud.','Role-play a Madrid situation in Practice → Talk.','Add your repeated mistakes as cards.'],
  free:['Practice tab: conjugation drills (no Claude usage), writing coach and role-plays (a little Claude usage each).','StudySpanish.com and SpanishDict grammar guides (free) for extra explanations.']},
 immersion:{why:'Turns Spanish from a subject into part of life. Lower effort than the other blocks, so it fits around everything else, and it\'s where real conversation confidence comes from.',
  how:['A Spanish-only window with your girlfriend each day, even 10 minutes. Let her speak slowly; you can answer in simple Spanish.','Narrate what you\'re doing in your head or out loud: "Ahora estoy haciendo café."','Phone or one app in Spanish.','Music with lyrics: read along, look up a line, sing it (there\'s a music list in Watch & listen).','Podcasts or videos while walking, cooking or at the gym.'],
  free:['Free language-exchange apps like Tandem or HelloTalk for text and voice chat.','RTVE Play (free) for Spanish radio, news and series.']}};
const LEVELS=[
 {l:'A1',name:'Beginner',items:[
  ['a1w','Know 250 of the most useful words',{words:250}],['a1dp','Score 9/10 on a present tense drill, irregular verbs',{drill:'pres_irr'}],['a1dr','Score 9/10 on a present tense drill, regular verbs',{drill:'pres_reg'}],
  ['a1t','Pass 5 daily test-outs',{testouts:5}],['a1x','Write 5 texts in the writing coach',{writing:5}],['a1r','Finish 3 conversations in Hablar (8+ messages each)',{talks:3}],['a1i','15 hours of watching and listening',{input:15}],
  ['a1m1','Introduce yourself: name, where you\'re from, work, where you live'],['a1m2','Order food and drinks in a bar'],['a1m3','Ask about and understand prices, numbers and times'],
  ['a1m4','Ask for simple directions and follow them'],['a1m5','Use ser and estar correctly in simple sentences'],['a1m6','Use vosotros forms in the present'],
  ['a1m7','Pronounce c and z as "th" (gracias, cerveza)'],['a1m8','Follow a superbeginner video without English']]},
 {l:'A2',name:'Elementary',items:[
  ['a2w','Know 600 words (deck plus your own cards)',{words:600}],['a2dp','Score 9/10 on a pretérito perfecto drill',{drill:'perf'}],['a2t','Pass 15 daily test-outs',{testouts:15}],
  ['a2x','Write 20 texts in the writing coach',{writing:20}],['a2r','Finish 10 conversations in Hablar',{talks:10}],['a2i','60 hours of watching and listening',{input:60}],
  ['a2m1','Say what you did today with "hoy he…"'],['a2m2','Tell a short story in the past (indefinido and imperfecto)'],['a2m3','Talk about plans with "voy a…"'],
  ['a2m4','Hold a 10-minute chat with her family on simple topics'],['a2m5','Book or arrange something by phone'],['a2m6','Get the main point of Easy Spanish street interviews'],
  ['a2m7','Use object pronouns (lo, la, le, me, te)'],['a2m8','Give opinions with "creo que…" and "me parece que…"']]},
 {l:'B1',name:'Intermediate',items:[
  ['b1w','Know 1,500 words',{words:1500}],['b1x','Write 50 texts in the writing coach',{writing:50}],['b1r','Finish 30 conversations in Hablar',{talks:30}],['b1i','150 hours of watching and listening',{input:150}],
  ['b1m1','Use the present subjunctive after "quiero que" and "espero que"'],['b1m2','Explain your opinion and give reasons on familiar topics'],['b1m3','Follow a series from Spain with Spanish subtitles'],
  ['b1m4','Handle most situations while travelling in Spain'],['b1m5','Describe experiences, hopes and plans'],['b1m6','Talk with her family for 30 minutes without switching to English'],
  ['b1m7','Write a clear email about something that happened'],['b1m8','Follow podcasts made for natives on familiar topics']]}];
const DEF={startHours:9,newPerDay:15,auto:1,targets:{anki:30,input:60,grammar:45,immersion:45},tripDate:'2026-12-28',tripName:'Madrid'};
const CATS=[['all','All'],['start','Start here · A0'],['extra','Extr@ series · A1'],['beginner','Beginner · A1–A2'],['podcasts','Podcasts'],['music','Music'],['series','Series from Spain · B1'],['mine','Added by you']];
const CATCOL={start:['#f4b400','#e2453a'],extra:['#e2453a','#8f0f24'],beginner:['#3d6bf0','#0f9c8c'],podcasts:['#0f9c8c','#134e4a'],music:['#d1203a','#f4b400'],series:['#2a2326','#d1203a'],mine:['#6b7280','#374151']};
const PROMPTS=['Describe tu día de hoy. Usa el pretérito perfecto: "Hoy he…"','Preséntate: ¿cómo te llamas, de dónde eres, dónde vives y qué haces?','Escribe un mensaje a la madre de tu novia para darle las gracias por la cena.','¿Qué vas a hacer en Madrid? Usa "voy a + infinitivo".','Describe tu piso o tu casa.','¿Qué te gusta hacer el fin de semana? ¿Y qué no te gusta?','Describe a tu novia o a un buen amigo: ¿cómo es?','Escribe sobre tu comida favorita y cuándo la comes.','¿Por qué estudias español? Usa "porque".','Cuenta qué has hecho esta semana.','Escribe un mensaje a un amigo para quedar el sábado.','Describe tu barrio: ¿qué hay cerca?','¿Cómo es la Navidad en Holanda? Compárala con España.','Escribe lo que pides en un bar de tapas para dos personas.','¿Qué haces cada día por la mañana?'];
const SCN=[
 {id:'bar',lvl:'A1',t:'En un bar de Madrid',d:'Order drinks and tapas, ask what they recommend, pay.',role:'a friendly waiter in a busy tapas bar in Madrid. Use tú, as Madrid waiters do.'},
 {id:'cafe',lvl:'A1',t:'Desayuno en la cafetería',d:'Order a café con leche and a tostada, the Madrid way.',role:'a quick, friendly waiter at a neighbourhood cafetería in Madrid at breakfast time. Use tú.'},
 {id:'family',lvl:'A1',t:'Cena con su familia',d:'Christmas dinner with your girlfriend\'s parents.',role:'the mother of the learner\'s Spanish girlfriend, warm and curious, at a Christmas Eve dinner in Madrid. Ask about him, his work and the Netherlands, and offer food.'},
 {id:'metro',lvl:'A1',t:'En el metro',d:'Ask a stranger how to get from Sol to the Prado.',role:'a madrileña on the metro platform at Sol who helps a tourist. Use simple directions.'},
 {id:'market',lvl:'A1',t:'En el mercado',d:'Buy fruit and ham, ask prices, say how much you want.',role:'a chatty stallholder at a market in Madrid selling fruit and jamón. Use tú.'},
 {id:'hotel',lvl:'A1',t:'En el hotel',d:'Check in, ask about breakfast and the wifi.',role:'a hotel receptionist in Madrid. Use usted.'},
 {id:'plans',lvl:'A2',t:'Quedar con amigos',d:'Make plans for Saturday night with her friends.',role:'a friend of the learner\'s girlfriend, making plans by chat for Saturday night in Madrid: where to meet, what time, what to do. Use tú and casual Spain expressions.'},
 {id:'shop',lvl:'A2',t:'En la farmacia',d:'Explain you have a cold and ask for something.',role:'a pharmacist in Madrid. Use usted. Ask about symptoms.'},
 {id:'parents',lvl:'A2',t:'Mudarse a España',d:'Tell her father about your plans to move to Spain.',role:'the father of the learner\'s Spanish girlfriend, friendly but a bit protective, asking about his plans to move to Spain: work, where to live, learning Spanish. Use tú.'},
 {id:'return',lvl:'A2',t:'Devolver algo',d:'Return a jacket that doesn\'t fit and ask for another size.',role:'a shop assistant at a clothes shop on Gran Vía. Use usted.'},
 {id:'story',lvl:'A2',t:'¿Qué tal el finde?',d:'Tell a friend what you did last weekend.',role:'a friend from Madrid asking what the learner did last weekend and sharing your own weekend. Encourage the past tenses. Use tú.'},
 {id:'job',lvl:'B1',t:'Entrevista de trabajo',d:'A job interview at a company in Madrid.',role:'an HR interviewer at a company in Madrid, interviewing the learner for a job in his field. Use usted, ask about experience, strengths and why Spain.'},
 {id:'flat',lvl:'B1',t:'Buscar piso',d:'Call about a flat to rent and ask the right questions.',role:'a landlord in Madrid answering a call about a flat for rent in Chamberí: price, bills, deposit, viewing.'},
 {id:'complain',lvl:'B1',t:'Reclamar en Barajas',d:'Your bag didn\'t arrive. Sort it out at the airport.',role:'an airline baggage desk employee at Madrid Barajas airport. Use usted. Ask for details and explain the process.'},
 {id:'opinion',lvl:'B1',t:'Dar tu opinión',d:'Compare life in the Netherlands and Spain over a caña.',role:'a curious friend from Madrid comparing life in Spain and the Netherlands: food, weather, work, timetables. Ask for the learner\'s opinions and give yours.'}];
const PER=['yo','tú','él / ella / usted','nosotros','vosotros','ellos / ustedes'];
const IRR={ser:'soy eres es somos sois son',estar:'estoy estás está estamos estáis están',ir:'voy vas va vamos vais van',tener:'tengo tienes tiene tenemos tenéis tienen',hacer:'hago haces hace hacemos hacéis hacen',poder:'puedo puedes puede podemos podéis pueden',querer:'quiero quieres quiere queremos queréis quieren',decir:'digo dices dice decimos decís dicen',venir:'vengo vienes viene venimos venís vienen',salir:'salgo sales sale salimos salís salen',saber:'sé sabes sabe sabemos sabéis saben',ver:'veo ves ve vemos veis ven',dar:'doy das da damos dais dan',poner:'pongo pones pone ponemos ponéis ponen',conocer:'conozco conoces conoce conocemos conocéis conocen',dormir:'duermo duermes duerme dormimos dormís duermen',volver:'vuelvo vuelves vuelve volvemos volvéis vuelven',pensar:'pienso piensas piensa pensamos pensáis piensan',empezar:'empiezo empiezas empieza empezamos empezáis empiezan',jugar:'juego juegas juega jugamos jugáis juegan',coger:'cojo coges coge cogemos cogéis cogen',entender:'entiendo entiendes entiende entendemos entendéis entienden',cerrar:'cierro cierras cierra cerramos cerráis cierran'};
const REG=['hablar','trabajar','estudiar','comprar','llegar','tomar','escuchar','viajar','cocinar','necesitar','comer','beber','aprender','leer','creer','vender','vivir','escribir','abrir','compartir'];
const PART={hacer:'hecho',decir:'dicho',ver:'visto',escribir:'escrito',abrir:'abierto',volver:'vuelto',poner:'puesto',leer:'leído',creer:'creído'};
const HAB=['he','has','ha','hemos','habéis','han'];
const END={ar:['o','as','a','amos','áis','an'],er:['o','es','e','emos','éis','en'],ir:['o','es','e','imos','ís','en']};
const EN={ser:'to be',estar:'to be',ir:'to go',tener:'to have',hacer:'to do, make',poder:'can',querer:'to want',decir:'to say',venir:'to come',salir:'to go out',saber:'to know',ver:'to see',dar:'to give',poner:'to put',conocer:'to know (people)',dormir:'to sleep',volver:'to come back',pensar:'to think',empezar:'to start',jugar:'to play',coger:'to take',entender:'to understand',cerrar:'to close',hablar:'to speak',trabajar:'to work',estudiar:'to study',comprar:'to buy',llegar:'to arrive',tomar:'to take, have',escuchar:'to listen',viajar:'to travel',cocinar:'to cook',necesitar:'to need',comer:'to eat',beber:'to drink',aprender:'to learn',leer:'to read',creer:'to believe',vender:'to sell',vivir:'to live',escribir:'to write',abrir:'to open',compartir:'to share'};
function conj(v,t,p){
  if(t==='pres'){if(IRR[v])return IRR[v].split(' ')[p];const e=v.slice(-2);return v.slice(0,-2)+END[e][p]}
  const pt=PART[v]||(v.endsWith('ar')?v.slice(0,-2)+'ado':v.slice(0,-2)+'ido');return HAB[p]+' '+pt;
}

/* ---------- helpers ---------- */
const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const key=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parse=k=>{const[y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d)};
const addD=(k,n)=>{const d=parse(k);d.setDate(d.getDate()+n);return key(d)};
const nice=k=>parse(k).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});
const short=k=>parse(k).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});
const todayK=()=>key(new Date());
const num=v=>Math.max(0,Number(v)||0);
const DAY=864e5,MIN=6e4;
const sod=(t=Date.now())=>{const d=new Date(t);d.setHours(0,0,0,0);return d.getTime()};
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[¿?¡!.,;:"'()…]/g,'').replace(/\s+/g,' ').trim();
const low=s=>String(s||'').toLowerCase().replace(/[¿?¡!.,;:"'()…]/g,'').replace(/\s+/g,' ').trim();
const spkBtn=(t,lbl)=>`<button class="ghost spk" data-say="${esc(t)}" aria-label="Listen"><svg><use href="#i-spk"/></svg>${lbl||''}</button>`;
const safeUrl=u=>/^https:\/\//i.test(String(u||''))?String(u):'';
const fmtMin=m=>m>=60?Math.floor(m/60)+' h'+(m%60?' '+m%60+' min':''):m+' min';

/* ---------- state ---------- */
let db=null,mode='local',sample=null,dict=null,dictSink=null,listening=false,srsReady=false;
const APP=!window.claude,CLAUDE_URL='https://claude.ai/artifact/PyofEZJP2PoUim5mS1tCco',APP_URL='https://larsbroel.github.io/avanza/';
let G={};
let S=JSON.parse(JSON.stringify(DEF));
let SK={checks:{},drills:{},sounds:{}};
const fixSK=v=>({_t:+v?._t||0,checks:{...(v?.checks||{})},drills:{...(v?.drills||{})},sounds:{...(v?.sounds||{})}});
const logs={},plans={},srs={},mine={},writing={},watched={},customMedia={},mistakes={},dirty={},chain={},timers={};
let deck=[],notes=[],media=[];
let st={view:'today',day:todayK(),pv:'conj',wText:'',wi:0,talk:null,tool:'',lcat:'all',lvl:''};
let editing=null,timer=null;
try{timer=JSON.parse(localStorage.getItem('es-timer'))}catch(e){}
const toast=t=>{const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2800)};
const tgt=k=>num(S.targets?.[k]??DEF.targets[k]);
const tgtTot=()=>B.reduce((a,b)=>a+tgt(b.k),0)||180;
const mins=l=>l?B.reduce((a,b)=>a+num(l[b.k]),0):0;
const snap=()=>window.claude?.hot?.snapshot?.(()=>st);

/* ---------- motion ---------- */
const RM=matchMedia('(prefers-reduced-motion: reduce)'),COLS=['#f4b400','#ff6b5e','#6e93ff','#2dd4bf','#ff4d61','#ffe2b8'];
let CEL=new Set();try{CEL=new Set(JSON.parse(localStorage.getItem('es-cel')||'[]'))}catch(e){}
function once(k){if(CEL.has(k))return false;CEL.add(k);try{localStorage.setItem('es-cel',JSON.stringify([...CEL].slice(-80)))}catch(e){}return true}
function burst(x,y,cols=COLS,n=26){if(RM.matches)return;const L=document.createElement('div');L.className='burst';L.style.left=x+'px';L.style.top=y+'px';
  for(let i=0;i<n;i++){const p=document.createElement('i'),a=Math.random()*Math.PI*2,d=50+Math.random()*110;
    p.style.cssText=`--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d}px;--c:${cols[i%cols.length]};--s:${3+Math.random()*5}px;animation-delay:${Math.random()*90}ms`;L.appendChild(p)}
  document.body.appendChild(L);setTimeout(()=>L.remove(),1400)}
function burstAt(el,cols){if(!el)return;const r=el.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;burst(r.left+r.width/2,r.top+Math.min(r.height/2,innerHeight/2),cols)}
function pill(html,c){const e=document.createElement('div');e.className='glass pill';e.setAttribute('role','status');if(c)e.style.setProperty('--c',c);e.innerHTML=html;document.body.appendChild(e);setTimeout(()=>e.remove(),3000)}
const CHK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
function cheer(a,b){const d=b.date||todayK(),T=tgtTot(),hit=[];
  for(const x of B){const g=tgt(x.k);if(g&&num(a[x.k])<g&&num(b[x.k])>=g&&once(d+':'+x.k))hit.push(x)}
  const day=mins(a)<T&&mins(b)>=T&&once(d+':day'),stk=!day&&mins(a)<30&&mins(b)>=30&&once(d+':streak');
  setTimeout(()=>{
    for(const x of hit){const el=$('r-'+x.k)?.closest('.blk'),col=getComputedStyle(document.documentElement).getPropertyValue('--k-'+x.k).trim()||'#f4b400';
      if(st.view==='today'&&el&&!day){el.classList.remove('hit');void el.offsetWidth;el.classList.add('hit');setTimeout(()=>el.classList.remove('hit'),1500);burstAt($('m-'+x.k),[col,col,'#ffffff'])}
      else if(!day)pill(CHK+esc(x.n)+' goal reached',col)}
    if(day)dayDone();else if(stk){const{s}=streaks();pill(`<svg class="fl"><use href="#i-flame"/></svg>${s}-day streak. Keep it going!`,'#ff6b5e')}
  },60)}
function countUp(el,to,from=0,ms=800){if(!el)return;if(RM.matches){el.textContent=to;return}const t0=performance.now();
  const f=t=>{const k=Math.min(1,(t-t0)/ms),e=1-Math.pow(1-k,3);el.textContent=Math.round(from+(to-from)*e);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
function dayDone(){const{s}=streaks(),l=logs[todayK()]||{},tot=mins(l);document.querySelector('.cele')?.remove();
  const o=document.createElement('div');o.className='cele';o.innerHTML=`<div class="glass pearl celecard" role="dialog" aria-label="Day complete">
    <svg class="cring" viewBox="0 0 120 120"><defs><linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff4d61"/><stop offset="1" stop-color="#f4b400"/></linearGradient></defs><circle cx="60" cy="60" r="52"/><path d="M38 62l15 15 30-32"/></svg>
    <div class="note">${esc(nice(todayK()))}</div><h2>¡Día completo!</h2><p>${tot} minutes of Spanish today.</p>
    <div class="cstreak"><svg><use href="#i-flame"/></svg><b id="celeN">${Math.max(0,s-1)}</b><span>day streak</span></div>
    <button class="pri" id="celeX">¡Vale!</button></div>`;
  document.body.appendChild(o);const close=()=>{o.classList.add('out');setTimeout(()=>o.remove(),300)};
  o.onclick=e=>{if(e.target===o||e.target.id==='celeX')close()};$('celeX').focus({preventScroll:true});
  setTimeout(()=>{countUp($('celeN'),s,Math.max(0,s-1),600);const c=o.querySelector('.cring');burstAt(c);setTimeout(()=>burstAt(c,['#f4b400','#ffe2b8','#ff4d61']),350)},700);
  setTimeout(()=>{if(o.isConnected)close()},7000)}
let entered=null;
function enter(sec){if(!sec||RM.matches)return;if(entered===sec.id&&!enter.force)return;entered=sec.id;enter.force=false;
  sec.classList.remove('enter');void sec.offsetWidth;sec.classList.add('enter');clearTimeout(enter.t);enter.t=setTimeout(()=>sec.classList.remove('enter'),1100);
  if(sec.id==='v-today')requestAnimationFrame(()=>{const e=$('rTot');countUp(e,num(e.textContent))})}
/* soft light that follows the pointer (mouse and pen only) */
if(matchMedia('(hover: hover) and (pointer: fine)').matches){let lit=null,raf=0,ev=null;
  addEventListener('pointermove',e=>{ev=e;if(raf)return;raf=requestAnimationFrame(()=>{raf=0;const g=ev.target.closest?.('.glass');
    if(lit&&lit!==g){lit.style.removeProperty('--mx');lit.style.removeProperty('--my');lit.classList.remove('lit')}
    lit=g;if(!g)return;const r=g.getBoundingClientRect();g.style.setProperty('--mx',(ev.clientX-r.left)+'px');g.style.setProperty('--my',(ev.clientY-r.top)+'px');g.classList.add('lit')})},{passive:true});
  document.addEventListener('pointerleave',()=>{if(lit){lit.classList.remove('lit');lit=null}})}

/* ---------- storage ---------- */
const local={get(p){try{return JSON.parse(localStorage.getItem('es:'+p))}catch(e){return null}},
 set(p,v){try{localStorage.setItem('es:'+p,JSON.stringify(v))}catch(e){}},
 del(p){try{localStorage.removeItem('es:'+p)}catch(e){}},
 list(prefix){const o={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith('es:'+prefix+'/'))o[k.slice(prefix.length+4)]=JSON.parse(localStorage.getItem(k))}}catch(e){}return o}};
function write(path,val,keep){
  if(!keep&&val&&typeof val==='object'&&!Array.isArray(val))val._t=Date.now();
  chain[path]=(chain[path]||Promise.resolve()).then(async()=>{
    if(mode==='db'){
      try{await db.doc(path).set(val)}catch(e){
        if(e?.code==='unavailable'){await new Promise(r=>setTimeout(r,800+Math.random()*800));await db.doc(path).set(val)}
        else{toast(e?.code==='quota_exceeded'?'Storage is full, nothing more can be saved':'Could not save: '+(e?.message||'error'));throw e}}
    }else local.set(path,val)}).catch(()=>{});
  return chain[path];
}
function remove(path,quiet){if(!quiet){G[path]=Date.now();write('meta/gone',G,true)}chain[path]=(chain[path]||Promise.resolve()).then(()=>mode==='db'?db.doc(path).delete():local.del(path)).catch(()=>{});return chain[path]}
const sid=id=>id.replace(':','_'),cid=d=>d.replace('_',':');

/* ---------- daily log ---------- */
function blank(d){return{date:d,anki:0,input:0,grammar:0,immersion:0,notes:'',words:''}}
function setLog(d,patch,quiet){
  const before=logs[d]||blank(d);
  logs[d]={...blank(d),...(logs[d]||{}),...patch,updated:Date.now()};
  if(d===todayK())cheer(before,logs[d]);
  dirty[d]=true;$('saved').textContent='Saving…';
  clearTimeout(timers[d]);
  timers[d]=setTimeout(async()=>{await write('logs/'+d,logs[d]);dirty[d]=false;$('saved').textContent=mode==='db'?'Saved':'Saved on this device only'},quiet?900:500);
  renderHead();renderToday();if(st.view==='progress')renderProgress();
}
const bump=(f,n=1)=>{const d=todayK();setLog(d,{[f]:num((logs[d]||{})[f])+n},true)};
const act={};
function track(b){const now=Date.now(),a=act[b]||(act[b]={t:now,acc:0});const dt=now-a.t;if(dt<120000)a.acc+=dt;a.t=now;
  if(a.acc>=MIN){const m=Math.floor(a.acc/MIN);a.acc-=m*MIN;bump(b,m)}}

function streaks(){
  const done=d=>mins(logs[d])>=30;
  let s=0,d=todayK();if(!done(d))d=addD(d,-1);
  while(done(d)){s++;d=addD(d,-1)}
  const ks=Object.keys(logs).filter(done).sort();let best=0,run=0,prev=null;
  for(const k of ks){run=(prev&&addD(prev,1)===k)?run+1:1;best=Math.max(best,run);prev=k}
  return{s,best};
}
function totals(){const per={};B.forEach(b=>per[b.k]=0);let m=0;
  for(const l of Object.values(logs))B.forEach(b=>{per[b.k]+=num(l[b.k]);m+=num(l[b.k])});
  return{per,here:m/60,h:num(S.startHours)+m/60}}

/* ---------- levels ---------- */
function facts(){const{per}=totals();
  return{words:notes.filter(n=>srs[n.id+':r']?.st==='review').length,
   testouts:Object.values(logs).filter(l=>l.testout?.passed).length,
   writing:Object.keys(writing).length,
   talks:Object.values(logs).reduce((a,l)=>a+num(l.talks),0),
   input:per.input/60}}
function itemState(it,f){const r=it[2];
  if(!r)return{auto:false,on:!!SK.checks?.[it[0]]};
  if(r.drill)return{auto:true,on:!!SK.drills?.[r.drill],sub:'Ticks itself when you score it in Practice'};
  const k=Object.keys(r)[0],need=r[k],have=f[k];
  return{auto:true,on:have>=need,sub:`${k==='input'?have.toFixed(1)+' h':Math.floor(have)} of ${need.toLocaleString('en-GB')}${k==='input'?' h':''} · ticks itself`}}
function levelInfo(){const f=facts();
  const ls=LEVELS.map(L=>{const done=L.items.filter(it=>itemState(it,f).on).length;return{...L,done,pct:Math.round(done/L.items.length*100)}});
  const cur=ls.find(L=>L.pct<80)||ls[ls.length-1];
  const reached=[...ls].reverse().find(L=>L.pct>=80);
  const next=cur.items.find(it=>!itemState(it,f).on);
  return{ls,cur,reached,next,f}}

function renderHead(){
  const t=parse(S.tripDate||DEF.tripDate),n=Math.round((t-parse(todayK()))/DAY),nm=S.tripName||'the trip';
  const tripTxt=n>0?n:n===0?'¡Hoy!':'–',tripL=n>0?(n===1?'day':'days')+' to '+nm:n===0?nm+' day':'set your next trip';
  $('sTrip').textContent=tripTxt;$('sTripL').textContent=tripL;$('cTrip').textContent=tripTxt;$('cTripL').textContent=tripL;
  $('mTrip').textContent=n>0?n+' d to '+nm:tripL;
  const{s}=streaks();$('sStreak').textContent=s;$('mStreak').textContent=s;$('cStreak').textContent=s;
  const{here}=totals();$('cHours').textContent=here.toFixed(1);
  const L=levelInfo();$('sLevel').textContent=L.cur.l;$('sLevelP').textContent=L.cur.pct+'%';$('cLevel').textContent=L.cur.l;$('cLevelL').textContent=L.cur.pct+'% of skills';
  $('cNext').textContent=L.next?'Next skill: '+L.next[1]:'';
}

/* ---------- today ---------- */
function ring(l){
  const r=80,C=2*Math.PI*r,T=tgtTot(),tot=mins(l),scale=Math.max(T,tot),gap=tot?2:0;let off=0,s=`<circle cx="100" cy="100" r="${r}" fill="none" stroke="var(--track)" stroke-width="20"/>`;
  for(const b of B){const m=num(l[b.k]);if(!m)continue;const len=m/scale*C,seg=Math.max(0,len-gap);
    s+=`<circle cx="100" cy="100" r="${r}" fill="none" stroke="var(--k-${b.k})" stroke-width="20" stroke-dasharray="${seg} ${C}" stroke-dashoffset="${-off}" transform="rotate(-90 100 100)"/>`;off+=len}
  $('ring').innerHTML=s;
}
$('blocks').innerHTML=B.map(b=>`<article class="glass pad c6 blk" style="--c:var(--k-${b.k})">
   <div class="bh"><i></i><h3>${b.n}</h3><span class="goal">goal <b id="g-${b.k}">0</b> min</span></div>
   <div class="val"><b id="m-${b.k}">0</b><span>min</span><span class="over" id="o-${b.k}"></span></div>
   <div class="sl"><input type="range" id="r-${b.k}" min="0" max="180" step="1" value="0" aria-label="Minutes of ${b.n}"><i class="gm" id="gm-${b.k}"></i></div>
   <div class="note">${b.d}</div>
   <div class="ctl"><button class="pri" data-go="${b.go}">${b.gl}</button><button data-a="timer" data-b="${b.k}" id="tm-${b.k}">Start timer</button></div>
   <p class="plantext" id="p-${b.k}"></p></article>`).join('');
$('legend').innerHTML=B.map(b=>`<div style="--c:var(--k-${b.k})"><i></i>${b.n}<b id="lg-${b.k}">0</b></div>`).join('');
function paintBlock(k,v){const r=$('r-'+k),g=tgt(k),mx=Math.max(180,Math.ceil(Math.max(v,g)/30)*30+30);
  if(+r.max!==mx&&document.activeElement!==r)r.max=mx;const M=+r.max;if(document.activeElement!==r)r.value=v;
  r.style.setProperty('--p',(Math.min(v,M)/M*100)+'%');$('gm-'+k).style.left=`calc(${g/M*100}% - 1px)`;
  $('m-'+k).textContent=v;$('g-'+k).textContent=g;$('lg-'+k).textContent=v+' min';
  $('o-'+k).textContent=g&&v>g?'+'+(v-g)+' over goal':g&&v===g?'Goal met':'';r.closest('.blk').classList.toggle('met',!!g&&v>=g)}
function renderToday(){
  const d=st.day,l=logs[d]||blank(d),p=plans[d],h=new Date().getHours(),isT=d===todayK();
  $('greet').textContent=isT?(h<6?'¡Buenas noches!':h<14?'¡Buenos días!':h<21?'¡Buenas tardes!':'¡Buenas noches!'):short(d);
  $('dSub').textContent=isT?nice(d):'You are editing another day';
  $('dTitle').textContent=isT?'Today':nice(d);$('dPick').value=d;
  $('dPlanTitle').textContent=p?((p.day!=null&&p.day!==''?'Day '+p.day+': ':'')+(p.title||'')):'No lesson plan for this day yet.';
  ring(l);const tot=mins(l),T=tgtTot();$('rTot').textContent=tot;$('rOf').textContent='of '+T+' min';
  const ds=$('dState');ds.textContent=tot>=T?(tot>T?'Done · +'+(tot-T)+' min extra':'Day complete'):(T-tot)+' min to go';ds.classList.toggle('ok',tot>=T);document.querySelector('.ringbox').classList.toggle('full',tot>=T);
  for(const b of B){paintBlock(b.k,num(l[b.k]));
    let t=p&&p[b.k]?'Plan: '+p[b.k]:'';if(b.k==='grammar'&&p?.skip)t+=(t?'\n':'')+'Skip rule: '+p.skip;$('p-'+b.k).textContent=t}
  if(deck.length&&srsReady){const q=counts(),n=q.r+q.l+q.n;document.querySelector('#blocks [data-go=cards]').textContent=n?`Study cards (${n})`:'Cards done'}
  for(const[f,id]of[['notes','jNotes'],['words','jWords']]){const e=$(id);if(document.activeElement!==e&&e.value!==(l[f]||''))e.value=l[f]||''}
  renderTestout();tick();
}
function tick(){
  for(const b of B){const e=$('tm-'+b.k);
    if(timer&&timer.b===b.k){const s=Math.floor((Date.now()-timer.t)/1000);e.textContent='Stop '+Math.floor(s/60)+':'+pad(s%60);e.classList.add('run')}
    else{e.textContent='Start timer';e.classList.remove('run')}}
}
function saveTimer(){try{timer?localStorage.setItem('es-timer',JSON.stringify(timer)):localStorage.removeItem('es-timer')}catch(e){}}
$('blocks').addEventListener('input',e=>{const r=e.target.closest('input[type=range]');if(!r)return;const k=r.id.slice(2),v=+r.value;
  paintBlock(k,v);const l={...(logs[st.day]||blank(st.day)),[k]:v};ring(l);$('rTot').textContent=mins(l);
  clearTimeout(timers['sl'+k]);timers['sl'+k]=setTimeout(()=>setLog(st.day,{[k]:v},true),400)});
$('blocks').addEventListener('change',e=>{const r=e.target.closest('input[type=range]');if(!r)return;const k=r.id.slice(2);clearTimeout(timers['sl'+k]);r.blur();setLog(st.day,{[k]:+r.value},true)});
$('blocks').addEventListener('click',e=>{
  const g=e.target.closest('button[data-go]');if(g){go({view:g.dataset.go});return}
  const btn=e.target.closest('button[data-a=timer]');if(!btn)return;const k=btn.dataset.b;
  if(timer&&timer.b===k){const m=Math.round((Date.now()-timer.t)/MIN),td=timer.d;timer=null;saveTimer();
    if(m>0){setLog(td,{[k]:num((logs[td]||{})[k])+m});toast('+'+m+' min '+B.find(x=>x.k===k).n)}else{toast('Under a minute, nothing added');tick()}}
  else{if(timer){toast('Stop the '+B.find(x=>x.k===timer.b).n+' timer first');return}timer={b:k,t:Date.now(),d:st.day};saveTimer();tick()}
});
setInterval(()=>{if(timer)tick()},1000);
for(const[f,id]of[['notes','jNotes'],['words','jWords']])$(id).addEventListener('input',e=>setLog(st.day,{[f]:e.target.value},true));
$('prev').onclick=()=>go({day:addD(st.day,-1)});
$('next').onclick=()=>go({day:addD(st.day,1)});
$('goToday').onclick=()=>go({day:todayK()});
$('dPick').onchange=e=>e.target.value&&go({day:e.target.value});

/* ---------- test-out ---------- */
let TO=null;
const tq=d=>Array.isArray(plans[d]?.testout)?plans[d].testout.filter(x=>x&&x.q):[];
function renderTestout(){
  const d=st.day,l=logs[d]||{},box=$('testout'),qs=tq(d);
  if(!qs.length){box.hidden=true;return}
  box.hidden=false;
  if(TO&&TO.d===d&&TO.i<qs.length){const q=qs[TO.i];
    box.innerHTML=`<div class="row sp"><h3>Test-out · ${TO.i+1} of ${qs.length}</h3><span class="chip">${TO.ok} right</span></div>
    <div class="pbar"><i style="width:${TO.i/qs.length*100}%"></i></div>
    <p style="font-size:22px;margin:18px 0 6px">${esc(q.q)}</p><p class="note">Answer out loud first, then check.</p>
    ${TO.show?`<p style="font-size:21px" class="good">${esc(q.a)}</p><div class="row"><button class="acc" data-t="1">I got it</button><button data-t="0">I missed it</button></div>`:'<button class="pri" data-t="show">Show answer</button>'}`;
    return}
  const r=l.testout;
  box.innerHTML=r?`<div class="row sp"><h3>Test-out: ${num(r.score)}/${num(r.total)}</h3><span class="chip ${r.passed?'ok':''}">${r.passed?'Passed':'Not passed'}</span></div>
    <p>${r.passed?'Skip today\'s block 3 videos and worksheet, and use those 15 minutes for a harder output task (Writing coach or Hablar).':'Do the full grammar block today: videos, worksheet, then practice.'}</p>
    <p class="note">Never skipped, whatever the score: vosotros, the Spain "th" sound, and "hoy he ido" for things done today.</p><button data-t="start">Take it again</button>`
   :`<div class="row sp"><div><h3>Today's test-out</h3><p class="note">${qs.length} quick questions on today's grammar. Get 9 right and you can skip the videos and worksheet.</p></div><button class="acc" data-t="start">Start test-out</button></div>`;
}
$('testout').addEventListener('click',e=>{const b=e.target.closest('button[data-t]');if(!b)return;const v=b.dataset.t,d=st.day,qs=tq(d);
  if(v==='start')TO={d,i:0,ok:0,show:false};
  else if(!TO)return;
  else if(v==='show')TO.show=true;
  else{TO.ok+=v==='1'?1:0;TO.i++;TO.show=false;track('grammar');
    if(TO.i>=qs.length){const score=TO.ok,total=qs.length;TO=null;setLog(d,{testout:{score,total,passed:score>=Math.ceil(total*0.9),at:Date.now()}});return}}
  renderTestout()});

/* ---------- FSRS scheduling ---------- */
const W=[0.40255,1.18385,3.173,15.69105,7.1949,0.5345,1.4604,0.0046,1.54575,0.1192,1.01925,1.9395,0.11,0.29605,2.2698,0.2315,2.9898,0.51655,0.6621];
const clampD=d=>Math.min(10,Math.max(1,d));
const D0=g=>clampD(W[4]-Math.exp(W[5]*(g-1))+1);
const nextD=(d,g)=>{const dl=-W[6]*(g-3);return clampD(W[7]*D0(4)+(1-W[7])*(d+dl*(10-d)/9))};
const Ret=(t,s)=>Math.pow(1+19/81*t/s,-0.5);
const sRecall=(d,s,r,g)=>s*(1+Math.exp(W[8])*(11-d)*Math.pow(s,-W[9])*(Math.exp(W[10]*(1-r))-1)*(g===2?W[15]:1)*(g===4?W[16]:1));
const sForget=(d,s,r)=>Math.min(s,W[11]*Math.pow(d,-W[12])*(Math.pow(s+1,W[13])-1)*Math.exp(W[14]*(1-r)));
const sShort=(s,g)=>s*Math.exp(W[17]*(g-3+W[18]));
function setIvl(n,days,now){n.st='review';n.ivl=Math.min(1000,Math.max(1,Math.round(days)));n.due=sod(now)+n.ivl*DAY+4*36e5}
function sched(c,g,now){
  const n={...(c||{})};n.reps=(n.reps||0)+1;
  if(!c||!c.st){n.s=W[g-1];n.d=D0(g);n.lapses=0;n.intro=now;
    if(g<4){n.st='learning';n.due=now+[1,5,10][g-1]*MIN}else setIvl(n,n.s,now)}
  else if(c.st==='learning'||c.st==='relearning'){n.s=sShort(c.s,g);n.d=nextD(c.d,g);
    if(g===1)n.due=now+(c.st==='relearning'?5:1)*MIN;else if(g===2)n.due=now+(c.st==='relearning'?10:6)*MIN;
    else setIvl(n,g===3?n.s:Math.max(n.s,2),now)}
  else{const t=Math.max(0,(now-(c.last||now))/DAY),r=Ret(t,c.s||1);n.d=nextD(c.d||5,g);
    if(g===1){n.s=sForget(c.d||5,c.s||1,r);n.lapses=(c.lapses||0)+1;n.st='relearning';n.due=now+10*MIN}
    else{n.s=sRecall(c.d||5,c.s||1,r,g);setIvl(n,n.s,now)}}
  n.last=now;delete n.known;return n;
}
function options(c,now){const o=[1,2,3,4].map(g=>sched(c,g,now));
  if(o[1].st==='review'&&o[2].st==='review'&&o[2].ivl<=o[1].ivl)setIvl(o[2],o[1].ivl+1,now);
  if(o[2].st==='review'&&o[3].st==='review'&&o[3].ivl<=o[2].ivl)setIvl(o[3],o[2].ivl+1,now);
  return o}
function fmtNext(n,now){if(n.st!=='review')return 'back in '+Math.max(1,Math.round((n.due-now)/MIN))+' min';
  const d=n.ivl,m=Math.round(d/30);return 'back in '+(d===1?'1 day':d<30?d+' days':d<365?(m===1?'1 month':m+' months'):(d/365).toFixed(1)+' years')}

/* ---------- flashcards ---------- */
function buildNotes(){
  const m=Object.entries(mine).map(([id,v])=>({id,...v,mine:true})).sort((a,b)=>(a.added||0)-(b.added||0));
  notes=[...m,...Object.entries(mistakes).sort((a,b)=>(a[1].added||0)-(b[1].added||0)).map(([id,v])=>({id,es:v.right,en:v.why||'',wrong:v.wrong,fix:true})),...deck.map(r=>({id:r[0],es:r[1],en:r[2],exEs:r[3],exEn:r[4],tag:r[5]}))];
}
function pools(now=Date.now()){
  const end=sod(now)+DAY,learn=[],rev=[],nR=[],nP=[],nF=[];
  for(const note of notes)for(const dir of(note.fix?['f']:['r','p'])){const id=note.id+':'+dir,c=srs[id];
    if(dir==='f'&&(!c||!c.st)){nF.push({id,note,dir});continue}
    if(!c||!c.st){if(dir==='p'){const rc=srs[note.id+':r'];if(!rc||rc.st!=='review'||(rc.reps||0)<2)continue;nP.push({id,note,dir})}else nR.push({id,note,dir});continue}
    if(c.st==='learning'||c.st==='relearning')learn.push({id,note,dir,due:c.due});
    else if(c.due<end)rev.push({id,note,dir,due:c.due})}
  const l=logs[todayK()]||{},per=num(S.newPerDay??DEF.newPerDay);
  const nw=[...nR.slice(0,Math.max(0,per-num(l.newR))),...nP.slice(0,Math.max(0,Math.ceil(per/2)-num(l.newP))),...nF.slice(0,Math.max(0,MPD-num(l.newF)))];
  learn.sort((a,b)=>a.due-b.due);rev.sort((a,b)=>a.due-b.due);
  return{learn,rev,nw,nR,nF}
}
function counts(){const p=pools();return{n:p.nw.length,l:p.learn.length,r:p.rev.length}}
let cur=null,sinceNew=0,typed=null,shown=false,cardAnim=false,autoOk=false;const MPD=3;
function pick(){
  const now=Date.now(),p=pools(now);
  const ld=p.learn.find(x=>x.due<=now);if(ld)return ld;
  if(p.rev.length&&(!p.nw.length||sinceNew<3)){sinceNew++;return p.rev[0]}
  if(p.nw.length){sinceNew=0;const mf=p.nw.find(x=>x.dir==='f');if(mf&&(Math.random()<.3||p.nw.every(x=>x.dir==='f')))return mf;return p.nw.find(x=>x.dir==='p'&&Math.random()<.4)||p.nw.find(x=>x.dir!=='f')||p.nw[0]}
  return p.learn.find(x=>x.due<=now+20*MIN)||null;
}
function renderCounts(){const mn=$('mistN');if(mn)mn.textContent=Object.keys(mistakes).length||'';if(!srsReady)return;const q=counts();$('cN').textContent=q.n;$('cL').textContent=q.l;$('cR').textContent=q.r}
function nextCard(){cur=srsReady&&deck.length?pick():null;typed=null;shown=false;cardAnim=true;drawCard()}
async function say(text){
  const t=String(text||'').replace(/\s*\/\s*/g,', ').replace(/…/g,'');if(!t)return;
  try{const vs=speechSynthesis.getVoices();const v=vs.find(v=>/^es[-_]ES/i.test(v.lang))||vs.find(v=>/^es\b/i.test(v.lang));
    if(v){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.voice=v;u.lang=v.lang;u.rate=.9;speechSynthesis.speak(u);return}}catch(e){}
  const tts=await (say.p||(say.p=Promise.resolve(window.claude?.use?.('tts')).catch(()=>null)));
  if(tts){try{await tts.speak(t,{language:'es-ES'})}catch(e){}}else toast('No Spanish voice found on this device');
}
try{speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>{}}catch(e){}
function drawCard(){
  renderCounts();const f=$('flash'),an=cardAnim?' in':'';cardAnim=false;
  if(!deck.length||!srsReady){f.innerHTML='<div class="glass pearl flash"><p>Loading your cards…</p></div>';return}
  if(!cur){const p=pools(),nl=p.learn[0];
    f.innerHTML=`<div class="glass pearl flash${an}"><div class="w">¡Hecho!</div><p>${nl?'More learning cards come back in '+Math.max(1,Math.round((nl.due-Date.now())/MIN))+' min.':'All of today\'s cards are done. Come back tomorrow.'}</p>
    ${p.nR.length&&!p.nw.length?'<p class="note">Want more new words today? Raise "New cards a day" in Progress → Settings.</p>':''}<button data-c="again">Check again</button></div>`;
    if(!nl&&num((logs[todayK()]||{}).reviews)>0&&st.view==='cards'&&once(todayK()+':cards'))burstAt(f.firstElementChild);return}
  const{note,dir,id}=cur,c=srs[id],isNew=!c||!c.st,fx=dir==='f',typ=dir==='p'||fx;
  const kind=fx?(isNew?'New · ':'')+'Mistake bank · fix it':(isNew?'New · ':c.st==='review'?'Review · ':'Learning · ')+(dir==='r'?'Spanish → English':'English → Spanish');
  let front=fx?`<div class="note">Fix this sentence</div><div class="mid"><s>${esc(note.wrong)}</s></div>`
    :dir==='r'?`<div class="w">${esc(note.es)}</div>${spkBtn(note.es,'Listen')}`:`<div class="mid">${esc(note.en)}</div>`;
  if(typ&&!shown)front+=`<input id="typeIn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${fx?'Type the correct version':'Type it in Spanish'}">`;
  let back='',sug=-1;
  if(shown){let verdict='';
    if(typ){const ok=check(typed,note.es);sug=ok.g;verdict=`<div class="verdict ${ok.cls}">${esc(ok.msg)}</div>${typed?`<div class="note">You typed: ${esc(typed)}</div>`:''}`}
    back=`<div class="back"><hr>${typ?`<div class="${fx?'mid':'w'}">${esc(note.es)}</div>${spkBtn(note.es,'Listen')}`:`<div class="mid">${esc(note.en)}</div>`}
      ${verdict}${fx?(note.en?`<div class="ex"><i>${esc(note.en)}</i></div>`:''):note.exEs?`<div class="ex">${esc(note.exEs)} ${spkBtn(note.exEs)}<i>${esc(note.exEn||'')}</i></div>`:note.exEn?`<div class="ex"><i>${esc(note.exEn)}</i></div>`:''}</div>`;
  }
  const now=Date.now(),o=options(isNew?null:c,now),L=['Forgot','Struggled','Got it','Too easy'];
  f.innerHTML=`<div class="glass pearl flash${an}"><div class="kind">${kind}${note.mine?' · your card':''}</div>${front}${back}</div>
   ${shown?`<p class="ratehint">How well did you know it? Under each button: when you'll see this card again.</p><div class="rate">${o.map((n,i)=>`<button data-r="${i+1}" class="${i===sug?'sug':''}">${L[i]}<small>${fmtNext(n,now)}</small></button>`).join('')}</div>`
   :`<button class="pri reveal" data-c="show">${typ?'Check':'Show answer'}</button>`}
   ${!shown&&isNew&&!fx?`<div class="row" style="justify-content:center;margin-top:8px"><button class="ghost" data-c="known">I already know this, skip it</button></div>`:''}
   ${!shown&&fx?`<div class="row" style="justify-content:center;margin-top:8px"><button class="ghost" data-c="dropm">Remove from mistake bank</button></div>`:''}`;
  if(typ&&!shown){const i=$('typeIn');i.focus({preventScroll:true});i.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();reveal()}}}
  if(+S.auto&&(autoOk||shown)&&((dir==='r'&&!shown)||(typ&&shown)))say(note.es);
}
function check(t,ans){
  const alts=[ans,...ans.split(/\s*\/\s*/)].map(a=>a.replace(/…/g,'').trim());
  const strip=s=>s.replace(/^(el|la|los|las|un|una)\s+/,'');
  if(!t)return{g:0,cls:'bad',msg:'No answer typed'};
  if(alts.some(a=>low(a)===low(t)))return{g:2,cls:'good',msg:'Correct'};
  if(alts.some(a=>norm(a)===norm(t)))return{g:2,cls:'good',msg:'Correct, but mind the accents'};
  if(alts.some(a=>strip(norm(a))===strip(norm(t))))return{g:1,cls:'good',msg:'Right word, check the article'};
  return{g:0,cls:'bad',msg:'Not quite'};
}
function reveal(){if(!cur||shown)return;autoOk=true;if(cur.dir!=='r')typed=($('typeIn')?.value||'').trim();shown=true;track('anki');drawCard()}
function rate(g){
  if(!cur||!shown)return;const{id,dir}=cur,c=srs[id],now=Date.now(),isNew=!c||!c.st;
  const n=options(isNew?null:c,now)[g-1];srs[id]=n;track('anki');
  const l=logs[todayK()]||{},patch={reviews:num(l.reviews)+1};
  if(isNew){const f=dir==='r'?'newR':dir==='p'?'newP':'newF';patch[f]=num(l[f])+1}
  setLog(todayK(),patch,true);write('srs/'+sid(id),n);nextCard();
}
async function markKnown(ids){const now=Date.now();
  for(const id of ids){const n={st:'review',s:60,d:3,reps:2,lapses:0,ivl:60,due:sod(now)+60*DAY+4*36e5,last:now,intro:now,known:true};srs[id]=n;await write('srs/'+sid(id),n)}}
$('flash').addEventListener('click',async e=>{
  const s=e.target.closest('[data-say]');if(s){say(s.dataset.say);return}
  const r=e.target.closest('[data-r]');if(r){rate(+r.dataset.r);return}
  const c=e.target.closest('[data-c]');if(!c)return;
  if(c.dataset.c==='show')reveal();else if(c.dataset.c==='again')nextCard();
  else if(c.dataset.c==='dropm'&&cur){const id=cur.id.split(':')[0];cur=null;await dropMistake(id);toast('Removed from your mistake bank');nextCard()}
  else if(c.dataset.c==='known'&&cur){const id=cur.id;cur=null;await markKnown([id]);toast('Skipped. It comes back in about two months, just to check.');nextCard()}
});
addEventListener('keydown',e=>{if(st.view!=='cards'||!cur)return;const tag=document.activeElement?.tagName||'';
  if(/INPUT|TEXTAREA|SELECT/.test(tag))return;
  if(!shown&&(e.key===' '||e.key==='Enter')&&tag!=='BUTTON'){e.preventDefault();reveal()}
  else if(shown&&/^[1-4]$/.test(e.key)){e.preventDefault();rate(+e.key)}});

function status(id){const c=srs[id];if(!c||!c.st)return'new';if(c.st!=='review')return'learning';if(c.known)return'skipped';
  const d=Math.round((c.due-sod())/DAY);return d<=0?'due today':'in '+(d<30?d+' d':Math.round(d/30)+' mo')}
const TOOLS={tSort:'sort',tAdd:'add',tBrowse:'browse',tPaper:'paper',tMist:'mist'};
for(const[i,t]of Object.entries(TOOLS))$(i).onclick=()=>{st.tool=st.tool===t?'':t;snap();renderTool()};
function renderTool(){const box=$('cardTool'),t=st.tool;box.onclick=null;
  for(const[i,v]of Object.entries(TOOLS))$(i).setAttribute('aria-pressed',v===t);
  if(!t||!deck.length||!srsReady){box.innerHTML='';return}
  if(t==='sort'){const p=pools().nR.slice(0,30);
    box.innerHTML=`<div class="glass pad"><h3>Skip words you already know</h3><p class="note">Tick every word you'd recognise instantly. They skip the learning steps and come back in about two months, just to check. If you're unsure, leave it unticked.</p>
    ${p.length?`<div class="list">${p.map(x=>`<label class="li" style="color:inherit;font-size:16px;font-weight:400;margin:0"><input type="checkbox" data-k="${esc(x.id)}"><b>${esc(x.note.es)}</b><span>${esc(x.note.en)}</span><span></span></label>`).join('')}</div>
    <div class="row" style="margin-top:12px"><button class="acc" id="sortGo">Skip ticked words</button><button id="sortAll">Tick all</button></div>`:'<p class="note">No new words left in the deck.</p>'}</div>`;
    if($('sortAll'))$('sortAll').onclick=()=>box.querySelectorAll('input[data-k]').forEach(i=>i.checked=true);
    if($('sortGo'))$('sortGo').onclick=async()=>{const ids=[...box.querySelectorAll('input[data-k]:checked')].map(i=>i.dataset.k);if(!ids.length){toast('Nothing ticked');return}
      $('sortGo').disabled=true;if(cur&&ids.includes(cur.id))cur=null;await markKnown(ids);toast(ids.length+' words skipped');renderTool();if(!cur||!shown)nextCard();else renderCounts()};
  }
  if(t==='mist'){const ks=Object.entries(mistakes).sort((a,b)=>(b[1].added||0)-(a[1].added||0));
    box.innerHTML=`<div class="glass pad"><div class="row sp"><h3>Mistake bank</h3><span class="note">${ks.length} saved</span></div><p class="note" style="max-width:64ch">Mistakes from the writing coach and Hablar are saved here. At most ${MPD} new ones join your cards each day, mixed in between your words, so they never take over. You type the fixed version, and each comes back on the same schedule as your other cards.</p>
    ${ks.length?`<div class="mist">${ks.map(([id,m])=>`<div><s>${esc(m.wrong)}</s> → <b>${esc(m.right)}</b> ${spkBtn(m.right)}${m.why?`<br><span class="note">${esc(m.why)}</span>`:''}<div class="row sp" style="margin-top:4px"><span class="note">${esc(m.src||'')}${m.src?' · ':''}${esc(status(id+':f'))}</span><button class="ghost" data-dm="${esc(id)}" style="min-height:32px">Remove</button></div></div>`).join('')}</div>`:'<p class="note" style="margin-top:10px">Nothing here yet. Use the writing coach or Hablar, and your mistakes are saved here automatically.</p>'}</div>`;
    box.onclick=async e=>{const s=e.target.closest('[data-say]');if(s){say(s.dataset.say);return}const d=e.target.closest('[data-dm]');if(!d)return;
      if(d.dataset.s!=='1'){d.dataset.s='1';d.textContent='Tap again';return}const id=d.dataset.dm;const wasCur=cur&&cur.id===id+':f';await dropMistake(id);renderTool();if(wasCur)nextCard();toast('Removed')};
  }
  if(t==='add'){box.innerHTML=`<form class="glass pad form" id="addF" style="max-width:660px"><h3>Add a card</h3>
    <div><label for="aEs">Spanish</label><input id="aEs" placeholder="quedar con alguien"></div>
    <div><label for="aEn">English</label><input id="aEn" placeholder="to meet up with someone"></div>
    <div><label for="aExEs">Example sentence (optional)</label><input id="aExEs"></div>
    <div><label for="aExEn">Example in English (optional)</label><input id="aExEn"></div>
    <div class="row"><button class="acc" type="submit">Add card</button>${sample?'<button type="button" id="aFill">Fill in the rest with Claude</button>':''}<span class="note" id="aNote"></span></div></form>`;
    if($('aFill'))$('aFill').onclick=async()=>{const x=$('aEs').value.trim()||$('aEn').value.trim();if(!x){toast('Type a Spanish or English word first');return}
      $('aNote').textContent='Asking Claude…';
      try{const r=await sample.json(`Make a flashcard for a Dutch learner of Spain Spanish (A1-A2). Input word or phrase (Spanish or English): "${x}". Reply only with JSON: {"es": the Spanish word or phrase as used in Spain, with the article if it is a noun, "en": a short English meaning, "exEs": one short, natural example sentence in Spain Spanish at A1-A2 level, "exEn": its English translation}.`,{modelTier:'quick'});
        bump('claude');[['aEs','es'],['aEn','en'],['aExEs','exEs'],['aExEn','exEn']].forEach(([i,k])=>{if(r&&typeof r[k]==='string')$(i).value=r[k]});$('aNote').textContent='Check it, then add.'}
      catch(e){$('aNote').textContent=e?.code==='rate_limited'?'Claude is busy, try again in a minute.':'Claude could not fill it in this time.'}};
    $('addF').onsubmit=async e=>{e.preventDefault();const es=$('aEs').value.trim(),en=$('aEn').value.trim();if(!es||!en){toast('Spanish and English are both needed');return}
      await addCard({es,en,exEs:$('aExEs').value.trim(),exEn:$('aExEn').value.trim()});e.target.reset();$('aNote').textContent='';toast('Card added. It comes up first among new cards.')};
  }
  if(t==='browse'){box.innerHTML=`<div class="glass pad"><div class="row sp"><h3>All cards</h3><span class="note">${notes.filter(n=>!n.fix).length} words and phrases</span></div><input id="bQ" placeholder="Search Spanish or English" style="margin-top:10px"><div class="list" id="bList"></div></div>`;
    const draw=()=>{const q=norm($('bQ').value);const r=notes.filter(n=>!n.fix).filter(n=>!q||norm(n.es).includes(q)||norm(n.en).includes(q)).slice(0,80);
      $('bList').innerHTML=r.map(n=>`<div class="li">${spkBtn(n.es)}<b>${esc(n.es)}</b><span>${esc(n.en)}</span><span class="st">${esc(status(n.id+':r'))}${n.mine?` <button class="ghost" data-del="${esc(n.id)}" style="min-height:32px">Delete</button>`:''}</span></div>`).join('')||'<p class="note">Nothing found.</p>'};
    $('bQ').oninput=draw;draw();
    $('bList').onclick=async e=>{const s=e.target.closest('[data-say]');if(s){say(s.dataset.say);return}
      const d=e.target.closest('[data-del]');if(!d)return;if(d.dataset.s!=='1'){d.dataset.s='1';d.textContent='Tap again';return}
      const id=d.dataset.del;delete mine[id];buildNotes();await remove('cards/'+id);draw();renderCounts();toast('Card deleted')};
  }
  if(t==='paper'){const s0=sod();const ids=[...new Set(Object.entries(srs).filter(([k,v])=>v.intro>=s0&&!v.known).map(([k])=>k.split(':')[0]))];
    const r=ids.map(id=>notes.find(n=>n.id===id)).filter(n=>n&&!n.fix);
    box.innerHTML=`<div class="glass pad"><h3>Write it out</h3><p class="note">Copy each word and its example on paper three times, saying it out loud as you write. Then cover the Spanish and write it again from the English.</p>
    ${r.length?`<div class="paper">${r.map(n=>`<div><b style="font-size:20px">${esc(n.es)}</b> · ${esc(n.en)}${n.exEs?`<br>${esc(n.exEs)} <span class="note">${esc(n.exEn||'')}</span>`:''}</div>`).join('')}</div>`:'<p class="note">No new words learned yet today. Study some cards first.</p>'}</div>`;
  }
}
async function addMistake(m){const w=String(m.wrong||'').trim().slice(0,300),r=String(m.right||'').trim().slice(0,300);if(!w||!r||norm(w)===norm(r))return false;
  const k=norm(w)+'|'+norm(r);if(Object.values(mistakes).some(x=>norm(x.wrong)+'|'+norm(x.right)===k))return false;
  const id='k'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),v={wrong:w,right:r,why:String(m.why||'').slice(0,300),src:m.src||'',added:Date.now()};
  mistakes[id]=v;buildNotes();renderCounts();await write('mistakes/'+id,v);return true}
async function dropMistake(id){delete mistakes[id];delete srs[id+':f'];buildNotes();renderCounts();await remove('mistakes/'+id);await remove('srs/'+id+'_f')}
async function addCard(c){const id='u'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);const v={...c,added:Date.now()};mine[id]=v;buildNotes();renderCounts();await write('cards/'+id,v);return id}

/* ---------- watch & listen ---------- */
function allMedia(){return[...media.map(r=>({id:r[0],cat:r[1],t:r[2],src:r[3],lvl:r[4],min:r[5],url:r[6],note:r[7]})),
  ...Object.entries(customMedia).map(([id,v])=>({id,cat:'mine',t:v.t,src:v.src||'Your pick',lvl:v.lvl||'',min:num(v.min)||15,url:v.url,note:v.note||'',mine:true}))]}
function renderListen(){
  const all=allMedia(),dn=all.filter(m=>watched[m.id]),dm=dn.reduce((a,m)=>a+m.min,0);
  $('lSum').textContent=`${dn.length} of ${all.length} watched`;$('lMin').textContent=dm?fmtMin(dm)+' of input from this list':'Tick items off as you finish them';
  $('lBar').style.width=(all.length?dn.length/all.length*100:0)+'%';
  const cats=CATS.filter(([c])=>c==='all'||all.some(m=>m.cat===c));
  $('lCats').innerHTML=cats.map(([c,n])=>`<button data-cat="${c}" aria-pressed="${st.lcat===c}">${esc(n)}</button>`).join('');
  const show=all.filter(m=>st.lcat==='all'||m.cat===st.lcat);
  $('media').innerHTML=show.length?show.map(m=>{const col=CATCOL[m.cat]||CATCOL.mine,u=safeUrl(m.url),w=watched[m.id];
    return `<article class="glass mi${w?' done':''}" style="--a:${col[0]};--b:${col[1]}"><div class="th"><b>${esc(m.lvl||'Any level')}</b><span>${m.min} min</span></div>
    <div class="bd"><div class="note">${esc(m.src)}</div><h3>${esc(m.t)}</h3>${m.note?`<p class="note">${esc(m.note)}</p>`:''}
    <div class="ft">${u?`<a href="${esc(u)}" target="_blank" rel="noopener">Open</a>`:''}${m.mine?`<button class="ghost" data-rm="${esc(m.id)}">Remove</button>`:''}<button data-w="${esc(m.id)}">${w?'✓ Watched':'Mark watched'}</button></div></div></article>`}).join(''):'<div class="empty">Nothing here yet.</div>';
}
$('lCats').onclick=e=>{const b=e.target.closest('[data-cat]');if(b){st.lcat=b.dataset.cat;snap();renderListen()}};
$('media').onclick=async e=>{
  const rm=e.target.closest('[data-rm]');if(rm){if(rm.dataset.s!=='1'){rm.dataset.s='1';rm.textContent='Tap again';return}const id=rm.dataset.rm;delete customMedia[id];renderListen();await remove('media/'+id);return}
  const b=e.target.closest('[data-w]');if(!b)return;const id=b.dataset.w,m=allMedia().find(x=>x.id===id);if(!m)return;
  if(watched[id]){const w=watched[id];delete watched[id];renderListen();
    if(w.day&&w.min){const l=logs[w.day]||{};setLog(w.day,{input:Math.max(0,num(l.input)-w.min)},true)}toast('Unticked, and its minutes taken off');await remove('watched/'+id);return}
  const d=todayK(),v={at:Date.now(),day:d,min:m.min};watched[id]=v;renderListen();
  setLog(d,{input:num((logs[d]||{}).input)+m.min},true);toast('+'+m.min+' min Watch & listen. Adjust the slider on Today if it took longer or shorter.');
  await write('watched/'+id,v)};
$('addMedia').onclick=()=>{const f=$('mediaForm');if(f.innerHTML){f.innerHTML='';return}
  f.innerHTML=`<form class="glass pad form" id="mF" style="margin-bottom:16px;max-width:660px"><h3>Add your own</h3>
   <div><label for="mT">Title</label><input id="mT" placeholder="Valeria, episode 2"></div>
   <div><label for="mU">Link (optional)</label><input id="mU" type="url" placeholder="https://…"></div>
   <div class="settings"><div><label for="mM">Minutes</label><input id="mM" type="number" min="1" value="20"></div><div><label for="mL">Level (optional)</label><input id="mL" placeholder="A2"></div></div>
   <div class="row"><button class="acc">Add</button><button type="button" id="mX">Cancel</button></div></form>`;
  $('mX').onclick=()=>f.innerHTML='';
  $('mF').onsubmit=async e=>{e.preventDefault();const t=$('mT').value.trim();if(!t){toast('Give it a title');return}
    const u=$('mU').value.trim();if(u&&!safeUrl(u)){toast('Links need to start with https://');return}
    const id='c'+Date.now().toString(36),v={t,url:u,min:num($('mM').value)||15,lvl:$('mL').value.trim(),added:Date.now()};customMedia[id]=v;f.innerHTML='';st.lcat='mine';renderListen();await write('media/'+id,v);toast('Added')}};

/* ---------- practice ---------- */
$('psub').onclick=e=>{const b=e.target.closest('button[data-p]');if(b){st.pv=b.dataset.p;snap();renderPractice()}};
let DR=null;
function renderPractice(){
  $('psub').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===st.pv));
  if(!['conj','write','sound'].includes(st.pv))st.pv='conj';['conj','write','sound'].forEach(p=>$('p-'+p).hidden=p!==st.pv);
  if(st.pv==='conj')renderConj();if(st.pv==='write')renderWrite();if(st.pv==='sound')renderSound();
}
function setSK(patch){SK={...fixSK(SK),...patch};write('meta/skills',SK);renderHead();if(st.view==='progress')renderProgress()}
function renderConj(){const box=$('p-conj');
  if(!DR||DR.done){const last=DR;
    box.innerHTML=`<div class="glass pad drill">${last?`<h2>${last.ok} / ${last.q.length} right</h2>${last.ok>=9?'<p class="good">That counts toward your level checklist.</p>':''}${last.miss.length?`<p>Practise these again:</p><ul>${last.miss.map(m=>`<li>${esc(m)}</li>`).join('')}</ul>`:'<p>Perfect round.</p>'}<hr style="border:0;border-top:1px solid var(--edge);margin:18px 0">`:''}
    <h3>Conjugation drill</h3><p class="note">10 questions. Type the verb form. Vosotros always comes up, because Spain uses it every day.</p>
    <div class="settings" style="margin:14px 0"><div><label for="dT">Tense</label><select id="dT"><option value="pres">Present (hablo)</option><option value="perf">Pretérito perfecto (he hablado)</option><option value="mix">Both</option></select></div>
    <div><label for="dV">Verbs</label><select id="dV"><option value="irr">Irregular (ser, tener, ir…)</option><option value="reg">Regular (-ar, -er, -ir)</option><option value="all">All</option></select></div></div>
    <button class="acc" id="dGo">Start</button></div>`;
    if(last?.cfg){$('dT').value=last.cfg.t;$('dV').value=last.cfg.v}
    $('dGo').onclick=()=>{const cfg={t:$('dT').value,v:$('dV').value};const vs=cfg.v==='irr'?Object.keys(IRR):cfg.v==='reg'?REG:[...Object.keys(IRR),...REG];
      const q=[];for(let i=0;i<10;i++){const v=vs[Math.floor(Math.random()*vs.length)],t=cfg.t==='mix'?(Math.random()<.5?'pres':'perf'):cfg.t,p=i%4===1?4:Math.floor(Math.random()*6);q.push({v,t,p,a:conj(v,t,p)})}
      DR={cfg,q,i:0,ok:0,miss:[],res:null};renderConj()};
    return}
  const q=DR.q[DR.i];
  box.innerHTML=`<div class="glass pad drill"><div class="row sp"><span class="note">Question ${DR.i+1} of ${DR.q.length}</span><span class="chip">${DR.ok} right</span></div><div class="pbar"><i style="width:${DR.i/DR.q.length*100}%"></i></div>
   <p style="font-size:14px;color:var(--soft);margin-top:16px">${q.t==='pres'?'Present':'Pretérito perfecto'} · ${esc(EN[q.v]||'')}</p>
   <p style="font-size:34px;font-weight:700;letter-spacing:-.03em;margin:4px 0 16px">${esc(PER[q.p])} · ${esc(q.v)}</p>
   ${DR.res?`<p class="verdict ${DR.res.ok?'good':'bad'}" style="font-size:19px">${esc(DR.res.msg)}</p><p style="font-size:24px">${esc(PER[q.p].split(' / ')[0])} ${esc(q.a)} ${spkBtn(q.a)}</p><button class="pri" id="dNext">Next</button>`
   :`<form id="dF" class="row"><input id="dIn" autocomplete="off" autocapitalize="off" spellcheck="false" style="flex:1 1 200px;font-size:20px" placeholder="…" aria-label="Your answer"><button class="pri">Check</button></form>`}</div>`;
  box.onclick=e=>{const s=e.target.closest('[data-say]');if(s)say(s.dataset.say)};
  if(DR.res){$('dNext').focus();$('dNext').onclick=()=>{DR.i++;DR.res=null;if(DR.i>=DR.q.length){DR.done=true;
      if(DR.ok>=9){const c=DR.cfg,dr={...(SK.drills||{})};
        if(c.t!=='perf'){if(c.v!=='reg')dr.pres_irr=true;if(c.v!=='irr')dr.pres_reg=true}if(c.t!=='pres')dr.perf=true;setSK({drills:dr})}}renderConj();if(DR.done&&DR.ok>=9)burstAt(box.firstElementChild)}}
  else{$('dIn').focus({preventScroll:true});$('dF').onsubmit=e=>{e.preventDefault();const t=$('dIn').value.trim();track('grammar');
    let ok=low(t)===low(q.a),msg=ok?'Correct':'';if(!ok&&norm(t)===norm(q.a)){ok=true;msg='Correct, but mind the accent'}
    if(!ok){msg=t?'Not quite. You wrote: '+t:'The answer is:';DR.miss.push(PER[q.p]+' · '+q.v+' → '+q.a)}else DR.ok++;
    DR.res={ok,msg};renderConj()}}
}
function renderWrite(){
  $('wPrompt').textContent=PROMPTS[(st.wi+Math.floor(sod()/DAY))%PROMPTS.length];
  if(document.activeElement!==$('wText')&&$('wText').value!==(st.wText||''))$('wText').value=st.wText||'';
  $('wGo').disabled=!sample&&!APP;$('wNote').textContent=sample?'Each check uses a little of your Claude usage.':APP?'Checking opens Claude. Paste there to bring your text along.':'Claude isn\'t available here, so corrections are off.';
  const h=Object.entries(writing).sort((a,b)=>b[1].at-a[1].at).slice(0,8);
  $('wHist').innerHTML=h.length?h.map(([id,w])=>`<details class="glass pad"><summary>${esc(short(key(new Date(w.at))))} · ${esc(String(w.text||'').slice(0,60))}…</summary><p style="white-space:pre-wrap">${esc(w.corrected||'')}</p></details>`).join(''):'<p class="note">Your corrected texts are kept here.</p>';
}
$('wNew').onclick=()=>{st.wi++;snap();renderWrite()};
$('wText').oninput=e=>{st.wText=e.target.value;snap();track('grammar')};
$('wGo').onclick=async()=>{const text=$('wText').value.trim();if(!text){toast('Write something first');return}
  if(!sample&&APP){st.wText=text;snap();handoff('app-write','Opening the writing coach','Your text is copied. In Claude, tap Paste progress and it appears ready to check.',{wText:text});return}if(!sample)return;
  $('wGo').disabled=true;$('wOut').innerHTML='<p class="note">Claude is reading your text…</p>';
  try{const r=await sample.json(`You are a kind, precise Spanish teacher. The learner is Dutch, around A1, learning Spain Spanish (castellano: vosotros, pretérito perfecto for things done today, Spain vocabulary). Writing prompt: "${$('wPrompt').textContent}". Correct the learner's text below. Keep their meaning and level; don't rewrite it into fancy Spanish. Reply only with JSON: {"corrected": the full corrected text, "mistakes": [{"wrong": the original words, "right": the corrected words, "why": a short explanation in English}] (at most 8, most important first, [] if none), "tip": one short tip in English for next time, "praise": one short sentence in English on what was good}.\n\nLearner's text:\n"""${text}"""`,{modelTier:'quick'});
    bump('claude');track('grammar');
    const ms=(Array.isArray(r?.mistakes)?r.mistakes:[]).slice(0,8).map(m=>({wrong:String(m?.wrong||''),right:String(m?.right||''),why:String(m?.why||'')}));
    const corr=String(r?.corrected||'');
    $('wOut').innerHTML=`<h3 style="margin-top:20px">Corrected</h3><p style="white-space:pre-wrap;font-size:18px">${esc(corr)} ${spkBtn(corr)}</p>
      ${r?.praise?`<p class="good">${esc(r.praise)}</p>`:''}
      ${ms.length?`<div class="mist">${ms.map((m,i)=>`<div><s>${esc(m.wrong)}</s> → <b>${esc(m.right)}</b><br><span class="note">${esc(m.why)}</span></div>`).join('')}</div><p class="note">Saved to your mistake bank. A few come back in Cards each day.</p>`:'<p class="good">No mistakes found.</p>'}
      ${r?.tip?`<p><b>Tip:</b> ${esc(r.tip)}</p>`:''}<p class="note">Now read the corrected version out loud twice.</p>`;
    $('wOut').onclick=e=>{const s=e.target.closest('[data-say]');if(s)say(s.dataset.say)};
    (async()=>{for(const m of ms)await addMistake({...m,src:'Writing coach'})})();
    const id='w'+Date.now().toString(36);writing[id]={text,corrected:corr,mistakes:ms,at:Date.now(),date:todayK()};write('writing/'+id,writing[id]);
    st.wText='';$('wText').value='';snap();renderWrite();renderHead();
  }catch(e){$('wOut').innerHTML=`<p class="bad">${e?.code==='rate_limited'?'Claude is busy right now. Try again in a minute; your text is still here.':'Claude could not check it this time. Your text is still here.'}</p>`}
  $('wGo').disabled=!sample};

/* ---------- hablar ---------- */
const TOPICS=['Tu día','La Navidad','Comida','Viajar','Tu trabajo','Madrid','Música y series','Holanda y España'];
const LVLHOW={A1:'very simple Spanish: present tense, "voy a" for plans and "he + participle" for today, short sentences, the most common words',
  A2:'simple Spanish: present, pretérito perfecto, indefinido and imperfecto for simple stories, everyday vocabulary',
  B1:'natural but clear Spanish: all common tenses, some idioms, everyday Spain expressions'};
const chats={};
function unlocked(lv){if(lv==='A1')return{ok:true};const L=levelInfo(),prev=L.ls[lv==='A2'?0:1],need=50;return{ok:prev.pct>=need,msg:`Unlocks at ${need}% of ${prev.l} (you're at ${prev.pct}%)`}}
function knownSample(n=50){const k=notes.filter(x=>!x.fix&&srs[x.id+':r']?.st==='review').map(x=>x.es);for(let i=k.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[k[i],k[j]]=[k[j],k[i]]}return k.slice(0,n)}
function micBtn(){return dict?`<button type="button" id="tMic" class="mic${listening?' on':''}" aria-label="${listening?'Stop speaking':'Speak'}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button>`:''}
function renderHablar(){const box=$('hab'),c=st.talk;
  const off=!sample&&APP;
  if(!sample&&!APP){box.innerHTML='<div class="empty"><h3>Hablar needs Claude</h3><p>Open the app in Claude (in Chrome or the Claude app) to talk.</p></div>';return}
  if(!c&&st.pick!=null&&sample){const p=st.pick;st.pick=null;const lv=levelInfo().cur.l,x=SCN.find(y=>y.id===p);
    if(x){st.talk={s:x.id,m:[],lvl:lv,t0:Date.now()};snap();turn();return}
    if(p.startsWith('free')){const i=parseInt(p.slice(5));st.talk={s:'free',topic:TOPICS[i]||'',m:[],lvl:lv,t0:Date.now()};snap();turn();return}}
  if(!c){const lv=levelInfo().cur.l,past=Object.entries(chats).sort((a,b)=>b[1].at-a[1].at).slice(0,6);
    const tile=x=>{const u=unlocked(x.lvl);return`<button class="glass scene${u.ok?'':' locked'}" data-s="${x.id}" ${u.ok?'':'aria-disabled="true"'}><span class="lv">${x.lvl}</span><b>${esc(x.t)}</b><small>${esc(u.ok?x.d:u.msg)}</small>${u.ok?'':'<svg class="lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>'}</button>`};
    box.innerHTML=`<div class="glass pad pearl freechat"><div class="row sp"><div><div class="note">Free chat · always open</div><h2 style="margin-top:4px">Charla libre con Lucía</h2>${off?'<div class="via" style="margin-top:6px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M9 7h8v8"/></svg>Conversations open in Claude, then come back here</div>':''}<p style="margin-top:6px">A friendly madrileña who chats about anything, at your level (${lv}). Pick a topic or bring your own.</p></div></div>
      <div class="chips" style="margin:12px 0 10px">${TOPICS.map(t=>`<button data-topic="${esc(t)}">${esc(t)}</button>`).join('')}</div>
      <form id="fcF" class="row"><input id="fcT" placeholder="Or type a topic, in any language" style="flex:1 1 220px"><button class="acc">Start chatting</button></form></div>
    ${['A1','A2','B1'].map(L=>`<h3 class="lvh">${L} scenes ${L===lv?'<span class="chip">your level</span>':''}</h3><div class="scn">${SCN.filter(x=>x.lvl===L).map(tile).join('')}</div>`).join('')}
    ${past.length?`<h3 class="lvh">Recent conversations</h3><div class="past">${past.map(([id,h])=>`<details class="glass pad"><summary><b>${esc(h.t||'')}</b> <span class="note">${esc(short(key(new Date(h.at))))} · ${num(h.n)} messages</span></summary>${h.recap?.summary?`<p>${esc(h.recap.summary)}</p>`:''}${(h.recap?.work||[]).length?`<p class="note"><b>Work on:</b> ${esc(h.recap.work.join(' · '))}</p>`:''}</details>`).join('')}</div>`:''}`;
    box.onclick=e=>{const t=e.target.closest('[data-topic]');if(t){if(off){handoff('app-free-'+TOPICS.indexOf(t.dataset.topic),'Lucía is on her way','Opening your chat about '+t.dataset.topic.toLowerCase()+' in Claude');return}$('fcT').value=t.dataset.topic;$('fcF').requestSubmit();return}
      const b=e.target.closest('[data-s]');if(!b)return;const x=SCN.find(y=>y.id===b.dataset.s);const u=unlocked(x.lvl);if(!u.ok){toast(u.msg);return}
      if(off){handoff('app-hablar-'+x.id,x.t,'Opening this scene in Claude. Your words and level come along.');return}
      st.talk={s:x.id,m:[],lvl:lv,t0:Date.now()};snap();turn()};
    $('fcF').onsubmit=e=>{e.preventDefault();const tp=$('fcT').value.trim().slice(0,80);if(off){handoff('app-free','Lucía is on her way',tp?'Opening a free chat in Claude. Tell her your topic: '+tp:'Opening a free chat in Claude');return}st.talk={s:'free',topic:tp,m:[],lvl:lv,t0:Date.now()};snap();turn()};
    return}
  const s=scn(c),n=c.m.filter(m=>m.w==='me').length,lastBot=[...c.m].reverse().find(m=>m.w==='bot');
  if(c.recap){const r=c.recap;box.innerHTML=`<div class="glass pad recap in"><div class="note">Recap · ${esc(s.t)}</div><h2 style="margin-top:4px">¡Bien hecho!</h2>
     ${r.summary?`<p style="max-width:64ch">${esc(r.summary)}</p>`:''}
     <div class="rgrid">${(r.good||[]).length?`<div><h3>Went well</h3><ul>${r.good.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}${(r.work||[]).length?`<div><h3>Work on</h3><ul>${r.work.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}</div>
     ${(r.words||[]).length?`<h3 style="margin-top:16px">New words from this chat</h3><div class="list" id="rW">${r.words.map((w,i)=>`<label class="li" style="color:inherit;font-size:16px;font-weight:400;margin:0"><input type="checkbox" data-w="${i}" ${w.have?'disabled':'checked'}><b>${esc(w.es)}</b><span>${esc(w.en)}${w.have?' · already in your cards':''}</span><span></span></label>`).join('')}</div>
       <div class="row" style="margin-top:12px"><button class="acc" id="rAdd" ${c.added?'disabled':''}>${c.added?'Added to your cards':'Add ticked words to my cards'}</button></div>`:''}
     <div class="row" style="margin-top:18px"><button class="pri" id="rNew">New conversation</button></div></div>`;
    box.onclick=null;
    if($('rAdd'))$('rAdd').onclick=async()=>{const ws=[...box.querySelectorAll('input[data-w]:checked')].map(i=>r.words[+i.dataset.w]);if(!ws.length){toast('Nothing ticked');return}
      $('rAdd').disabled=true;for(const w of ws)await addCard({es:w.es,en:w.en,exEs:w.ex||'',exEn:''});c.added=true;snap();renderHablar();toast(ws.length+' words added to your cards')};
    $('rNew').onclick=()=>{st.talk=null;snap();renderHablar()};
    burstAt(box.firstElementChild,['#f4b400','#ff6b5e','#ffe2b8']);return}
  box.onclick=e=>{const b=e.target.closest('[data-say]');if(b){say(b.dataset.say);return}
    if(e.target.closest('#tHint')){c.showHint=true;renderHablar()}};
  box.innerHTML=`<div class="glass pad talk"><div class="row sp thead"><div><div class="note">${s.id==='free'?'Free chat':esc(s.lvl)+' scene'} · at your level (${esc(c.lvl||'A1')})</div><h3 style="margin-top:2px">${esc(s.t)}</h3></div>
     <div class="row"><span class="chip">${n}/20</span><button id="tEnd">${n>=3?'End and recap':'End'}</button></div></div>
   <div class="chat" id="chat">${c.m.map(m=>m.w==='bot'?`<div class="msg bot">${esc(m.es)} ${spkBtn(m.es)}<details class="en"><summary>English</summary>${esc(m.en||'')}</details></div>`
     :`<div class="msg me">${esc(m.es)}${m.fix?`<div class="fix"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20l4-1 11-11-3-3L5 16z"/></svg>${esc(m.fix)}</div>`:''}</div>`).join('')}${c.busy?'<div class="msg bot typing"><i></i><i></i><i></i></div>':''}</div>
   ${n>=20?'<p>That\'s 20 messages, a great session. Tap End and recap.</p>':`
   ${lastBot?.hint&&!c.busy?(c.showHint?`<div class="hint">Idea: ${esc(lastBot.hint)} ${spkBtn(lastBot.hint)}</div>`:'<button type="button" class="ghost" id="tHint" style="min-height:36px">Need an idea?</button>'):''}
   <form id="tF" class="tform">${micBtn()}<input id="tIn" autocomplete="off" placeholder="${dict?'Speak or type in Spanish…':'Escribe en español…'}" aria-label="Your message"><button class="acc" ${c.busy?'disabled':''}>Send</button></form>
   <p class="note">Stuck? Ask "¿Cómo se dice…?" with the English word. Small mistakes get a quiet fix and go to your mistake bank.</p>`}</div>`;
  $('tEnd').onclick=()=>endTalk();
  const f=$('tF');if(f){f.onsubmit=e=>{e.preventDefault();if(listening)dict?.stop().catch(()=>{});const t=$('tIn').value.trim();if(!t||c.busy)return;c.m.push({w:'me',es:t.slice(0,500)});c.showHint=false;track('grammar');
      if(!c.counted&&c.m.filter(m=>m.w==='me').length>=8){c.counted=true;bump('talks')}turn()};
    const m=$('tMic');if(m)m.onclick=()=>{if(listening){dict.stop().catch(()=>{});return}dictSink=null;
      dict.start({language:'es'}).catch(e=>{if(e?.code==='not_granted'||e?.code==='unavailable'){dict=null;renderHablar()}})}}
  $('chat').lastElementChild?.scrollIntoView({block:'nearest'});
}
const scn=c=>c.s==='free'?{id:'free',t:c.topic?'Charla libre: '+c.topic:'Charla libre',lvl:c.lvl,role:'Lucía, a friendly 28-year-old from Lavapiés in Madrid, chatting casually with the learner'+(c.topic?' about: '+c.topic:'')+'. Use tú and everyday Spain expressions like vale, guay, qué va. Share a little about yourself too.'}:(SCN.find(x=>x.id===c.s)||SCN[0]);
async function turn(){const c=st.talk,s=scn(c);c.busy=true;renderHablar();
  const lines=c.m.slice(-14).map(m=>(m.w==='me'?'Learner: ':'You: ')+m.es).join('\n'),lv=c.lvl||'A1',kw=knownSample();
  try{const r=await sample.json(`You are chatting in Spain Spanish (castellano, Madrid) with a Dutch learner. Scenario: ${s.role}
The learner's level is ${lv}: use ${LVLHOW[lv]||LVLHOW.A1}.${kw.length?` Prefer words the learner knows, such as: ${kw.join(', ')}.`:''}
Rules: reply in natural Spain Spanish, 1 or 2 short sentences. Keep the conversation going with a question or a natural next step. If the learner writes in English or asks how to say something, help briefly in Spanish with the answer. If the learner's last message has mistakes, put a corrected, natural version of that whole message in "fix"; otherwise "fix" is "". Don't mention the mistakes in your reply.
Conversation so far:
${lines||'(nothing yet: you open the conversation)'}
Reply only with JSON: {"reply": your Spanish reply, "en": its English translation, "fix": the corrected learner message or "", "hint": a short example answer the learner could give next, in Spanish at their level}`,{modelTier:'quick',cache:false});
    bump('claude');const last=[...c.m].reverse().find(m=>m.w==='me');if(last&&typeof r?.fix==='string'&&r.fix&&norm(r.fix)!==norm(last.es)){last.fix=r.fix;addMistake({wrong:last.es,right:r.fix,why:'From Hablar: '+s.t,src:'Hablar'})}
    c.m.push({w:'bot',es:String(r?.reply||''),en:String(r?.en||''),hint:String(r?.hint||'')});c.busy=false;snap();if(st.talk===c&&st.view==='hablar')renderHablar();if(+S.auto)say(r?.reply)}
  catch(e){c.busy=false;let back='';if(c.m.length&&c.m[c.m.length-1].w==='me')back=c.m.pop().es;
    if(!c.m.length)st.talk=null;renderHablar();if(back&&$('tIn'))$('tIn').value=back;
    toast(e?.code==='rate_limited'?'Claude is busy, try again in a minute.':'No reply this time, try again.')}
}
async function endTalk(){const c=st.talk;if(!c)return;if(listening)dict?.stop().catch(()=>{});const s=scn(c),n=c.m.filter(m=>m.w==='me').length;
  if(n<3||!sample){st.talk=null;snap();renderHablar();return}
  $('tEnd').disabled=true;$('tEnd').textContent='Making your recap…';
  const lines=c.m.map(m=>(m.w==='me'?'Learner: ':'Partner: ')+m.es+(m.fix?'  [better: '+m.fix+']':'')).join('\n');
  let r=null;try{r=await sample.json(`A Dutch learner of Spain Spanish (level ${c.lvl||'A1'}) just finished this practice conversation (${s.t}). Write a short, encouraging recap in English.
Conversation:
${lines}
Reply only with JSON: {"summary": one or two sentences on what they talked about and how it went, "good": up to 2 short things they did well, "work": up to 3 short, specific things to work on (grammar or words, with a Spanish example), "words": up to 6 useful Spanish words or phrases from the partner's messages that the learner probably doesn't know yet, each as {"es": the word with article if a noun, "en": short English meaning, "ex": the sentence it appeared in}}`,{modelTier:'quick'});bump('claude')}catch(e){toast('The recap didn\'t work this time; the chat is still saved.')}
  const clean=a=>(Array.isArray(a)?a:[]).map(x=>String(x||'')).filter(Boolean).slice(0,3);
  const have=new Set(notes.map(x=>norm(x.es)));
  const rec={summary:String(r?.summary||''),good:clean(r?.good),work:clean(r?.work),
    words:(Array.isArray(r?.words)?r.words:[]).slice(0,6).map(w=>({es:String(w?.es||'').slice(0,80),en:String(w?.en||'').slice(0,120),ex:String(w?.ex||'').slice(0,200)})).filter(w=>w.es&&w.en).map(w=>({...w,have:have.has(norm(w.es))}))};
  const id='h'+Date.now().toString(36);chats[id]={s:c.s,t:s.t,at:Date.now(),n,lvl:c.lvl||'A1',recap:{summary:rec.summary,good:rec.good,work:rec.work}};write('chats/'+id,chats[id]);
  c.recap=rec;snap();if(st.view==='hablar')renderHablar()}

/* ---------- sounds (pronunciation) ---------- */
const SOUNDS=[
 {id:'th',sym:'z · ce · ci',name:'The Spain "th"',say:'Like "th" in "think"',
  how:'In Spain, z, and c before e or i, sound like English "th" in "think": tongue tip between the teeth, then blow. It is the clearest mark of Spain Spanish. A normal s stays an s.',
  nl:'Dutch has no "th", so it will feel odd at first. Don\'t say s or z here: zapato is "thapato".',
  words:[['gracias','thank you'],['cerveza','beer'],['cinco','five'],['zapato','shoe'],['hacer','to do'],['Barcelona','Barcelona']],
  pairs:[['casa','caza','house','hunting'],['siento','ciento','I feel','a hundred'],['coser','cocer','to sew','to cook']],phrase:'Gracias, quiero cinco cervezas.'},
 {id:'jota',sym:'j · ge · gi',name:'La jota',say:'From the back of the throat',
  how:'j, and g before e or i, is a strong rasp from the back of the throat. In Spain it is harsher than in Latin America.',
  nl:'Good news: it is close to the Dutch g in "goed". Don\'t soften it into an English h.',
  words:[['jamón','ham'],['ajo','garlic'],['gente','people'],['Juan','Juan'],['joven','young'],['mujer','woman']],
  pairs:[['higo','hijo','fig','son'],['gota','jota','drop','the letter J']],phrase:'Juan come jamón con ajo.'},
 {id:'rr',sym:'r · rr',name:'Tapped r and rolled rr',say:'One tap, or a trill',
  how:'A single r between vowels is one quick tap of the tongue, like the "tt" in American "butter". rr, and an r at the start of a word, is a trill: several fast taps with a relaxed tongue.',
  nl:'A rolled Dutch r is close. Avoid the throaty r you hear in parts of the Netherlands.',
  words:[['pero','but'],['perro','dog'],['rojo','red'],['Roma','Rome'],['hablar','to speak'],['correr','to run']],
  pairs:[['pero','perro','but','dog'],['caro','carro','expensive','cart'],['cero','cerro','zero','hill']],phrase:'El perro de Roberto corre rápido.'},
 {id:'vow',sym:'a e i o u',name:'Pure vowels',say:'Short, clean, never gliding',
  how:'Spanish has five short, pure vowels. They never glide: e is not "ay" and o is not "ow". Keep your mouth still on each one, and never swallow an unstressed vowel.',
  nl:'Closer to Dutch than to English: e as in "bed", i as in "fiets", o as in "bot", and u like the Dutch "oe" in "boek".',
  words:[['mesa','table'],['todo','everything'],['una','a, one'],['piso','flat'],['beber','to drink'],['coche','car']],
  pairs:[['peso','piso','weight','flat'],['mesa','misa','table','mass'],['bola','bala','ball','bullet']],phrase:'Tengo una casa pequeña en Toledo.'},
 {id:'bv',sym:'b = v',name:'b and v are the same',say:'No English v at all',
  how:'b and v sound exactly the same. At the start, or after m or n, it is a normal b. Between vowels it softens: the lips almost touch but don\'t close.',
  nl:'Never use a Dutch or English v. Vino starts like "bino", and Valencia like "Balencia".',
  words:[['vino','wine'],['bien','well'],['Valencia','Valencia'],['beber','to drink'],['uva','grape'],['nueve','nine']],phrase:'Vamos a beber vino en Valencia.'},
 {id:'d',sym:'d',name:'The soft d',say:'Between vowels, like "th" in "this"',
  how:'At the start of a word d is a soft English d. Between vowels and at the end it softens to the "th" in "this". In everyday Madrid speech "-ado" often becomes "-ao" (cansao), and the d at the end of Madrid almost disappears.',
  nl:'Don\'t use a hard Dutch d between vowels: nada sounds closer to "natha".',
  words:[['nada','nothing'],['cansado','tired'],['todo','everything'],['Madrid','Madrid'],['usted','you (formal)'],['verdad','true']],phrase:'Estoy cansado, no he hecho nada.'},
 {id:'ll',sym:'ll · y',name:'ll and y',say:'Like "y" in "yes"',
  how:'In Spain ll and y sound the same: like "y" in "yes", sometimes a bit stronger, almost the "j" in "jeans". Never like an English l.',
  nl:'Like the Dutch j in "ja". Paella is "pa-e-ja".',
  words:[['calle','street'],['llamar','to call'],['yo','I'],['playa','beach'],['paella','paella'],['lluvia','rain']],phrase:'Yo me llamo Lars y vivo en esta calle.'},
 {id:'ny',sym:'ñ',name:'The ñ',say:'Like "ny" in "canyon"',
  how:'ñ is one sound, like "ny" in "canyon", with the middle of the tongue against the roof of the mouth.',
  nl:'Like "nj" in Dutch "oranje". In Madrid you order una caña, a small beer, so this one matters.',
  words:[['España','Spain'],['mañana','tomorrow'],['año','year'],['niño','child'],['señor','sir'],['caña','small beer']],
  pairs:[['cana','caña','grey hair','small beer'],['pena','peña','sorrow','group of friends']],phrase:'El año que viene voy a España.'},
 {id:'h',sym:'h · ch',name:'Silent h, and ch',say:'h is never said',
  how:'h is always silent: hola sounds like "ola". ch is like the English "ch" in "church".',
  nl:'Don\'t breathe the h like in Dutch "huis".',
  words:[['hola','hello'],['hablar','to speak'],['ahora','now'],['hermano','brother'],['churros','churros'],['noche','night']],phrase:'Ahora hablo con mi hermano.'},
 {id:'acc',sym:'á é í',name:'Stress and accents',say:'Where the weight goes',
  how:'Words ending in a vowel, n or s stress the second-to-last syllable (casa, hablan). Other words stress the last one (Madrid, hablar). An accent mark overrides the rule, and getting it wrong can change the meaning.',
  nl:'Dutch often stresses the first syllable. Resist that habit in Spanish.',
  words:[['papá','dad'],['habló','he spoke'],['está','is'],['inglés','English'],['teléfono','phone'],['café','coffee']],
  pairs:[['papa','papá','potato','dad'],['hablo','habló','I speak','he spoke'],['esta','está','this','is']],phrase:'Mi papá está en casa.'}];
const SD={id:'th',q:null,res:''};
function markSound(id,on){const o={...(SK.sounds||{})};if(on)o[id]=Date.now();else delete o[id];setSK({sounds:o})}
function scoreSay(target,heard){const h=new Set(norm(heard).split(' ')),ws=String(target).split(/\s+/).filter(w=>norm(w));
  const hit=ws.map(w=>h.has(norm(w)));return{pct:hit.filter(Boolean).length/(ws.length||1),html:ws.map((w,i)=>`<span class="${hit[i]?'good':'bad'}">${esc(w)}</span>`).join(' ')}}
function renderSound(){const box=$('p-sound'),s=SOUNDS.find(x=>x.id===SD.id)||SOUNDS[0],done=SK.sounds||{},q=SD.q,nd=SOUNDS.filter(x=>done[x.id]).length;
  let quiz='';
  if(s.pairs){quiz=`<h3 style="margin-top:24px">Hear the difference</h3>`;
    if(!q)quiz+=`<p class="note">Play a word, then pick the one you heard. 6 rounds. Score 5 or more and this sound counts as practised.</p><div class="pairs">${s.pairs.map(p=>`<span><b>${esc(p[0])}</b> ${esc(p[2])} · <b>${esc(p[1])}</b> ${esc(p[3])}</span>`).join('')}</div><button class="pri" id="qGo" style="margin-top:10px">Start</button>`;
    else if(q.i>=6)quiz+=`<p class="verdict ${q.ok>=5?'good':'bad'}" style="font-size:20px">${q.ok} / 6 right${q.ok>=5?'. Your ear is getting it.':'. Listen to the pairs a few more times.'}</p><button id="qGo">Again</button>`;
    else quiz+=`<div class="row" style="margin-top:6px"><button class="pri" id="qPlay"><svg width="18" height="18"><use href="#i-spk"/></svg> Play ${q.i+1} of 6</button><span class="chip">${q.ok} right</span></div>
      <div class="qopts">${q.p.slice(0,2).map((w,i)=>`<button data-qa="${i}" ${q.res?'disabled':''} class="${q.res&&i===q.w?'right':q.res&&i===q.pickd?'wrong':''}"><b>${esc(w)}</b><small>${esc(q.p[i+2])}</small></button>`).join('')}</div>
      ${q.res?`<p class="verdict ${q.res==='ok'?'good':'bad'}">${q.res==='ok'?'Correct':'It was '+esc(q.p[q.w])}</p><button id="qNext">Next</button>`:''}`}
  box.innerHTML=`<p class="note" style="margin:0 0 12px">The sounds that make you sound like Spain, not Latin America. ${nd} of ${SOUNDS.length} practised.</p>
  <div class="sgrid">${SOUNDS.map(x=>`<button class="stile${x.id===s.id?' on':''}${done[x.id]?' ok':''}" data-sid="${x.id}"><b>${esc(x.sym)}</b><small>${esc(x.name)}</small></button>`).join('')}</div>
  <div class="glass pad sound" id="sCard">
   <div class="row sp"><div><div class="note">${esc(s.say)}</div><h2 style="margin-top:4px">${esc(s.name)}</h2></div>${done[s.id]?'<span class="chip ok">Practised</span>':''}</div>
   <p style="max-width:64ch;margin-top:12px">${esc(s.how)}</p><p class="note" style="max-width:64ch"><b>For Dutch speakers:</b> ${esc(s.nl)}</p>
   <h3 style="margin-top:22px">Listen and repeat</h3><p class="note">Tap a word, then say it out loud straight after.</p>
   <div class="swords">${s.words.map(([w,e])=>`<button data-say="${esc(w)}"><svg><use href="#i-spk"/></svg><span><b>${esc(w)}</b><small>${esc(e)}</small></span></button>`).join('')}</div>
   ${quiz}
   <h3 style="margin-top:24px">Say it</h3><p class="phrase">${esc(s.phrase)} ${spkBtn(s.phrase)}</p>
   ${dict?`<div class="row"><button class="acc" id="sMic">${listening&&dictSink?'Stop':'Record yourself'}</button><span class="note">Speak the sentence, then tap Stop. Green words came through clearly.</span></div><div id="sRes" style="margin-top:10px">${SD.res}</div>`
     :'<p class="note">Say it three times: slowly, then at normal speed, then fast. Checking your speech works in Chrome on Android and on a computer.</p>'}
   <div class="row" style="margin-top:22px"><button id="sDone">${done[s.id]?'Mark as not practised':'Mark as practised'}</button></div></div>`;
  box.onclick=e=>{const t=e.target.closest('button');if(!t)return;track('grammar');
    if(t.dataset.sid){SD.id=t.dataset.sid;SD.q=null;SD.res='';renderSound();$('sCard').classList.add('in');return}
    if(t.dataset.say){say(t.dataset.say);return}
    if(t.id==='qGo'||t.id==='qNext'){if(t.id==='qGo')SD.q={i:0,ok:0};else SD.q.i++;const Q=SD.q;
      if(Q.i<6){Q.p=s.pairs[Math.floor(Math.random()*s.pairs.length)];Q.w=Math.random()<.5?0:1;Q.res=null;Q.pickd=null;say(Q.p[Q.w])}
      else if(Q.ok>=5&&!done[s.id]){markSound(s.id,true);setTimeout(()=>burstAt($('sCard')),50)}
      renderSound();return}
    if(t.id==='qPlay'){say(q.p[q.w]);return}
    if(t.dataset.qa!=null&&q&&!q.res){q.pickd=+t.dataset.qa;q.res=q.pickd===q.w?'ok':'no';if(q.res==='ok')q.ok++;renderSound();return}
    if(t.id==='sDone'){const on=!done[s.id];markSound(s.id,on);renderSound();if(on)burstAt($('sCard'));return}
    if(t.id==='sMic'){if(listening){dict.stop().catch(()=>{});return}
      let heard='';const sink=x=>{heard+=x};sink.done=reason=>{const h=heard.trim();
        if(!h)SD.res=`<p class="note">${reason==='not_granted'?'The microphone isn\'t allowed for this app.':'Nothing came through. Try again, a little closer to the mic.'}</p>`;
        else{const r=scoreSay(s.phrase,h);SD.res=`<p style="font-size:20px">${r.html}</p><p class="note">Heard: ${esc(h)}</p><p class="${r.pct>=.8?'good':'bad'}">${Math.round(r.pct*100)}% of the words came through${r.pct>=.8?'. Nice.':'. Listen again and repeat.'}</p>`;
          if(r.pct>=.8&&!done[s.id]){markSound(s.id,true);setTimeout(()=>burstAt($('sCard')),50)}}
        if(st.view==='practice'&&st.pv==='sound')renderSound()};
      dictSink=sink;dict.start({language:'es'}).catch(e=>{if(e?.code==='not_granted'||e?.code==='unavailable'){dict=null;dictSink=null;renderSound()}})}
  };
}

/* ---------- plans ---------- */
const PF=[['title','Theme of the day'],...B.map(b=>[b.k,b.full]),['skip','What can be skipped (test-out rule)'],['notes','Extra notes']];
function renderPlans(){
  if(editing)return;
  const ks=Object.keys(plans).sort(),t=todayK();
  if(!ks.length){$('plans').innerHTML=`<div class="empty"><h3>No lesson plans yet</h3><p>Your day-by-day plan for the next ten days will be loaded here, so you can read ahead and change it. You can also add a day yourself.</p></div>`;return}
  $('plans').innerHTML=ks.map(k=>{const p=plans[k],r=logs[k]?.testout,n=tq(k).length;
    return `<article class="glass pad plan${k===t?' hl':''}" id="pl-${esc(k)}"><div class="ph"><div><div class="note">${esc(short(k))}${k===t?' · today':k<t?' · done':''}${n?' · test-out '+(r?num(r.score)+'/'+num(r.total):'ready'):''}</div><h2 style="margin-top:4px">${p.day!=null&&p.day!==''?'Day '+esc(p.day)+': ':''}${esc(p.title||'Untitled')}</h2></div>
    <div class="ctl"><button data-e="${esc(k)}">Edit</button><button class="pri" data-o="${esc(k)}">Open day</button></div></div>
    <dl>${B.map(b=>p[b.k]?`<dt style="--c:var(--k-${b.k})">${b.n} · ${tgt(b.k)} min</dt><dd>${esc(p[b.k])}</dd>`:'').join('')}${p.skip?`<dt>Skip rule</dt><dd>${esc(p.skip)}</dd>`:''}${p.notes?`<dt>Notes</dt><dd>${esc(p.notes)}</dd>`:''}</dl></article>`}).join('');
  const nowEl=document.querySelector('.plan.hl');
  if(nowEl&&st.view==='plan'&&!renderPlans.scrolled){renderPlans.scrolled=1;nowEl.scrollIntoView({block:'start'})}
}
function planForm(k,isNew){
  editing=k||'new';const p=k&&plans[k]||{};
  const html=`<form class="glass pad form" id="pf"><h3>${isNew?'Add a day':'Edit '+esc(short(k))}</h3>
   <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px">
    <div><label for="pfDate">Date</label><input type="date" id="pfDate" required value="${esc(k||st.day)}"></div>
    <div><label for="pfDay">Day number</label><input type="number" id="pfDay" min="1" value="${esc(p.day??'')}"></div></div>
   ${PF.map(([f,l])=>`<div><label for="pf-${f}">${l}</label>${f==='title'?`<input id="pf-${f}" value="${esc(p[f]||'')}">`:`<textarea id="pf-${f}" style="min-height:70px">${esc(p[f]||'')}</textarea>`}</div>`).join('')}
   ${tq(k||'').length?`<p class="note">This day has ${tq(k).length} test-out questions. They're kept when you save.</p>`:''}
   <div class="ctl"><button class="acc" type="submit">Save day</button><button type="button" id="pfCancel">Cancel</button>${isNew?'':'<button type="button" id="pfDel">Delete</button>'}</div></form>`;
  if(isNew){$('planForm').innerHTML=html;$('planForm').scrollIntoView({block:'start'})}else $('pl-'+k).outerHTML=html;
  $('pfCancel').onclick=()=>{editing=null;$('planForm').innerHTML='';renderPlans()};
  if($('pfDel'))$('pfDel').onclick=async()=>{const b=$('pfDel');if(b.dataset.s!=='1'){b.dataset.s='1';b.textContent='Tap again to delete';return}
    delete plans[k];editing=null;renderPlans();renderToday();await remove('plans/'+k);toast('Day deleted')};
  $('pf').onsubmit=async e=>{e.preventDefault();const d=$('pfDate').value;if(!d)return;
    const o={...(k?plans[k]:{}),date:d};const dn=$('pfDay').value;if(dn!=='')o.day=Number(dn);else delete o.day;
    PF.forEach(([f])=>{const v=$('pf-'+f).value.trim();if(v)o[f]=v;else delete o[f]});o.updated=Date.now();
    if(k&&k!==d){delete plans[k];remove('plans/'+k)}
    plans[d]=o;editing=null;$('planForm').innerHTML='';renderPlans();renderToday();await write('plans/'+d,o);toast('Day saved')};
}
$('addPlan').onclick=()=>{if(!editing)planForm(null,true)};
$('plans').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.e&&!editing)planForm(b.dataset.e,false);if(b.dataset.o)go({view:'today',day:b.dataset.o})});

/* ---------- methods ---------- */
function renderMethods(){
  $('split').innerHTML=B.map(b=>`<div style="--c:var(--k-${b.k});flex:${tgt(b.k)||1}">${b.n} · ${tgt(b.k)}′</div>`).join('');
  $('mList').innerHTML=B.map(b=>{const m=M[b.k];return `<article class="glass pad m" style="--c:var(--k-${b.k})"><span class="t">Goal ${tgt(b.k)} minutes</span><h3>${b.full}</h3><p>${m.why}</p>
   <h4>How to do it</h4><ul>${m.how.map(x=>`<li>${x}</li>`).join('')}</ul><h4>Resources</h4><ul>${m.free.map(x=>`<li>${x}</li>`).join('')}</ul></article>`}).join('');
}

/* ---------- progress ---------- */
function renderProgress(){
  const L=levelInfo(),{per,here,h}=totals(),{s,best}=streaks();
  if(!st.lvl)st.lvl=L.cur.l;
  $('pTitle').textContent=L.reached?`${L.reached.l} reached`:`Working on ${L.cur.l}`;
  $('lvsum').innerHTML=L.ls.map(x=>`<div><b style="color:${x.pct>=80?'var(--ok)':'inherit'}">${x.pct}%</b><div class="note">${x.l} · ${x.name}${x.pct>=80?' · reached':''}</div><div class="pbar"><i style="width:${x.pct}%"></i></div></div>`).join('');
  $('lvtabs').innerHTML=L.ls.map(x=>`<button data-lv="${x.l}" aria-pressed="${st.lvl===x.l}">${x.l} skills</button>`).join('')+'<span class="note" style="align-self:center">80% ticked counts as reached.</span>';
  const lv=L.ls.find(x=>x.l===st.lvl)||L.ls[0];
  $('lvlist').innerHTML=lv.items.map(it=>{const s=itemState(it,L.f);
    return s.auto?`<label class="auto"><span class="tick ${s.on?'on':''}">${s.on?'✓':''}</span><span>${esc(it[1])}<small>${esc(s.sub)}</small></span></label>`
    :`<label><input type="checkbox" data-ck="${it[0]}" ${s.on?'checked':''}><span>${esc(it[1])}<small>Tick when you can do this comfortably</small></span></label>`}).join('');
  $('pStats').innerHTML=[[here.toFixed(1),'hours studied here'],[h.toFixed(1),'hours incl. Duolingo'],[s,'day streak'],[best,'best streak'],[Math.round(L.f.words),'words known'],[num((logs[todayK()]||{}).claude),'Claude replies today']]
    .map(([v,l])=>`<div><b>${v}</b><span>${l}</span></div>`).join('');
  const t=parse(todayK()),start=new Date(t);start.setDate(t.getDate()-t.getDay()-7*15);let cells='';
  for(let i=0;i<112;i++){const d=new Date(start);d.setDate(start.getDate()+i);const k=key(d),m=mins(logs[k]);
    cells+=d>t?'<i style="visibility:hidden"></i>':`<i title="${short(k)}: ${m} min" style="${m?`background:color-mix(in srgb,var(--red) ${Math.round(25+75*Math.min(1,m/tgtTot()))}%,transparent)`:''}"></i>`}
  $('heat').innerHTML=cells;
  const mx=Math.max(1,...Object.values(per));
  $('per').innerHTML=B.map(b=>`<div class="r" style="--c:var(--k-${b.k})"><span>${b.n}</span><div class="pbar"><i style="width:${per[b.k]/mx*100}%"></i></div><span>${(per[b.k]/60).toFixed(1)} h</span></div>`).join('');
  $('where').textContent=APP?'Progress in the phone app is saved on this phone.':mode==='db'?'Your progress is saved to your Claude account, so it\'s the same on every device where you open this page.':'Saving on this device only right now.';
}
$('lvtabs').onclick=e=>{const b=e.target.closest('[data-lv]');if(b){st.lvl=b.dataset.lv;snap();renderProgress()}};
$('lvlist').onchange=e=>{const c=e.target.closest('[data-ck]');if(!c)return;setSK({checks:{...(SK.checks||{}),[c.dataset.ck]:c.checked}})};
function fillSettings(){
  const f={stStart:S.startHours,stNew:S.newPerDay??DEF.newPerDay,stAnki:tgt('anki'),stInput:tgt('input'),stGrammar:tgt('grammar'),stImmersion:tgt('immersion'),stTripName:S.tripName,stTrip:S.tripDate,stAuto:String(+S.auto?1:0)};
  for(const[i,v]of Object.entries(f)){const e=$(i);if(document.activeElement!==e)e.value=v??''}
}
$('stSave').onclick=async()=>{
  S={startHours:num($('stStart').value),newPerDay:Math.min(100,num($('stNew').value)),auto:+$('stAuto').value,targets:{anki:num($('stAnki').value),input:num($('stInput').value),grammar:num($('stGrammar').value),immersion:num($('stImmersion').value)},tripName:$('stTripName').value.trim(),tripDate:$('stTrip').value||DEF.tripDate,updated:Date.now()};
  renderAll();await write('meta/settings',S);toast('Settings saved')};

/* ---------- routing ---------- */
const VIEWS=['today','cards','listen','hablar','practice','plan','methods','progress'];
function go(p){Object.assign(st,p);if(p.view&&location.hash!=='#'+p.view)location.hash=p.view;show();renderToday();snap()}
function show(){VIEWS.forEach(v=>$('v-'+v).hidden=v!==st.view);enter($('v-'+st.view));
  document.querySelectorAll('#nav a,#tabbar a,#sheet a').forEach(a=>a.toggleAttribute('aria-current',a.getAttribute('href')==='#'+st.view));
  $('moreBtn').toggleAttribute('aria-current',['plan','methods','progress'].includes(st.view));
  $('sheet').hidden=true;$('moreBtn').setAttribute('aria-expanded','false');
  if(st.view==='plan')renderPlans();if(st.view==='progress'){renderProgress();fillSettings()}
  if(st.view==='cards'){autoOk=false;if(!cur||!shown)nextCard();renderTool()}
  if(st.view==='listen')renderListen();
  if(st.view==='practice')renderPractice();if(st.view==='hablar')renderHablar();scrollTo(0,0)}
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(arrive(h)){snap();show();renderBanner();return}if(VIEWS.includes(h)&&h!==st.view){st.view=h;snap();show()}});
$('moreBtn').onclick=e=>{e.stopPropagation();const s=$('sheet');s.hidden=!s.hidden;$('moreBtn').setAttribute('aria-expanded',String(!s.hidden))};
document.addEventListener('click',e=>{if(!$('sheet').hidden&&!e.target.closest('#sheet,#moreBtn')){$('sheet').hidden=true;$('moreBtn').setAttribute('aria-expanded','false')}});
function renderAll(){renderHead();renderToday();renderPlans();renderMethods();if(st.view==='progress'){renderProgress();fillSettings()}
  if(st.view==='listen')renderListen();
  if(st.view==='cards'&&!cur)nextCard();else renderCounts()}

/* ---------- phone app ⇄ Claude ---------- */
const STORE={logs,plans,srs,cards:mine,writing,watched,media:customMedia,mistakes,chats};
const tOf=v=>v&&typeof v==='object'?(+(v._t||v.updated||v.at||v.last||v.added)||0):0;
const splitP=p=>{const i=p.indexOf('/'),c=p.slice(0,i),k=p.slice(i+1);return[c,c==='srs'?cid(k):k]};
function exportCode(go){const d={};for(const[c,o]of Object.entries(STORE))for(const[k,v]of Object.entries(o))if(v)d[c+'/'+(c==='srs'?sid(k):k)]=v;
  d['meta/settings']=S;d['meta/skills']=SK;return JSON.stringify({avanza:1,at:Date.now(),from:APP?'app':'claude',gone:G,d,...(go?{go}:{})})}
async function importCode(txt){let o=null;try{o=JSON.parse(String(txt||'').trim())}catch(e){}
  if(!o||o.avanza!==1||!o.d||typeof o.d!=='object')return{err:'That isn\'t a progress code. Copy it again and paste the whole thing.'};
  const todo=[];
  for(const[p,v]of Object.entries(o.d)){if(!v||typeof v!=='object'||Array.isArray(v))continue;
    if(p==='meta/settings'){if(tOf(v)>tOf(S)){S=fixS(v);todo.push([p,S])}continue}
    if(p==='meta/skills'){if(tOf(v)>tOf(SK)){SK=fixSK(v);todo.push([p,SK])}continue}
    const[c,k]=splitP(p),obj=STORE[c];if(!obj||!k)continue;const cur=obj[k];
    if(cur?tOf(v)>tOf(cur):!(G[p]>=tOf(v))){if(c==='logs'&&dirty[k])continue;obj[k]=v;todo.push([p,v])}}
  for(const[p,t]of Object.entries(o.gone||{})){if(typeof t!=='number'||!p.includes('/'))continue;const[c,k]=splitP(p),obj=STORE[c];if(!obj)continue;
    if(obj[k]&&t>tOf(obj[k])){delete obj[k];todo.push([p,null])}if(!(G[p]>=t))G[p]=t}
  write('meta/gone',G,true);
  for(let i=0;i<todo.length;i+=25){await Promise.all(todo.slice(i,i+25).map(([p,v])=>v?write(p,v,true):remove(p,true)));if(todo.length>60)$('saved').textContent=`Saving ${Math.min(i+25,todo.length)} of ${todo.length}…`}
  if(todo.length>60)$('saved').textContent='';
  if(o.go?.wText&&typeof o.go.wText==='string'){st.wText=o.go.wText.slice(0,4000);snap()}
  buildNotes();renderAll();if(st.view==='cards'){if(!cur||!shown)nextCard();renderTool()}if(st.view==='listen')renderListen();if(st.view==='hablar')renderHablar();if(st.view==='practice')renderPractice();
  return{n:todo.length,go:o.go}}
function copyCode(go){const c=exportCode(go);try{return navigator.clipboard.writeText(c).then(()=>true,()=>false)}catch(e){return Promise.resolve(false)}}
function syncMsg(r){if(r.err){toast(r.err);return false}toast(r.n?`Brought in ${r.n} update${r.n>1?'s':''}`:'Already up to date');return true}
function handoff(hash,title,sub,go){copyCode(go);
  try{localStorage.setItem('es-away',JSON.stringify({at:Date.now(),t:title}))}catch(e){}
  $('hoT').textContent=title;$('hoS').textContent=sub||'Your progress comes along, so Claude knows your words and level.';$('handoff').hidden=false;
  setTimeout(()=>{location.href=CLAUDE_URL+'#'+hash},700);setTimeout(()=>$('handoff').hidden=true,5000)}
addEventListener('pageshow',()=>{$('handoff').hidden=true;if(APP)renderBanner()});
addEventListener('visibilitychange',()=>{if(!document.hidden){$('handoff').hidden=true;if(APP)renderBanner()}});
function away(){try{const a=JSON.parse(localStorage.getItem('es-away'));if(a&&Date.now()-a.at<36*36e5)return a}catch(e){}return null}
function renderBanner(){const b=$('banner');if(!b)return;
  const pasteBox=ph=>`<div class="bnf" hidden style="flex:1 1 100%"><textarea rows="2" placeholder="${ph}" aria-label="Progress code"></textarea><div class="row" style="margin-top:8px"><button class="acc" data-b="go">Bring it in</button></div></div>`;
  if(APP){const a=away();if(!a&&location.hash!=='#sync'){b.innerHTML='';return}if(b.dataset.on==='1')return;b.dataset.on='1';
    b.innerHTML=`<div class="glass pearl bnr"><p><b>Welcome back.</b> Bring in what you did in Claude: your conversation, new words and mistakes.</p><button class="pri" data-b="paste">Paste from Claude</button><button class="ghost" data-b="x">Not now</button>${pasteBox('Long-press here and paste')}</div>`}
  else if(st.fromApp){if(b.dataset.on==='1')return;b.dataset.on='1';
    b.innerHTML=`<div class="glass pearl bnr"><p><b>From the Avanza app.</b> Paste your progress so Claude knows today's words (optional). When you're done, tap Back to Avanza.</p><button data-b="paste">Paste progress</button><a class="gobtn" data-b="back" href="${APP_URL}#sync" target="_blank" rel="noopener">Back to Avanza</a>${pasteBox('Long-press here and paste the code from the app')}</div>`}
  else{b.innerHTML='';return}
  b.onclick=async e=>{const t=e.target.closest('[data-b]');if(!t)return;const k=t.dataset.b,f=b.querySelector('.bnf'),ta=b.querySelector('textarea');
    const done=()=>{try{localStorage.removeItem('es-away')}catch(e){}b.dataset.on='';b.innerHTML='';if(location.hash==='#sync')history.replaceState(null,'',location.pathname+location.search)};
    if(k==='x'){done();return}
    if(k==='back'){copyCode();toast('Progress copied. In Avanza, tap Paste from Claude.');return}
    if(k==='paste'){if(APP){try{const x=await navigator.clipboard.readText();if(x&&x.trim().startsWith('{"avanza"')){const r=await importCode(x);if(syncMsg(r)&&APP)done();return}}catch(e){}}
      f.hidden=false;ta.focus();return}
    if(k==='go'){const r=await importCode(ta.value);if(syncMsg(r)){if(APP)done();else{f.hidden=true;ta.value='';t.closest('.bnr').querySelector('p').innerHTML='<b>Progress is in.</b> When you\'re done, tap Back to Avanza to take your results to the phone.'}}}};
  b.oninput=e=>{if(e.target.tagName==='TEXTAREA'&&e.target.value.trim().endsWith('}'))b.querySelector('[data-b="go"]').click()}}
function arrive(h){const m=/^app-(hablar|write|free)(?:-([a-z0-9]+))?$/.exec(h||'');if(!m)return false;
  st.fromApp=true;try{sessionStorage.setItem('es-from','1')}catch(e){}
  if(m[1]==='write'){st.view='practice';st.pv='write'}else{st.view='hablar';st.talk=null;st.pick=m[1]==='free'?'free-'+(m[2]||''):m[2]||''}
  try{history.replaceState(null,'','#'+st.view)}catch(e){}return true}
function renderSync(){if(!$('syncWhy'))return;
  if(APP){const h=document.querySelector('#v-hablar .sub');if(h)h.textContent='Talk in Spain Spanish at your level. Conversations open in Claude, then your words and mistakes come back here.'}
  $('syncWhy').innerHTML=APP?'This is the phone app. Hablar and the writing coach open Claude and bring your progress along. To move everything by hand, copy it here and paste it in Avanza in Claude, or the other way round.'
    :`This version runs in Claude. The phone app lives at <a href="${APP_URL}" target="_blank" rel="noopener">${APP_URL.replace('https://','')}</a>: open it in Chrome on your phone and tap Install. To move progress by hand, copy it here and paste it in the other one.`}
$('syCopy').onclick=async()=>{const ok=await copyCode();if(ok)toast('Progress copied');else{$('syForm').hidden=false;$('syIn').value=exportCode();$('syIn').select();$('syNote').textContent='Copy this text, then paste it on the other side.'}};
$('syPaste').onclick=async()=>{if(APP){try{const x=await navigator.clipboard.readText();if(x?.trim().startsWith('{"avanza"')){syncMsg(await importCode(x));return}}catch(e){}}
  $('syForm').hidden=false;$('syIn').value='';$('syIn').focus();$('syNote').textContent=''};
$('syGo').onclick=async()=>{const r=await importCode($('syIn').value);if(syncMsg(r)){$('syIn').value='';$('syForm').hidden=true}};

/* ---------- data ---------- */
const fixS=v=>({...DEF,...v,targets:{...DEF.targets,...(v.targets||{})}});
function loadLocal(){
  Object.entries(local.list('logs')).forEach(([k,v])=>v&&(logs[k]=v));
  Object.entries(local.list('plans')).forEach(([k,v])=>v&&(plans[k]=v));
  Object.entries(local.list('srs')).forEach(([k,v])=>v&&(srs[cid(k)]=v));
  Object.entries(local.list('cards')).forEach(([k,v])=>v&&(mine[k]=v));
  Object.entries(local.list('writing')).forEach(([k,v])=>v&&(writing[k]=v));
  Object.entries(local.list('watched')).forEach(([k,v])=>v&&(watched[k]=v));
  Object.entries(local.list('media')).forEach(([k,v])=>v&&(customMedia[k]=v));
  Object.entries(local.list('mistakes')).forEach(([k,v])=>v&&(mistakes[k]=v));
  Object.entries(local.list('chats')).forEach(([k,v])=>v&&(chats[k]=v));
  G=local.get('meta/gone')||{};const s=local.get('meta/settings');if(s)S=fixS(s);const k=local.get('meta/skills');if(k)SK=fixSK(k);
}
let rq=0;const later=()=>{if(rq)return;rq=requestAnimationFrame(()=>{rq=0;renderAll();if(st.view==='cards')renderTool()})};
function srsOn(){if(srsReady)return;srsReady=true;if(st.view==='cards'){nextCard();renderTool()}renderToday();renderHead()}
function webDict(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return null;
  const fin=[],sta=[];let r=null;
  return{onFinal:f=>fin.push(f),onState:f=>sta.push(f),
    stop(){try{r?.stop()}catch(e){}return Promise.resolve()},
    start(){return new Promise((ok,no)=>{try{r=new SR();r.lang='es-ES';r.interimResults=false;r.continuous=false;r.maxAlternatives=1;
      let err='';r.onstart=()=>{sta.forEach(f=>f({state:'listening'}));ok()};
      r.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++)if(e.results[i].isFinal)fin.forEach(f=>f({text:e.results[i][0].transcript}))};
      r.onerror=e=>{err=e.error;if(e.error==='not-allowed'||e.error==='service-not-allowed'){const x=new Error('Microphone blocked');x.code='not_granted';no(x);toast('Allow the microphone for Avanza to speak')}};
      r.onend=()=>sta.forEach(f=>f({state:'idle',reason:err||'done'}));r.start()}catch(e){no(e)}})}}}
function wireDict(d){dict=d;
  d.onFinal(({text})=>{if(dictSink){dictSink(text);return}const i=$('tIn');if(i)i.value=(i.value+' '+text).trim()});
  d.onState(({state,reason})=>{listening=state!=='idle';const m=$('tMic');if(m){m.classList.toggle('on',listening);m.setAttribute('aria-label',listening?'Stop speaking':'Speak')}const sm=$('sMic');if(sm)sm.textContent=listening?'Stop':'Record yourself';
    if(state==='idle'&&dictSink){const f=dictSink;dictSink=null;f.done?.(reason)}});
  if(st.view==='hablar'&&!st.talk?.busy)renderHablar();if(st.view==='practice'&&st.pv==='sound')renderSound()}
async function connect(){
  if(APP){const d=webDict();if(d)wireDict(d);$('saved').textContent='';srsOn();renderAll();renderBanner();
    if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});return}
  Promise.resolve(window.claude?.use?.('sample')).then(s=>{sample=s||null;if(st.view==='practice')renderPractice();if(st.view==='hablar')renderHablar()}).catch(()=>{});
  Promise.resolve(window.claude?.use?.('dictation')).then(d=>{if(d)wireDict(d)}).catch(()=>{});
  let d=null;try{d=await window.claude?.use?.('db')}catch(e){}
  if(!d){$('saved').textContent='Saving on this device only';srsOn();renderAll();return}
  db=d;mode='db';
  const late=setTimeout(()=>{$('saved').textContent='Your saved data can\'t be reached yet. It may be out of date.';srsOn()},10000);
  const ok=m=>{if(!m.fromCache){clearTimeout(late);if(/reached yet/.test($('saved').textContent))$('saved').textContent=''}};
  const fail=()=>{clearTimeout(late);srsOn();$('saved').textContent='Lost the connection to your saved data. Reload the page later.'};
  const listen=(col,fn,after)=>db.collection(col).onSnapshot(s=>{ok(s.metadata);for(const c of s.docChanges())fn(c.doc.id,c.type==='removed'?null:{...c.doc.data()});after&&after(s);later()},fail);
  listen('logs',(id,v)=>{if(dirty[id])return;if(v)logs[id]=v;else delete logs[id]});
  listen('plans',(id,v)=>{if(v)plans[id]=v;else delete plans[id]});
  listen('srs',(id,v)=>{const k=cid(id);if(cur&&cur.id===k&&shown)return;if(v)srs[k]=v;else delete srs[k]},s=>{if(!s.metadata.fromCache)srsOn()});
  listen('cards',(id,v)=>{if(v)mine[id]=v;else delete mine[id]},()=>buildNotes());
  listen('writing',(id,v)=>{if(v)writing[id]=v;else delete writing[id]},()=>{if(st.view==='practice'&&st.pv==='write')renderWrite()});
  listen('watched',(id,v)=>{if(v)watched[id]=v;else delete watched[id]});
  listen('media',(id,v)=>{if(v)customMedia[id]=v;else delete customMedia[id]});
  listen('chats',(id,v)=>{if(v)chats[id]=v;else delete chats[id]},()=>{if(st.view==='hablar'&&!st.talk)renderHablar()});
  listen('mistakes',(id,v)=>{if(v)mistakes[id]=v;else delete mistakes[id]},()=>{buildNotes();if(st.view==='cards'&&st.tool==='mist')renderTool()});
  db.doc('meta/settings').onSnapshot(s=>{ok(s.metadata);if(s.exists)S=fixS(s.data());later()},fail);
  db.doc('meta/gone').onSnapshot(s=>{if(s.exists)G={...G,...s.data()}},()=>{});
  db.doc('meta/skills').onSnapshot(s=>{ok(s.metadata);if(s.exists)SK=fixSK(s.data());later()},fail);
}

function start(data){
  if(data&&typeof data==='object'){for(const k of['view','pv','wText','wi','talk','tool','lcat','lvl','fromApp','pick'])if(data[k]!=null)st[k]=data[k];if(/^\d{4}-\d{2}-\d{2}$/.test(data.day||''))st.day=data.day}
  if(st.talk)st.talk.busy=false;
  try{if(sessionStorage.getItem('es-from'))st.fromApp=true}catch(e){}
  const h=location.hash.slice(1);if(!arrive(h)&&VIEWS.includes(h))st.view=h;
  loadLocal();renderAll();show();renderBanner();renderSync();connect();
  fetch('deck.json').then(r=>r.json()).then(d=>{deck=Array.isArray(d)?d:[];buildNotes();renderAll();if(st.view==='cards')renderTool()})
    .catch(()=>{$('flash').innerHTML='<div class="glass pearl flash"><p>The deck couldn\'t load. Reload the page to try again.</p></div>'});
  fetch('media.json').then(r=>r.json()).then(d=>{media=Array.isArray(d)?d:[];if(st.view==='listen')renderListen()}).catch(()=>{});
  snap();
}
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
}
