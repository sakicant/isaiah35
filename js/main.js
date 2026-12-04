/* =========================================================
   Isaiah 35 - site logic
   >>> SVE LINKOVE MIJENJAŠ SAMO OVDJE <<<
   ========================================================= */
const CFG = {
  youtube:   "https://www.youtube.com/@isaiah3580",
  spotify:   "https://open.spotify.com/artist/2w8mKqBdzveJeXG5ONq4vE",
  instagram: "https://www.instagram.com/isaiah35music/",
  email:     "isaiah35music@gmail.com",
  phones: [                                           // kontakt osobe, redom kako se prikazuju
    { n:"Mate",   p:"+385 95 1999 798" },
    { n:"Srđana", p:"+385 98 814 201" }
  ],
  studio:    "Antonio Digital",                       // potpis izrade u podnozju
  studioUrl: "https://antoniodigital.com",            // prazno = samo tekst, bez linka
  heroVideo: "assets/video/hero",
  featured:  "QsXkohOEkKs"
};

/* Pjesme - newest first. own:true = autorska pjesma benda */
const SONGS = [
  { id:"QsXkohOEkKs", t:"HVALA TI",                 len:"3:12", yr:"2025", own:true,
    hr:"glazba i tekst: Josip Batinica", en:"music & lyrics: Josip Batinica" },
  { id:"IogFZvH5sGI", t:"BUDITE JAKI",              len:"3:47", yr:"2025", own:true,
    hr:"Mate Skračić / Jakov Šeneta · tekst po Iz 35,1-6",
    en:"Mate Skračić / Jakov Šeneta · lyrics from Isaiah 35:1-6" },
  { id:"KzQy8VaEhEc", t:"KAD KAŽEŠ: DA!",           len:"4:30", yr:"2024", own:true, feat:"ft. Andrej Grozdanov",
    hr:"glazba i tekst: Mateja Šeneta Skračić", en:"music & lyrics: Mateja Šeneta Skračić" },
  { id:"4t1eEM37MgA", t:"IMELA (Hvala)",            len:"5:58", yr:"2024",
    hr:"obrada: Thank You - Nathaniel Bassey ft. Enitan Adaba",
    en:"cover of: Thank You - Nathaniel Bassey ft. Enitan Adaba" },
  { id:"EYmLB_O4GPY", t:"BLAGOSLOV",                len:"5:47", yr:"2022", feat:"ft. Andrej Grozdanov",
    hr:"obrada: The Blessing - Elevation Worship / Kari Jobe",
    en:"cover of: The Blessing - Elevation Worship / Kari Jobe" },
  { id:"JQZpy_VKs8s", t:"ŠAPAT",                    len:"5:35", yr:"2022",
    hr:"obrada: Whisper - Jason Upton", en:"cover of: Whisper - Jason Upton" },
  { id:"ncLOHtwb-kg", t:"POBJEDNIK JE ISUS KRIST",  len:"5:15", yr:"2022",
    hr:"obrada: Victory Belongs to Jesus - Todd Dulaney",
    en:"cover of: Victory Belongs to Jesus - Todd Dulaney" },
  { id:"yyCjM1akmzc", t:"PREDAJEM TUGU",            len:"7:07", yr:"2022", feat:"w/ Andrea Gelemanović",
    hr:"obrada: Trading My Sorrows - Darrell Evans",
    en:"cover of: Trading My Sorrows - Darrell Evans" }
];

const MEMBERS = [
  { n:"Mateja Šeneta Skračić", hr:"vodeći vokal",                  en:"lead vocals" },
  { n:"Srđana Pažanin",        hr:"vokal",                          en:"vocals" },
  { n:"Petra Mikulić",         hr:"vokal, klavijature",             en:"vocals, keyboards" },
  { n:"Judita Kočiš",          hr:"vokal, klavijature",             en:"vocals, keyboards" },
  { n:"Mate Skračić",          hr:"akustična i električna gitara",  en:"acoustic & electric guitar" },
  { n:"David Delić",           hr:"akustična gitara",               en:"acoustic guitar" },
  { n:"Josip Batinica",        hr:"bas-gitara, prateći vokal",      en:"bass guitar, backing vocals" },
  { n:"Borna Jonjić",          hr:"bubnjevi i udaraljke",           en:"drums & percussion" },
  { n:"Marijan Kuvačić",       hr:"udaraljke, truba, produkcija",   en:"percussion, trumpet, production" },
  { n:"Daniel Althaller",      hr:"udaraljke",                      en:"percussion" }
];

