/* Smart Board Academy — app.js */
{
/* ---------- syllabus (NCERT chapter order; topics are main headings) ---------- */
const SUB={
phy:{name:'Physics',c:'var(--phy)',
11:`Units and Measurement|SI units;Significant figures;Errors in measurement;Dimensional analysis
Motion in a Straight Line|Position, velocity and speed;Acceleration;Kinematic equations;Relative velocity
Motion in a Plane|Vectors and resolution;Projectile motion;Uniform circular motion
Laws of Motion|Newton's laws;Momentum and impulse;Friction;Circular motion dynamics
Work, Energy and Power|Work–energy theorem;Potential energy;Conservation of energy;Collisions
System of Particles and Rotational Motion|Centre of mass;Torque and angular momentum;Moment of inertia;Rolling motion
Gravitation|Kepler's laws;Universal law of gravitation;Gravitational potential;Satellites and escape speed
Mechanical Properties of Solids|Stress and strain;Hooke's law;Elastic moduli
Mechanical Properties of Fluids|Pressure and Pascal's law;Bernoulli's principle;Viscosity;Surface tension
Thermal Properties of Matter|Thermal expansion;Calorimetry;Heat transfer
Thermodynamics|First law;Thermodynamic processes;Heat engines and second law
Kinetic Theory|Ideal gas behaviour;Kinetic interpretation of temperature;Equipartition of energy;Mean free path
Oscillations|Simple harmonic motion;Energy in SHM;Simple pendulum and springs
Waves|Transverse and longitudinal waves;Speed of a wave;Standing waves;Beats`,
12:`Electric Charges and Fields|Coulomb's law;Electric field and field lines;Electric dipole;Gauss's law
Electrostatic Potential and Capacitance|Electric potential;Equipotential surfaces;Capacitors;Dielectrics
Current Electricity|Ohm's law and resistivity;Kirchhoff's rules;Cells, EMF and internal resistance;Wheatstone bridge
Moving Charges and Magnetism|Lorentz force;Biot–Savart law;Ampere's law;Moving coil galvanometer
Magnetism and Matter|Bar magnet;Earth's magnetism;Magnetic materials
Electromagnetic Induction|Faraday's law;Lenz's law;Self and mutual inductance;AC generator
Alternating Current|AC circuits;LCR series circuit and resonance;Power factor;Transformers
Electromagnetic Waves|Displacement current;Properties of EM waves;EM spectrum
Ray Optics and Optical Instruments|Reflection and mirrors;Refraction and lenses;Prism and dispersion;Optical instruments
Wave Optics|Huygens principle;Interference and Young's experiment;Diffraction;Polarisation
Dual Nature of Radiation and Matter|Photoelectric effect;Einstein's equation;de Broglie waves
Atoms|Rutherford model;Bohr model;Hydrogen spectrum
Nuclei|Nuclear size and mass;Binding energy;Fission and fusion
Semiconductor Electronics|Intrinsic and extrinsic semiconductors;p-n junction;Diode as a rectifier`},
che:{name:'Chemistry',c:'var(--che)',
11:`Some Basic Concepts of Chemistry|Mole concept;Atomic and molecular masses;Stoichiometry;Concentration terms
Structure of Atom|Subatomic particles;Bohr's model;Quantum numbers;Electronic configuration
Classification of Elements and Periodicity|Modern periodic table;Periodic trends;Ionisation enthalpy and electronegativity
Chemical Bonding and Molecular Structure|Ionic and covalent bonds;VSEPR theory;Hybridisation;Molecular orbital theory
Thermodynamics|First law and enthalpy;Hess's law;Entropy and Gibbs energy
Equilibrium|Law of chemical equilibrium;Le Chatelier's principle;Ionic equilibrium and pH;Buffers and solubility product
Redox Reactions|Oxidation number;Balancing redox reactions;Redox in electrode processes
Organic Chemistry – Some Basic Principles and Techniques|IUPAC nomenclature;Isomerism;Electronic effects;Reaction intermediates
Hydrocarbons|Alkanes;Alkenes;Alkynes;Aromatic hydrocarbons`,
12:`Solutions|Concentration of solutions;Raoult's law;Colligative properties;Van't Hoff factor
Electrochemistry|Galvanic cells;Nernst equation;Conductance;Electrolysis
Chemical Kinetics|Rate of reaction;Order and molecularity;Integrated rate laws;Arrhenius equation
p-Block Elements|Group 15 elements;Group 16 elements;Group 17 elements;Group 18 elements
The d- and f-Block Elements|Properties of transition elements;KMnO4 and K2Cr2O7;Lanthanoids and actinoids
Coordination Compounds|Werner's theory;Nomenclature and isomerism;Valence bond theory;Crystal field theory
Haloalkanes and Haloarenes|Preparation;SN1 and SN2 reactions;Reactions of haloarenes
Alcohols, Phenols and Ethers|Preparation;Acidity of phenols;Reactions of alcohols and ethers
Aldehydes, Ketones and Carboxylic Acids|Nucleophilic addition;Named reactions;Acidity of carboxylic acids
Amines|Classification and preparation;Basicity of amines;Diazonium salts
Biomolecules|Carbohydrates;Proteins;Enzymes and vitamins;Nucleic acids`},
bio:{name:'Biology',c:'var(--bio)',
11:`The Living World|Characteristics of living organisms;Taxonomic categories;Taxonomical aids
Biological Classification|Five kingdom classification;Monera and Protista;Fungi;Viruses, viroids and lichens
Plant Kingdom|Algae;Bryophytes;Pteridophytes;Gymnosperms and angiosperms
Animal Kingdom|Basis of classification;Non-chordates;Chordates
Morphology of Flowering Plants|Root, stem and leaf;Inflorescence and flower;Fruit and seed;Floral formula
Anatomy of Flowering Plants|Tissues;Tissue systems;Dicot and monocot anatomy;Secondary growth
Structural Organisation in Animals|Animal tissues;Frog morphology and anatomy
Cell: The Unit of Life|Cell theory;Prokaryotic cells;Eukaryotic cell organelles
Biomolecules|Proteins, lipids and carbohydrates;Nucleic acids;Enzymes
Cell Cycle and Cell Division|Phases of the cell cycle;Mitosis;Meiosis
Photosynthesis in Higher Plants|Pigments and light reaction;Electron transport;Calvin cycle;C4 pathway and photorespiration
Respiration in Plants|Glycolysis;Fermentation;Krebs cycle;Electron transport system and respiratory quotient
Plant Growth and Development|Growth and differentiation;Plant growth regulators
Breathing and Exchange of Gases|Respiratory organs;Mechanism of breathing;Transport of gases;Disorders
Body Fluids and Circulation|Blood and lymph;Human heart and cardiac cycle;ECG;Circulatory disorders
Excretory Products and their Elimination|Human excretory system;Urine formation;Regulation of kidney function
Locomotion and Movement|Types of movement;Muscle contraction;Skeletal system and joints
Neural Control and Coordination|Neuron and nerve impulse;Central nervous system;Reflex action
Chemical Coordination and Integration|Endocrine glands;Hormones and their actions;Mechanism of hormone action`,
12:`Sexual Reproduction in Flowering Plants|Pre-fertilisation events;Pollination;Double fertilisation;Apomixis and polyembryony
Human Reproduction|Male and female reproductive systems;Gametogenesis;Menstrual cycle;Fertilisation and pregnancy
Reproductive Health|Population control;Contraception;STIs and infertility
Principles of Inheritance and Variation|Mendel's laws;Incomplete dominance and codominance;Linkage and sex determination;Genetic disorders
Molecular Basis of Inheritance|DNA structure and replication;Transcription;Genetic code and translation;Lac operon and human genome
Evolution|Origin of life;Evidence for evolution;Natural selection and Hardy–Weinberg;Human evolution
Human Health and Disease|Common diseases;Immunity;AIDS and cancer;Drugs and alcohol abuse
Microbes in Human Welfare|Household and industrial products;Sewage treatment;Biogas and biocontrol
Biotechnology: Principles and Processes|Restriction enzymes;Cloning vectors;PCR and gel electrophoresis
Biotechnology and its Applications|Applications in agriculture;Applications in medicine;Transgenic animals and ethics
Organisms and Populations|Population attributes;Population growth;Population interactions
Ecosystem|Productivity and decomposition;Energy flow;Ecological pyramids
Biodiversity and Conservation|Patterns of biodiversity;Loss of biodiversity;Conservation strategies`},
mat:{name:'Maths',c:'var(--mat)',
11:`Sets|Types of sets;Venn diagrams;Operations on sets
Relations and Functions|Cartesian product;Relations;Functions and graphs
Trigonometric Functions|Radian measure;Trigonometric identities;Compound angles
Complex Numbers and Quadratic Equations|Algebra of complex numbers;Modulus and argument;Quadratic equations
Linear Inequalities|Inequalities in one variable;Graphical solution
Permutations and Combinations|Fundamental principle of counting;Permutations;Combinations
Binomial Theorem|Binomial expansion;General and middle terms
Sequences and Series|Arithmetic progression;Geometric progression;AM–GM relation
Straight Lines|Slope of a line;Forms of equation of a line;Distance of a point from a line
Conic Sections|Circle;Parabola;Ellipse;Hyperbola
Introduction to Three Dimensional Geometry|Coordinate axes and planes;Distance formula
Limits and Derivatives|Limits;Standard limits;Derivatives from first principles
Statistics|Mean deviation;Variance and standard deviation
Probability|Sample space and events;Axiomatic probability`,
12:`Relations and Functions|Types of relations;Types of functions;Composition and invertible functions
Inverse Trigonometric Functions|Principal values;Properties of inverse functions
Matrices|Types of matrices;Matrix operations;Transpose and symmetric matrices;Inverse of a matrix
Determinants|Properties of determinants;Area of triangle;Adjoint and inverse;Solving linear equations
Continuity and Differentiability|Continuity;Chain rule;Implicit and logarithmic differentiation;Second order derivatives
Application of Derivatives|Rate of change;Increasing and decreasing functions;Maxima and minima
Integrals|Integration by substitution;Integration by parts;Partial fractions;Definite integrals
Application of Integrals|Area under curves;Area between two curves
Differential Equations|Order and degree;Variable separable;Linear differential equations
Vector Algebra|Types of vectors;Dot product;Cross product
Three Dimensional Geometry|Direction cosines;Equation of a line;Shortest distance between lines
Linear Programming|Formulation;Graphical method
Probability|Conditional probability;Bayes' theorem;Random variables and distributions`}};
for(const k in SUB)for(const c of[11,12])SUB[k][c]=SUB[k][c].trim().split('\n').map(l=>{const[ch,t]=l.split('|');return{ch:ch.trim(),t:t.split(';').map(x=>x.trim())}});
const SEC={lectures:{label:'Lectures',verb:'Watch',kind:'lecture video'},tests:{label:'Tests',verb:'Attempt',kind:'topic test'},materials:{label:'Study materials',verb:'Open',kind:'study material'},mindmaps:{label:'Mind maps',verb:'View',kind:'mind map'}};
const ICON={phy:'<circle cx="32" cy="32" r="6" fill="#fff"/><ellipse cx="32" cy="32" rx="28" ry="10" fill="none" stroke="#fff" stroke-width="3"/><ellipse cx="32" cy="32" rx="28" ry="10" transform="rotate(60 32 32)" fill="none" stroke="#fff" stroke-width="3"/><ellipse cx="32" cy="32" rx="28" ry="10" transform="rotate(120 32 32)" fill="none" stroke="#fff" stroke-width="3"/>',
che:'<path d="M24 6h16M28 6v18L12 54a4 4 0 0 0 4 6h32a4 4 0 0 0 4-6L36 24V6" fill="none" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"/><path d="M18 44h28l6 10a4 4 0 0 1-4 6H16a4 4 0 0 1-4-6z" fill="#fff"/>',
bio:'<path d="M20 4c0 18 24 18 24 28S20 42 20 60M44 4c0 18-24 18-24 28s24 10 24 28" fill="none" stroke="#fff" stroke-width="3.5"/><path d="M23 14h18M22 50h20M26 24h12M26 40h12" stroke="#fff" stroke-width="3"/>',
mat:'<path d="M8 56 30 8l4 8M14 32h28M44 22v34M36 40h16" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'};

/* ---------- helpers ---------- */
const $=s=>document.querySelector(s),app=$('#app');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const okUrl=u=>/^https:\/\//i.test(String(u||''));
const rid=()=>Math.random().toString(36).slice(2,8)+Date.now().toString(36).slice(-4);
const fmtT=s=>{s=Math.max(0,Math.floor(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return(h?h+':':'')+String(m).padStart(2,'0')+':'+String(x).padStart(2,'0')};
function toast(m){document.querySelectorAll('.toast').forEach(x=>x.remove());const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),2600)}
async function copy(txt){try{await navigator.clipboard.writeText(txt);toast('Copied')}catch{dialog(`<h2>Copy this</h2><textarea rows="5" readonly>${esc(txt)}</textarea><div class="bar"><button class="pri" data-close>Done</button></div>`)}}
const dlg=$('#dlg');
function dialog(html){dlg.innerHTML=html;dlg.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>dlg.close());if(!dlg.open)dlg.showModal();return dlg}
const BASE=location.href.split('#')[0];// filled with the published page link
const testLink=pid=>(BASE||'(this page link)')+'#t-'+pid;

