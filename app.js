const books=[['ACT','Acts','Hechos'],['ROM','Romans','Romanos'],['1CO','1 Corinthians','1 Corintios'],['2CO','2 Corinthians','2 Corintios'],['GAL','Galatians','Gálatas'],['EPH','Ephesians','Efesios'],['PHP','Philippians','Filipenses'],['COL','Colossians','Colosenses'],['1TH','1 Thessalonians','1 Tesalonicenses'],['2TH','2 Thessalonians','2 Tesalonicenses'],['1TI','1 Timothy','1 Timoteo'],['2TI','2 Timothy','2 Timoteo'],['TIT','Titus','Tito'],['PHM','Philemon','Filemón'],['HEB','Hebrews','Hebreos'],['MAT','Matthew','Mateo'],['LUK','Luke','Lucas'],['JHN','John','Juan']];
const strings={en:{brandSub:'A READING SPACE',eyebrow:'A QUIET PLACE TO READ',title:'Words that <em>resonate.</em>',intro:'A space to read Acts, the letters of Paul, and Hebrews—and listen for the message that carries through them.',library:'THE LIBRARY',book:'BOOK',books:'BOOKS',choose:'Choose a book to begin reading.',note:'Read slowly.<br>There is more to hear.',reading:'NOW READING',chapter:'CHAPTER',footer:'A little space for the words that remain.',prev:'Previous chapter',next:'Next chapter',translation:'World English Bible',theme:'Switch theme',source:'World English Bible · Public domain',echoes:'5 echoes',echoTitle:'Light in the darkness',echoIntro:'These passages echo one another. Open any reference to read it here.',echoGroup:'Echoing passages',go:'Go to verse'},es:{brandSub:'UN ESPACIO DE LECTURA',eyebrow:'UN LUGAR PARA LEER CON CALMA',title:'Palabras que <em>resuenan.</em>',intro:'Un espacio para leer Hechos, las cartas de Pablo y Hebreos, y escuchar el mensaje que las atraviesa.',library:'LA BIBLIOTECA',book:'LIBRO',books:'LIBROS',choose:'Elige un libro para comenzar a leer.',note:'Lee despacio.<br>Hay más por escuchar.',reading:'ESTÁS LEYENDO',chapter:'CAPÍTULO',footer:'Un pequeño espacio para las palabras que permanecen.',prev:'Capítulo anterior',next:'Capítulo siguiente',translation:'Reina-Valera 1909',theme:'Cambiar tema',source:'Reina-Valera 1909 · Dominio público',echoes:'5 ecos',echoTitle:'La luz en la oscuridad',echoIntro:'Estos pasajes resuenan entre sí. Abre cualquier referencia para leerla aquí.',echoGroup:'Pasajes que resuenan',go:'Ir al versículo'}};
const $=s=>document.querySelector(s); const safeGet=k=>{try{return localStorage.getItem(k)}catch{return null}}; const safeSet=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
let lang=safeGet('echoes-language')==='es'?'es':'en',dark=safeGet('echoes-theme')==='dark',book=0,chapter=1,data={},echoData={};
async function load(){try{let [en,es,echoes,gospelEn,gospelEs]=await Promise.all(['eng.json','spa.json','echoes.json','gospel-eng.json','gospel-spa.json'].map(x=>fetch(x).then(r=>{if(!r.ok)throw Error();return r.json()})));data={en:{...en,...gospelEn},es:{...es,...gospelEs}};echoData=echoes;render()}catch{$('#verses').textContent=lang==='en'?'The text could not be loaded. Please refresh the page.':'No se pudo cargar el texto. Actualiza la página.'}}
function render(){const t=strings[lang],b=books[book],chapters=data[lang][b[0]],count=Object.keys(chapters).length;chapter=Math.min(chapter,count);document.documentElement.lang=lang;document.body.classList.toggle('dark',dark);$('#theme').setAttribute('aria-label',t.theme);$('#theme').title=t.theme;$('#theme').textContent=dark?'☼':'◐';for(const x of ['en','es']){$('#'+x).classList.toggle('active',x===lang);$('#'+x).setAttribute('aria-pressed',x===lang)}document.querySelectorAll('[data-i18n]').forEach(el=>el.innerHTML=t[el.dataset.i18n]);$('#book-title').textContent=b[lang==='en'?1:2];$('#translation').textContent=t.translation;$('#chapter-heading').textContent=chapter;$('#position').textContent=chapter+' / '+count;$('#prev').textContent=t.prev;$('#next').textContent=t.next;$('#prev').disabled=(book===0||book>=15)&&chapter===1;$('#next').disabled=(book===14||book>=15)&&chapter===count;$('#source').innerHTML=t.source+' · <a href="'+(lang==='en'?'https://ebible.org/bible/details.php?id=eng-web':'https://ebible.org/spaRV1909/copyright.htm')+'">eBible.org</a>';$('#book').replaceChildren(...books.map((x,i)=>{if(i>=15&&i!==book)return null;let o=document.createElement('option');o.value=i;o.textContent=x[lang==='en'?1:2];o.selected=i===book;return o}).filter(Boolean));$('#chapter').replaceChildren(...Object.keys(chapters).map(n=>{let o=document.createElement('option');o.value=n;o.textContent=n;o.selected=Number(n)===chapter;return o}));$('#verses').replaceChildren(...Object.entries(chapters[chapter]).map(([n,text])=>{let p=document.createElement('div'),v=document.createElement('span'),s=document.createElement('div');p.className='verse';p.id='verse-'+n;v.className='verse-number';v.textContent=n;s.textContent=text;p.append(v,s);const match=refs.find(r=>r.book===b[0]&&r.chapter===chapter&&r.verses.includes(Number(n)));if(match){p.classList.add('echo-highlight');if(Number(n)===match.verses[match.verses.length-1]){let wrap=document.createElement('div');wrap.className='echo-anchor';s.append(makeSimilarity(b[0],chapter,n));wrap.append(p,makeEchoGroup(t,match));return wrap}}s.append(makeSimilarity(b[0],chapter,n));return p}));}