/* Nastupi. Najnoviji prvi. Dodaj novi red i to je sve:
   i lista na stranici i podaci za trazilice (Event) rade se iz ovoga.
   d = datum YYYY-MM-DD, t = pocetak HH:MM (moze izostati),
   place = pozornica ili dvorana, city = mjesto, hr/en = naziv dogadaja */
const GIGS = [
  { d:"2025-07-15", t:"21:00", place:"Trg kneza Branimira", city:"Vodice",
    hr:"\u0110ardin je IN", en:"\u0110ardin je IN" }
];

/* ================= i18n ================= */
const T = {
  hr: {
    "doc.title":"Isaiah 35 - worship collective iz Šibenika",
    "doc.desc":"Isaiah 35 je kršćanski worship collective iz Šibenika, okupljen 2022. oko pjesme Budite jaki (Iz 35,1-6). Poslušaj pjesme, pogledaj nastupe i pozovi nas na svirku.",
    "skip":"Preskoči na sadržaj",
    "nav.about":"O nama","nav.music":"Glazba","nav.live":"Nastupi","nav.contact":"Kontakt",
    "hero.kicker":"Worship collective · Šibenik · od 2022.",
    "hero.l1":"Pustinja će","hero.l2":"procvjetati",
    "hero.verse":"„Nek' se uzraduje pustinja, zemlja sasušena.” <span>- Iz 35,1</span>",
    "hero.lede":"Sviramo da bi se Bog slavio, a ljudi ohrabrili. Novi singlovi, nastupi po Dalmaciji i poziv svakome koji traži više.",
    "hero.listen":"Slušaj sada","hero.book":"Pozovi nas na svirku",
    "about.eyebrow":"01 - O nama",
    "about.h2":"Bend koji je nastao iz jednog poglavlja",
    "about.p1":"<strong>Isaiah 35</strong> okupio se 2022., ali počelo je ranije - za vrijeme izolacije Mate Skračić i Jakov Šeneta spojili su snage i napisali <em>Budite jaki<\/em>, na riječi 35. poglavlja Knjige proroka Izaije. To je prva pjesma koju su napisali članovi benda i pjesma oko koje se bend formirao. Po njoj smo uzeli i ime - u nadi da njezina poruka postane naš identitet.",
    "about.p2":"Slavimo jednoga Boga Oca, povezujemo kršćanske glazbenike i širimo Radosnu vijest. Većina nas je iz Šibenika i okolice, ali namjera je od početka bila okupiti glazbenike istih poriva iz cijele Hrvatske i šire - i tako kroz pjesme graditi snažnu mrežu Kraljevstva na ovim prostorima.",
    "about.p3":"Vjerujemo da nam je Isus ostavio baštinu u kojoj slijepi vide, hromi hodaju, bolesni ozdravljaju i sužnji izlaze na slobodu. Sviramo u crkvama, na trgovima i na festivalima - isti set jednako dobro leži pred dvjesto ljudi na ljetnoj pozornici i pred dvadeset u crkvi.",
    "about.pil1.h":"Slavljenje","about.pil1.p":"Glazba je prvo molitva, a onda nastup. Tako i pišemo.",
    "about.pil2.h":"Zajedništvo","about.pil2.p":"Otvoreni smo za suradnju s glazbenicima iz cijele Hrvatske i regije.",
    "about.rosterH":"Postava","music.own":"autorska","music.playing":"svira",
    "lb.note":"Fotografije © Isaiah 35 · sva prava pridržana",
    "music.eyebrow":"02 - Glazba","music.h2":"Pusti i ostani malo",
    "music.videoNote":"Official video · YouTube",
    "music.ytSub":"Videi i live snimke","music.spSub":"Singlovi i playliste","music.igSub":"Najave i backstage",
    "live.eyebrow":"03 - Nastupi","live.h2":"Gdje smo bili, gdje idemo",
    "live.pastH":"Bili smo","live.g1n":"· Đardin je IN · 21:00","live.now":"danas",
    "live.g2":"Trgovi, crkve i festivali po Šibensko-kninskoj županiji",
    "live.ctaTxt":"Organiziraš događaj?","live.ctaLink":"Provjeri slobodne datume →",
    "contact.eyebrow":"04 - Kontakt","contact.h2":"Javi se. Odgovaramo brzo.",
    "contact.lede":"Za svirke, suradnje, snimanja ili samo da se pozdravimo - pošalji par rečenica o događaju, datumu i mjestu.",
    "contact.email":"E-mail","contact.phone":"Telefon","contact.base":"Baza",
    "form.name":"Ime i prezime","form.from":"Organizator","form.when":"Datum i mjesto",
    "form.msg":"Poruka","form.send":"Pošalji upit",
    "form.note":"Otvara tvoj mail program s ispunjenom porukom.",
    "foot.verse":"„I bit će tamo staza, put, i zvat će se Sveti put.” - Iz 35,8",
    "foot.contactH":"Kontakt","foot.navH":"Stranica","foot.listenH":"Slušaj i prati","foot.by":"Web izradio:","foot.top":"Na vrh ↑"
  },
  en: {
    "doc.title":"Isaiah 35 - worship collective from Šibenik, Croatia",
    "doc.desc":"Isaiah 35 is a Christian worship collective from Šibenik, Croatia, formed in 2022 around the song Budite jaki (Isaiah 35:1-6). Listen to the songs, see the shows and book the band.",
    "skip":"Skip to content",
    "nav.about":"About","nav.music":"Music","nav.live":"Live","nav.contact":"Contact",
    "hero.kicker":"Worship collective · Šibenik, Croatia · since 2022",
    "hero.l1":"The desert","hero.l2":"will bloom",
    "hero.verse":"“Let the wilderness and the dry land be glad.” <span>- Isaiah 35:1</span>",
    "hero.lede":"We play so that God is praised and people walk away encouraged. New singles, shows across Dalmatia, and an open invitation to anyone looking for more.",
    "hero.listen":"Listen now","hero.book":"Book the band",
    "about.eyebrow":"01 - About",
    "about.h2":"A band that grew out of one chapter",
    "about.p1":"<strong>Isaiah 35</strong> came together in 2022, but it started earlier - during lockdown Mate Skračić and Jakov Šeneta combined their talents and wrote <em>Budite jaki<\/em> (Be strong), on the words of the 35th chapter of the Book of Isaiah. It is the first song written by members of the band, and the song the band formed around. We took our name from it, hoping its message would become our identity.",
    "about.p2":"We celebrate the one God the Father, connect Christian musicians and spread the Good News. Most of us are from Šibenik and the surrounding area, but the intention from day one was to gather musicians of the same motives from all over Croatia and beyond - building a strong network of the Kingdom through songs in this region.",
    "about.p3":"We believe Jesus left us a legacy where the blind see, the lame walk, the sick are healed and the captives are set free. We play in churches, on town squares and at festivals - the same set works in front of two hundred people on a summer stage and twenty in a church.",
    "about.pil1.h":"Worship","about.pil1.p":"The music is prayer first, a performance second. We write it that way.",
    "about.pil2.h":"Community","about.pil2.p":"Open to working with musicians from across Croatia and the wider region.",
    "about.rosterH":"Line-up","music.own":"original","music.playing":"now playing",
    "lb.note":"Photos © Isaiah 35 · all rights reserved",
    "music.eyebrow":"02 - Music","music.h2":"Press play and stay a while",
    "music.videoNote":"Official video · YouTube",
    "music.ytSub":"Videos and live sets","music.spSub":"Singles and playlists","music.igSub":"Announcements and backstage",
    "live.eyebrow":"03 - Live","live.h2":"Where we have played, where we are going",
    "live.pastH":"Played","live.g1n":"· Đardin je IN · 21:00","live.now":"today",
    "live.g2":"Town squares, churches and festivals across Šibenik-Knin County",
    "live.ctaTxt":"Running an event?","live.ctaLink":"Check open dates →",
    "contact.eyebrow":"04 - Contact","contact.h2":"Get in touch. We reply fast.",
    "contact.lede":"For shows, collaborations, recordings or just to say hello - send a few lines about the event, the date and the place.",
    "contact.email":"E-mail","contact.phone":"Phone","contact.base":"Based in",
    "form.name":"Full name","form.from":"Organiser","form.when":"Date and place",
    "form.msg":"Message","form.send":"Send enquiry",
    "form.note":"Opens your mail app with the message filled in.",
    "foot.verse":"“And a highway shall be there, and it shall be called the Way of Holiness.” - Isaiah 35:8",
    "foot.contactH":"Contact","foot.navH":"Pages","foot.listenH":"Listen and follow","foot.by":"Website by","foot.top":"Back to top ↑"
  }
};