/* ---------- storage: shared db when available, this browser otherwise ---------- */
let db=null,user=null,uid=null,teacher=false,ready=false,local={};
try{local=JSON.parse(localStorage.getItem('ah_store')||'{}')}catch{}
const saveLocal=()=>{try{localStorage.setItem('ah_store',JSON.stringify(local))}catch{}};
const S={
 async get(p){if(db){const s=await db.doc(p).get();return s.exists?s.data():null}return local[p]??null},
 async set(p,v){if(db)return db.doc(p).set(v);local[p]=v;saveLocal()},
 async del(p){if(db)return db.doc(p).delete();delete local[p];saveLocal()},
 async list(c,f,v){if(db){let q=db.collection(c);if(f)q=q.where(f,'==',v);const s=await q.get();return s.docs.map(d=>({...d.data(),_id:d.id}))}
   const n=c.split('/').length+1;return Object.keys(local).filter(k=>k.startsWith(c+'/')&&k.split('/').length===n).map(k=>({...local[k],_id:k.slice(c.length+1)})).filter(x=>!f||x[f]===v)}};
let LINKS={};
async function loadLinks(){try{const l=await S.list('links');LINKS={};l.forEach(x=>LINKS[x._id]=x)}catch{}if(view.sec&&SEC[view.sec])render()}
function setMode(){$('#mode').textContent=db?(teacher?'Teacher access':'Student access'):'Demo mode · saved in this browser'}
const init=async()=>{
 const timer=setTimeout(async()=>{if(!ready){ready=true;teacher=true;setMode();loadLinks();await loadAccount();render()}},10000);
 try{if(typeof claude!=='undefined'){db=await claude.use('db');user=await claude.use('user')}}catch{db=null}
 if(ready&&!db)return;clearTimeout(timer);
 if(db&&user){try{uid=await user.id();teacher=!!(await user.canEdit())}catch{}}
 if(!db)teacher=true;
 ready=true;setMode();loadLinks();await loadAccount();if(location.hash==='#signin'&&ACC)route();else render();
};

/* ---------- router ---------- */
const view={sec:'lectures',sub:null,cls:null,ch:null};
function route(){const h=location.hash.slice(1)||'home';
 if(h==='home'){if(!X)showEntry(true);return}
 if(h==='signin'){if(X)return;if(ACC){location.hash=HOMEOF[ACC.role]||'lectures';return}showScreen('auth');drawAuth();return}
 showEntry(false);
 if(h.startsWith('t-')){openTest(h.slice(2));return}
 if(h!==view.sec){view.sec=h;view.ch=null}
 document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+view.sec));render()}
addEventListener('hashchange',route);
const hero=$('#hero');
function heroSmall(title,sub,c,extra=''){hero.className='sm';hero.style.setProperty('--c',c||'var(--board)');hero.innerHTML=`<div class="wrap hsm">${extra}<h1>${title}</h1>${sub?`<p>${sub}</p>`:''}</div>`}
function render(){if(X)return;const s=view.sec;
 if(SEC[s])return lib();
 if(s==='practice'){heroSmall('My practice tests',teacher?'Set your own question paper, share the link, publish ranks.':'Open the test link your teacher sends you.');return practice()}
 if(s==='results'){if(ACC&&ACC.role==='parent'){heroSmall("My child's results",'Scores and ranks from every published test.');return parentResults()}heroSmall('My results','Scores, ranks and answer reviews for every test you take.');return myResults()}
 if(s==='payments'){heroSmall('Payments & members','Set your price and UPI ID, approve payments and see who has joined.');return payments()}
 view.sec='lectures';lib()}

/* ---------- library: subject → class → chapter → topic ---------- */
const SICON={lectures:'<path d="M8 5v14l11-7z" fill="currentColor"/>',tests:'<path d="M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',materials:'<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>',mindmaps:'<circle cx="12" cy="12" r="3" fill="currentColor"/><circle cx="4" cy="5" r="2" fill="currentColor"/><circle cx="20" cy="5" r="2" fill="currentColor"/><circle cx="4" cy="19" r="2" fill="currentColor"/><circle cx="20" cy="19" r="2" fill="currentColor"/><path d="M6 6l4 4M18 6l-4 4M6 18l4-4M18 18l-4-4" stroke="currentColor" stroke-width="2"/>'};
const BOARD=`<svg class="boardart" viewBox="0 0 520 340" fill="none" stroke="#f3f1e7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
<rect x="10" y="10" width="500" height="296" rx="14" fill="#06402f" stroke="#8a5a34" stroke-width="12"/>
<rect x="22" y="22" width="476" height="272" rx="6" fill="#084634" stroke="none"/>
<g stroke-width="2.4" opacity=".92"><circle cx="110" cy="100" r="7" fill="#f3f1e7"/><ellipse cx="110" cy="100" rx="52" ry="18"/><ellipse cx="110" cy="100" rx="52" ry="18" transform="rotate(60 110 100)"/><ellipse cx="110" cy="100" rx="52" ry="18" transform="rotate(120 110 100)"/></g>
<g stroke-width="2.4" opacity=".9"><path d="M262 58l26 15v30l-26 15-26-15V73z"/><circle cx="262" cy="88" r="11"/><path d="M288 73l22-12M236 103l-20 12"/></g>
<g stroke="#ffb08f" stroke-width="2.4"><path d="M390 50c0 28 40 28 40 56s-40 28-40 56M430 50c0 28-40 28-40 56s40 28 40 56"/><path d="M396 66h28M394 146h32M402 92h16M402 120h16"/></g>
<g stroke="#9fd0ff" stroke-width="2.4"><path d="M50 236h150M60 236c14-40 28-40 42 0s28 40 42 0 28-40 42 0"/></g>
<g fill="#f3f1e7" stroke="none" font-family="Figtree,sans-serif" font-weight="600"><text x="232" y="170" font-size="22">PV = nRT</text><text x="232" y="214" font-size="22">∫ eˣ dx = eˣ + C</text><text x="232" y="258" font-size="22">E = hν</text><text x="60" y="190" font-size="16" opacity=".75">F = ma</text></g>
<g stroke="#ffe08a" stroke-width="2.2" opacity=".9"><path d="M420 214l30 30M450 214l-30 30"/><circle cx="436" cy="262" r="0"/></g>
<rect x="120" y="306" width="280" height="12" rx="4" fill="#6e4628" stroke="none"/><rect x="150" y="298" width="40" height="9" rx="3" fill="#f3f1e7" stroke="none"/><rect x="200" y="299" width="26" height="8" rx="3" fill="#ffb08f" stroke="none"/>
</svg>`;
function crumbs(){const s=SEC[view.sec],p=[`<a href="#" data-go="0">${s.label}</a>`];
 if(view.sub)p.push(`<span>›</span><a href="#" data-go="1">${SUB[view.sub].name}</a>`);
 if(view.cls)p.push(`<span>›</span><a href="#" data-go="2">Class ${view.cls}</a>`);
 if(view.ch!=null)p.push(`<span>›</span><span>${esc(SUB[view.sub][view.cls][view.ch].ch)}</span>`);
 return`<div class="crumb">${p.join('')}</div>`}
const key=(t)=>`${view.sec}-${view.sub}-${view.cls}-${view.ch}-${t}`;
const done=pre=>Object.keys(LINKS).filter(k=>k.startsWith(pre)&&okUrl(LINKS[k].url)).length;
const nTopics=(sub,cls)=>(cls?[cls]:[11,12]).reduce((a,c)=>a+SUB[sub][c].reduce((x,l)=>x+l.t.length,0),0);
const meter=(a,b)=>`<div class="meter"><i style="width:${b?Math.round(a/b*100):0}%"></i></div>`;
const CHEV='<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
const openCh=new Set();
function lib(){const s=SEC[view.sec],sec=view.sec;view.sub=view.sub||'phy';view.cls=view.cls||11;
 const v=SUB[view.sub],L=v[view.cls],pre=`${sec}-${view.sub}-${view.cls}-`,n=nTopics(view.sub,view.cls),d=done(pre);
 const lessons=Object.values(SUB).reduce((a,x)=>a+x[11].length+x[12].length,0),topics=Object.keys(SUB).reduce((a,k)=>a+nTopics(k),0);
 hero.className='';hero.innerHTML=`<div class="wrap hero"><div><span class="kick"><svg viewBox="0 0 24 24">${SICON[sec]}</svg>${s.label}</span><h1>${s.label} for NEET &amp; JEE</h1>
  <p class="lead">Choose a subject and class, then open any lesson to find the ${s.kind} for each topic.</p>
  <div class="facts"><span><b>4</b>subjects</span><span><b>${lessons}</b>lessons</span><span><b>${topics}</b>topics</span><span><b>${done(sec+'-')}</b>${s.kind}s ready</span></div></div>${BOARD}</div>`;
 let h=`<div class="picker" style="--c:${v.c}"><div class="sp" role="tablist" aria-label="Subject">`+Object.entries(SUB).map(([k,x])=>`<button role="tab" aria-selected="${k===view.sub}" class="${k===view.sub?'on':''}" style="--c:${x.c}" data-sub="${k}"><i><svg viewBox="0 0 64 64">${ICON[k]}</svg></i><span>${x.name}<small>${x[11].length+x[12].length} lessons</small></span></button>`).join('')+
  `</div><div class="cl" role="tablist" aria-label="Class">${[11,12].map(c=>`<button role="tab" aria-selected="${c===view.cls}" class="${c===view.cls?'on':''}" data-cls="${c}">Class ${c}</button>`).join('')}</div></div>`;
 h+=`<div class="sumr" style="--c:${v.c}"><h2>${v.name} · Class ${view.cls}</h2><span class="mute">${L.length} lessons · ${d} of ${n} ${s.kind}s ready</span>${meter(d,n)}<button id="xall">${openCh.size===L.length?'Collapse all':'Expand all'}</button></div>`;
 h+=`<div class="accs" style="--c:${v.c}">`+L.map((l,i)=>{const o=openCh.has(i),k=done(pre+i+'-');
  return`<div class="acc ${o?'open':''}"><button class="ah" data-ch="${i}" aria-expanded="${o}"><span class="no">${i+1}</span><span class="t"><b>${esc(l.ch)}</b><small>${l.t.length} topics · ${k?k+' ready':'coming soon'}</small></span><span class="mini">${meter(k,l.t.length)}</span>${CHEV}</button>`+
  (o?`<div class="ab">`+l.t.map((t,j)=>{const L2=LINKS[pre+i+'-'+j],u=L2&&okUrl(L2.url);return`<div class="tr"><span class="d ${u?'ok':''}">${u?'✓':j+1}</span><div class="t"><b>${esc(t)}${sec==='lectures'&&j===0?'<span class="chip on free">Free</span>':''}</b><span>${u?esc(L2.note||'Ready'):'No link added yet'}</span></div><div class="act">`+
   (u?watchBtn(sec,s,L2,i,j):'')+(teacher?`<button data-edit="${i}-${j}">${u?'Edit':'+ Add link'}</button>`:'')+'</div></div>'}).join('')+'</div>':'')+'</div>'}).join('')+'</div>'+
  (teacher?`<p class="small mute" style="margin:-36px 0 56px">Teachers: open a lesson and use “+ Add link” to paste a YouTube, Google Drive, PDF or test link (https). Students only see the ${s.verb} button.</p>`:'');
 app.innerHTML=h;
 app.querySelectorAll('[data-sub]').forEach(b=>b.onclick=()=>{view.sub=b.dataset.sub;openCh.clear();lib()});
 app.querySelectorAll('[data-cls]').forEach(b=>b.onclick=()=>{view.cls=+b.dataset.cls;openCh.clear();lib()});
 app.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>{const i=+b.dataset.ch;openCh.has(i)?openCh.delete(i):openCh.add(i);lib()});
 $('#xall').onclick=()=>{if(openCh.size===L.length)openCh.clear();else L.forEach((_,i)=>openCh.add(i));lib()};
 app.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>{const[i,j]=b.dataset.edit.split('-').map(Number);view.ch=i;editLink(j)});
 app.querySelectorAll('[data-lock]').forEach(b=>b.onclick=()=>lockClick());
 if(view.focus!=null){const el=app.querySelectorAll('.acc')[view.focus];view.focus=null;if(el)setTimeout(()=>el.scrollIntoView({block:'start',behavior:'smooth'}),60)}}