const refs=[
 {id:'COL1',book:'COL',chapter:1,verses:[13],en:'Colossians 1:13',es:'Colosenses 1:13'},
 {id:'JHN1',book:'JHN',chapter:1,verses:[4,5],en:'John 1:4–5',es:'Juan 1:4–5'},
 {id:'JHN8',book:'JHN',chapter:8,verses:[12],en:'John 8:12',es:'Juan 8:12'},
 {id:'JHN12',book:'JHN',chapter:12,verses:[35,36],en:'John 12:35–36',es:'Juan 12:35–36'},
 {id:'MAT4',book:'MAT',chapter:4,verses:[16],en:'Matthew 4:16',es:'Mateo 4:16'},
 {id:'LUK1',book:'LUK',chapter:1,verses:[78,79],en:'Luke 1:78–79',es:'Lucas 1:78–79'}];
function goToPassage(ref){book=books.findIndex(b=>b[0]===ref.book);chapter=ref.chapter;render();document.getElementById('verse-'+ref.verses[0]).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'})}
function makeEchoGroup(t,current){
 const group=document.createElement('details');group.className='echo-group';
 const label=document.createElement('summary');label.className='echo-trigger';label.textContent='✳  '+t.echoes;group.append(label);
 const panel=document.createElement('div');panel.className='echo-panel';
 const title=document.createElement('h4');title.textContent=t.echoTitle;
 const intro=document.createElement('p');intro.className='echo-intro';intro.textContent=t.echoIntro;
 const list=document.createElement('div');list.className='echo-list';list.setAttribute('aria-label',t.echoGroup);
 for(const ref of refs.filter(r=>r.id!==current.id)){const item=document.createElement('details');item.className='echo-item';const heading=document.createElement('summary');heading.textContent=ref[lang];item.append(heading);const content=document.createElement('div');content.className='echo-passage';for(const number of ref.verses){const p=document.createElement('p');p.className='echo-preview-highlight';const n=document.createElement('span');n.className='echo-number';n.textContent=number;p.append(n,document.createTextNode(data[lang][ref.book][ref.chapter][number]));content.append(p)}const go=document.createElement('button');go.type='button';go.className='echo-go';go.textContent=t.go;go.setAttribute('aria-label',t.go+' '+ref[lang]);go.onclick=()=>goToPassage(ref);content.append(go);item.append(content);list.append(item)}
 panel.append(title,intro,list);group.append(panel);return group;
}
const similarityNames = {"GEN": ["Genesis", "Genesis"], "EXO": ["Exodus", "Exodus"], "LEV": ["Leviticus", "Leviticus"], "NUM": ["Numbers", "Numbers"], "DEU": ["Deuteronomy", "Deuteronomy"], "JOS": ["Joshua", "Joshua"], "JDG": ["Judges", "Judges"], "RUT": ["Ruth", "Ruth"], "1SA": ["1 Samuel", "1 Samuel"], "2SA": ["2 Samuel", "2 Samuel"], "1KI": ["1 Kings", "1 Kings"], "2KI": ["2 Kings", "2 Kings"], "1CH": ["1 Chronicles", "1 Chronicles"], "2CH": ["2 Chronicles", "2 Chronicles"], "EZR": ["Ezra", "Ezra"], "NEH": ["Nehemiah", "Nehemiah"], "EST": ["Esther", "Esther"], "JOB": ["Job", "Job"], "PSA": ["Psalms", "Psalms"], "PRO": ["Proverbs", "Proverbs"], "ECC": ["Ecclesiastes", "Ecclesiastes"], "SNG": ["Song of Solomon", "Song of Solomon"], "ISA": ["Isaiah", "Isaiah"], "JER": ["Jeremiah", "Jeremiah"], "LAM": ["Lamentations", "Lamentations"], "EZK": ["Ezekiel", "Ezekiel"], "DAN": ["Daniel", "Daniel"], "HOS": ["Hosea", "Hosea"], "JOL": ["Joel", "Joel"], "AMO": ["Amos", "Amos"], "OBA": ["Obadiah", "Obadiah"], "JON": ["Jonah", "Jonah"], "MIC": ["Micah", "Micah"], "NAM": ["Nahum", "Nahum"], "HAB": ["Habakkuk", "Habakkuk"], "ZEP": ["Zephaniah", "Zephaniah"], "HAG": ["Haggai", "Haggai"], "ZEC": ["Zechariah", "Zechariah"], "MAL": ["Malachi", "Malachi"], "MAT": ["Matthew", "Matthew"], "MRK": ["Mark", "Mark"], "LUK": ["Luke", "Luke"], "JHN": ["John", "John"], "ACT": ["Acts", "Acts"], "ROM": ["Romans", "Romans"], "1CO": ["1 Corinthians", "1 Corinthians"], "2CO": ["2 Corinthians", "2 Corinthians"], "GAL": ["Galatians", "Galatians"], "EPH": ["Ephesians", "Ephesians"], "PHP": ["Philippians", "Philippians"], "COL": ["Colossians", "Colossians"], "1TH": ["1 Thessalonians", "1 Thessalonians"], "2TH": ["2 Thessalonians", "2 Thessalonians"], "1TI": ["1 Timothy", "1 Timothy"], "2TI": ["2 Timothy", "2 Timothy"], "TIT": ["Titus", "Titus"], "PHM": ["Philemon", "Philemon"], "HEB": ["Hebrews", "Hebrews"], "JAS": ["James", "James"], "1PE": ["1 Peter", "1 Peter"], "2PE": ["2 Peter", "2 Peter"], "1JN": ["1 John", "1 John"], "2JN": ["2 John", "2 John"], "3JN": ["3 John", "3 John"], "JUD": ["Jude", "Jude"], "REV": ["Revelation", "Revelation"]};
for (const [code,en,es] of books) similarityNames[code]=[en,es];

const similarityCache = new Map();
function makeSimilarity(bookCode, chapterNumber, verseNumber) {
 const spanish = lang === 'es';
 const details = document.createElement('details');
 details.className = 'ai-matches';
 const summary = document.createElement('summary');
 summary.className = 'ai-match-trigger';
 summary.textContent = spanish ? 'Versículos similares' : 'Similar verses';
 const body = document.createElement('span');
 body.className = 'echo-panel';
 body.setAttribute('aria-live', 'polite');
 details.append(summary, body);
 let loaded = false;
 details.addEventListener('toggle', async () => {
  if (!details.open || loaded) return;
  loaded = true;
  body.textContent = spanish ? 'Cargando…' : 'Loading…';
  const key = bookCode + '-' + chapterNumber;
  try {
   if (!similarityCache.has(key)) {
    similarityCache.set(key, fetch('similarity/' + key + '.json').then(response => {
     if (!response.ok) throw Error('Similarity data unavailable');
     return response.json();
    }).catch(error => {
     similarityCache.delete(key);
     throw error;
    }));
   }
   const rows = ((await similarityCache.get(key))[verseNumber] || []).filter(row => row[4] >= 0.65);
   const note = document.createElement('span');
   note.className = 'echo-intro';
   note.textContent = spanish
    ? 'Similitud por embeddings del texto inglés (mínimo 0,65).'
    : 'Embedding similarity using the World English Bible (minimum 0.65).';
   body.replaceChildren(note);
   if (!rows.length) {
    body.append(spanish ? 'Ningún versículo alcanza el umbral.' : 'No verses meet the cutoff.');
   }
   for (const [code, chapter, verse, text, score] of rows) {
    const names = similarityNames[code];
    const verseText = data[lang]?.[code]?.[chapter]?.[verse];
    const item = document.createElement('details');
    item.className = 'echo-item';
    const reference = document.createElement('summary');
    reference.textContent = (names?.[spanish ? 1 : 0] || code) + ' ' + chapter + ':' + verse + ' · ' + score.toFixed(2);
    const quote = document.createElement('p');
    quote.className = 'echo-passage';
    quote.textContent = verseText || text;
    if (spanish && !verseText) {
     quote.lang = 'en';
     quote.append(' (WEB)');
    }
    item.append(reference, quote);
    body.append(item);
   }
  } catch {
   loaded = false;
   body.textContent = spanish ? 'No se pudieron cargar las coincidencias. Vuelve a abrir esta sección.' : 'Matches could not load. Reopen this section to try again.';
  }
 });
 return details;
}

for(const l of ['en','es'])$('#'+l).onclick=()=>{lang=l;safeSet('echoes-language',l);render()};$('#theme').onclick=()=>{dark=!dark;safeSet('echoes-theme',dark?'dark':'light');render()};function scrollToChapter(){document.querySelector('.chapter-heading').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}$('#book').onchange=e=>{book=Number(e.target.value);chapter=1;render();scrollToChapter()};$('#chapter').onchange=e=>{chapter=Number(e.target.value);render();scrollToChapter()};function move(step){chapter+=step;if(chapter<1){book--;chapter=Object.keys(data[lang][books[book][0]]).length}else if(chapter>Object.keys(data[lang][books[book][0]]).length){book++;chapter=1}render();document.querySelector('.reader').scrollIntoView({behavior:'smooth',block:'start'})}$('#prev').onclick=()=>move(-1);$('#next').onclick=()=>move(1);load();