const $  = (s,r=document)=>r.querySelector(s);
const $$ = (s,r=document)=>[...r.querySelectorAll(s)];

/* ================= language ================= */
function setLang(lang,push=true){
  if(!T[lang]) lang="hr";
  const d=T[lang];
  $$("[data-i18n]").forEach(el=>{
    const v=d[el.dataset.i18n];
    if(v!=null) el.innerHTML=v;
  });
  document.documentElement.lang=lang;
  if(d["doc.title"]) document.title=d["doc.title"];
  const md=$('meta[name="description"]'); if(md&&d["doc.desc"]) md.setAttribute("content",d["doc.desc"]);
  $$(".lang button").forEach(b=>b.classList.toggle("is-on",b.dataset.lang===lang));
  if(typeof renderGigs==="function") renderGigs();
  if(typeof renderMadeBy==="function") renderMadeBy();
  try{localStorage.setItem("i35lang",lang)}catch(e){}
  if(push){
    const u=new URL(location.href);
    lang==="hr" ? u.searchParams.delete("lang") : u.searchParams.set("lang",lang);
    history.replaceState(null,"",u);
  }
  applyLinks();renderTracks();renderRoster();renderSpotify();
}

function initLang(){
  let lang=new URL(location.href).searchParams.get("lang");
  if(!lang){ try{lang=localStorage.getItem("i35lang")}catch(e){} }
  if(!lang) lang=(navigator.language||"hr").toLowerCase().startsWith("hr")?"hr":"en";
  setLang(lang,false);
  $$(".lang button").forEach(b=>b.addEventListener("click",()=>setLang(b.dataset.lang)));
}