function editLink(j){const k=key(j),L=LINKS[k]||{},t=SUB[view.sub][view.cls][view.ch].t[j];
 const d=dialog(`<h2>${esc(t)}</h2><p class="mute small">${SEC[view.sec].label} · ${SUB[view.sub].name} Class ${view.cls}</p>
 <label for="lu">Link (must start with https://)</label><input id="lu" value="${esc(L.url||'')}" placeholder="https://youtube.com/…">
 <label for="ln">Short note for students (optional)</label><input id="ln" value="${esc(L.note||'')}" placeholder="45 min · by R. Kumar">
 <div class="bar"><button class="pri" id="ls">Save</button>${L.url?'<button id="ld">Remove</button>':''}<button data-close>Cancel</button></div>`);
 d.querySelector('#ls').onclick=async()=>{const url=d.querySelector('#lu').value.trim();if(!okUrl(url)){toast('Link must start with https://');return}
  const v={url,note:d.querySelector('#ln').value.trim().slice(0,80)};try{await S.set('links/'+k,v);LINKS[k]=v;dlg.close();lib()}catch{toast('Could not save — only teachers can add links')}};
 const del=d.querySelector('#ld');if(del)del.onclick=async()=>{try{await S.del('links/'+k);delete LINKS[k];dlg.close();lib()}catch{toast('Could not remove')}}}

/* ---------- teacher: my practice tests ---------- */
const PAT={NEET:{sec:'Physics, Chemistry, Biology',dur:200,pos:4,neg:1},JEE:{sec:'Physics, Chemistry, Mathematics',dur:180,pos:4,neg:1},Custom:{sec:'General',dur:60,pos:4,neg:1}};
let draft=null;
async function practice(){
 if(!ready){app.innerHTML='<p class="mute" style="margin:40px 0">Loading…</p>';return}
 if(!teacher&&ACC&&ACC.role==='teacher'){app.innerHTML=`<div class="note" style="margin:28px 0"><b>Your teacher account is ready.</b> To create question papers and add lecture links, Smart Board Academy needs to give you editor access. Ask the academy to add your email as an Editor of this site, then reload this page.</div>`;return}
 if(!teacher){app.innerHTML=`<div class="note" style="margin:28px 0">Your teacher will send you a test link. Open it to register and start. Your past scores are under <a href="#results">My results</a>.</div>`;return}
 if(draft)return editor();
 app.innerHTML=`<div class="bar" style="margin:28px 0 18px"><button class="hot" id="np">+ New question paper</button><button id="sp">Load a sample paper</button></div><div id="pl"><p class="mute">Loading papers…</p></div>`;
 $('#np').onclick=()=>{draft={id:rid(),title:'',pattern:'NEET',...PAT.NEET,maxViol:3,qs:[],published:false};editor()};
 $('#sp').onclick=()=>{draft=sample();editor()};
 let ps=[];try{ps=await S.list('papers')}catch{}
 if(db&&uid)ps=ps.filter(p=>p.owner===uid||!p.owner);
 ps.sort((a,b)=>(b.created||0)-(a.created||0));
 $('#pl').innerHTML=ps.length?`<table class="stack"><thead><tr><th>Paper</th><th class="num">Questions</th><th class="num">Time</th><th>Status</th><th></th></tr></thead><tbody>`+
  ps.map(p=>`<tr><td><b>${esc(p.title)}</b><br><span class="small mute">${esc(p.pattern)} · +${esc(p.pos)} / −${esc(p.neg)}</span></td><td class="num">${(p.qs||[]).length}</td><td class="num">${esc(p.dur)} min</td><td>${p.published?'<span class="chip on">Results published</span>':'<span class="chip">Open</span>'}</td><td><div class="bar" style="margin:0"><button data-open="${esc(p._id)}" class="pri">Results</button><button data-link="${esc(p._id)}">Copy link</button><button data-ed="${esc(p._id)}">Edit</button></div></td></tr>`).join('')+'</tbody></table>'
  :'<div class="note">No papers yet. Create one, or load the sample paper to try the exam screen.</div>';
 app.querySelectorAll('[data-link]').forEach(b=>b.onclick=()=>copy(testLink(b.dataset.link)));
 app.querySelectorAll('[data-ed]').forEach(b=>b.onclick=()=>{draft=JSON.parse(JSON.stringify(ps.find(p=>p._id===b.dataset.ed)));editor()});
 app.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>board(ps.find(p=>p._id===b.dataset.open)))}
function sample(){return{id:rid(),title:'Sample NEET mini test',pattern:'NEET',sec:'Physics, Chemistry, Biology',dur:10,pos:4,neg:1,maxViol:3,published:false,qs:[
 {s:0,type:'mcq',q:'The SI unit of electric flux is',o:['N/C','N m²/C','V/m²','C/m²'],a:1},
 {s:0,type:'mcq',q:'A ball is thrown vertically upward at 20 m/s. Taking g = 10 m/s², the maximum height reached is',o:['10 m','20 m','30 m','40 m'],a:1},
 {s:1,type:'mcq',q:'Number of moles in 22 g of CO₂ is',o:['0.25','0.5','1','2'],a:1},
 {s:1,type:'mcq',q:'Hybridisation of each carbon atom in ethyne is',o:['sp','sp²','sp³','sp³d'],a:0},
 {s:2,type:'mcq',q:'Chrysophytes (diatoms and desmids) are placed in kingdom',o:['Monera','Protista','Fungi','Plantae'],a:1},
 {s:2,type:'mcq',q:'The light reaction of photosynthesis takes place in the',o:['Stroma','Thylakoid membranes','Cytoplasm','Mitochondrial matrix'],a:1},
 {s:2,type:'num',q:'How many ATP molecules are used in the Calvin cycle to fix one molecule of CO₂? (enter an integer)',ans:3}]}}
