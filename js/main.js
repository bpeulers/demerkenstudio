/* De Merkenstudio — sitelogica: routing, pagina's, animaties (gebaseerd op brampeulers.com) */
{
const MAIL='info@demerkenstudio.nl';
const LI='https://www.linkedin.com/in/brampeulers/', DR='https://www.dribbble.com/brampeulers';
const ICO={li:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3.5"/><path d="M8 10.5V16.5M8 7.6v.01M11.5 16.5v-6M11.5 13c0-1.6 1.1-2.6 2.5-2.6s2.3 1 2.3 2.6v3.5"/></svg>',dr:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.25" fill="none" stroke="currentColor" stroke-width="1.6"/><path fill="none" stroke="currentColor" stroke-width="1.6" d="M8.2 3.9c3.4 4.3 5.9 9.6 7.3 15.7M3.3 10.2c5.2.3 10.2-.9 14.5-3.9M5.6 18.4c3.3-4.6 8.6-6.4 15.2-5.1"/></svg>',ph:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.5h2.6l1.5 4-2 1.3a11 11 0 0 0 6.5 6.5l1.3-2 4 1.5v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',ml:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m4 7.5 8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>'};


const DIMS=window.DIMS||{};
const CLINK={'Essent':'essent','Achmea':'achmea','Centraal Beheer':'achmea','Eneco':'eneco','Oxxio':'eneco','Interpolis':'interpolis','de Volksbank':'sns','Univé':'unive','VGZ':'salut'};
const marq=()=>[...CLIENTS,...CLIENTS].map((c,i)=>CLINK[c]?`<a class="mq" href="#case-${CLINK[c]}" data-c="link"${i>=CLIENTS.length?' tabindex="-1" aria-hidden="true"':''}>${c}</a>`:`<span${i>=CLIENTS.length?' aria-hidden="true"':''}>${c}</span>`).join('');
const CLIENTS=['Essent','Achmea','Eneco','Interpolis','Centraal Beheer','Rabobank','ABN AMRO','de Volksbank','Univé','VGZ','Aegon','PGGM','KNVB','UMC Utrecht','Energiedirect','Oxxio','Heijmans','Kempen'];
const ext=u=>u?` href="${u}" target="_blank" rel="noopener"`:'';
const media=(img,ratio,par=true,alt='')=>`<div class="media ${ratio}">${par?'<div class="par">':''}<img src="/media/${img}.webp" alt="${alt}" loading="lazy" decoding="async">${par?'</div>':''}</div>`;
const L=(lines)=>lines.map(l=>`<span class="ln"><span>${l}</span></span>`).join('');
const BUNDLE={
nl:()=>{
const CD=window.CASEDATA||[];
const FEAT=[['essent','Energie-inzicht en betaalprocessen helder gemaakt in de Essent-omgeving: live meterdata, zonnepanelen en uitbetalingen.',['UX design','Prototyping','User research']],
 ['achmea','Eén generieke schademeldflow voor Centraal Beheer, Interpolis en FBTO — op web én in de native apps.',['Multi-brand','Design system','App & web']],
 ['interpolis','Als product designer in het online team van Interpolis: van klantonderzoek tot nieuwe flows in app en web.',['Product design','App & web','User research']],
 ['eneco','App, websites en nieuwe proposities voor Eneco en Oxxio, van multimerk salesflows tot dynamic pricing en de "app van de toekomst".',['App design','Multi-brand','UX-lab']],
 ['sns','Een frisse, toegankelijke website voor SNS, gebouwd op een nieuw en schaalbaar design system.',['Redesign','Design system','Web']],
 ['ockto-ds','Eén centrale Figma-bibliotheek voor alle Ockto-ontwerpen: white-label, iOS, Android en dark mode.',['Design system','Figma','iOS & Android']]];
const CASES=FEAT.map(([slug,short,tags])=>{const c=CD.find(x=>x.slug===slug)||{};return {slug,client:c.client,title:c.title,year:c.period,img:c.thumb,short,tags}}).filter(c=>c.client);
const HOMECASES=CASES.slice(0,5);
const HERO=[['2611-essent-case','essent','Essent — I Use & I Pay'],['2603-achmea-mockup','achmea','Achmea — Multimerk oplossingen'],['2310-tussenstand-dashboard-3','eneco','Eneco — App & web'],['2310-oxxio','eneco','Oxxio — Dynamic pricing app'],['2307-sns-large','sns','SNS — Redesign']];
const PF=[...CD.map(c=>[c.thumb,c.client,c.title,c.cat,'case:'+c.slug]),
 ['2108-dak-macbook','DAK','Mijn omgeving voor hypotheken','portal',''],
 ['2011-mdtsport','MDT Sport','Huisstijl en website','brand web',''],
 ['2402-knab','Knab','App concept','apps',''],
 ['2402-rabobank-intermediair-portal-1','Rabobank','Intermediair portal','portal','']];
const CAT={all:'Alle',apps:'Apps',web:'Websites',portal:'Portalen & dashboards',ds:'Design systems',brand:'Huisstijl'};

/* drie diensten van De Merkenstudio */
/* lijniconen voor de kaarten, in dezelfde stijl als het icoon van de donkere modus */
const ICN={rocket:'<path d="M12 15l-3-3c1-3.5 3.5-6.8 9-8 0 0 .3 5.7-6 11z"/><path d="M9 12H5.5l2-3.5H11M12 15v3.5l3.5-2V13M6.5 17.5c-1 1-1.5 3-1.5 3s2-.5 3-1.5"/>',
 trend:'<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
 compass:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 pentool:'<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5zM2 2l7.6 7.6"/><circle cx="11" cy="11" r="2"/>',
 browser:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M6.5 6.5h.01M9 6.5h.01"/>',
 megaphone:'<path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
 flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
 phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
 briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5M16 4.8a3.5 3.5 0 0 1 0 6.4M18.5 14.8c1.6.8 2.7 2.6 3 5.2"/>',
 sparkles:'<path d="M12 3l1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7-4.7-1.8 4.7-1.8zM19 15l.8 2.2 2.2.8-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.2-6 8-6s7 2 8 6"/>',
 check:'<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.8"/>',
 cursor:'<path d="M4 4l7 17 2.5-7.5L21 11z"/>',
 zap:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
 flask:'<path d="M9 3h6M10 3v6l-5.5 9.5a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 9V3M7 15h10"/>',
 chat:'<path d="M21 12a8 8 0 0 1-11.8 7L4 20.5l1.5-4.6A8 8 0 1 1 21 12z"/>',
 bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
 pen:'<path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4"/>',
 refresh:'<path d="M20 11a8 8 0 0 0-14.5-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5L20 16M20 20v-4h-4"/>',
 file:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/>',
 cube:'<path d="M12 2.5l8.5 4.75v9.5L12 21.5l-8.5-4.75v-9.5zM3.5 7.25L12 12l8.5-4.75M12 12v9.5"/>'};
/* iconen staan uit; zet ICON_ON op true om ze weer te tonen */
const ICON_ON=false;
const ic=k=>ICON_ON&&ICN[k]?`<span class="cic" aria-hidden="true"><svg viewBox="0 0 24 24">${ICN[k]}</svg></span>`:'';

const DOORS=[['Voor ondernemers','Je wilt een nieuw product, dienst of bedrijf in de markt zetten en zoekt iemand die meedenkt én maakt. Van positionering en merk tot website en marketingmiddelen.','ondernemers','Lees meer','briefcase'],
 ['Voor productteams','Je zoekt een senior product designer (UX & UI) in je team, of wilt een idee in een paar weken testen met een werkend AI-prototype.','product','Lees meer','users']];
const SVC=[['Product design (UX & UI)','Apps, websites en mijn omgevingen die aansluiten bij wat gebruikers echt nodig hebben. Van onderzoek en klantreizen tot prototypes, testen en een schaalbaar design system.','product'],
 ['Huisstijl','Een herkenbaar logo en een huisstijl die past bij de identiteit van je merk. Van visitekaartje en brochure tot een complete brand guide.','huisstijl'],
 ['Websites','Snelle, strakke en toegankelijke websites die goed vindbaar zijn in Google. Ontworpen in Figma, gebouwd met Claude.','websites'],
 ['AI-prototyping','In een paar weken van idee naar een werkend prototype in echte code, getest met echte gebruikers. Zo beslis je op basis van feedback in plaats van aannames.','ai']];

const QUOTES=[['Bram is sterk in het vertalen van onze requirements naar mobile designs en heeft een goed oog voor ons product en visie.','Ockto','Opdrachtgever'],
 ['Bram denkt erg goed mee en komt met ideeën. Ook de nazorg is erg goed te noemen. Met andere woorden een aanrader!','Huygens & Groenevelt','Financieel advies'],
 ['Bram luistert goed naar je wensen en komt met een duidelijk plan. Wij zijn zeer tevreden met het resultaat.','E3DV','Opdrachtgever']];

const ARTS=window.ARTICLES.nl;

const closer=(cs)=>`<section class="closer"><p class="label rv">Interesse? Neem gerust contact op</p><a class="big" href="#contact" data-c="link">Contact <em>→</em></a></section>
<footer class="ftr"><p class="fnote">© De Merkenstudio · Hoogland (Amersfoort) · KVK 88593541 · <a href="#voorwaarden">Algemene voorwaarden</a></p><div class="soc"><a${ext(LI)}>${ICO.li}LinkedIn</a><a${ext(DR)}>${ICO.dr}Dribbble</a></div></footer>`;

const card=(c,i)=>`<a class="card rv ${i%2?'d2':''}" href="#case-${c.slug}" data-c="view">${media(c.img,'r45',true,c.client+' — '+c.title)}<div class="meta"><b>${c.client} — ${c.title}</b><span class="mute">${c.year}</span></div><p>${c.short}</p><div class="tags">${c.tags.map(t=>`<span>${t}</span>`).join('')}</div></a>`;

/* pakketkaarten (huisstijl & websites) */
const pkgs=(list,note,icons=[])=>`<div class="svc pkgs">${list.map((p,i)=>`<div class="rv d${i%3+1}">${ic(icons[i])}<span class="label">${p[0]}</span><h3 class="h3">${p[1]}</h3><ul>${p[2].map(x=>`<li>${x}</li>`).join('')}</ul><a class="btn ghost" href="#contact" data-c="link">Neem contact op</a></div>`).join('')}</div>${note?`<p class="mute rv pnote">${note}</p>`:''}`;
/* kop + beeld voor dienstpagina's */
const sph=(lines,lead,img,alt,eb='')=>`<section class="ph sph">${eb?`<p class="label eyb rv">${eb}</p>`:''}<h1 class="h1">${L(lines)}</h1><div class="sgrid"><p class="lead rv d2">${lead}</p><div class="spic rv d2">${media(img,'r45 pf',true,alt)}</div></div></section>`;
const sphw=(lines,lead,img,alt,r='r169',eb='')=>`<section class="ph sphw">${eb?`<p class="label eyb rv">${eb}</p>`:''}<h1 class="h1">${L(lines)}</h1><p class="lead rv d2">${lead}</p></section><section class="wide rv">${media(img,r+' pf',true,alt)}</section>`;
const gal=(big,pair,alt,r2='r43')=>`<section class="gal"><div class="rv">${media(big,'r169 pf',true,alt)}</div><div class="gal2">${pair.map((k,i)=>`<div class="rv d${i+1}">${media(k,r2+' pf',true,alt)}</div>`).join('')}</div></section>`;
const caseRow=(slugs)=>`<div class="slider wsl rv"><div class="strack" tabindex="0" aria-label="Cases">${slugs.map(s=>CASES.find(c=>c.slug===s)).filter(Boolean).map((c,i)=>card(c,i).replace('class="card rv','class="card wcard')).join('')}</div><div class="snav"><span class="label"><b class="sn">1</b> / ${slugs.length}</span><button class="sp" aria-label="Vorige case">←</button><button class="sx" aria-label="Volgende case">→</button></div></div>`;

const V={
home:()=>`
<section class="hero">
  <h1 class="h1 split-in">${L(['Hi, ik ben Bram.','Ik ontwerp digitale','producten en <span class="grad">merken</span>.'])}</h1>
  <div class="facts">
    <p class="avail rv"><i aria-hidden="true"></i>Designer en creatief strateeg</p>
    <div class="rv d1"><span class="label">Voor ondernemers</span>Meedenken, merk, website en marketing: van idee tot in de markt</div>
    <div class="rv d2"><span class="label">Voor productteams</span>Senior product designer (UX & UI) en AI-prototyping</div>
        <div class="rv d4"><span class="label">Werkwijze</span>Ik denk mee, maak het en ontwikkel het door, met AI als creatieve assistent</div>
    <a class="go rv d4" href="#portfolio" data-c="link"><i>↘</i>Bekijk mijn portfolio</a>
  </div>
  <div class="pic rv d2">${media('2612-bram-portret-home-bw5','r45 pf',true,'Portret van Bram Peulers, De Merkenstudio').replace('loading="lazy"','loading="eager" fetchpriority="high"')}</div>
</section>
<section class="marq" aria-label="Opdrachtgevers"><div class="tr">${marq()}</div></section>
<section class="sec">
  <h2 class="h2 center" style="margin-bottom:clamp(40px,5vw,72px)">${L(['Waar kan ik je mee helpen?'])}</h2>
  <div class="svc svc2 doors">${DOORS.map((d,i)=>`<a class="rv d${i+1}" href="#${d[2]}" data-c="link">${ic(d[4])}<span class="label">0${i+1}</span><h3 class="h3">${d[0]}</h3><p>${d[1]}</p><span class="btn ghost dbtn">${d[3]} <em>→</em></span></a>`).join('')}</div>
  <div class="cta rv"><p class="h3" style="margin:0">Ik werk met AI als mijn <span class="grad">creatieve assistent</span>. Zo zie je sneller resultaat en meer opties.</p><a class="btn ghost" href="#werkwijze" data-c="link">Zo werk ik</a></div>
</section>
<section class="grow"><div class="media ok gcar" id="grow" aria-roledescription="carrousel" aria-label="Uitgelicht werk"><div class="gstack">${HERO.map((h,i)=>`<a class="gs${i?'':' on'}" href="#case-${h[1]}" tabindex="${i?-1:0}" data-c="view"><img src="/media/${h[0]}.webp" alt="${h[2]}" ${i?'loading="lazy"':'fetchpriority="high"'} decoding="async"></a>`).join('')}</div>
<div class="gbar"><span class="gcap" id="gcap">${HERO[0][2]}</span></div></div><div class="snav gnav"><span class="label"><b class="sn" id="gn">1</b> / ${HERO.length}</span><button class="sp" id="gp" aria-label="Vorig project">←</button><button class="sx" id="gx" aria-label="Volgend project">→</button></div></section>
<section class="sec">
  <div class="head"><h2 class="h2">${L(['De laatste projecten'])}</h2><a class="ulink rv" href="#portfolio">Alle projecten →</a></div>
  ${caseRow(HOMECASES.map(c=>c.slug))}
</section>

<section class="sec"><div class="split hab">
  <div class="rv">${media('2611-bram-peulers-brug','r43 pf',true,'Bram Peulers, het gezicht achter De Merkenstudio')}</div>
  <div class="prose rv d1"><span class="label">Over mij</span><h2 class="h2" style="margin:14px 0 24px">${L(['Het gezicht achter','De <span class="grad">Merkenstudio</span>.'])}</h2>
  <p>Dat ben ik, Bram Peulers. Ik heb 15 jaar ervaring als designer. Ik help ondernemers hun ideeën in de markt te zetten, van merk tot website, en werk als senior product designer (UX & UI) voor productteams bij organisaties als Essent en Achmea.</p>
  <a class="go" href="#about" data-c="link"><i>↘</i>Meer over mij</a></div>
</div></section>
<section class="sec">
  <h2 class="h2" style="margin-bottom:56px">${L(['Wat klanten zeggen'])}</h2>
  <div class="quote rv"><p class="qt serif" id="qt"></p><div><div class="qa" id="qa"></div><div class="qnav"><button id="qp" aria-label="Vorige">←</button><button id="qn" aria-label="Volgende">→</button></div><div class="qdots" id="qd">${QUOTES.map(()=>'<i></i>').join('')}</div></div></div>
</section>
${closer()}`,

portfolio:()=>{const cnt=k=>k==='all'?PF.length:PF.filter(p=>p[3].split(' ').includes(k)).length;return `
<section class="ph"><h1 class="h1">${L(['Projecten waar','ik <span class="grad">trots</span> op ben.'])}</h1>
<p class="lead rv d2">Apps, websites, mijn omgevingen, design systems en huisstijlen voor onder meer Essent, Achmea, Interpolis, Eneco, SNS, ASN Bank, Triodos en VGZ. Klik op een project voor de volledige case.</p></section>
<section class="sec" style="padding-top:0">
 <div class="filters rv" role="tablist">${Object.keys(CAT).map(k=>`<button data-f="${k}" class="${k==='all'?'on':''}">${CAT[k]}<sup>${cnt(k)}</sup></button>`).join('')}</div>
 <div class="pgrid">${PF.map((p,i)=>{const inner=`${media(p[0],'r11',false,p[1]+' — '+p[2])}<span class="meta"><b>${p[1]}</b><span>${p[2]}</span></span>`;return p[4]?`<a class="pitem rv d${i%3+1}" href="#case-${p[4].slice(5)}" data-cat="${p[3]}" data-c="view">${inner}</a>`:`<button class="pitem rv d${i%3+1}" data-i="${i}" data-cat="${p[3]}" data-c="view">${inner}</button>`}).join('')}</div>
</section>
<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Project">
 <button class="btn ghost x" id="lbx">Sluiten ✕</button>
 <div class="media r11 ok" id="lbm"><img alt=""></div>
 <div class="txt"><span class="label" id="lbc"></span><h2 class="h2" id="lbt" style="margin:12px 0 20px"></h2><p id="lbd"></p><a class="btn" id="lbl" data-c="link">Bekijk project</a><div class="nx"><button class="btn ghost" id="lbp">← Vorige</button><button class="btn ghost" id="lbn">Volgende →</button></div></div>
</div>${closer()}`},

product:()=>`
${sph(['Product design','(UX & <span class="grad">UI</span>).'],'Als product designer help ik bedrijven met het ontwerpen van digitale producten. Op deze pagina lees je wat product design is, waarvoor je me kunt inhuren en hoe ik werk.','2612-bram-portret-profiel-bw','Portret van Bram Peulers','Voor productteams')}
<section class="sec"><div class="split">
 <div><h2 class="h2">${L(['Wat is','<span class="grad">product design</span>?'])}</h2></div>
 <div class="prose rv d1"><p>Product design richt zich op het verbeteren van de klantervaring van producten en diensten. Het omvat onderzoeken, prototypen, testen en optimaliseren van interfaces, zodat er een naadloze gebruikerservaring ontstaat. Een product designer zorgt dat een product aansluit bij de behoeften van de gebruiker én bij de esthetische verwachtingen, met oog voor bruikbaarheid, toegankelijkheid en wenselijkheid.</p>
 <p>In de basis wil een product designer begrijpen hoe mensen met technologie omgaan, zodat die ervaring beter kan. Door de tijd te nemen voor de behoeften en voorkeuren van gebruikers ontstaan producten die zowel functioneel als gebruiksvriendelijk zijn, voor iedereen.</p></div>
</div></section>
<section class="sec"><div class="head"><h2 class="h2">${L(['Cases waar ik trots op ben'])}</h2><a class="ulink rv" href="#portfolio">Alle projecten →</a></div>${caseRow(['essent','achmea','interpolis','eneco','ockto-ds'])}</section>
<section class="sec">
 <h2 class="h2 center" style="margin-bottom:clamp(40px,5vw,72px)">${L(['Waar kun je me voor inhuren?'])}</h2>
 <div class="svc svc2">${[['Product designer (UX & UI)','Ik kruip in de huid van eindgebruikers en test innovatieve concepten, met de focus op een optimale user experience. Nieuwe inzichten maak ik concreet met prototypes, die ik toets bij de doelgroep. Ook verzorg ik de overdracht van design naar development met design systems, user flows en prototypes.','#contact','Neem contact op'],['AI-prototyping','Ik zet een idee in een paar weken om naar een werkend prototype in echte code, met realistische data en interactie. Zo test je met echte gebruikers iets dat aanvoelt als het echte product, en beslis je op basis van feedback in plaats van aannames.','#ai','Meer over AI-prototyping']].map((s,i)=>`<div class="rv d${i+1}">${ic(['cursor','sparkles'][i])}<span class="label">0${i+1}</span><h3 class="h3">${s[0]}</h3><p>${s[1]}</p><a class="btn ghost" href="${s[2]}" data-c="link">${s[3]}</a></div>`).join('')}</div>
</section>
<section class="sec"><div class="split">
 <div><h2 class="h2">${L(['Mijn ervaring als','<span class="grad">product designer</span>.'])}</h2></div>
 <div class="prose rv d1"><p>Ik werk continu samen met developers, product owners en stakeholders in agile teams om tot het beste resultaat te komen. Mijn resultaatgerichtheid en streven naar hoge kwaliteit komen daarbij goed van pas. Naast ontwerpen is het presenteren van mijn werk een belangrijk onderdeel: ik vind het leuk om anderen te inspireren en licht mijn keuzes graag toe.</p>
 <p>Door vooraf onderzoek te doen, bijvoorbeeld met klantreizen, persona’s, UX-onderzoek en data, zorg ik dat digitale producten goed aansluiten bij de behoefte van de eindgebruiker. Feedback haal ik op met usability-onderzoek en gebruikersinterviews.</p>
 <div class="skills sk1"><div><ul class="dchips">${['Product & UX design','Visual design','Web accessibility','User interface design','User research & validatie','Design systems','Interaction design','Prototyping','Customer journeys'].map(s=>`<li>${s}</li>`).join('')}</ul></div></div></div>
</div></section>
<section class="marq" aria-label="Opdrachtgevers"><div class="tr">${marq()}</div></section>${faq('product')}${closer()}`,

huisstijl:()=>`
${sphw(['Een huisstijl die je','merk tot <span class="grad">leven</span> brengt.'],'Een huisstijl is de visuele presentatie van je bedrijf en vaak de eerste kennismaking met potentiële klanten. Daarom moet hij aansluiten bij je identiteit en de juiste associaties oproepen.','1512-fonts-1','Logo-ontwerp op een groot scherm')}
<section class="sec"><div class="split">
 <div><h2 class="h2">${L(['Centraal: een','herkenbaar <span class="grad">logo</span>.'])}</h2></div>
 <div class="prose rv d1"><p>Een krachtig beeldmerk spreekt je doelgroep aan en gaat jarenlang mee. Het sluit aan bij de identiteit van je merk en is zorgvuldig doordacht. Zoek je een logo dat nét wat specialer is, of een nieuw visitekaartje om indruk te maken op je relaties? Ik vertaal je ideeën graag naar visuele en doeltreffende eindproducten.</p>
 <p>Aandacht voor detail en goed luisteren naar je wensen staan centraal. Het resultaat: een opvallend ontwerp en professioneel drukwerk, van advertenties en flyers tot complete brochures. Papiersoort, kleur, foto’s, tekst en lettertype: samen bepalen we wat je drukwerk moet uitstralen.</p></div>
</div></section>
${gal('2306-brand-style',['1607-brandguid-melrose-2','2011-mdt'],'Huisstijlwerk van De Merkenstudio','r11')}
<section class="sec">
 <h2 class="h2 center" style="margin-bottom:clamp(40px,5vw,72px)">${L(['Pakketten'])}</h2>
 ${pkgs([['01','Basis huisstijl',['Logopakket met bestanden voor online, social media en print','2 items naar keuze*']],['02','Standaard huisstijl',['Logopakket met bestanden voor online, social media en print','3 items naar keuze*','Brainstorm op de gewenste locatie']],['03','Uitgebreide huisstijl',['Logopakket met bestanden voor online, social media en print','4 items naar keuze*','Brainstorm op de gewenste locatie','Brand guide waarin de nieuwe huisstijl is vastgelegd']]],'* Bijvoorbeeld visitekaartjes, flyers, briefpapier, templates voor facturen en offertes, brochures of banners.')}
</section>
<section class="sec"><div class="split">
 <div><h2 class="h2">${L(['De kracht van een','herkenbare <span class="grad">identiteit</span>.'])}</h2></div>
 <div class="prose rv d1"><p>In onze digitale maatschappij wordt de kracht van print soms onderschat. Toch versterken strak vormgegeven briefpapier, visitekaartjes en verpakkingen niet alleen het imago van een bedrijf; het zijn ook waardevolle reclamemiddelen.</p>
 <p>Een visuele identiteit is meer dan een vel papier met een logo en contactgegevens. Hij straalt betrouwbaarheid, loyaliteit en geloofwaardigheid uit. Daarom help ik je graag met materiaal dat écht impact maakt.</p></div>
</div></section>
<section class="sec" style="padding-top:0"><h2 class="h2" style="margin-bottom:20px">${L(['Hoe ga ik te werk?'])}</h2><p class="mute rv" style="margin:0 0 40px">Bij het ontwikkelen van een nieuwe huisstijl volg ik een vaste werkwijze.</p>
 <ol class="steps s6">${['Doelen bepalen — wat wil je bereiken met je huisstijl en welke boodschap wil je overbrengen?','De markt analyseren — we bekijken vergelijkbare huisstijlen en ontdekken wat werkt en wat niet.','Inspiratie opdoen — we verzamelen ideeën en voorbeelden van websites en huisstijlen die jij aansprekend vindt.','De huisstijl ontwerpen — met de inspiratie en ideeën ontwerp ik een huisstijl die past bij je doelen en boodschap.','Implementeren — we passen de huisstijl toe op je website en communicatiekanalen, met een consistente uitstraling.','Evalueren en verbeteren — we analyseren de nieuwe huisstijl en scherpen aan waar nodig.'].map(s=>`<li class="rv">${s}</li>`).join('')}</ol></section>
<section class="sec"><div class="split">
 <div class="rv">${media('2208-design-system-ockto-2x','r11 pf',true,'Design system voor Ockto')}</div>
 <div class="prose rv d1"><h2 class="h2" style="margin:0 0 24px">${L(['Alles vastgelegd in','een <span class="grad">brand guide</span>.'])}</h2>
 <p>Een complete huisstijl bestaat uit een logo, kleuren, typografie en beeldgebruik. Ik zorg dat die stijl consequent terugkomt in alle uitingen: visitekaartjes, enveloppen, presentaties, websites en zelfs bedrijfskleding. In een brand guide leg ik alles helder vast, zodat je merk overal consistent en krachtig blijft.</p>
 <p>Wil je nog een stap verder? Dan is een design system de volgende stap: één gedeelde ontwerptaal waarmee teams sneller en consistenter digitale producten bouwen.</p>
 <a class="go" href="#art-design-system" data-c="link"><i>↘</i>De voordelen van een design system</a></div>
</div></section>${faq('huisstijl')}${closer()}`,

websites:()=>`
${sphw(['Een website die','<span class="grad">werkt</span> voor je doelgroep.'],'Ik ontwerp je website in Figma en bouw hem daarna met Claude. Zo krijg je een snelle, strakke en toegankelijke website die goed vindbaar is in Google. Zonder WordPress, zonder plug-ins en zonder gedoe met updates.','2207-asn-desktop-2','Website voor ASN Bank op een laptop')}
<section class="sec"><div class="split">
 <div><h2 class="h2">${L(['Van ontwerp in Figma','tot <span class="grad">live website</span>.'])}</h2></div>
 <div class="prose rv d1"><p>Elke website begint bij een ontwerp in Figma. Samen bepalen we de structuur, de pagina’s en de uitstraling. Je ziet precies hoe je website eruit komt te zien voordat er iets gebouwd wordt, en je feedback verwerk ik direct in het ontwerp.</p>
 <p>Daarna bouw ik de website met Claude. Geen zwaar systeem met thema’s en plug-ins, maar een lichte website op maat: precies zoals ontworpen en geschikt voor smartphone, tablet, laptop en desktop.</p>
 <h3 class="h3" style="margin-top:32px">Snel, veilig en zorgeloos</h3>
 <p>Omdat er geen WordPress onder de motorkap zit, zijn er geen plug-ins die verouderen en geen updates die iets kapotmaken. De kans op hacks is veel kleiner en je website laadt razendsnel. Dat merken je bezoekers, en Google ook.</p></div>
</div></section>
${gal('2207-vangelder-macbook',['2011-mdt2-e1605383258546','2212-unive-imac'],'Website ontworpen door De Merkenstudio')}
<section class="sec"><div class="split">
 <div><h2 class="h2">${L(['Domeinnaam','en <span class="grad">hosting</span>.'])}</h2></div>
 <div class="prose rv d1"><p>Het enige wat je zelf aanschaft, is een domeinnaam en een hostingpakket. Die staan op jouw naam, dus je bent en blijft altijd eigenaar van je website.</p>
 <p>Weet je niet waar je moet beginnen? Ik help je graag bij het kiezen en aanschaffen van een domeinnaam en hosting, en ik zet alles voor je klaar zodat je website live kan.</p></div>
</div></section>
<section class="sec">
 <h2 class="h2 center" style="margin-bottom:clamp(40px,5vw,72px)">${L(['Pakketten'])}</h2>
 ${pkgs([['01','Basis website',['Website op maat met 1–3 pagina’s','Ontwerp in Figma','Geschikt voor desktop, tablet & mobiel','SSL-certificaat','Hulp bij domeinnaam & hosting']],['02','Standaard website',['Website op maat met 4–7 pagina’s','Ontwerp in Figma','Geschikt voor desktop, tablet & mobiel','Goed vindbaar in Google','SSL-certificaat','Hulp bij domeinnaam & hosting']],['03','Uitgebreide website',['Website op maat met 8+ pagina’s','Ontwerp in Figma','Geschikt voor desktop, tablet & mobiel','Goed vindbaar in Google','SSL-certificaat','Bezoekersstatistieken','Hulp bij domeinnaam & hosting']]])}
</section>
<section class="sec"><div class="split">
 <div class="prose rv"><span class="label">Aanpassingen</span><h2 class="h2" style="margin:14px 0 24px">${L(['Snel <span class="grad">aangepast</span>.'])}</h2>
 <p>Wil je later iets veranderen, zoals nieuwe teksten, andere foto’s of een extra pagina? Dat regel ik snel voor je. Je hoeft zelf niets technisch bij te houden en geen systeem te leren.</p></div>
 <div class="prose rv d1"><span class="label">Onderhoud</span><h2 class="h2" style="margin:14px 0 24px">${L(['Onderhouds<span class="grad">abonnement</span>.'])}</h2>
 <p>Technisch onderhoud: de website in de gaten houden, back-ups bewaren en eventuele problemen oplossen.</p>
 <p>Algemeen onderhoud: advies over nieuwe content en aanpassingen, en hulp bij vernieuwingen zoals nieuwe pagina’s, een andere menustructuur of een aangepaste huisstijl.</p></div>
</div></section>${faq('websites')}${closer()}`,

art:(a)=>{const rel=ARTS.filter(x=>x!==a).map((x,k)=>[x,(x.cat===a.cat?10:/design/i.test(x.cat)&&/design/i.test(a.cat)?6:0)-k]).sort((p,q)=>q[1]-p[1]).slice(0,3).map(r=>r[0]);
 return `
<section class="ph aph"><a class="ulink rv" href="#artikelen">← Alle blogs</a>
 <span class="label rv d1" style="display:block;margin-top:28px">Blog · ${a.cat}</span>
 <h1 class="h1 ah1" style="margin-top:14px">${L([a.title])}</h1></section>
<section class="cmedia acover"><figure class="cimg full rv" style="--r:${(()=>{const d=DIMS[a.img]||[16,9];return (d[0]/d[1]).toFixed(4)})()}"><div class="media ok"><img src="/media/${a.img}.webp" alt="${a.title}" decoding="async" fetchpriority="high" data-z></div></figure></section>
<section class="ctext w1 atext"><div class="prose cx rv">${a.body}</div></section>
<section class="wrap relart"><div class="head"><h2 class="h2">${L(['Meer <span class="grad">blogs</span>'])}</h2><a class="ulink rv" href="#artikelen">Alle blogs →</a></div>
<div class="relgrid">${rel.map(x=>`<a class="relcard rv" href="#art-${x.slug}" data-c="view">${media(x.img,'r43',false,x.title)}<span class="label">${x.cat}</span><h3>${x.title}</h3><p>${x.summary}</p></a>`).join('')}</div></section>${closer()}`},

ai:()=>`
${sphw(['Van idee naar een','<span class="grad">werkend</span> prototype.'],'Met AI zet ik een ontwerp in korte tijd om naar een prototype in echte code, met realistische data, interactie en varianten. Zo test je met klanten iets dat aanvoelt als het echte product, en beslis je op basis van feedback in plaats van aannames.','2611-essent-case2','Werkend prototype voor de app van Essent','r32')}
<section class="sec"><div class="split">
 <div><h2 class="h2">${L(['Wat is','<span class="grad">AI-prototyping</span>?'])}</h2></div>
 <div class="prose rv d1"><p>Een klikbaar prototype in Figma is in feite een reeks plaatjes met klikbare vlakken. Voor veel flows werkt dat prima, maar zodra een ontwerp draait om data en interactie loop je tegen grenzen aan: testdeelnemers kunnen maar op één plek klikken, de data is statisch en elke variant kost dubbel werk.</p>
 <p>Met AI maak ik van hetzelfde ontwerp een prototype in echte code, dat gewoon in de browser of op een telefoon draait. Figma blijft de basis voor structuur en details; AI bouwt daarop voort. Zo maak ik meerdere richtingen razendsnel tastbaar, zodat je team en je klanten er echt op kunnen reageren.</p></div>
</div></section>
<section class="wide vsec rv"><video src="/media/2611-essent-prototype-mockup.mp4" autoplay muted loop playsinline preload="metadata"></video><p class="vcap">Werkend prototype voor de app van Essent (concept)</p></section>
<section class="sec"><div class="split hab">
 <div class="rv">${media('2611-essent-1','r45 pf',true,'Essent-app met verbruiksgrafiek')}</div>
 <div class="prose rv d1"><span class="label">Case · Essent</span><h2 class="h2" style="margin:14px 0 24px">${L(['Energie-inzicht','<span class="grad">testen</span> met klanten.'])}</h2>
 <p>Bij Essent werk ik aan de klantreis I Use: de omgeving waarin klanten hun verbruik en opwekking terugzien, van live verbruik via de slimme meter tot zonnestroom en teruglevering. Informatie die snel complex wordt.</p>
 <p>De schermen ontwierp ik eerst in Figma, met componenten uit het design system. Om te toetsen of klanten de grafieken en begrippen echt begrijpen, zette ik het ontwerp met AI om naar een prototype dat zich gedraagt als de echte app: tabs die de grafiek wisselen, data die overal klopt en varianten om te vergelijken.</p>
 <a class="go" href="#case-essent" data-c="link"><i>↘</i>Bekijk de Essent-case</a></div>
</div></section>
<section class="sec">
 <h2 class="h2 center" style="margin-bottom:clamp(40px,5vw,72px)">${L(['Zo kun je me inzetten'])}</h2>
 ${pkgs([['01','Prototype-sprint',['Eén vraag of flow, uitgewerkt tot werkend prototype','Gebouwd op je bestaande ontwerp of design system','Realistische data en interactie','Klaar om te delen via een link']],['02','Van idee naar getest prototype',['Workshop met team en beslissers','Meerdere richtingen als werkend prototype','Test met vijf tot acht klanten','Advies en gekozen richting, klaar voor development']],['03','Prototyping in je team',['Ik draai mee in één of meerdere productteams','Prototypes en tests als vast onderdeel van het werk','Je team leert zelf werken met AI-prototyping','Voor een paar weken tot een jaar of langer']]],'',['zap','flask','users'])}
</section>
<section class="sec" style="padding-top:0"><h2 class="h2" style="margin-bottom:20px">${L(['Hoe ga ik te werk?'])}</h2><p class="mute rv" style="margin:0 0 40px">Een indicatief traject van een paar weken. Elke opdracht is anders; het ritme blijft.</p>
 <ol class="steps">${['Samen scherp krijgen — een workshop met team en beslissers: wat is het probleem, voor wie, en wanneer is het een succes?','Snel tastbaar maken — met AI meerdere richtingen bouwen als werkend prototype.','Testen en kiezen — valideren met echte gebruikers en samen met beslissers een richting kiezen.','Vastleggen en overdragen — het gekozen concept uitwerken, klaar voor development.'].map(s=>`<li class="rv">${s}</li>`).join('')}</ol></section>
<section class="wrap relart"><div class="head"><h2 class="h2">${L(['Meer over <span class="grad">AI-prototyping</span>'])}</h2><a class="ulink rv" href="#artikelen">Alle blogs →</a></div>
<div class="relgrid">${['prototype-figma-ai','prompts-figma-prototype','wanneer-geen-ai-prototype'].map(sl=>ARTS.find(x=>x.slug===sl)).filter(Boolean).map(x=>`<a class="relcard rv" href="#art-${x.slug}" data-c="view">${media(x.img,'r43',false,x.title)}<span class="label">${x.cat}</span><h3>${x.title}</h3><p>${x.summary}</p></a>`).join('')}</div></section>${faq('ai')}${closer()}`,

ondernemers:()=>`
${sphw(['Van idee tot','<span class="grad">in de markt</span>.'],'Je wilt een nieuw product, een nieuwe dienst of je bedrijf in de markt zetten, en je zoekt iemand die meedenkt én het maakt. Ik help je bepalen wat je nodig hebt, maak het, en ontwikkel het daarna samen met je door.','1612-brainstorm2','Ondernemer voor een wand met ideeën, schetsen en inspiratie','r169','Voor ondernemers')}
<section class="sec">
 <h2 class="h2" style="margin-bottom:clamp(32px,4vw,56px)">${L(['Herken je <span class="grad">dit</span>?'])}</h2>
 <div class="svc">${[['Je lanceert iets nieuws','Een product, dienst of nieuw bedrijf moet straks de markt op. Je hebt het idee, maar nog geen naam, merk, website of verhaal dat het goed laat zien.'],['Je bent gegroeid, je uitstraling niet','Je bedrijf is volwassen geworden, maar je logo, website en materialen passen daar niet meer bij. Klanten zien niet wat je echt waard bent.'],['Je weet niet precies wat je nodig hebt','Een nieuwe website? Een campagne? Eerst je verhaal scherp? Dat is heel normaal. Juist daar begin ik: samen uitzoeken wat écht helpt.']].map((x,i)=>`<div class="rv d${i+1}">${ic(['rocket','trend','compass'][i])}<span class="label">0${i+1}</span><h3 class="h3">${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div>
</section>
<section class="sec">
 <div class="split"><div><h2 class="h2">${L(['Waar ik je mee','<span class="grad">help</span>.'])}</h2></div>
 <div class="prose rv d1"><p>Geen vaste pakketten, maar wat jouw plan nodig heeft. Ik ben je vaste aanspreekpunt: ik denk mee als strateeg en maak het als designer. Bijvoorbeeld:</p></div></div>
 <div class="svc helps">${[['Positionering en verhaal','Voor wie ben je er, wat maakt je anders en hoe vertel je dat? De basis onder alles wat volgt.'],['Merk en huisstijl','Een naam, logo en huisstijl die passen bij wie je bent, vastgelegd in een heldere brand guide.'],['Website','Een snelle, toegankelijke website die goed vindbaar is in Google en AI-tools. Ontworpen in Figma, gebouwd met Claude.'],['Marketingmiddelen','Presentaties, flyers, social media, advertenties en drukwerk in één herkenbare lijn.'],['Lancering en campagne','Het plan en de middelen om je nieuwe product of dienst onder de aandacht te brengen.'],['Digitale producten','Een app, klantportaal of tool nodig? Daar ben ik als senior product designer (UX & UI) thuis in.']].map((x,i)=>`<div class="rv d${i%3+1}">${ic(['target','pentool','browser','megaphone','flag','phone'][i])}<h3 class="h3">${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div>
</section>
${gal('2203-merkenstudio',['2209-groeicoaching-1','1607-brandguid-melrose-2'],'Werk van De Merkenstudio voor ondernemers','r11')}
<section class="sec" style="padding-top:0"><h2 class="h2" style="margin-bottom:20px">${L(['Zo werken we <span class="grad">samen</span>'])}</h2><p class="mute rv" style="margin:0 0 40px">Een vaste prijs of op uurbasis: we kiezen samen wat het beste past.</p>
 <ol class="steps">${['Kennismaken — een vrijblijvend gesprek over je plannen. Wat wil je bereiken, en waar sta je nu?','Startsessie — samen zoeken we uit wat je echt nodig hebt. Je krijgt een helder plan met prioriteiten en planning.','Maken — ik ontwerp en maak wat nodig is, met tussentijdse momenten om samen te kijken en bij te sturen.','Doorontwikkelen — na de lancering blijf ik beschikbaar om te verbeteren, aan te vullen en mee te denken.'].map(x=>`<li class="rv">${x}</li>`).join('')}</ol></section>
<section class="sec"><div class="split hab">
 <div class="rv">${media('2611-bram-peulers-brug','r43 pf',true,'Bram Peulers, De Merkenstudio')}</div>
 <div class="prose rv d1"><span class="label">Werkwijze</span><h2 class="h2" style="margin:14px 0 24px">${L(['AI als mijn','<span class="grad">creatieve assistent</span>.'])}</h2>
 <p>Ik gebruik AI bij bijna alles wat ik maak: om snel richtingen en varianten te verkennen, eerste teksten te schrijven en ontwerpen om te zetten naar een werkende website of prototype. Het denkwerk, de smaak en de keuzes blijven van mij, en van jou.</p>
 <p>Voor jou betekent dat: sneller iets zien, meer opties om uit te kiezen en meer tijd voor wat echt telt.</p>
 <a class="go" href="#werkwijze" data-c="link"><i>↘</i>Lees hoe ik werk</a></div>
</div></section>
<section class="sec">
 <h2 class="h2" style="margin-bottom:clamp(32px,4vw,56px)">${L(['Wat ondernemers <span class="grad">zeggen</span>'])}</h2>
 <div class="svc svc2 quotes">${QUOTES.filter(q=>q[1]!=='Ockto').map((q,i)=>`<figure class="rv d${i+1}"><blockquote class="serif">“${q[0]}”</blockquote><figcaption><b>${q[1]}</b><span>${q[2]}</span></figcaption></figure>`).join('')}</div>
</section>
${faq('ondernemers')}${closer()}`,

werkwijze:()=>`
<section class="ph aboutph"><h1 class="h1">${L(['Ik + AI:','mijn <span class="grad">creatieve assistent</span>.'])}</h1>
 <div class="prose aprose rv"><p>Ik gebruik AI elke dag, bij bijna alles wat ik maak. Niet om het denkwerk uit te besteden, maar als creatieve assistent die me helpt sneller te verkennen, te maken en te testen.</p>
 <p>Het resultaat: je ziet eerder iets concreets, je kiest uit meer opties en we besteden onze tijd aan wat echt verschil maakt.</p>
 <a class="go" href="#contact" data-c="link"><i>↘</i>Neem contact op</a></div>
 <div class="apic rv d2">${media('2612-bram-portret-profiel-bw','r45 pf',true,'Portret van Bram Peulers')}</div></section>
<section class="sec">
 <div class="svc">${[['Wat AI doet','Snel richtingen en varianten verkennen, eerste teksten en beelden maken, onderzoek samenvatten en ontwerpen omzetten naar een werkende website of prototype.'],['Wat ik doe','Het gesprek met jou, de strategie, de smaak en de keuzes. Ik bepaal wat goed is, stuur bij en ben verantwoordelijk voor het eindresultaat.'],['Wat jij eraan hebt','Sneller iets zien en voelen, meer opties om uit te kiezen, eerder feedback van klanten en meer tijd voor wat echt telt.']].map((x,i)=>`<div class="rv d${i+1}">${ic(['sparkles','user','check'][i])}<span class="label">0${i+1}</span><h3 class="h3">${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div>
</section>
<section class="sec"><div class="split">
 <div><h2 class="h2">${L(['Zo ziet dat er','in de <span class="grad">praktijk</span> uit.'])}</h2></div>
 <div class="prose rv d1">
 <h3 class="h3">Merk en huisstijl</h3><p>In plaats van twee of drie richtingen verken ik er in korte tijd veel meer. Samen kiezen we de sterkste, die ik daarna met de hand verfijn tot een merk dat echt van jou is.</p>
 <h3 class="h3" style="margin-top:28px">Teksten en verhaal</h3><p>AI helpt me snel eerste versies te maken van je verhaal, webteksten en campagnes. Ik scherp ze aan tot ze klinken zoals jij.</p>
 <h3 class="h3" style="margin-top:28px">Websites</h3><p>Ik ontwerp je website in Figma en bouw hem daarna met Claude. Zonder WordPress, dus snel, veilig en zonder plug-ins die verouderen.</p>
 <h3 class="h3" style="margin-top:28px">Prototypes</h3><p>Voor apps en digitale producten zet ik ontwerpen om naar werkende prototypes in echte code, die we testen met echte gebruikers. <a class="ulink" href="#ai">Meer over AI-prototyping</a></p>
 </div></div></section>
<section class="wide vsec rv"><video src="/media/2611-essent-prototype-mockup.mp4" autoplay muted loop playsinline preload="metadata"></video><p class="vcap">Werkend prototype voor de app van Essent, gemaakt met AI (concept)</p></section>
<section class="sec"><div class="split">
 <div><h2 class="h2">${L(['Wat AI <span class="grad">niet</span> doet.'])}</h2></div>
 <div class="prose rv d1"><p>AI neemt geen beslissingen voor je merk en levert geen standaardwerk af. Alles wat ik oplever heb ik zelf beoordeeld, aangepast en afgemaakt.</p>
 <p>Met vertrouwelijke informatie ga ik zorgvuldig om. We spreken vooraf af welke gegevens ik wel en niet in AI-tools gebruik.</p></div>
</div></section>
<section class="wrap relart"><div class="head"><h2 class="h2">${L(['Meer over werken met <span class="grad">AI</span>'])}</h2><a class="ulink rv" href="#artikelen">Alle blogs →</a></div>
<div class="relgrid">${['prototype-figma-ai','prompts-figma-prototype','wanneer-geen-ai-prototype'].map(sl=>ARTS.find(x=>x.slug===sl)).filter(Boolean).map(x=>`<a class="relcard rv" href="#art-${x.slug}" data-c="view">${media(x.img,'r43',false,x.title)}<span class="label">${x.cat}</span><h3>${x.title}</h3><p>${x.summary}</p></a>`).join('')}</div></section>${closer()}`,

voorwaarden:()=>`
<section class="ph aph"><span class="label rv">Versie ${(window.VOORWAARDEN||{}).versie||''}</span><h1 class="h1 ah1" style="margin-top:14px">${L(['Algemene','<span class="grad">voorwaarden</span>'])}</h1></section>
<section class="ctext w1 atext avw"><div class="prose cx rv">${(window.VOORWAARDEN||{}).body||''}</div></section>${closer()}`,

artikelen:()=>`
<section class="ph"><h1 class="h1">${L(['Blog over design,','UX en <span class="grad">merken</span>.'])}</h1>
<p class="lead rv d2">Wat ik in de praktijk leer over product design, huisstijlen, websites, design systems en prototypen met AI. Voor ondernemers, productteams en iedereen die er zelf mee aan de slag wil.</p></section>
<section class="sec" style="padding-top:0">
<div class="bgrid">${[0,1,2].map(c=>`<div class="bcol" data-sp="${[0,.09,.035][c]}">${ARTS.map((a,i)=>[a,i]).filter(([a,i])=>i%3===c).map(([a,i])=>`<a class="bcard rv" style="order:${i}" href="#art-${a.slug}" data-c="view">${media(a.img,['r45','r43','r11','r43','r45','r32','r11','r45','r43','r32','r45','r11','r43','r45','r32'][i%15],false,a.title)}<span class="label">${a.cat}</span><h3>${a.title}</h3><p>${a.summary}</p><span class="bmore">Lees artikel <em>→</em></span></a>`).join('')}</div>`).join('')}</div></section>${closer()}`,

about:()=>`
<section class="ph aboutph"><h1 class="h1">${L(['Het gezicht achter','De <span class="grad">Merkenstudio</span>.'])}</h1>
 <div class="prose aprose rv"><p>Ik ben Bram Peulers, freelance product designer (UX & UI) uit Amersfoort en eigenaar van De Merkenstudio. Ik heb al veel klanten geholpen bij het maken van allerlei digitale producten, zoals apps, websites en mijn omgevingen, en ontwerp daarnaast huisstijlen en websites voor ondernemers.</p>
 <h2 class="h3" style="margin-top:36px">Passie</h2>
 <p>Ik word blij van het organiseren van brainstorms en het ontwerpen van nieuwe producten en klantreizen. Mijn ontwerpen zet ik om naar prototypes, die ik test met UX-onderzoek en interviews. Daarnaast werk ik graag aan design systems.</p>
 <h2 class="h3" style="margin-top:36px">Werkervaring</h2>
 <p>Ik heb 15 jaar ervaring als UX- en product designer voor organisaties van klein tot groot, in sectoren als de zorg, de bankenwereld, verzekeringen en de energiesector. Figma, Sketch en Adobe kennen voor mij weinig geheimen meer.</p>
 <p>Wil je een keer sparren over een idee voor een nieuwe website, huisstijl of digitaal product? Neem dan gerust vrijblijvend contact met me op.</p>
 <a class="go" href="#contact" data-c="link"><i>↘</i>Neem contact op</a></div>
 <div class="apic rv d2">${media('2612-bram-portret-profiel-bw','r45 pf',true,'Portret van Bram Peulers')}</div></section>
<section class="sec"><div class="media r169 rv"><div class="par"><img src="/media/2611-bram-peulers-brug.webp" alt="Bram Peulers op een houten brug in het bos" loading="lazy"></div></div></section>
<section class="sec" style="padding-top:0"><div class="skills">
 <div class="rv">${ic('pentool')}<h2 class="h3">Expertises</h2><ul class="sbars">${[['UX design',96],['UI design',94],['Design systems',92],['Prototyping',92],['User research & validatie',88],['Customer journeys',88],['Workshops & brainstormsessies',90],['Webtoegankelijkheid',80]].map(([n,v])=>`<li><span>${n}</span><i style="--v:${v}%"></i></li>`).join('')}</ul></div>
 <div class="rv d2">${ic('cube')}<h2 class="h3">Tools</h2><ul class="sbars">${[['Figma / FigJam',94],['Sketch',94],['InDesign',94],['Illustrator',82],['Photoshop',78],['Claude',94],['HTML, CSS',55]].map(([n,v])=>`<li><span>${n}</span><i style="--v:${v}%"></i></li>`).join('')}</ul></div>
</div></section>
<section class="marq" aria-label="Opdrachtgevers"><div class="tr">${marq()}</div></section>${closer()}`,

contact:()=>`
<section class="kgrid">
 <div><h1 class="h1">${L(['Zin om','<span class="grad">kennis</span> te maken?'])}</h1>
 <p class="lead rv d2" style="color:var(--ink2);font-size:16px;max-width:30em;margin-top:28px">Op zoek naar een designer die met je meedenkt, de juiste vragen stelt en je klant centraal zet? Of heb je een vraag over een huisstijl of website? Neem gerust contact op.</p>
 <div class="clinks rv d3"><div class="cme"><img src="/media/2612-bram-portret-home-bw5.webp" alt="Portret van Bram Peulers" width="88" height="88" decoding="async"><div><b>Bram Peulers</b><span>Eigenaar De Merkenstudio</span></div></div><span class="label">Direct contact</span>
  <span class="cloc">Kraailand 21, Hoogland (Amersfoort)</span>
  <a class="ulink icl" style="align-self:flex-start" href="mailto:info@demerkenstudio.nl">${ICO.ml}E-mail — info@demerkenstudio.nl</a>
  <a class="ulink icl" style="align-self:flex-start" href="tel:+31630731062">${ICO.ph}Telefoon — 06 30 73 10 62</a>
  <a class="ulink icl" style="align-self:flex-start"${ext(LI)}>${ICO.li}LinkedIn — linkedin.com/in/brampeulers ↗</a>
  <a class="ulink icl" style="align-self:flex-start"${ext(DR)}>${ICO.dr}Dribbble — dribbble.com/brampeulers ↗</a>
  <span class="cloc mute">KVK 88593541 · <a class="ulink" href="#voorwaarden">Algemene voorwaarden</a></span>
 </div></div>
 <form class="form rv d2" id="form" novalidate>
  <input type="text" name="_honey" id="f-h" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">
  <label><span class="label">Naam</span><input name="n" id="f-n" required placeholder="Je naam" autocomplete="name"></label>
  <label><span class="label">E-mail</span><input name="e" id="f-e" type="email" required placeholder="jij@bedrijf.nl" autocomplete="email"></label>
  <label class="full"><span class="label">Onderwerp</span><select id="f-s"><option>Een nieuw product of merk in de markt zetten</option><option>Website of marketingmiddelen</option><option>Senior product designer (UX & UI) inhuren</option><option>AI-prototyping</option><option>Iets anders</option></select></label>
  <label class="full"><span class="label">Vraag of opmerking</span><textarea id="f-m" required placeholder="Vertel kort over je project, de planning of je vraag."></textarea></label>
  <div class="full"><button class="btn" type="submit" data-c="link">Verstuur bericht</button></div>
  <p class="note" id="note" role="status"></p>
 </form>
</section>
<footer class="ftr"><p class="fnote">© De Merkenstudio · Hoogland (Amersfoort) · KVK 88593541 · <a href="#voorwaarden">Algemene voorwaarden</a></p><div class="soc"><a${ext(LI)}>${ICO.li}LinkedIn</a><a${ext(DR)}>${ICO.dr}Dribbble</a></div></footer>`,

case:(c)=>{const i=CD.indexOf(c),n=CD[(i+1)%CD.length];
 const R=k=>{const d=DIMS[k]||[4,3];return (d[0]/d[1]).toFixed(4)};
 const im=(k,cls='')=>`<figure class="cimg ${cls}${(R(k)>=.85&&R(k)<=1.45)?' sq':''} rv" style="--r:${R(k)}"><div class="media ok"><img src="/media/${k}.webp" alt="${c.client} — ${c.title}" loading="lazy" decoding="async" data-z></div></figure>`;
 const B=c.blocks.map((b,bi)=>{
  if(b[0]==='t') return `<section class="ctext w${b[2]}"><div class="prose cx rv">${b[1]}</div></section>`;
  if(b[0]==='q') return `<section class="ctext w1"><blockquote class="cq rv"><p>${b[1]}</p><cite>${b[2]}</cite></blockquote></section>`;
  if(b[0]==='v') return `<section class="cmedia"><figure class="cvid rv"><video src="/media/${b[1]}.mp4" autoplay muted loop playsinline preload="metadata"></video>${b[2]?`<figcaption>${b[2]}</figcaption>`:''}</figure></section>`;
  if(b[0]==='c') return `<section class="cmedia"><div class="ccards">${b[1].map((x,k)=>`<div class="ccard rv d${k+1}">${im(x[0])}<h3 class="h3">${x[1]}</h3><p>${x[2]}</p></div>`).join('')}</div></section>`;
  if(b[0]==='s') return `<section class="cmedia"><div class="slider rv"><div class="strack" tabindex="0" aria-label="Beelden ${c.client}">${b[1].map(k=>`<div class="slide" style="--r:${R(k)}"><img src="/media/${k}.webp" alt="${c.client} — ${c.title}" loading="lazy" decoding="async" data-z></div>`).join('')}</div><div class="snav"><span class="label"><b class="sn">1</b> / ${b[1].length}</span><button class="sp" aria-label="Vorige">←</button><button class="sx" aria-label="Volgende">→</button></div></div></section>`;
  if(b[0]==='i'){ if(b[2]===1&&b[1].length===1) return `<section class="cmedia">${im(b[1][0],'full')}</section>`;
   return `<section class="cmedia"><div class="cgrid c${b[2]}">${b[1].map(k=>im(k)).join('')}</div></section>`; }
  return '';}).join('');
 return `
<section class="ph"><a class="ulink rv" href="#portfolio">← Alle projecten</a>
 <h1 class="h1" style="margin-top:28px">${L([c.client+' —',`<span class="grad">${c.title}</span>`])}</h1>
 <div class="cmeta"><div class="rv"><span class="label">Klant</span>${c.client}</div><div class="rv d1"><span class="label">Rol</span>${c.role}</div><div class="rv d2"><span class="label">Periode</span>${c.period}</div><div class="rv d3"><span class="label">Type</span>${c.cat.split(' ').map(x=>CAT[x]).join(', ')}</div></div>
 <p class="cintro serif rv d2">${c.intro}</p></section>
<div class="case">${B}</div>
<a class="next" href="#case-${n.slug}" data-c="view"><span class="label">Volgende case</span><span class="big nbig">${n.client} — ${n.title} <em>→</em></span></a>${closer(true)}`}
};

return {CD,CASES,HOMECASES,HERO,PF,CAT,SVC,QUOTES,ARTS,V};
}
};

let CD,CASES,HOMECASES,HERO,PF,CAT,SVC,QUOTES,ARTS,V,LANG=null;

/* ---------- taal, routes en metadata (alleen Nederlands) ---------- */
const STR={
 nl:{nav_portfolio:'Projecten',nav_art:'Blog',nav_about:'Over mij',sub:'Designer en creatief strateeg',mtag:'Meedenken · Maken · Doorontwikkelen',close:'Sluiten ✕',
  view:'Bekijk',zoom:'Vergroot',lbCase:'Dit project is uitgewerkt als volledige case, met uitdaging, aanpak en resultaat.',lbArch:n=>'Een ontwerp voor '+n+' uit mijn archief.',lbRead:'Lees de case',
  fErr:'Vul je naam, een geldig e-mailadres en je vraag in.',fBusy:'Bezig met versturen…',fOk:n=>'Bedankt, '+n+'! Je bericht is verstuurd. Ik neem zo snel mogelijk contact met je op.',fFail:'Versturen lukte niet. Mail je bericht direct naar <a class="ulink" href="mailto:'+MAIL+'">'+MAIL+'</a>.',fSubj:'Nieuw bericht via demerkenstudio.nl',
  menu:'Menu openen',titles:{home:'Designer en creatief strateeg',ondernemers:'Voor ondernemers',werkwijze:'Werkwijze',ai:'AI-prototyping',voorwaarden:'Algemene voorwaarden',portfolio:'Projecten',product:'Voor productteams',huisstijl:'Huisstijl',websites:'Websites',artikelen:'Blog',about:'Over mij',contact:'Contact'}}
};
STR.en=STR.nl;
let S=STR.nl;
const SITE='https://www.demerkenstudio.nl';
const SEG={nl:{home:'',portfolio:'projecten',ondernemers:'voor-ondernemers',werkwijze:'werkwijze',product:'product-design',ai:'ai-prototyping',artikelen:'blog',about:'over-mij',contact:'contact',voorwaarden:'algemene-voorwaarden'}};
SEG.en=SEG.nl;
const pathOf=(l,h)=>{ const p=h.startsWith('case-')?'projecten/'+h.slice(5):h.startsWith('art-')?'blog/'+h.slice(4):(SEG.nl[h]??''); return '/'+(p?p+'/':''); };
const hl=r=>pathOf(LANG,r);
const fixLinks=root=>{ root.querySelectorAll('a[href^="#"]').forEach(a=>{const h=a.getAttribute('href'); if(h.length>1) a.setAttribute('href',hl(h.slice(1)))}); };
const FAQ={"ai": [["Wat is AI-prototyping?", "Met AI-prototyping maak ik van een idee of Figma-ontwerp een werkend prototype in echte code. Dat prototype voelt als een echt product, zodat je het kunt testen met echte klanten."], ["Hoe snel heb ik een getest prototype?", "In een paar weken ga je van een vaag idee naar een getest prototype. Daarmee neem je sneller en beter onderbouwd beslissingen."], ["Vervangt een AI-prototype het werk van developers?", "Nee. Een AI-prototype is bedoeld om ideeën te testen en keuzes te maken. Het eindproduct wordt daarna gebouwd door je development team, op basis van wat werkt."], ["Voor welke organisaties is AI-prototyping geschikt?", "Voor teams die nieuwe functies of producten willen valideren voordat ze investeren in development, bijvoorbeeld in energie, finance of verzekeringen. De Essent-app is een voorbeeld."]], "product": [["Kan ik je inhuren als freelance product designer?", "Ja. Je kunt me inhuren als product designer of UX designer, voor een project of voor langere tijd in je team."], ["In welke sectoren heb je ervaring?", "Ik heb 15 jaar ervaring in onder meer energie, finance, verzekeringen, zorg, e-commerce, retail en overheid, voor organisaties als Essent, Achmea, Interpolis, Eneco en SNS."], ["Werk je ook binnen een bestaand design system?", "Ja. Ik werk vaak binnen bestaande design systems en help ze verder te ontwikkelen, zodat componenten herbruikbaar zijn voor meerdere merken en kanalen."], ["Wat lever je op?", "Afhankelijk van de vraag: onderzoek, customer journeys, wireframes, ontwerpen, klikbare of AI-prototypes, testresultaten en een goede overdracht naar development."]], "ondernemers": [["Wat als ik nog niet precies weet wat ik nodig heb?", "Dat is heel normaal, en precies waar ik begin. In een kennismaking en een startsessie zoeken we samen uit wat je wilt bereiken en wat daarvoor nodig is. Je krijgt een helder plan met prioriteiten, zodat je weet waar je aan begint."], ["Werk je met een vaste prijs of per uur?", "Allebei is mogelijk. Na de startsessie spreken we per onderdeel een vaste prijs af, of werken we op uurbasis. Voor doorontwikkeling na de lancering werk ik meestal op uurbasis. Prijzen bespreek ik graag persoonlijk, afgestemd op jouw plannen."], ["Doe je alles zelf?", "Ik ben je vaste aanspreekpunt en doe de strategie, het ontwerp en de uitvoering van merk, huisstijl, website en marketingmiddelen zelf. Zo hoef je niet met verschillende partijen af te stemmen."], ["Hoe gebruik je AI?", "Als creatieve assistent: om sneller richtingen te verkennen, teksten op te zetten en ontwerpen om te zetten naar een werkende website of prototype. Het denkwerk, de smaak en de keuzes blijven van mij en van jou."], ["Voor wat voor bedrijven werk je?", "Voor ondernemers en mkb-bedrijven die iets nieuws in de markt willen zetten of hun uitstraling willen vernieuwen, van startende ondernemers tot gevestigde bedrijven. Daarnaast werk ik als senior product designer voor productteams bij grotere organisaties."]]};
const faq=k=>FAQ[k]?`<section class="sec faq"><h2 class="h2" style="margin-bottom:clamp(28px,3vw,44px)">${L(['Veelgestelde <span class="grad">vragen</span>.'])}</h2><div class="faql">${FAQ[k].map(([q,a])=>`<details class="rv"><summary><span>${q}</span><i></i></summary><p>${a}</p></details>`).join('')}</div></section>`:'';
const META={nl:{
  home:'De Merkenstudio van Bram Peulers: designer en creatief strateeg uit Amersfoort. Voor ondernemers die iets nieuws in de markt zetten, en voor productteams die een senior UX designer zoeken.',
  ondernemers:'Een nieuw product, dienst of bedrijf in de markt zetten? De Merkenstudio denkt mee en maakt het: positionering, merk, huisstijl, website en marketingmiddelen.',
  werkwijze:'Zo werkt De Merkenstudio: met AI als creatieve assistent. Sneller resultaat en meer opties, met het denkwerk en de keuzes bij een mens.',
  portfolio:'Projecten van De Merkenstudio voor Essent, Achmea, Interpolis, Eneco, SNS, ASN Bank en meer: apps, websites, portalen, design systems en huisstijlen.',
  product:'Freelance product designer (UX & UI) inhuren? Van onderzoek en klantreizen tot prototypes, testen en design systems. 15 jaar ervaring.',
  huisstijl:'Huisstijl of logo laten ontwerpen in Amersfoort? De Merkenstudio ontwerpt herkenbare huisstijlen, drukwerk en brand guides. Bekijk de pakketten.',
  websites:'Website laten maken in Amersfoort? Ontworpen in Figma, gebouwd met Claude: snel, toegankelijk en goed vindbaar in Google. Hulp bij domein en hosting.',
  ai:'AI-prototyping door De Merkenstudio: van idee naar een werkend prototype in echte code, getest met echte klanten. Met de Essent-app als voorbeeld.',
  voorwaarden:'De algemene voorwaarden van De Merkenstudio (Bram Peulers, KVK 88593541) voor opdrachten in product design, huisstijl, websites en AI-prototyping.',
  artikelen:'Blogs over product design, UX, huisstijlen, websites, design systems en prototypen met AI. Door Bram Peulers van De Merkenstudio.',
  about:'Bram Peulers is het gezicht achter De Merkenstudio: freelance product designer (UX & UI) uit Amersfoort met 15 jaar ervaring.',
  contact:'Neem contact op met De Merkenstudio (Bram Peulers, Hoogland bij Amersfoort) over product design, een huisstijl, een nieuwe website of AI-prototyping.'}};
META.en=META.nl;
const FULL={nl:{home:'De Merkenstudio — Designer en creatief strateeg | Amersfoort',ondernemers:'Voor ondernemers: van idee tot in de markt — De Merkenstudio',werkwijze:'Werkwijze: ik + AI als creatieve assistent — De Merkenstudio',portfolio:'Projecten — De Merkenstudio',product:'Freelance product designer (UX & UI) inhuren — De Merkenstudio',huisstijl:'Huisstijl of logo laten ontwerpen in Amersfoort — De Merkenstudio',websites:'Website laten maken in Amersfoort — De Merkenstudio',ai:'AI-prototyping — van idee naar werkend prototype | De Merkenstudio',voorwaarden:'Algemene voorwaarden — De Merkenstudio',artikelen:'Blog — De Merkenstudio',about:'Over mij — Bram Peulers, De Merkenstudio',contact:'Contact — De Merkenstudio'}};
FULL.en=FULL.nl;
const clip=t=>{ t=t.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim(); return t.length>158?t.slice(0,155).replace(/\s+\S*$/,'')+'…':t; };
const setTag=(sel,make)=>{ let el=document.head.querySelector(sel); if(!el){ el=make(); document.head.appendChild(el); } return el; };
const meta=(attr,key,val)=>setTag(`meta[${attr}="${key}"]`,()=>{const m=document.createElement('meta');m.setAttribute(attr,key);return m}).setAttribute('content',val);
const link=(rel,hreflang,href)=>setTag(`link[rel="${rel}"]`+(hreflang?`[hreflang="${hreflang}"]`:''),()=>{const m=document.createElement('link');m.rel=rel;if(hreflang)m.hreflang=hreflang;return m}).href=href;
const SVCLD={ondernemers:'Creatieve strategie, merk, website en marketing voor ondernemers',product:'Product design (UX & UI)',huisstijl:'Huisstijl en logo ontwerpen',websites:'Website laten maken',ai:'AI-prototyping'};
function setHead(r,h){
  const url=SITE+pathOf(LANG,h), img=SITE+'/og-image-2612c.jpg';
  document.title=r.full; meta('name','description',r.desc);
  link('canonical',null,url);
  meta('property','og:title',r.full); meta('property','og:description',r.desc); meta('property','og:url',url); meta('property','og:type',(r.c||r.a)?'article':'website');
  meta('property','og:image',r.c?SITE+'/media/'+r.c.thumb+'.webp':r.a?SITE+'/media/'+r.a.img+'.webp':img); meta('property','og:locale',LANG==='en'?'en_GB':'nl_NL'); meta('property','og:site_name','De Merkenstudio');
  meta('name','twitter:card','summary_large_image');
  const ld=setTag('script#ld-page',()=>{const sc=document.createElement('script');sc.type='application/ld+json';sc.id='ld-page';return sc});
  const crumbs=[{'@type':'ListItem',position:1,name:'Home',item:SITE+pathOf(LANG,'home')}];
  if(h!=='home') crumbs.push({'@type':'ListItem',position:2,name:r.c?S.titles.portfolio:r.a?S.titles.artikelen:r.title,item:SITE+pathOf(LANG,r.c?'portfolio':r.a?'artikelen':h)});
  if(r.a) crumbs.push({'@type':'ListItem',position:3,name:r.a.title,item:url});
  if(r.c) crumbs.push({'@type':'ListItem',position:3,name:r.c.client+' — '+r.c.title,item:url});
  const g=[{'@type':'WebPage','@id':url,url,name:r.full,description:r.desc,inLanguage:LANG,isPartOf:{'@id':SITE+'/#website'},about:{'@id':SITE+'/#person'}},{'@type':'BreadcrumbList',itemListElement:crumbs}];
  if(r.c) g.push({'@type':'CreativeWork',name:r.c.client+' — '+r.c.title,description:r.desc,url,image:SITE+'/media/'+r.c.thumb+'.webp',creator:{'@id':SITE+'/#person'},inLanguage:LANG,temporalCoverage:r.c.period,keywords:[r.c.role,r.c.cat.split(' ').map(x=>CAT[x]).join(', '),r.c.client].join(', ')});
  if(r.a) g.push({'@type':'Article',headline:r.a.title,description:r.desc,url,mainEntityOfPage:url,image:SITE+'/media/'+r.a.img+'.webp',author:{'@id':SITE+'/#person'},publisher:{'@id':SITE+'/#business'},inLanguage:LANG,articleSection:r.a.cat});
  if(FAQ[h]) g.push({'@type':'FAQPage',mainEntity:FAQ[h].map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))});
  if(SVCLD[h]) g.push({'@type':'Service',name:SVCLD[h],serviceType:SVCLD[h],description:r.desc,url,provider:{'@id':SITE+'/#business'},areaServed:[{'@type':'City',name:'Amersfoort'},{'@type':'AdministrativeArea',name:'Utrecht'},{'@type':'Country',name:'Nederland'}]});
  ld.textContent=JSON.stringify({'@context':'https://schema.org','@graph':g});
}
function setLang(l){
  if(l===LANG) return; LANG=l; S=STR[l];
  ({CD,CASES,HOMECASES,HERO,PF,CAT,SVC,QUOTES,ARTS,V}=BUNDLE.nl());
  document.documentElement.lang=l;
  document.querySelectorAll('[data-t]').forEach(e=>{ e.textContent=S[e.dataset.t]; });
  document.querySelectorAll('[data-h]').forEach(a=>a.setAttribute('href',hl(a.dataset.h)));
  document.querySelectorAll('[data-l]').forEach(a=>a.classList.toggle('on',a.dataset.l===l));
  document.getElementById('burger').setAttribute('aria-label',S.menu);
  document.getElementById('zoom').setAttribute('aria-label',l==='en'?'Enlarged image':'Vergrote afbeelding');
  if(typeof applyTheme==='function') applyTheme(document.documentElement.dataset.theme);
}
const route=()=>{
  const parts=location.pathname.replace(/index\.html$/,'').split('/').filter(Boolean); let h='home';
  if(parts[0]==='projecten'&&parts[1]) h='case-'+parts[1];
  else if(parts[0]==='blog'&&parts[1]) h='art-'+parts[1];
  else if(parts[0]){ h=Object.keys(SEG.nl).find(x=>SEG.nl[x]===parts[0])||'home'; }
  return {l:'nl',h};
};
const nav=(url)=>{ if(url!==location.pathname){ history.pushState(null,'',url); go(); } else { document.documentElement.classList.remove('menu-open'); } };
document.querySelectorAll('[data-l]').forEach(a=>a.addEventListener('click',e=>{ e.preventDefault(); nav(pathOf(a.dataset.l,route().h)); }));
document.addEventListener('click',e=>{ const a=e.target.closest('a[href^="/"]'); if(!a||a.target||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0) return; const u=a.getAttribute('href'); if(u.startsWith('/media/')) return; e.preventDefault(); nav(u); });
addEventListener('popstate',go);


/* ---------- theme ---------- */
let STAR='65,40,255',DARK=false;
function applyTheme(t){ const r=document.documentElement; r.dataset.theme=t; DARK=t==='dark'; STAR=getComputedStyle(r).getPropertyValue('--star').trim()||STAR;
  const m=document.querySelector('meta[name="theme-color"]'); if(m) m.content=DARK?'#0f1114':'#fafafa';
  document.querySelectorAll('[data-theme-toggle]').forEach(b=>{ b.setAttribute('aria-pressed',DARK); b.setAttribute('aria-label',(LANG==='en'?(DARK?'Switch to light mode':'Switch to dark mode'):(DARK?'Lichte modus':'Donkere modus'))); }); }
applyTheme(window.__pick?__pick():(document.documentElement.dataset.theme||'light'));
document.querySelectorAll('[data-theme-toggle]').forEach(b=>b.addEventListener('click',()=>{ const t=DARK?'light':'dark'; try{localStorage.setItem('theme2',JSON.stringify({t,exp:window.__sun?__sun().next:Date.now()+864e5}))}catch(e){} applyTheme(t); }));
setInterval(()=>{ if(window.__pick){ const t=__pick(); if((t==='dark')!==DARK) applyTheme(t); } },60000);

/* ---------- state & helpers ---------- */
const app=document.getElementById('app'),hdr=document.getElementById('hdr'),cur=document.getElementById('cur'),curtain=document.getElementById('curtain');
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
let lenis=null;
try{ if(window.Lenis&&!RM){ lenis=new Lenis({lerp:.1,smoothWheel:true}); } }catch(e){lenis=null}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const toTop=()=>{ if(lenis) lenis.scrollTo(0,{immediate:true,force:true}); window.scrollTo(0,0); };

/* back to top */
(()=>{ const b=document.getElementById('btt'); if(!b) return;
  const upd=()=>{ const y=window.scrollY||document.documentElement.scrollTop; b.classList.toggle('on', y>window.innerHeight*.8); };
  window.addEventListener('scroll',upd,{passive:true}); if(lenis) lenis.on('scroll',upd); upd();
  b.addEventListener('click',()=>{ if(lenis) lenis.scrollTo(0,{duration:1.4}); else window.scrollTo({top:0,behavior:RM?'auto':'smooth'}); });
  const lbl=()=>b.setAttribute('aria-label',LANG==='en'?'Back to top':'Terug naar boven'); lbl(); window.addEventListener('popstate',lbl);
})();

let io=null, pars=[], growEl=null, qTimer=null;

/* blog grid: kolommen verschuiven licht bij scrollen */
function bgridPar(){ const cols=[...document.querySelectorAll('.bcol[data-sp]')]; if(!cols.length||RM||innerWidth<=720){cols.forEach(c=>c.style.transform='');return;}
  const g=document.querySelector('.bgrid').getBoundingClientRect(); const y=Math.max(-200,Math.min(g.height,innerHeight-g.top));
  cols.forEach(c=>{ c.style.transform=`translate3d(0,${(-y*parseFloat(c.dataset.sp)).toFixed(1)}px,0)`; }); }
window.addEventListener('scroll',bgridPar,{passive:true}); window.addEventListener('resize',bgridPar);
function initPage(){ setTimeout(bgridPar,0);
  if(io) io.disconnect();
  app.querySelectorAll('.media img').forEach(im=>{ const m=im.closest('.media'); if(im.complete&&im.naturalWidth) m.classList.add('ok'); else { im.addEventListener('load',()=>m.classList.add('ok'),{once:true}); im.addEventListener('error',()=>m.classList.add('ok'),{once:true}); } });
  pars=[...app.querySelectorAll('.par')];
  growEl=document.getElementById('grow');
  quotes(); filters(); form(); clock(); sliders(); hero();
}
function startReveal(){
  if(io) io.disconnect();
  io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }),{rootMargin:'0px 0px -8% 0px',threshold:.08});
  app.querySelectorAll('.rv,.h1,.h2').forEach(el=>io.observe(el));
}
function quotes(){
  clearInterval(qTimer);
  const qt=document.getElementById('qt'); if(!qt) return;
  const qa=document.getElementById('qa'),dots=[...document.querySelectorAll('#qd i')];let i=0;
  const set=(k,anim)=>{ i=(k+QUOTES.length)%QUOTES.length; const go=()=>{qt.textContent='“'+QUOTES[i][0]+'”';qa.innerHTML=`<b>${QUOTES[i][1]}</b>${QUOTES[i][2]}`;dots.forEach((d,j)=>d.classList.toggle('on',j===i));qt.classList.remove('swap')}; if(anim){qt.classList.add('swap');setTimeout(go,350)}else go(); };
  set(0,false);
  document.getElementById('qp').onclick=()=>{set(i-1,true);restart()};
  document.getElementById('qn').onclick=()=>{set(i+1,true);restart()};
  const restart=()=>{clearInterval(qTimer);qTimer=setInterval(()=>set(i+1,true),7000)}; restart();
}
let lbI=0;
function filters(){
  const f=app.querySelector('.filters'); if(!f) return;
  f.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; f.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b)); const k=b.dataset.f;
    app.querySelectorAll('.pitem').forEach(p=>{ const show=k==='all'||p.dataset.cat.split(' ').includes(k); p.classList.toggle('out',!show); if(show){p.classList.remove('in');requestAnimationFrame(()=>requestAnimationFrame(()=>p.classList.add('in')))} });
    if(lenis) lenis.resize(); });
  const lb=document.getElementById('lb');
  const vis=()=>[...app.querySelectorAll('button.pitem:not(.out)')].map(p=>+p.dataset.i);
  const open=i=>{ lbI=i; const p=PF[i]; const im=document.querySelector('#lbm img'); im.src='/media/'+p[0]+'.webp'; im.alt=p[1]+' — '+p[2];
    document.getElementById('lbc').textContent=p[3].split(' ').map(x=>CAT[x]).join(', '); document.getElementById('lbt').textContent=p[1]+' — '+p[2];
    const isCase=p[4].startsWith('case:'); const l=document.getElementById('lbl');
    document.getElementById('lbd').textContent=isCase?S.lbCase:S.lbArch(p[1]);
    if(isCase){l.href=hl('case-'+p[4].slice(5));l.removeAttribute('target');l.textContent=S.lbRead;l.style.display=''}
    else l.style.display='none';
    lb.classList.add('open'); if(lenis) lenis.stop(); };
  const close=()=>{ lb.classList.remove('open'); if(lenis) lenis.start(); };
  app.querySelectorAll('button.pitem').forEach(p=>p.addEventListener('click',()=>open(+p.dataset.i)));
  const step=d=>{ const v=vis(); const k=v.indexOf(lbI); open(v[(k+d+v.length)%v.length]); };
  document.getElementById('lbx').onclick=close; document.getElementById('lbp').onclick=()=>step(-1); document.getElementById('lbn').onclick=()=>step(1);
  document.getElementById('lbl').addEventListener('click',close);
  lb.addEventListener('click',e=>{ if(e.target===lb) close(); });
  document.onkeydown=e=>{ if(!lb.classList.contains('open')) return; if(e.key==='Escape') close(); if(e.key==='ArrowRight') step(1); if(e.key==='ArrowLeft') step(-1); };
}
let gTimer=null;
function hero(){
  clearTimeout(gTimer); const g=document.getElementById('grow'); if(!g||!g.classList.contains('gcar')) return;
  const sl=[...g.querySelectorAll('.gs')],cap=g.querySelector('#gcap'),gn=document.getElementById('gn'); let i=0;
  const set=k=>{ i=(k+sl.length)%sl.length; sl.forEach((s,j)=>{s.classList.toggle('on',j===i);s.tabIndex=j===i?0:-1}); cap.textContent=HERO[i][2]; gn.textContent=i+1; const nx=sl[(i+1)%sl.length].querySelector('img'); if(nx.loading==='lazy') nx.loading='eager'; };
  const tick=()=>{ clearTimeout(gTimer); if(RM) return; gTimer=setTimeout(()=>{ if(!g.isConnected) return; if(!g.classList.contains('paused')) set(i+1); tick(); },5000); };
  document.getElementById('gp').onclick=()=>{set(i-1);tick()}; document.getElementById('gx').onclick=()=>{set(i+1);tick()};
  g.addEventListener('mouseenter',()=>g.classList.add('paused')); g.addEventListener('mouseleave',()=>{g.classList.remove('paused');tick()});
  let sx=null; g.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true}); g.addEventListener('touchend',e=>{ if(sx===null) return; const dx=e.changedTouches[0].clientX-sx; if(Math.abs(dx)>40){set(i+(dx<0?1:-1));tick()} sx=null; });
  tick();
}
function sliders(){
  app.querySelectorAll('.slider').forEach(sl=>{ const tr=sl.querySelector('.strack'),sn=sl.querySelector('.sn'),slides=[...tr.children];
    const cur=()=>{let b=0,bd=1e9;slides.forEach((s,k)=>{const d=Math.abs(s.offsetLeft-tr.offsetLeft-tr.scrollLeft);if(d<bd){bd=d;b=k}});return b};
    const to=k=>{k=Math.max(0,Math.min(slides.length-1,k));tr.scrollTo({left:slides[k].offsetLeft-tr.offsetLeft,behavior:RM?'auto':'smooth'})};
    sl.querySelector('.sp').onclick=()=>to(cur()-1); sl.querySelector('.sx').onclick=()=>to(cur()+1);
    tr.addEventListener('scroll',()=>{sn.textContent=cur()+1},{passive:true});
    tr.addEventListener('keydown',e=>{ if(e.key==='ArrowRight'){e.preventDefault();to(cur()+1)} if(e.key==='ArrowLeft'){e.preventDefault();to(cur()-1)} });
  });
}
const zoom=document.getElementById('zoom');
document.addEventListener('click',e=>{ const im=e.target.closest('img[data-z]'); if(!im) return; zoom.querySelector('img').src=im.src; zoom.querySelector('img').alt=im.alt; zoom.classList.add('open'); zoom.scrollTop=0; if(lenis) lenis.stop(); });
const zclose=()=>{ zoom.classList.remove('open'); if(lenis) lenis.start(); };
zoom.addEventListener('click',zclose); addEventListener('keydown',e=>{ if(e.key==='Escape'&&zoom.classList.contains('open')) zclose(); });
function form(){
  const f=document.getElementById('form'); if(!f) return;
  f.addEventListener('submit',e=>{ e.preventDefault(); const note=document.getElementById('note');
    const n=document.getElementById('f-n').value.trim(),em=document.getElementById('f-e').value.trim(),m=document.getElementById('f-m').value.trim();
    if(!n||!/^\S+@\S+\.\S+$/.test(em)||!m){ note.textContent=S.fErr; return; }
    if(document.getElementById('f-h').value){ note.innerHTML=S.fOk(n.replace(/</g,'&lt;')); return; }
    const btn=f.querySelector('button[type=submit]'); btn.disabled=true; note.textContent=S.fBusy;
    const subj=document.getElementById('f-s').value;
    fetch('https://formsubmit.co/ajax/'+MAIL,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},
      body:JSON.stringify({naam:n,email:em,onderwerp:subj,bericht:m,taal:LANG,pagina:location.href,_replyto:em,_subject:S.fSubj+' — '+subj,_template:'table',_captcha:'false'})})
     .then(r=>r.ok?r.json():Promise.reject(r.status)).then(d=>{ if(d&&String(d.success)!=='false'){ note.innerHTML=S.fOk(n.replace(/</g,'&lt;')); f.reset(); } else throw 0; })
     .catch(()=>{ note.innerHTML=S.fFail; }).finally(()=>{ btn.disabled=false; }); });
}
function clock(){ const c=document.getElementById('clock'); if(!c) return; const t=()=>{ try{c.textContent=new Intl.DateTimeFormat('nl-NL',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/Amsterdam'}).format(new Date())}catch(e){} }; t(); }
setInterval(clock,20000);

/* ---------- router + transitions ---------- */
function resolve(){
  const rt=route(); setLang(rt.l); const h=rt.h;
  if(h.startsWith('case-')){ const AL={'eneco-app':'eneco','eneco-np':'eneco','eneco-retail':'eneco',ockto:'ockto-ds'}; const sl=AL[h.slice(5)]||h.slice(5); const c=CD.find(x=>x.slug===sl); if(c) return {key:'portfolio',h:'case-'+c.slug,c,html:V.case(c),title:c.client+' — '+c.title,full:c.client+': '+c.title+' — Project | De Merkenstudio',desc:clip(c.client+'-project van De Merkenstudio (Bram Peulers). '+c.intro)}; }
  if(h.startsWith('art-')){ const a=ARTS.find(x=>x.slug===h.slice(4)); if(a) return {key:'artikelen',h,a,html:V.art(a),title:a.title,full:a.title+' | De Merkenstudio',desc:clip(a.summary+' '+a.body)}; }
  const k=V[h]&&h!=='case'&&h!=='art'?h:'home';
  return {key:k,h:k,html:V[k](),title:S.titles[k],full:FULL[LANG][k]||S.titles[k]+' — De Merkenstudio',desc:META[LANG][k]};
}
function render(){
  const r=resolve(); app.innerHTML=r.html; fixLinks(app); setHead(r,r.h); window.__route=r.h; document.querySelectorAll('[data-l]').forEach(x=>x.setAttribute('href',pathOf(x.dataset.l,r.h)));
  document.querySelectorAll('.nav a').forEach(a=>a.classList.toggle('on',a.dataset.r===r.key));
  toTop(); initPage(); if(lenis) lenis.resize();
}
let busy=false;
async function go(){
  document.documentElement.classList.remove('menu-open');
  if(busy) return; busy=true;
  if(!RM){ curtain.classList.add('down'); curtain.classList.remove('up'); curtain.offsetHeight; curtain.classList.remove('down'); await sleep(950); }
  render();
  if(!RM){ await sleep(80); curtain.classList.add('up'); await sleep(350); }
  startReveal(); busy=false;
}
document.getElementById('burger').onclick=()=>document.documentElement.classList.toggle('menu-open');

/* ---------- start ---------- */
render();
requestAnimationFrame(()=>{ curtain.classList.add('up'); setTimeout(startReveal,120); });

/* ---------- cursor ---------- */
let mx=innerWidth/2,my=innerHeight/2,cx=mx,cy=my;
addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY});
document.addEventListener('mouseover',e=>{ const t=e.target.closest('[data-c],a,button,input,textarea,select,img[data-z]'); if(t&&t.matches('img[data-z]')){cur.classList.remove('link');cur.classList.add('view');cur.querySelector('span').textContent=S.zoom;return} cur.querySelector('span').textContent=S.view; cur.classList.remove('link','view'); if(!t) return; cur.classList.add(t.dataset.c==='view'?'view':'link'); });

/* ---------- stars ---------- */
const cv=document.getElementById('stars'),cx2=cv.getContext('2d');let stars=[],W=0,H=0,DPR=Math.min(2,devicePixelRatio||1);
function sizeStars(){ W=innerWidth;H=innerHeight;cv.width=W*DPR;cv.height=H*DPR;cx2.setTransform(DPR,0,0,DPR,0,0); stars=Array.from({length:Math.round(W*H/26000)},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*4+3,a:Math.random()*.5+.5,s:Math.random()*.02+.004,p:Math.random()*6.3,z:Math.random()*.6+.2})); }
sizeStars(); addEventListener('resize',sizeStars);

/* ---------- main loop ---------- */
let lastY=0;
function loop(t){
  if(lenis) lenis.raf(t);
  const y=lenis?lenis.scroll:scrollY;
  hdr.classList.toggle('solid',y>20);
  if(!document.documentElement.classList.contains('menu-open')) hdr.classList.toggle('hide',y>lastY+2&&y>200 ? true : (y<lastY-2?false:hdr.classList.contains('hide')));
  lastY=y;
  cx+=(mx-cx)*.18; cy+=(my-cy)*.18; cur.style.transform=`translate(${cx}px,${cy}px)`;
  if(!RM){
    const vh=innerHeight;
    for(const p of pars){ const r=p.parentElement.getBoundingClientRect(); if(r.bottom<-50||r.top>vh+50) continue; const k=(r.top+r.height/2-vh/2)/vh; p.style.transform=`translate3d(0,${Math.max(-9,Math.min(9,-k*12)).toFixed(2)}%,0)`; }
    if(growEl){ const r=growEl.getBoundingClientRect(); const k=Math.max(0,Math.min(1,1-(r.top-vh*.15)/(vh*.75))); const gsc=.86+.14*k; growEl.style.transform=`scale(${gsc.toFixed(4)})`; growEl.style.borderRadius=`${(28/gsc).toFixed(1)}px`; const gi=growEl.querySelector('.gstack'); if(gi){ const c=(r.top+r.height/2-vh/2)/vh; gi.style.transform=`translate3d(0,${Math.max(-11,Math.min(11,-c*16)).toFixed(2)}%,0)`; } }
  }
  cx2.clearRect(0,0,W,H); const ox=(mx/W-.5)*10, oy=(my/H-.5)*10;
  for(const s of stars){ s.p+=s.s; if(!RM){ s.y-=s.z*.05; if(s.y<-2) s.y=H+2; } const a=s.a*(.55+.45*Math.sin(s.p)); cx2.fillStyle=`rgba(${STAR},${(a*(DARK?.16:.13)).toFixed(3)})`; const px=s.x+ox*s.z,py=(s.y-y*.03*s.z%H+H)%H+oy*s.z,R=s.r,k=R*.14; cx2.beginPath(); cx2.moveTo(px,py-R); cx2.quadraticCurveTo(px+k,py-k,px+R,py); cx2.quadraticCurveTo(px+k,py+k,px,py+R); cx2.quadraticCurveTo(px-k,py+k,px-R,py); cx2.quadraticCurveTo(px-k,py-k,px,py-R); cx2.fill(); }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
}