/* ================= links ================= */
const SOCIAL_SVG={
  // sluzbeni brand glifovi (simple-icons, CC0)
  youtube:'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" fill="currentColor"/></svg>',
  spotify:'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.94.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" fill="currentColor"/></svg>',
  instagram:'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" fill="currentColor"/></svg>'
};

function applyLinks(){
  // stream kartice + hero CTA
  $$("[data-link]").forEach(el=>{
    const k=el.dataset.link;
    let href=CFG[k]||"";
    if(k==="email" && href) href="mailto:"+href;
    if(k==="phone" && href) href="tel:"+href.replace(/\s/g,"");
    if(!href){
      if(el.classList.contains("stream")) el.classList.add("is-off");
      const row=el.closest(".contacts li");
      if(row) row.hidden=true;
      return;
    }
    el.classList.remove("is-off");
    // ikona kartice dolazi iz SOCIAL_SVG, da glif postoji na jednom mjestu
    const ico=el.querySelector(".stream__ico");
    if(ico && SOCIAL_SVG[k]){
      const tmp=document.createElement("div");
      tmp.innerHTML=SOCIAL_SVG[k];
      const svg=tmp.firstElementChild;
      svg.setAttribute("class","stream__ico");
      ico.replaceWith(svg);
    }
    // Adresu postavljamo uvijek. Ranije se preskakalo sve sto u HTML-u vec
    // ima href koji pocinje s "#", a svi ti linkovi imaju href="#" kao
    // zamjenu, pa kartice i mail nisu nikamo vodili.
    if(el.tagName==="A"){
      el.href=href;
      if(href.startsWith("mailto:")||href.startsWith("tel:")){
        el.removeAttribute("target"); el.removeAttribute("rel");
      } else {
        el.target="_blank"; el.rel="noopener";
      }
    }
    const row=el.closest(".contacts li"); if(row){row.hidden=false;el.textContent=CFG[k];}
    // hero gumb vodi na sekciju Glazba, ne izvan stranice
    if(el.classList.contains("btn")&&k==="youtube"){
      el.href="#glazba"; el.removeAttribute("target"); el.removeAttribute("rel");
    }
  });

  // social ikone u kontaktu
  const box=$("#socials");
  if(box){
    box.innerHTML="";
    ["youtube","spotify","instagram"].forEach(k=>{
      if(!CFG[k]) return;
      const a=document.createElement("a");
      a.href=CFG[k];a.target="_blank";a.rel="noopener";
      a.setAttribute("aria-label",k);
      a.innerHTML=SOCIAL_SVG[k];
      box.appendChild(a);
    });
  }
}