function secs(p){return String(p.sec||'General').split(',').map(x=>x.trim()).filter(Boolean)}
function editor(){const p=draft,ss=secs(p);
 app.innerHTML=`<div class="crumb"><a href="#" id="bk">My practice tests</a><span>›</span><span>${p.title?esc(p.title):'New paper'}</span></div><h1>${p.title?'Edit paper':'New question paper'}</h1>
 <div class="card"><div class="grid2"><div><label for="pt">Paper title</label><input id="pt" value="${esc(p.title)}" placeholder="Weekly NEET test 12"></div>
 <div><label for="pp">Exam pattern</label><select id="pp">${Object.keys(PAT).map(k=>`<option ${k===p.pattern?'selected':''}>${k}</option>`).join('')}</select></div></div>
 <div class="grid3"><div><label for="pd">Duration (minutes)</label><input id="pd" type="number" min="1" value="${esc(p.dur)}"></div><div><label for="ppos">Marks for correct</label><input id="ppos" type="number" value="${esc(p.pos)}"></div><div><label for="pneg">Negative marks for wrong</label><input id="pneg" type="number" min="0" step="0.25" value="${esc(p.neg)}"></div></div>
 <div class="grid2"><div><label for="psec">Sections (comma separated)</label><input id="psec" value="${esc(p.sec)}"></div><div><label for="pv">Auto-submit after how many tab/fullscreen exits</label><input id="pv" type="number" min="1" value="${esc(p.maxViol)}"></div></div></div>
 <h2 style="margin-top:28px">Questions (${p.qs.length})</h2><div id="ql"></div>
 <div class="card" style="margin-top:16px"><h3>Add a question</h3><div class="grid2"><div><label for="qs">Section</label><select id="qs">${ss.map((x,i)=>`<option value="${i}">${esc(x)}</option>`).join('')}</select></div>
 <div><label for="qty">Type</label><select id="qty"><option value="mcq">Multiple choice (single correct)</option><option value="num">Numerical value (no negative marks)</option></select></div></div>
 <label for="qq">Question</label><textarea id="qq" rows="3"></textarea><div id="qo" class="grid2">${['A','B','C','D'].map(l=>`<div><label for="o${l}">Option ${l}</label><input id="o${l}"></div>`).join('')}</div>
 <div class="grid2"><div id="qaw"><label for="qa">Correct option</label><select id="qa"><option value="0">A</option><option value="1">B</option><option value="2">C</option><option value="3">D</option></select></div><div id="qnw" class="hide"><label for="qn">Correct numerical answer</label><input id="qn" type="number" step="any"></div></div>
 <div class="bar"><button class="pri" id="qadd">Add question</button></div></div>
 <details class="card" style="margin-top:16px"><summary><b>Paste many questions at once</b></summary><p class="small mute">One block per question, blank line between blocks. Use <code>Sec: 2</code> for the section number (optional). For numerical questions skip the options and write <code>Ans: 3</code>.</p>
 <textarea id="bulk" rows="8" placeholder="Sec: 1&#10;Q: The SI unit of force is&#10;A) joule&#10;B) newton&#10;C) watt&#10;D) pascal&#10;Ans: B"></textarea><div class="bar"><button id="bimp">Import</button></div></details>
 <div class="bar" style="margin:26px 0 60px"><button class="hot" id="psave">Save paper</button><button id="pcancel">Cancel</button>${p.created?'<button id="pdel">Delete paper</button>':''}</div>`;
 const g=id=>$('#'+id);
 const sync=()=>{p.title=g('pt').value.trim();p.pattern=g('pp').value;p.dur=Math.max(1,+g('pd').value||1);p.pos=+g('ppos').value||0;p.neg=Math.abs(+g('pneg').value||0);p.sec=g('psec').value;p.maxViol=Math.max(1,+g('pv').value||3)};
 g('pp').onchange=()=>{sync();const t=PAT[p.pattern];Object.assign(p,{sec:t.sec,dur:t.dur,pos:t.pos,neg:t.neg});editor()};
 g('psec').onchange=()=>{sync();editor()};
 g('qty').onchange=()=>{const n=g('qty').value==='num';g('qo').classList.toggle('hide',n);g('qaw').classList.toggle('hide',n);g('qnw').classList.toggle('hide',!n)};
 const ql=()=>{g('ql').innerHTML=p.qs.length?'<div class="list">'+p.qs.map((q,i)=>`<div class="row"><span class="n">${i+1}</span><div class="t"><b>${esc(q.q)}</b><span class="small mute">${esc(ss[q.s]||'Section '+(q.s+1))} · ${q.type==='num'?'Numerical · answer '+esc(q.ans):'Answer '+'ABCD'[q.a]+' · '+esc(q.o[q.a])}</span></div><button data-rm="${i}">Remove</button></div>`).join('')+'</div>':'<p class="mute">No questions yet.</p>';
  g('ql').querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{sync();p.qs.splice(+b.dataset.rm,1);editor()})};ql();
 g('qadd').onclick=()=>{sync();const q=g('qq').value.trim();if(!q)return toast('Type the question');const t=g('qty').value;
  if(t==='num'){if(g('qn').value==='')return toast('Enter the numerical answer');p.qs.push({s:+g('qs').value,type:'num',q,ans:+g('qn').value})}
  else{const o=['A','B','C','D'].map(l=>g('o'+l).value.trim());if(o.some(x=>!x))return toast('Fill all four options');p.qs.push({s:+g('qs').value,type:'mcq',q,o,a:+g('qa').value})}
  const sec=g('qs').value,ty=t;editor();g('qs').value=sec;g('qty').value=ty;g('qty').onchange();toast('Question '+p.qs.length+' added')};
 g('bimp').onclick=()=>{sync();let n=0,bad=0;g('bulk').value.split(/\n\s*\n/).forEach(b=>{const L=b.split('\n').map(x=>x.trim()).filter(Boolean);if(!L.length)return;
  let s=0,q='',o=[],ans=null;L.forEach(l=>{let m;if(m=l.match(/^sec(?:tion)?\s*:\s*(\d+)/i))s=Math.max(0,+m[1]-1);else if(m=l.match(/^q\s*[:.)]\s*(.*)/i))q=m[1];else if(m=l.match(/^([a-d])\s*[).:]\s*(.*)/i))o['abcd'.indexOf(m[1].toLowerCase())]=m[2];else if(m=l.match(/^ans(?:wer)?\s*[:.-]\s*(.*)/i))ans=m[1].trim();else if(!q)q=l;else q+='\n'+l});
  if(!q||ans==null){bad++;return}if(o.filter(Boolean).length===4){const a='abcd'.indexOf(ans[0].toLowerCase());if(a<0){bad++;return}p.qs.push({s,type:'mcq',q,o,a})}else if(!isNaN(+ans)){p.qs.push({s,type:'num',q,ans:+ans})}else{bad++;return}n++});
  editor();toast(`Imported ${n}`+(bad?`, skipped ${bad} unreadable`:''))};
 g('bk').onclick=e=>{e.preventDefault();draft=null;practice()};g('pcancel').onclick=()=>{draft=null;practice()};
 g('psave').onclick=async()=>{sync();if(!p.title)return toast('Give the paper a title');if(!p.qs.length)return toast('Add at least one question');
  p.created=p.created||Date.now();if(uid&&!p.owner)p.owner=uid;const{_id,...v}=p;try{await S.set('papers/'+p.id,v);draft=null;toast('Paper saved');board(v)}catch{toast('Could not save — only teachers can save papers')}};
 const pd=g('pdel');if(pd)pd.onclick=()=>{const d=dialog(`<h2>Delete “${esc(p.title)}”?</h2><p>Students will no longer be able to open its link. Submitted attempts stay stored.</p><div class="bar"><button class="hot" id="dy">Delete</button><button data-close>Keep it</button></div>`);
  d.querySelector('#dy').onclick=async()=>{try{await S.del('papers/'+p.id);dlg.close();draft=null;practice()}catch{toast('Could not delete')}}}}

async function board(p){app.innerHTML=`<div class="crumb"><a href="#" id="bk">My practice tests</a><span>›</span><span>${esc(p.title)}</span></div><h1>${esc(p.title)}</h1>
 <div class="note"><b>Test link</b><div style="overflow-wrap:anywhere;margin:6px 0">${esc(testLink(p.id))}</div><div class="bar" style="margin:0"><button class="pri" id="cl">Copy link</button><a class="btn" href="#t-${esc(p.id)}">Try it as a student</a></div></div>
 <div class="bar"><button class="hot" id="pub">${p.published?'Re-publish results':'Publish results with ranks'}</button><button id="cpr">Copy rank list</button><button id="rf">Refresh</button></div><div id="att"><p class="mute">Loading submissions…</p></div>`;
 $('#bk').onclick=e=>{e.preventDefault();practice()};$('#cl').onclick=()=>copy(testLink(p.id));$('#rf').onclick=()=>board(p);
 let at=[];try{at=(await S.list('attempts')).map(x=>x.byPaper&&x.byPaper[p.id]).filter(Boolean)}catch{$('#att').innerHTML='<div class="note">Could not load submissions. Only the paper owner and editors can see them.</div>';return}
 const R=rank(at);
 $('#att').innerHTML=R.length?`<p class="mute">${R.length} submitted · highest ${esc(R[0].score)} / ${esc(R[0].max)}</p><table class="stack"><thead><tr><th class="num">Rank</th><th>Student</th><th>Contact</th><th class="num">Score</th><th class="num">Right / wrong</th><th class="num">Time</th><th>Proctoring</th></tr></thead><tbody>`+
  R.map(a=>`<tr><td class="num"><b>${a.rank}</b></td><td>${esc(a.name)}</td><td class="small">${esc(a.email)}<br>${esc(a.phone)}</td><td class="num"><b>${esc(a.score)}</b> / ${esc(a.max)}</td><td class="num">${esc(a.right)} / ${esc(a.wrong)}</td><td class="num">${fmtT(a.taken)}</td><td class="small">${a.viol?`<span style="color:var(--bad)">${esc(a.viol)} warning(s)</span>`:'Clean'}${a.auto?' · auto-submitted':''}<br>${a.cam?'Camera on':'Camera off'}${a.phoneSeen?` · <span style="color:var(--bad)">phone seen ${esc(a.phoneSeen)}×</span>`:''}</td></tr>`).join('')+'</tbody></table>'
  :'<div class="note">No submissions yet. Share the link above.</div>';
 $('#cpr').onclick=()=>copy(`${p.title} — results\n`+R.map(a=>`${a.rank}. ${a.name} — ${a.score}/${a.max}`).join('\n'));
 $('#pub').onclick=async()=>{if(!R.length)return toast('No submissions yet');
  const list=await Promise.all(R.map(async a=>({uid:a.uid,name:a.name,score:a.score,max:a.max,rank:a.rank,right:a.right,wrong:a.wrong,ph:await sha(String(a.phone||'').replace(/\D/g,'').slice(-10))})));
  try{await S.set('results/'+p.id,{pid:p.id,title:p.title,at:Date.now(),n:list.length,list});const{_id,...v}=p;v.published=true;await S.set('papers/'+p.id,v);p.published=true;toast('Results published to '+list.length+' students');board(p)}catch{toast('Could not publish — teachers only')}}}
function rank(at){const R=at.filter(a=>a.submitted).sort((a,b)=>b.score-a.score||a.taken-b.taken);let r=0,prev=null;R.forEach((a,i)=>{if(a.score!==prev){r=i+1;prev=a.score}a.rank=r});return R}

/* ---------- student: results ---------- */
async function myResults(){if(!ready){app.innerHTML='<p class="mute" style="margin:40px 0">Loading…</p>';return}
 app.innerHTML=`<div id="mr" style="margin:28px 0 56px"><p class="mute">Loading…</p></div>`;
 let mine=[];try{mine=db?await S.list('data/users/'+uid):Object.keys(local).filter(k=>k.startsWith('mine/')).map(k=>local[k])}catch{}
 mine.sort((a,b)=>(b.at||0)-(a.at||0));
 if(!mine.length){$('#mr').innerHTML='<div class="note">No tests taken yet. Open a test link from your teacher to begin.</div>';return}
 const rows=await Promise.all(mine.map(async m=>{let r=null;try{r=await S.get('results/'+m.pid)}catch{}const me=r&&r.list.find(x=>x.uid===m.uid);return{m,r,me}}));
 $('#mr').innerHTML=`<table class="stack"><thead><tr><th>Test</th><th class="num">Score</th><th class="num">Rank</th><th>Status</th><th></th></tr></thead><tbody>`+rows.map(({m,r,me},i)=>`<tr><td><b>${esc(m.title)}</b><br><span class="small mute">${esc(m.name)} · ${new Date(m.at).toLocaleString()}</span></td><td class="num"><b>${esc(m.score)}</b> / ${esc(m.max)}</td><td class="num">${me?`<b>${esc(me.rank)}</b> of ${esc(r.n)}`:'—'}</td><td>${me?'<span class="chip on">Published</span>':'<span class="chip">Waiting for teacher</span>'}</td><td><button data-v="${i}">View</button></td></tr>`).join('')+'</tbody></table>';
 app.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{const x=rows[+b.dataset.v];showResult(x.m,x.r)})}