/* ================= kontakt telefoni ================= */
function renderPhones(){
  // sekcija Kontakt na stranici
  const ul=$(".contacts");
  if(ul){
    $$("li[data-phone]",ul).forEach(li=>li.remove());
    const first=ul.firstElementChild;
    (CFG.phones||[]).forEach(o=>{
      if(!o || !o.p) return;
      const li=document.createElement("li");
      li.setAttribute("data-phone","");
      const s=document.createElement("span"); s.textContent=o.n;
      const a=document.createElement("a");
      a.href="tel:"+o.p.replace(/\s/g,"");
      a.textContent=o.p;
      li.appendChild(s); li.appendChild(a);
      ul.insertBefore(li, first);
    });
  }

  // isti podaci u podnozju (vidljivo samo na mobitelu)
  const fl=$("#footContacts");
  if(fl){
    fl.innerHTML="";
    (CFG.phones||[]).forEach(o=>{
      if(!o || !o.p) return;
      const li=document.createElement("li");
      const a=document.createElement("a");
      a.href="tel:"+o.p.replace(/\s/g,"");
      a.textContent=o.n+": "+o.p;
      li.appendChild(a); fl.appendChild(li);
    });
    if(CFG.email){
      const li=document.createElement("li");
      const a=document.createElement("a");
      a.href="mailto:"+CFG.email; a.textContent=CFG.email;
      a.className="foot__mailLink";
      li.appendChild(a); fl.appendChild(li);
    }
  }
}

/* ================= nav ================= */
function initNav(){
  const nav=$("#nav"),menu=$("#menu"),burger=$("#burger");
  const onScroll=()=>nav.classList.toggle("is-stuck",scrollY>20);
  onScroll();addEventListener("scroll",onScroll,{passive:true});

  const close=()=>{menu.classList.remove("is-open");burger.setAttribute("aria-expanded","false");document.body.classList.remove("menu-open")};
  burger.addEventListener("click",()=>{
    const open=menu.classList.toggle("is-open");
    burger.setAttribute("aria-expanded",String(open));
    document.body.classList.toggle("menu-open",open);
  });
  $$("#menu a").forEach(a=>a.addEventListener("click",close));
  addEventListener("keydown",e=>{if(e.key==="Escape")close()});
}

/* ================= YouTube facade ================= */
function initPlayer(){
  const f=$(".player__facade");if(!f)return;
  const id=f.dataset.ytId||CFG.featured;
  currentId=id;
  f.addEventListener("click",()=>swapVideo(id));
}


/* ================= tracks + roster ================= */
function renderTracks(){
  const ol=$("#tracks");if(!ol)return;
  const lang=document.documentElement.lang;
  ol.innerHTML="";
  SONGS.forEach(sg=>{
    const li=document.createElement("li");
    li.className="track";
    li.innerHTML=`
      <button type="button" class="track__btn" data-id="${sg.id}" aria-label="${sg.t}">
        <span class="track__thumb"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/${sg.id}/mqdefault.jpg">
          <span class="track__p"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span>
        </span>
        <span class="track__txt">
          <span class="track__t">${sg.t}${sg.own?` <b class="track__badge">${T[lang]["music.own"]}</b>`:""}${sg.feat?` <em>${sg.feat}</em>`:""}</span>
          <span class="track__o">${sg[lang]||sg.hr}</span>
        </span>
        <span class="track__len">${sg.yr}<i>${sg.len}</i></span>
      </button>`;
    ol.appendChild(li);
  });
  $$(".track__btn").forEach(b=>b.addEventListener("click",()=>swapVideo(b.dataset.id)));
  markActive(currentId);
}

function renderRoster(){
  const ul=$("#roster");if(!ul)return;
  const lang=document.documentElement.lang;
  ul.innerHTML="";
  MEMBERS.forEach(m=>{
    const li=document.createElement("li");
    li.innerHTML=`<strong>${m.n}</strong><span>${m[lang]||m.hr}</span>`;
    ul.appendChild(li);
  });
}

let currentId=null;
function markActive(id){
  $$(".track").forEach(t=>t.classList.toggle("is-on",t.querySelector(".track__btn")?.dataset.id===id));
}

function swapVideo(id){
  const song=SONGS.find(s=>s.id===id)||SONGS[0];
  currentId=id;
  const box=$("#player");if(!box)return;
  box.innerHTML="";
  const i=document.createElement("iframe");
  i.src=`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`;
  i.title=`Isaiah 35 - ${song.t}`;
  i.allow="accelerometer;autoplay;clipboard-write;encrypted-media;gyroscope;picture-in-picture";
  i.allowFullscreen=true;
  box.appendChild(i);
  markActive(id);
  box.scrollIntoView({behavior:"smooth",block:"center"});
}


/* ================= spotify embed ================= */
function renderSpotify(){
  const box=$("#spotify");if(!box)return;
  const m=(CFG.spotify||"").match(/open\.spotify\.com\/(artist|album|playlist|track)\/([A-Za-z0-9]+)/);
  if(!m){box.hidden=true;return;}
  box.hidden=false;
  if(box.dataset.id===m[2])return;
  box.dataset.id=m[2];
  box.innerHTML=`<iframe src="https://open.spotify.com/embed/${m[1]}/${m[2]}?theme=0" width="100%" height="352" frameborder="0" loading="lazy" title="Isaiah 35 na Spotifyu" allow="autoplay;clipboard-write;encrypted-media;fullscreen;picture-in-picture"></iframe>`;
}

/* ================= hero video ================= */
function initHeroVideo(){
  const bg=$(".hero__bg");if(!bg||!CFG.heroVideo)return;
  // Namjerno NE gasimo video na prefers-reduced-motion: na Windowsima je ta
  // postavka vezana uz animacije sustava, pa bi hero nestao vecini desktop korisnika.
  // Video je bez zvuka, spor i dekorativan. Za povrat: vrati provjeru ispod.
  if(navigator.connection?.saveData)return;

  const v=document.createElement("video");
  v.muted=true;v.loop=true;v.playsInline=true;v.autoplay=true;v.preload="metadata";
  v.setAttribute("aria-hidden","true");
  v.className="hero__video";
  v.poster="assets/img/hero-poster.jpg?v=4";
  const q="?v=4";  // podigni broj kad zamijenis hero video, da preglednici ne serviraju stari iz cachea
  v.innerHTML=`<source src="${CFG.heroVideo}.webm${q}" type="video/webm"><source src="${CFG.heroVideo}.mp4${q}" type="video/mp4">`;
  v.addEventListener("loadeddata",()=>v.classList.add("is-on"),{once:true});
  v.addEventListener("error",()=>v.remove());
  bg.prepend(v);
  v.play().catch(()=>{});
}