async function showResult(m,r){let paper=null;try{paper=await S.get('papers/'+m.pid)}catch{}
 const me=r&&r.list.find(x=>x.uid===m.uid),ss=paper?secs(paper):[];
 let h=`<div class="crumb"><a href="#results">My results</a><span>›</span><span>${esc(m.title)}</span></div><h1>${esc(m.title)}</h1>
 <div class="grid2" style="align-items:end"><div><div class="mute">Your score</div><div class="big">${esc(m.score)}<span style="font-size:.4em" class="mute"> / ${esc(m.max)}</span></div></div>
 <div>${me?`<div class="mute">All-participant rank</div><div class="big" style="color:var(--acc)">#${esc(me.rank)}<span style="font-size:.4em" class="mute"> of ${esc(r.n)}</span></div>`:'<div class="note">Rank appears here once your teacher publishes results after everyone finishes.</div>'}</div></div>
 <div class="stats"><div><span class="small mute">Correct</span><b style="color:var(--ok)">${esc(m.right)}</b></div><div><span class="small mute">Wrong</span><b style="color:var(--bad)">${esc(m.wrong)}</b></div><div><span class="small mute">Not attempted</span><b>${esc(m.skip)}</b></div><div><span class="small mute">Time taken</span><b>${fmtT(m.taken)}</b></div></div>`;
 if(m.bySec)h+=`<table><thead><tr><th>Section</th><th class="num">Score</th><th class="num">Right</th><th class="num">Wrong</th></tr></thead><tbody>${m.bySec.map((b,i)=>`<tr><td>${esc(ss[i]||'Section '+(i+1))}</td><td class="num">${esc(b.score)}</td><td class="num">${esc(b.right)}</td><td class="num">${esc(b.wrong)}</td></tr>`).join('')}</tbody></table>`;
 if(me){h+=`<h2 style="margin-top:28px">Leaderboard</h2><table><thead><tr><th class="num">Rank</th><th>Name</th><th class="num">Score</th></tr></thead><tbody>${r.list.slice(0,10).map(x=>`<tr${x.uid===m.uid?' style="font-weight:700"':''}><td class="num">${esc(x.rank)}</td><td>${esc(x.name)}</td><td class="num">${esc(x.score)}</td></tr>`).join('')}</tbody></table>`;
  if(paper&&m.ans)h+=`<h2 style="margin-top:28px">Answer review</h2><div class="list">${paper.qs.map((q,i)=>{const a=m.ans[i],cor=q.type==='num'?String(q.ans):'ABCD'[q.a],you=a==null||a===''?'—':q.type==='num'?String(a):'ABCD'[a],ok=you===cor;
   return`<div class="row"><span class="n" style="color:${you==='—'?'var(--mute)':ok?'var(--ok)':'var(--bad)'}">${i+1}</span><div class="t"><b>${esc(q.q)}</b><span class="small">Your answer <b>${esc(you)}</b> · Correct <b>${esc(cor)}</b>${q.type==='mcq'?' — '+esc(q.o[q.a]):''}</span></div></div>`}).join('')}</div>`}
 app.innerHTML=h+'<div style="height:60px"></div>';scrollTo(0,0)}

/* ---------- test link: register → verify phone → instructions ---------- */
let X=null,cand=null;try{cand=JSON.parse(localStorage.getItem('ah_cand')||'null')}catch{}
async function openTest(pid){if(X)return;document.querySelectorAll('#tabs a').forEach(a=>a.classList.remove('on'));
 if(!ready){app.innerHTML='<p class="mute" style="margin:40px 0">Opening test…</p>';const w=setInterval(()=>{if(ready){clearInterval(w);openTest(pid)}},300);return}
 let p=null;try{p=await S.get('papers/'+pid)}catch{}
 const pf=cand||(ACC?{name:ACC.name,email:ACC.type==='email'?ACC.id:'',phone:ACC.type==='phone'?ACC.id:''}:null);
 if(!p){app.innerHTML='<h1 style="margin-top:40px">Test not found</h1><p class="mute">This link may be wrong or the paper was deleted. Ask your teacher for a fresh link.</p>';return}
 p.id=pid;const ss=secs(p);
 heroSmall(esc(p.title),`${p.qs.length} questions · ${esc(p.dur)} minutes · +${esc(p.pos)} correct, −${esc(p.neg)} wrong · ${ss.map(esc).join(', ')}`);
 app.innerHTML=`<div class="card" style="max-width:560px;margin:28px 0 56px" id="reg"><h2>Register to start</h2>
 <label for="rn">Full name</label><input id="rn" autocomplete="name" value="${esc(pf?.name||'')}"><label for="re">Email</label><input id="re" type="email" autocomplete="email" value="${esc(pf?.email||'')}">
 <label for="rp">Mobile number</label><input id="rp" type="tel" inputmode="numeric" maxlength="10" placeholder="10-digit number" value="${esc(pf?.phone||'')}">
 <div class="bar"><button class="hot" id="rs">Send OTP</button></div><div id="otp"></div></div>`;
 $('#rs').onclick=()=>{const name=$('#rn').value.trim(),email=$('#re').value.trim(),phone=$('#rp').value.replace(/\D/g,'');
  if(name.length<2)return toast('Enter your name');if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))return toast('Enter a valid email');if(!/^[6-9]\d{9}$/.test(phone))return toast('Enter a valid 10-digit mobile number');
  const code=String(Math.floor(100000+Math.random()*900000));
  $('#otp').innerHTML=`<div class="note" style="margin-top:8px"><b>Demo SMS</b> — real SMS needs an SMS provider. Your code is <b style="font-size:20px;letter-spacing:2px">${code}</b></div><label for="rc">Enter the 6-digit OTP sent to ${esc(phone)}</label><input id="rc" inputmode="numeric" maxlength="6"><div class="bar"><button class="pri" id="rv">Verify and continue</button></div>`;
  $('#rv').onclick=async()=>{if($('#rc').value.trim()!==code)return toast('Wrong OTP');cand={name,email,phone,uid:db&&uid?uid:'local-'+phone};try{localStorage.setItem('ah_cand',JSON.stringify(cand))}catch{}updateWho();
   let prev=null;try{prev=db?await S.get('data/users/'+uid+'/'+pid):local['mine/'+pid+'_'+cand.uid]}catch{}
   if(prev&&prev.submitted){toast('You have already taken this test');let r=null;try{r=await S.get('results/'+pid)}catch{}showResult(prev,r);return}
   instructions(p)}};}
function instructions(p){const n=p.qs.length;
 app.innerHTML=`<div class="crumb"><span>Test</span><span>›</span><span>Instructions</span></div><h1>General instructions</h1><div class="card" style="max-width:820px"><ol style="padding-left:20px;margin:0">
 <li>The test has <b>${n} questions</b> and lasts <b>${esc(p.dur)} minutes</b>. The clock at the top right counts down; when it reaches zero your test is submitted automatically.</li>
 <li>Marking: <b>+${esc(p.pos)}</b> for a correct answer, <b>−${esc(p.neg)}</b> for a wrong multiple-choice answer, 0 for unanswered. Numerical questions carry no negative marks.</li>
 <li>The question palette shows each question's status:<div class="legend" style="margin-top:8px;max-width:520px;color-scheme:light"><span><i class="pb s0">1</i>Not visited</span><span><i class="pb s1">2</i>Not answered</span><span><i class="pb s2">3</i>Answered</span><span><i class="pb s3">4</i>Marked for review</span><span><i class="pb s4">5</i>Answered and marked for review (will be evaluated)</span></div></li>
 <li>Click an option, then <b>Save &amp; Next</b> to save it. Moving away without saving does not save your choice.</li>
 <li>You may pass a question. After the last question, the questions you passed or marked come back one by one before you submit.</li>
 <li>The test runs full screen. Leaving full screen, switching tabs or minimising the window is recorded; after <b>${esc(p.maxViol)}</b> such exits the test is submitted automatically.</li>
 <li>Your camera is switched on where the browser allows it, to check for a second phone. If it is blocked, the teacher sees “camera off” on your result.</li></ol>
 <label style="display:flex;gap:10px;align-items:center;font-weight:500;margin-top:18px"><input type="checkbox" id="agree" style="width:22px;height:22px">I have read the instructions and agree to follow them.</label>
 <div class="bar"><button class="hot" id="go" disabled>I am ready to begin</button></div></div>`;
 $('#agree').onchange=e=>$('#go').disabled=!e.target.checked;$('#go').onclick=()=>startExam(p)}

/* ---------- NTA-style exam ---------- */
const ex=$('#exam');
function startExam(p){const n=p.qs.length,K='ah_run_'+p.id+'_'+cand.uid;let saved=null;try{saved=JSON.parse(localStorage.getItem(K))}catch{}
 const order=p.qs.map((q,i)=>i).sort((a,b)=>(p.qs[a].s-p.qs[b].s)||a-b);
 X=saved&&saved.end>Date.now()?{...saved,p,K}:{p,K,order,ans:Array(n).fill(null),st:Array(n).fill(0),pos:0,start:Date.now(),end:Date.now()+p.dur*60000,viol:0,revisit:false,phoneSeen:0};
 X.sel=X.ans[X.order[X.pos]];
 try{document.documentElement.requestFullscreen?.().catch(()=>{})}catch{}
 ex.classList.remove('hide');document.body.style.overflow='hidden';draw();camera();
 X.tick=setInterval(()=>{const r=(X.end-Date.now())/1000;const t=$('#tm');if(t){t.textContent=fmtT(r);t.classList.toggle('low',r<300)}if(r<=0)submit(true)},1000)}
const persist=()=>{try{const{p,tick,stream,det,...s}=X;localStorage.setItem(X.K,JSON.stringify(s))}catch{}};
function draw(){const p=X.p,ss=secs(p),i=X.order[X.pos],q=p.qs[i];if(X.st[i]===0)X.st[i]=1;
 const cnt=k=>X.st.filter(s=>s===k).length;
 ex.innerHTML=`${X.viol?`<div class="warnbar">Warning ${X.viol} of ${esc(p.maxViol)}: leaving the test window is recorded</div>`:''}
 <div class="xtop"><span class="tt">${esc(p.title)}</span><span>Time left</span><span class="timer" id="tm">${fmtT((X.end-Date.now())/1000)}</span></div>
 <div class="xsec">${ss.map((s,k)=>`<button data-sec="${k}" class="${q.s===k?'on':''}">${esc(s)}</button>`).join('')}</div>
 <div class="xmain"><div class="xq">${X.revisit?'<div class="revisit">You reached the end. Now showing the questions you passed or marked.</div>':''}
  <div class="qh"><span>Question ${X.pos+1}</span><small>${q.type==='num'?'Numerical value':'Single correct'} · +${esc(p.pos)} / ${q.type==='num'?'0':'−'+esc(p.neg)}</small></div>
  <div class="qt">${esc(q.q)}</div>
  ${q.type==='num'?`<label for="na" style="color:#333">Your answer</label><input id="na" inputmode="decimal" style="max-width:240px;background:#fff;color:#111" value="${esc(X.sel??'')}">`
   :q.o.map((o,k)=>`<label class="opt ${X.sel===k?'sel':''}"><input type="radio" name="o" value="${k}" ${X.sel===k?'checked':''}><span><b>${'ABCD'[k]}.</b> ${esc(o)}</span></label>`).join('')}
 </div><aside class="xpal"><div class="cand"><video class="cam" id="cam" autoplay muted playsinline></video><div><b>${esc(cand.name)}</b><div style="font-size:13px;color:#555" id="camst">${X.cam?'Camera on':'Camera unavailable'}</div></div></div>
  <div class="legend"><span><i class="pb s0">${cnt(0)}</i>Not visited</span><span><i class="pb s1">${cnt(1)}</i>Not answered</span><span><i class="pb s2">${cnt(2)}</i>Answered</span><span><i class="pb s3">${cnt(3)}</i>Marked</span><span style="grid-column:1/-1"><i class="pb s4">${cnt(4)}</i>Answered &amp; marked for review</span></div>
  <div style="font-weight:700;margin:6px 0 8px;font-size:14px">${esc(ss[q.s]||'')}</div>
  <div class="pg">${X.order.map((qi,k)=>p.qs[qi].s===q.s?`<button class="pb s${X.st[qi]} ${k===X.pos?'cur':''}" data-q="${k}">${k+1}</button>`:'').join('')}</div></aside></div>
 <div class="xbot"><button class="g" id="bsn">Save &amp; Next</button><button class="o" id="bsm">Save &amp; Mark for Review</button><button id="bcl">Clear Response</button><button class="b" id="bmn">Mark for Review &amp; Next</button><button id="bbk">Back</button><button id="bnx">Next</button><button class="sub" id="bsub">Submit</button></div>`;
 if(X.stream){const v=$('#cam');v.srcObject=X.stream}
 ex.querySelectorAll('input[name=o]').forEach(r=>r.onchange=()=>{X.sel=+r.value;ex.querySelectorAll('.opt').forEach((o,k)=>o.classList.toggle('sel',k===X.sel))});
 const na=$('#na');if(na)na.oninput=()=>{const v=na.value.trim();X.sel=v===''||isNaN(+v)?null:v};
 ex.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>go(+b.dataset.q));
 ex.querySelectorAll('[data-sec]').forEach(b=>b.onclick=()=>go(X.order.findIndex(qi=>p.qs[qi].s===+b.dataset.sec)));
 $('#bsn').onclick=()=>{X.ans[i]=X.sel;X.st[i]=X.sel!=null?2:1;next()};
 $('#bsm').onclick=()=>{X.ans[i]=X.sel;X.st[i]=X.sel!=null?4:3;next()};
 $('#bmn').onclick=()=>{X.st[i]=X.ans[i]!=null?4:3;next()};
 $('#bcl').onclick=()=>{X.sel=null;X.ans[i]=null;X.st[i]=1;draw()};
 $('#bbk').onclick=()=>{if(X.pos>0)go(X.pos-1)};$('#bnx').onclick=()=>next();
 $('#bsub').onclick=()=>confirmSubmit();persist()}
function go(k){if(k<0)return;X.pos=k;X.sel=X.ans[X.order[k]];draw();ex.querySelector('.xq')?.scrollTo(0,0)}
function next(){const pend=k=>[0,1,3].includes(X.st[X.order[k]]);
 if(X.pos<X.order.length-1&&!X.revisit)return go(X.pos+1);
 if(X.revisit){for(let k=X.pos+1;k<X.order.length;k++)if(pend(k))return go(k)}
 for(let k=0;k<X.order.length;k++)if(pend(k)&&k!==X.pos){X.revisit=true;return go(k)}
 if(pend(X.pos)&&!X.revisit){X.revisit=true;return go(X.pos)}
 draw();confirmSubmit()}
function confirmSubmit(){const c=k=>X.st.filter(s=>s===k).length;
 const d=dialog(`<h2>Submit the test?</h2><table><tbody><tr><td>Answered</td><td class="num">${c(2)}</td></tr><tr><td>Answered &amp; marked (evaluated)</td><td class="num">${c(4)}</td></tr><tr><td>Marked, not answered</td><td class="num">${c(3)}</td></tr><tr><td>Not answered</td><td class="num">${c(1)}</td></tr><tr><td>Not visited</td><td class="num">${c(0)}</td></tr></tbody></table><p class="mute small">Time left ${fmtT((X.end-Date.now())/1000)}. You cannot change answers after submitting.</p><div class="bar"><button class="hot" id="sy">Yes, submit</button><button data-close>Go back to test</button></div>`);
 d.querySelector('#sy').onclick=()=>{dlg.close();submit(false)}}
function violation(why){if(!X||X.done)return;const now=Date.now();if(X.lastV&&now-X.lastV<1500)return;X.lastV=now;X.viol++;X.vlog=(X.vlog||[]).concat(why);persist();
 if(X.viol>=X.p.maxViol){submit(true);return}draw();
 const d=dialog(`<h2 style="color:var(--bad)">Warning ${X.viol} of ${esc(X.p.maxViol)}</h2><p>${esc(why)} was detected and recorded. At ${esc(X.p.maxViol)} warnings your test is submitted automatically.</p><div class="bar"><button class="hot" id="rfs">Return to the test</button></div>`);
 d.querySelector('#rfs').onclick=()=>{dlg.close();try{document.documentElement.requestFullscreen?.().catch(()=>{})}catch{}}}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&X)violation('Tab switch or minimised window')});
addEventListener('blur',()=>{if(X&&!dlg.open)setTimeout(()=>{if(X&&!document.hasFocus()&&!document.hidden)violation('Leaving the test window')},400)});
document.addEventListener('fullscreenchange',()=>{if(X&&!X.done&&!document.fullscreenElement&&X.fsOn)violation('Exit from full screen');if(document.fullscreenElement)X&&(X.fsOn=true)});
['contextmenu','copy','cut','paste'].forEach(e=>document.addEventListener(e,ev=>{if(X&&!X.done&&!(e==='paste'&&ev.target.id==='na'))ev.preventDefault()}));
addEventListener('keydown',e=>{if(X&&!X.done&&(e.ctrlKey||e.metaKey)&&/^[cvxpsu]$/i.test(e.key))e.preventDefault()});

/* camera + phone detection (works where the browser grants camera access) */
async function camera(){try{X.stream=await navigator.mediaDevices.getUserMedia({video:{width:320,height:240}});X.cam=true;const v=$('#cam');if(v)v.srcObject=X.stream;$('#camst')&&($('#camst').textContent='Camera on');detect()}catch{X.cam=false;const s=$('#camst');if(s)s.textContent='Camera blocked here'}}
function loadScript(src){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.append(s)})}
async function detect(){try{if(!window.cocoSsd){await loadScript('https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.20.0/dist/tf.min.js');await loadScript('https://cdn.jsdelivr.net/npm/@tensorflow-models/coco-ssd@2.2.3/dist/coco-ssd.min.js')}
 const model=await cocoSsd.load();X&&(X.det=setInterval(async()=>{const v=$('#cam');if(!X||!v||v.readyState<2)return;const r=await model.detect(v);
  const ph=r.some(o=>o.class==='cell phone'&&o.score>.55),people=r.filter(o=>o.class==='person'&&o.score>.55).length;
  if(ph){X.phoneSeen=(X.phoneSeen||0)+1;violation('A mobile phone in camera view')}else if(people>1)violation('Another person in camera view');else if(people===0)$('#camst')&&($('#camst').textContent='Face not visible')},4000))}catch{const s=$('#camst');if(s)s.textContent='Camera on (no phone check)'}}

async function submit(auto){if(!X||X.done)return;X.done=true;clearInterval(X.tick);clearInterval(X.det);X.stream?.getTracks().forEach(t=>t.stop());
 const p=X.p,ss=secs(p),bySec=ss.map(()=>({score:0,right:0,wrong:0}));let score=0,right=0,wrong=0,skip=0;
 p.qs.forEach((q,i)=>{const a=X.ans[i],ok=X.st[i]===2||X.st[i]===4,b=bySec[q.s]||bySec[0];
  if(!ok||a==null||a===''){skip++;return}const c=q.type==='num'?Math.abs(+a-q.ans)<1e-6:a===q.a;
  if(c){right++;score+=p.pos;b.right++;b.score+=p.pos}else{wrong++;b.wrong++;if(q.type!=='num'){score-=p.neg;b.score-=p.neg}}});
 const rec={pid:p.id,title:p.title,uid:cand.uid,name:cand.name,email:cand.email,phone:cand.phone,score,max:p.qs.length*p.pos,right,wrong,skip,bySec,ans:X.ans,
  taken:Math.round((Math.min(Date.now(),X.end)-X.start)/1000),viol:X.viol,vlog:X.vlog||[],auto:!!auto,cam:!!X.cam,phoneSeen:X.phoneSeen||0,submitted:true,at:Date.now()};
 let saved=true;try{const cur=(await S.get('attempts/'+cand.uid))||{};await S.set('attempts/'+cand.uid,{uid:cand.uid,byPaper:{...(cur.byPaper||{}),[p.id]:rec}})}catch{saved=false}
 try{if(db)await S.set('data/users/'+uid+'/'+p.id,{...rec,email:'',phone:''});else{local['mine/'+p.id+'_'+cand.uid]=rec;saveLocal()}}catch{}
 try{localStorage.removeItem(X.K)}catch{}
 try{document.fullscreenElement&&document.exitFullscreen()}catch{}
 X=null;ex.classList.add('hide');ex.innerHTML='';document.body.style.overflow='';
 await showResult(rec,null);
 app.insertAdjacentHTML('afterbegin',`<div class="note" style="margin-top:22px">${auto?'<b>Your test was submitted automatically.</b> ':'<b>Test submitted.</b> '}${saved?'Your teacher has your answers. Your rank appears under My results when results are published.':'<span style="color:var(--bad)">Saving to the teacher failed — show this screen to your teacher.</span>'}</div>`)}

/* ---------- entry page ---------- */
const entry=$('#entry'),shell=$('.shell');
function showEntry(on){showScreen(on?'entry':'shell')}
{const ex=$('#explore'),exb=$('#exb');
 exb.onclick=e=>{e.stopPropagation();const o=ex.classList.toggle('open');exb.setAttribute('aria-expanded',o)};
 document.addEventListener('click',e=>{if(!ex.contains(e.target)){ex.classList.remove('open');exb.setAttribute('aria-expanded','false')}if(!e.target.closest('.esearch'))$('#sres').classList.add('hide')});
 ex.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{if(a.dataset.xs){view.sub=a.dataset.xs;openCh.clear()}ex.classList.remove('open')}));
 const IDX=[];for(const k in SUB)for(const c of[11,12])SUB[k][c].forEach((l,i)=>{IDX.push({k,c,i,label:l.ch,where:`${SUB[k].name} · Class ${c} · lesson ${i+1}`});l.t.forEach(t=>IDX.push({k,c,i,label:t,where:`${SUB[k].name} · Class ${c} · ${l.ch}`}))});
 const q=$('#esq'),res=$('#sres');
 q.oninput=()=>{const v=q.value.trim().toLowerCase();if(v.length<2){res.classList.add('hide');return}
  const m=IDX.filter(x=>x.label.toLowerCase().includes(v)).slice(0,8);
  res.innerHTML=m.length?m.map((x,n)=>`<button data-n="${n}"><b>${esc(x.label)}</b><small>${esc(x.where)}</small></button>`).join(''):'<div class="none">No chapter or topic matches that.</div>';
  res.classList.remove('hide');
  res.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const x=m[+b.dataset.n];view.sec='lectures';view.sub=x.k;view.cls=x.c;openCh.clear();openCh.add(x.i);view.focus=x.i;res.classList.add('hide');q.value='';location.hash='lectures'})};
 q.onkeydown=e=>{if(e.key==='Enter'){const b=res.querySelector('[data-n]');if(b)b.click()}if(e.key==='Escape')res.classList.add('hide')};
 entry.querySelectorAll('[data-role]').forEach(b=>b.onclick=()=>{const t=HOMEOF[b.dataset.role];if(ACC)location.hash=HOMEOF[ACC.role];else{AU={next:t};location.hash='signin'}});
 entry.querySelectorAll('[data-login]').forEach(a=>a.addEventListener('click',()=>{if(!ACC)AU=a.dataset.login==='teacher'?{as:'teacher',next:'practice'}:{}}));
 $('#hsub').innerHTML=Object.entries(SUB).map(([k,v])=>`<article class="hsc" style="--c:${v.c}"><div class="top"><b>${v.name}</b><span>${v[11].length} + ${v[12].length} lessons · ${nTopics(k)} topics</span><svg viewBox="0 0 64 64">${ICON[k]}</svg></div><ul>${v[11].slice(0,3).map(l=>`<li>${esc(l.ch)}</li>`).join('')}<li style="list-style:none;margin-left:-16px">and ${v[11].length+v[12].length-3} more</li></ul><div class="bt"><button data-xc="${k}-11">Class 11</button><button data-xc="${k}-12">Class 12</button></div></article>`).join('');
 entry.querySelectorAll('[data-xc]').forEach(b=>b.onclick=()=>{const[k,c]=b.dataset.xc.split('-');view.sub=k;view.cls=+c;openCh.clear();view.sec='lectures';location.hash='lectures'});
 entry.querySelectorAll('.efoot [data-xs]').forEach(a=>a.addEventListener('click',()=>{view.sub=a.dataset.xs;openCh.clear()}));
 {const L=Object.values(SUB).reduce((a,x)=>a+x[11].length+x[12].length,0),T=Object.keys(SUB).reduce((a,k)=>a+nTopics(k),0);
  $('#hnums').innerHTML=[[4,'subjects'],[2,'classes — 11 and 12'],[L,'NCERT lessons'],[T,'topics to learn']].map(([n,l])=>`<div><b>${n}</b><span>${l}</span></div>`).join('')}
}

/* ---------- accounts: sign in, roles, parents, paid lectures ---------- */
const authEl=$('#auth');
function showScreen(n){entry.classList.toggle('hide',n!=='entry');authEl.classList.toggle('hide',n!=='auth');shell.classList.toggle('hide',n!=='shell');if(n!=='shell')scrollTo(0,0)}
let ACC=null,PAID=null,PREQ=null,PAYSET=null,AU={},SESS=null;
try{SESS=JSON.parse(localStorage.getItem('ah_sess')||'null')}catch{}
const ROLES={student:'Student',parent:'Parent',teacher:'Teacher'};
const HOMEOF={student:'lectures',parent:'results',teacher:'practice'};
const RICON={student:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/></svg>',
 parent:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="7" r="3"/><circle cx="17" cy="10" r="2.4"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M14 20c0-2.6 1.4-4.5 3-4.5s4 1.9 4 4.5"/></svg>',
 teacher:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M7 8h6M7 11h4"/></svg>'};
const LOCK='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
function normId(v){v=String(v||'').trim();if(/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v))return{id:v.toLowerCase(),type:'email'};
 const d=v.replace(/\D/g,'');const t=d.length===12&&d.startsWith('91')?d.slice(2):d;return/^[6-9]\d{9}$/.test(t)?{id:t,type:'phone'}:null}
const mask=x=>x.type==='email'?x.id.replace(/^(.{1,2})[^@]*(@.*)$/,'$1•••$2'):'••••••'+x.id.slice(-4);
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
async function sha(t){return hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))}
async function pwHash(pw,salt){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveBits']);
 return hex(await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode(salt),iterations:120000,hash:'SHA-256'},k,256))}
const accUid=id=>db&&uid?uid:'local-'+id;
const otp=()=>String(Math.floor(100000+Math.random()*900000));
const hasPaid=()=>!!(PAID&&PAID.status==='approved');
const pending=()=>!!(PREQ&&(!PAID||PREQ.at>(PAID.at||0)));
async function loadAccount(){ACC=null;PAID=null;PREQ=null;
 try{PAYSET=await S.get('settings/pay')}catch{PAYSET=null}
 if(SESS&&(!db||SESS.uid===uid)){try{ACC=await S.get('accounts/'+SESS.uid)}catch{}}
 if(ACC){try{PAID=await S.get('access/'+ACC.uid)}catch{}try{PREQ=await S.get('payreq/'+ACC.uid)}catch{}}
 updateWho()}
function updateWho(){const n=ACC&&ACC.name;
 $('#whon').textContent=n||'Not signed in';
 $('#whos').textContent=ACC?ROLES[ACC.role]+(ACC.role!=='teacher'?(hasPaid()?' · Full access':' · Free videos'):''):'Sign in to watch lectures';
 $('#whoav').textContent=n?n.trim()[0].toUpperCase():'?';
 $('#logout span').textContent=ACC?'Log out':'Sign in';
 $('#navpay').classList.toggle('hide',!teacher);
 $('#navres').textContent=ACC&&ACC.role==='parent'?"My child's results":'My results'}
$('#logout').onclick=()=>{if(!ACC){AU={next:location.hash.slice(1)};location.hash='signin';return}
 const d=dialog(`<h2>Log out?</h2><p><b>${esc(ACC.name)}</b> will be signed out on this device. Any unfinished test on this device is cleared. Your account, payments and results stay saved.</p><div class="bar"><button class="hot" id="loy">Log out</button><button data-close>Cancel</button></div>`);
 d.querySelector('#loy').onclick=()=>{ACC=PAID=PREQ=SESS=cand=null;try{['ah_sess','ah_cand'].forEach(k=>localStorage.removeItem(k));Object.keys(localStorage).filter(k=>k.startsWith('ah_run_')).forEach(k=>localStorage.removeItem(k))}catch{}
  updateWho();dlg.close();toast('Logged out');location.hash='home'}};

/* sign-in screen */
function authGo(s){AU.step=s;drawAuth()}
function drawAuth(){const c=$('#acard'),s=AU.step||'id',n={id:1,pw:2,otp:2,newpw:3,role:4}[s];
 const bar=`<div class="astep" aria-hidden="true">${[1,2,3,4].map(k=>`<i class="${k<=n?'on':''}"></i>`).join('')}</div>`;
 const back='<button class="alink" id="aback">Use a different email or phone</button>';let h='';
 const T=AU.as==='teacher';
 if(s==='id')h=`${T?'<span class="chip on" style="--c:var(--acc);margin-bottom:8px;display:inline-block">Teacher</span>':''}<h2>${T?'Teacher sign in':'Sign in or create account'}</h2><p class="mute">${T?'New teacher? Use the same steps to create your account.':'Use your email address or mobile number.'}</p><label for="aid">Email or mobile number</label><input id="aid" autocomplete="username" value="${esc(AU.raw||'')}" placeholder="name@gmail.com or 98xxxxxxxx"><div class="aerr" id="aerr"></div><button class="hot afull" id="ago">Continue</button>`;
 if(s==='pw')h=`<h2>Welcome back${AU.acc?', '+esc(AU.acc.name.split(' ')[0]):''}</h2><p class="mute">Signing in as <b>${esc(mask(AU))}</b></p><label for="apw">Password</label><input id="apw" type="password" autocomplete="current-password"><div class="aerr" id="aerr"></div><button class="hot afull" id="ago">Sign in</button><div class="arow"><button class="alink" id="aforgot">Forgot password?</button>${back}</div>`;
 if(s==='otp')h=`<h2>${AU.reset?'Reset your password':'Verify it’s you'}</h2><p class="mute">Enter the 6-digit code sent to <b>${esc(mask(AU))}</b>.</p><div class="note" style="margin:12px 0"><b>Demo code: <span style="font-size:20px;letter-spacing:2px">${AU.code}</span></b><br><span class="small mute">Sending real SMS or email codes needs an SMS or email service on your own website.</span></div><label for="aotp">Code</label><input id="aotp" inputmode="numeric" maxlength="6" autocomplete="one-time-code"><div class="aerr" id="aerr"></div><button class="hot afull" id="ago">Verify</button><div class="arow">${back}</div>`;
 if(s==='newpw')h=`<h2>${AU.reset?'Set a new password':'Create your password'}</h2><p class="mute">For <b>${esc(mask(AU))}</b></p>${AU.reset?'':'<label for="anm">Full name</label><input id="anm" autocomplete="name">'}<label for="apw">Password</label><input id="apw" type="password" autocomplete="new-password" placeholder="At least 8 characters"><label for="apw2">Confirm password</label><input id="apw2" type="password" autocomplete="new-password"><div class="aerr" id="aerr"></div><button class="hot afull" id="ago">${AU.reset?'Save and sign in':'Continue'}</button>`;
 if(s==='role'&&T)h=`<h2>Create your teacher account</h2><p class="mute">You're signing up as a <b>Teacher</b>. You can set question papers for your class once the academy gives you editor access.</p><button class="role" data-r="teacher" style="--rc:var(--acc);border-color:var(--acc)"><span class="ri">${RICON.teacher}</span><span class="t"><b>Teacher</b><small>Set question papers for your class</small></span></button><div class="aerr" id="aerr"></div><button class="hot afull" data-r="teacher" style="margin-top:4px">Create teacher account</button><div class="arow"><button class="alink" id="anot">Not a teacher? Choose another role</button></div>`;
 else if(s==='role')h=`<h2>Who are you?</h2><p class="mute">This decides what you can open on Smart Board.</p>`+[['student','Watch lectures, take tests, see your rank','var(--phy)'],['parent',"Follow your child's scores and ranks",'var(--bio)'],['teacher','Set question papers for your class','var(--acc)']].map(([k,d,col])=>`<button class="role" data-r="${k}" style="--rc:${col}"><span class="ri">${RICON[k]}</span><span class="t"><b>${ROLES[k]}</b><small>${d}</small></span></button>`).join('')+'<div class="aerr" id="aerr"></div>';
 c.innerHTML=bar+h;const err=m=>{$('#aerr').textContent=m},q=id=>c.querySelector('#'+id);
 const first=c.querySelector('input');if(first)setTimeout(()=>first.focus(),30);
 c.querySelectorAll('input').forEach(i=>i.addEventListener('keydown',e=>{if(e.key==='Enter'){const g=q('ago');g&&g.click()}}));
 const ab=q('aback');if(ab)ab.onclick=()=>{AU={next:AU.next,raw:''};authGo('id')};
 const go=q('ago');const busy=f=>async()=>{go.disabled=true;try{await f()}catch(e){err('Something went wrong. Please try again.')}go.disabled=false};
 if(s==='id')go.onclick=busy(async()=>{const x=normId(q('aid').value);if(!x)return err('Enter a valid email address or 10-digit mobile number.');
  Object.assign(AU,x,{raw:q('aid').value.trim()});let a=null;try{a=await S.get('accounts/'+accUid(x.id))}catch{}
  if(a&&a.id!==x.id)return err(`You already have an account as ${mask(a)} on this Claude account. Sign in with that.`);
  if(a){AU.acc=a;authGo('pw')}else{AU.acc=null;AU.reset=false;AU.code=otp();authGo('otp')}});
 if(s==='pw'){go.onclick=busy(async()=>{const h2=await pwHash(q('apw').value,AU.acc.salt);if(h2!==AU.acc.hash)return err('Wrong password. Try again or reset it.');await signIn(AU.acc)});
  q('aforgot').onclick=()=>{AU.reset=true;AU.code=otp();authGo('otp')}}
 if(s==='otp')go.onclick=()=>{if(q('aotp').value.trim()!==AU.code)return err('That code is not right.');authGo('newpw')};
 if(s==='newpw')go.onclick=busy(async()=>{const p1=q('apw').value,p2=q('apw2').value,nm=AU.reset?'':q('anm').value.trim();
  if(!AU.reset&&nm.length<2)return err('Enter your full name.');if(p1.length<8)return err('Use at least 8 characters.');if(p1!==p2)return err('The passwords do not match.');
  if(AU.reset){const salt=rid()+rid(),a={...AU.acc,salt,hash:await pwHash(p1,salt)};try{await S.set('accounts/'+a.uid,a)}catch{return err('Could not save. Please try again.')}toast('Password changed');await signIn(a);return}
  AU.name=nm;AU.pw=p1;authGo('role')});
 const an=q('anot');if(an)an.onclick=()=>{AU.as='';AU.next='';drawAuth()};
 if(s==='role')c.querySelectorAll('[data-r]').forEach(b=>b.onclick=async()=>{const salt=rid()+rid();
  const a={uid:accUid(AU.id),id:AU.id,type:AU.type,name:AU.name,role:b.dataset.r,salt,hash:await pwHash(AU.pw,salt),created:Date.now()};
  try{await S.set('accounts/'+a.uid,a)}catch{return err('Could not create your account. Ask the academy to give you access to this site.')}
  delete AU.pw;toast('Welcome to Smart Board, '+a.name.split(' ')[0]+'!');await signIn(a)})}