/* ================= form -> mailto ================= */
function initForm(){
  const f=$("#form");if(!f)return;
  f.addEventListener("submit",e=>{
    e.preventDefault();
    if(!f.reportValidity())return;
    const d=new FormData(f);
    const lang=document.documentElement.lang;
    const subj=(lang==="hr"?"Upit za svirku - ":"Booking enquiry - ")+(d.get("name")||"");
    const body=[
      (lang==="hr"?"Ime: ":"Name: ")+(d.get("name")||""),
      (lang==="hr"?"Organizator: ":"Organiser: ")+(d.get("org")||"-"),
      (lang==="hr"?"Datum i mjesto: ":"Date and place: ")+(d.get("when")||"-"),
      "",
      d.get("msg")||""
    ].join("\n");
    const to=CFG.email||"";
    location.href=`mailto:${to}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
    f.classList.add("is-sent");
  });
}

/* ================= reveal + placeholders ================= */
function initReveal(){
  const els=$$(".sec > .wrap > *, .hero__in > *, .gal__i, .stream, .player");
  els.forEach(el=>el.classList.add("rv"));
  const io=new IntersectionObserver((en)=>{
    en.forEach(e=>{if(e.isIntersecting){e.target.classList.add("is-in");io.unobserve(e.target)}});
  },{rootMargin:"0px 0px -8% 0px",threshold:.08});
  els.forEach((el,i)=>{el.style.transitionDelay=(Math.min(i,6)*55)+"ms";io.observe(el)});
}

function initPlaceholders(){
  $$("img[data-ph]").forEach(img=>{
    img.addEventListener("error",()=>{
      const fig=img.closest(".gal__i");
      if(fig) fig.classList.add("is-ph");
      img.remove();
    },{once:true});
  });
}




/* ================= potpis izrade ================= */
function renderMadeBy(){
  const box=$("#madeBy"); if(!box) return;
  const ime=CFG.studio||""; if(!ime){ box.textContent=""; return; }
  const lang=document.documentElement.lang==="en"?"en":"hr";
  const rijec=(T[lang]&&T[lang]["foot.by"])||"Web izradio:";
  box.textContent=rijec+" ";
  if(CFG.studioUrl){
    const a=document.createElement("a");
    a.href=CFG.studioUrl; a.target="_blank"; a.rel="noopener";
    a.textContent=ime; box.appendChild(a);
  } else {
    box.appendChild(document.createTextNode(ime));
  }
}

/* ================= nastupi + Event podaci ================= */

/* ljetno racunanje vremena u Hrvatskoj: od zadnje nedjelje u ozujku
   do zadnje nedjelje u listopadu je +02:00, inace +01:00 */
function hrOffset(iso){
  const [y,m,d]=iso.split("-").map(Number);
  const lastSun=mm=>{const dt=new Date(Date.UTC(y,mm,0));dt.setUTCDate(dt.getUTCDate()-dt.getUTCDay());return dt.getUTCDate();};
  const ljeto=(m>3&&m<10)||(m===3&&d>=lastSun(3))||(m===10&&d<lastSun(10));
  return ljeto?"+02:00":"+01:00";
}

function gigDate(iso){
  const [y,m,d]=iso.split("-");
  return Number(d)+"."+Number(m)+"."+y+".";
}

function renderGigs(){
  const ol=$("#gigs"); if(!ol) return;
  const lang=document.documentElement.lang==="en"?"en":"hr";
  ol.innerHTML="";
  [...GIGS].sort((a,b)=>b.d.localeCompare(a.d)).forEach(g=>{
    const li=document.createElement("li");
    const dd=document.createElement("span");
    dd.className="gigs__d"; dd.textContent=gigDate(g.d);
    const tt=document.createElement("span");
    tt.className="gigs__t";
    tt.textContent=[g.city,g.place].filter(Boolean).join(" - ");
    const naziv=g[lang]||g.hr||"";
    const dodatak=[naziv,g.t].filter(Boolean).join(" \u00b7 ");
    if(dodatak){
      const em=document.createElement("em");
      em.textContent=" \u00b7 "+dodatak;
      tt.appendChild(em);
    }
    li.appendChild(dd); li.appendChild(tt);
    ol.appendChild(li);
  });
}

/* Event podaci u postojeci JSON-LD, da trazilice mogu prikazati svirke */
function addEventsLD(){
  const el=$("#ld"); if(!el||!GIGS.length) return;
  let data;
  try{ data=JSON.parse(el.textContent); }catch(e){ return; }
  const base=(data.url||"").replace(/\/$/,"");
  const bend={"@type":"MusicGroup","name":"Isaiah 35","@id":base+"/#isaiah35"};
  data["@id"]=base+"/#isaiah35";
  data.event=GIGS.map(g=>{
    const ev={
      "@type":"MusicEvent",
      "name":"Isaiah 35"+(g.hr?" - "+g.hr:""),
      "startDate":g.d+(g.t?"T"+g.t+":00"+hrOffset(g.d):""),
      "eventStatus":"https://schema.org/EventScheduled",
      "eventAttendanceMode":"https://schema.org/OfflineEventAttendanceMode",
      "location":{
        "@type":"Place",
        "name":g.place||g.city,
        "address":{"@type":"PostalAddress","addressLocality":g.city,"addressCountry":"HR"}
      },
      "performer":bend,
      "organizer":bend,
      "url":base+"/#nastupi"
    };
    if(data.image) ev.image=data.image;
    return ev;
  });
  el.textContent=JSON.stringify(data,null,2);
}

/* ================= lightbox ================= */
function initLightbox(){
  const gal=$("#gal"), lb=$("#lb"), box=$("#lbImg"), cap=$("#lbCap");
  if(!gal||!lb||!box) return;
  const imgs=$$("img",gal);
  if(!imgs.length) return;
  let idx=0, lastFocus=null;

  const srcOf=el=>el.dataset.full||el.currentSrc||el.src;

  function show(i){
    idx=(i+imgs.length)%imgs.length;
    const el=imgs[idx];
    box.style.backgroundImage='url("'+srcOf(el)+'")';
    cap.textContent=el.alt||"";
    [idx+1,idx-1].forEach(j=>{ const n=imgs[(j+imgs.length)%imgs.length]; new Image().src=srcOf(n); });
  }
  function openLb(i){
    lastFocus=document.activeElement;
    show(i);
    lb.hidden=false; lb.setAttribute("aria-hidden","false");
    document.body.classList.add("lb-open");
    requestAnimationFrame(()=>lb.classList.add("is-on"));
    $("#lbX").focus();
  }
  function closeLb(){
    lb.classList.remove("is-on"); lb.setAttribute("aria-hidden","true");
    document.body.classList.remove("lb-open");
    setTimeout(()=>{ lb.hidden=true; box.style.backgroundImage=""; },300);
    if(lastFocus&&lastFocus.focus) lastFocus.focus();
  }

  $$(".gal__i",gal).forEach((fig,i)=>{
    fig.addEventListener("click",()=>openLb(i));
    fig.setAttribute("tabindex","0");
    fig.setAttribute("role","button");
    fig.addEventListener("keydown",e=>{
      if(e.key==="Enter"||e.key===" "){ e.preventDefault(); openLb(i); }
    });
  });

  $("#lbX").addEventListener("click",closeLb);
  $("#lbP").addEventListener("click",e=>{e.stopPropagation();show(idx-1)});
  $("#lbN").addEventListener("click",e=>{e.stopPropagation();show(idx+1)});
  lb.addEventListener("click",e=>{ if(!e.target.closest(".lb__x,.lb__nav")) closeLb(); });
  document.addEventListener("keydown",e=>{
    if(lb.hidden) return;
    if(e.key==="Escape") closeLb();
    else if(e.key==="ArrowRight") show(idx+1);
    else if(e.key==="ArrowLeft")  show(idx-1);
  });

  let x0=null;
  lb.addEventListener("touchstart",e=>{x0=e.touches[0].clientX},{passive:true});
  lb.addEventListener("touchend",e=>{
    if(x0===null) return;
    const dx=e.changedTouches[0].clientX-x0; x0=null;
    if(Math.abs(dx)>50) show(idx+(dx<0?1:-1));
  },{passive:true});
}

/* ================= zastita slika =================
   Preglednik ne moze stvarno sprijeciti spremanje slike: tko otvori alate za
   razvojne programere ili napravi snimku zaslona, doci ce do nje. Ovo mice
   ocite nacine: desni klik, povlacenje i dugi pritisak na mobitelu. */
function initImgGuard(){
  const inGuard=t=>t&&t.closest&&t.closest("#gal,#lb,.hero,.foot__logo,.brand,.player");
  document.addEventListener("contextmenu",e=>{ if(inGuard(e.target)) e.preventDefault(); });
  document.addEventListener("dragstart",e=>{ if(e.target.tagName==="IMG") e.preventDefault(); });
}

/* ================= go ================= */
document.addEventListener("DOMContentLoaded",()=>{
  $("#yr").textContent=new Date().getFullYear();
  renderPhones();renderGigs();renderMadeBy();addEventsLD();initNav();initPlayer();initLang();initHeroVideo();initForm();initPlaceholders();initLightbox();initImgGuard();initReveal();
});