async function signIn(a){SESS={uid:a.uid};try{localStorage.setItem('ah_sess',JSON.stringify(SESS))}catch{}
 const next=AU.next;AU={};await loadAccount();location.hash=next&&next!=='signin'&&next!=='home'?next:HOMEOF[ACC.role]||'lectures'}

/* lectures: first video of each lesson free, rest paid */
const canWatch=j=>!!ACC&&(j===0||hasPaid()||(ACC.role==='teacher'&&teacher));
function watchBtn(sec,s,L2,i,j){if(sec!=='lectures'||canWatch(j))return`<a class="btn go" href="${esc(L2.url)}" target="_blank" rel="noopener"><svg width="15" height="15" viewBox="0 0 24 24">${SICON[sec]}</svg>${s.verb}</a>`;
 return`<button class="lockb" data-lock="${i}-${j}">${LOCK}${ACC?'Unlock':'Sign in to watch'}</button>`}
async function lockClick(){if(!ACC){AU={next:view.sec};location.hash='signin';return}
 try{PAID=await S.get('access/'+ACC.uid);PREQ=await S.get('payreq/'+ACC.uid)}catch{}
 if(hasPaid()){toast('Your payment is approved — enjoy every lecture!');updateWho();lib();return}paywall()}
function paywall(){const P=PAYSET||{};
 if(!P.amount||!(P.upi||okUrl(P.link))){dialog(`<h2>Unlock all lectures</h2><p>Online payment isn't set up yet. Please contact Smart Board Academy to get full access.</p><div class="bar">${teacher?'<a class="btn hot" href="#payments" data-close>Set up payments</a>':''}<button class="pri" data-close>OK</button></div>`);return}
 if(pending()){dialog(`<h2>Payment sent — waiting for approval</h2><p>We received your payment details (reference <b>${esc(PREQ.txn)}</b>, ₹${esc(PREQ.amount)}). Every lecture unlocks as soon as the academy approves it.</p><div class="bar"><button class="pri" data-close>OK</button></div>`);return}
 const rej=PAID&&PAID.status==='rejected';
 const upi=`upi://pay?pa=${encodeURIComponent(P.upi||'')}&pn=${encodeURIComponent(P.payee||'Smart Board Academy')}&am=${encodeURIComponent(P.amount)}&cu=INR&tn=${encodeURIComponent('Smart Board lectures')}`;
 const d=dialog(`<h2>Unlock all lectures</h2>${rej?'<div class="note" style="border-color:var(--bad);margin-bottom:10px">Your last payment could not be verified. Please pay again or contact the academy.</div>':''}<p class="mute" style="margin:0">The first video of every lesson is free. Pay once to watch every video.</p>
  <div class="price">₹${esc(P.amount)}</div>${P.what?`<p style="margin:0 0 6px">${esc(P.what)}</p>`:''}
  ${P.upi?`<div class="payg"><div class="qr" id="qr">Loading QR…</div><div><b>Scan with any UPI app</b><span class="small mute">GPay, PhonePe, Paytm, BHIM</span><div class="upid">UPI ID: <b>${esc(P.upi)}</b></div><button id="cupi">Copy UPI ID</button></div></div>`:''}
  ${okUrl(P.link)?`<a class="btn pri" href="${esc(P.link)}" target="_blank" rel="noopener" style="width:100%;margin:4px 0 6px">Pay online</a>`:''}
  <label for="ptx">After paying, enter the UPI transaction / reference number</label><input id="ptx" placeholder="12-digit UTR number" inputmode="numeric">
  <div class="bar"><button class="hot" id="psub">I have paid</button><button data-close>Later</button></div>`);
 if(P.upi){d.querySelector('#cupi').onclick=()=>copy(P.upi);
  loadScript('https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js').then(()=>{const qq=qrcode(0,'M');qq.addData(upi);qq.make();const el=$('#qr');if(el)el.innerHTML=qq.createSvgTag(4,2)}).catch(()=>{const el=$('#qr');if(el)el.textContent='Pay to the UPI ID shown'})}
 d.querySelector('#psub').onclick=async()=>{const txn=d.querySelector('#ptx').value.trim();if(txn.length<6)return toast('Enter the transaction reference number');
  const rec={uid:ACC.uid,name:ACC.name,id:ACC.id,type:ACC.type,txn:txn.slice(0,40),amount:P.amount,at:Date.now()};
  try{await S.set('payreq/'+ACC.uid,rec);PREQ=rec;dlg.close();dialog(`<h2>Thank you!</h2><p>Your payment details were sent. Every lecture unlocks as soon as the academy checks and approves your payment.</p><div class="bar"><button class="pri" data-close>OK</button></div>`)}catch{toast('Could not send. Please try again.')}}}

/* parents */
async function parentResults(){app.innerHTML=`<div class="card" style="margin:28px 0 18px;max-width:620px"><h2>Your child's results</h2><p class="mute">Enter the mobile number your child used to register for tests.</p>
 <div class="bar" style="margin:0"><input id="cph" inputmode="numeric" maxlength="10" placeholder="10-digit mobile number" value="${esc(ACC.child||'')}" style="flex:1 1 200px;width:auto"><button class="hot" id="cgo">Show results</button></div></div><div id="cres" style="margin-bottom:56px"></div>`;
 const run=async()=>{const x=normId($('#cph').value);if(!x||x.type!=='phone')return toast('Enter a valid 10-digit mobile number');
  if(ACC.child!==x.id){ACC={...ACC,child:x.id};try{await S.set('accounts/'+ACC.uid,ACC)}catch{}}
  $('#cres').innerHTML='<p class="mute">Looking up results…</p>';const h=await sha(x.id);let rs=[];try{rs=await S.list('results')}catch{}
  const rows=[];rs.forEach(r=>(r.list||[]).forEach(e=>{if(e.ph===h)rows.push({t:r.title,at:r.at,n:r.n,...e})}));rows.sort((a,b)=>b.at-a.at);
  $('#cres').innerHTML=rows.length?`<p class="mute">${rows.length} published test${rows.length>1?'s':''} for <b>${esc(rows[0].name)}</b></p><table class="stack"><thead><tr><th>Test</th><th class="num">Score</th><th class="num">Rank</th><th class="num">Correct / wrong</th></tr></thead><tbody>${rows.map(r=>`<tr><td><b>${esc(r.t)}</b><br><span class="small mute">${new Date(r.at).toLocaleDateString()}</span></td><td class="num"><b>${esc(r.score)}</b> / ${esc(r.max)}</td><td class="num"><b>${esc(r.rank)}</b> of ${esc(r.n)}</td><td class="num">${esc(r.right)} / ${esc(r.wrong)}</td></tr>`).join('')}</tbody></table>`
   :'<div class="note">No published results for this number yet. Results show here once the teacher publishes them.</div>'};
 $('#cgo').onclick=run;if(ACC.child)run()}

/* owner: payments and members */
async function payments(){if(!teacher){app.innerHTML='<div class="note" style="margin:28px 0">Only the academy owner and editors can manage payments.</div>';return}
 app.innerHTML='<div id="pm" style="margin:28px 0 56px"><p class="mute">Loading…</p></div>';
 let P=null,reqs=[],accs=[],acs=[];try{P=await S.get('settings/pay')}catch{}try{reqs=await S.list('payreq')}catch{}try{accs=await S.list('accounts')}catch{}try{acs=await S.list('access')}catch{}
 P=P||{};const A={};acs.forEach(a=>A[a._id]=a);
 const pend=reqs.filter(r=>!A[r.uid]||r.at>(A[r.uid].at||0)).sort((a,b)=>b.at-a.at);
 const cnt=k=>accs.filter(a=>a.role===k).length,paid=accs.filter(a=>A[a.uid]&&A[a.uid].status==='approved').length;
 $('#pm').innerHTML=`<div class="stats" style="margin-top:0"><div><span class="small mute">Students</span><b>${cnt('student')}</b></div><div><span class="small mute">Parents</span><b>${cnt('parent')}</b></div><div><span class="small mute">Teachers</span><b>${cnt('teacher')}</b></div><div><span class="small mute">Paid members</span><b>${paid}</b></div></div>
 <div class="card"><h2>Payment settings</h2><p class="mute">Students pay you directly by UPI. You check your bank or UPI app, then approve them below.</p>
  <div class="grid2"><div><label for="pupi">Your UPI ID</label><input id="pupi" value="${esc(P.upi||'')}" placeholder="smartboard@okhdfcbank"></div><div><label for="ppay">Name shown to payers</label><input id="ppay" value="${esc(P.payee||'')}" placeholder="Smart Board Academy"></div></div>
  <div class="grid2"><div><label for="pamt">Price for all lectures (₹)</label><input id="pamt" type="number" min="1" value="${esc(P.amount||'')}" placeholder="999"></div><div><label for="plink">Online payment link (optional, https)</label><input id="plink" value="${esc(P.link||'')}" placeholder="https://rzp.io/l/…"></div></div>
  <label for="pwhat">What students get (optional)</label><input id="pwhat" value="${esc(P.what||'')}" placeholder="All Physics, Chemistry, Biology and Maths lectures for one year">
  <div class="bar"><button class="hot" id="psave">Save settings</button></div></div>
 <h2 style="margin-top:30px">Waiting for approval (${pend.length})</h2>${pend.length?`<table class="stack"><thead><tr><th>Student</th><th>Reference</th><th class="num">Amount</th><th>Sent</th><th></th></tr></thead><tbody>${pend.map((r,i)=>`<tr><td><b>${esc(r.name)}</b><br><span class="small mute">${esc(r.id)}</span></td><td>${esc(r.txn)}</td><td class="num">₹${esc(r.amount)}</td><td class="small">${new Date(r.at).toLocaleString()}</td><td><div class="bar" style="margin:0"><button class="hot" data-ap="${i}">Approve</button><button data-rj="${i}">Reject</button></div></td></tr>`).join('')}</tbody></table>`:'<div class="note">No payments waiting. New ones appear here when students tap “I have paid”.</div>'}
 <h2 style="margin-top:30px">Members (${accs.length})</h2>${accs.length?`<table class="stack"><thead><tr><th>Name</th><th>Email / phone</th><th>Role</th><th>Lectures</th><th></th></tr></thead><tbody>${accs.sort((a,b)=>(b.created||0)-(a.created||0)).map((a,i)=>{const ok=A[a.uid]&&A[a.uid].status==='approved';return`<tr><td><b>${esc(a.name)}</b><br><span class="small mute">Joined ${new Date(a.created||0).toLocaleDateString()}</span></td><td>${esc(a.id)}</td><td>${esc(ROLES[a.role]||a.role)}</td><td>${a.role==='teacher'?'—':ok?'<span class="chip on">Full access</span>':'<span class="chip">Free videos</span>'}</td><td>${a.role==='teacher'?'':`<button data-ga="${i}">${ok?'Remove access':'Give access'}</button>`}</td></tr>`}).join('')}</tbody></table>`:'<div class="note">No one has signed up yet.</div>'}
 <p class="small mute" style="margin-top:14px">Teachers who sign up can open their area, but to create papers and add links they need Editor access: open this site's Share menu and invite their email as Editor.</p>`;
 $('#psave').onclick=async()=>{const v={upi:$('#pupi').value.trim(),payee:$('#ppay').value.trim().slice(0,60),amount:Math.round(+$('#pamt').value||0),link:$('#plink').value.trim(),what:$('#pwhat').value.trim().slice(0,160)};
  if(v.upi&&!/^[\w.\-]{2,}@[a-zA-Z][\w]{1,}$/.test(v.upi))return toast('That UPI ID does not look right');if(v.link&&!okUrl(v.link))return toast('The payment link must start with https://');
  if(!v.amount)return toast('Enter the price');if(!v.upi&&!v.link)return toast('Add a UPI ID or a payment link');
  try{await S.set('settings/pay',v);PAYSET=v;toast('Payment settings saved')}catch{toast('Could not save')}};
 const setAcc=async(u,status,extra={})=>{try{await S.set('access/'+u,{status,at:Date.now(),...extra});if(ACC&&ACC.uid===u)PAID={status};toast(status==='approved'?'Access given':'Updated');payments()}catch{toast('Could not update')}};
 app.querySelectorAll('[data-ap]').forEach(b=>b.onclick=()=>{const r=pend[+b.dataset.ap];setAcc(r.uid,'approved',{txn:r.txn,amount:r.amount})});
 app.querySelectorAll('[data-rj]').forEach(b=>b.onclick=()=>{const r=pend[+b.dataset.rj];setAcc(r.uid,'rejected',{txn:r.txn})});
 app.querySelectorAll('[data-ga]').forEach(b=>b.onclick=()=>{const a=accs[+b.dataset.ga],ok=A[a.uid]&&A[a.uid].status==='approved';setAcc(a.uid,ok?'removed':'approved',{by:'manual'})})}

route();init();
}
