# Isaiah 35 - službena web stranica

Jednostranična statična stranica kršćanskog **worship collectivea Isaiah 35** iz Šibenika.
Hrvatski + engleski, bez builda, bez frameworka. Hosta se na GitHub Pages.

**Live:** https://isaiah35.vercel.app/

---

## Kako nešto promijeniti

Gotovo sve je u [`js/main.js`](js/main.js), u prva tri bloka na vrhu datoteke.

### 1. Linkovi i kontakt - `CFG`

```js
const CFG = {
  youtube:   "https://www.youtube.com/@isaiah3580",
  spotify:   "https://open.spotify.com/artist/2w8mKqBdzveJeXG5ONq4vE",
  instagram: "https://www.instagram.com/isaiah35music/",
  email:     "isaiah35music@gmail.com",
  phones: [                                   // kontakt osobe, redom kako stoje
    { n:"Mate",   p:"+385 95 1999 798" },
    { n:"Srdana", p:"+385 98 814 201" }
  ],
  studio:    "Antonio Digital",               // potpis izrade u podnozju
  studioUrl: "https://antoniodigital.com",    // prazno = samo tekst, bez linka
  heroVideo: "assets/video/hero",
  featured:  "QsXkohOEkKs"                    // video koji svira na vrhu sekcije Glazba
};
```

Prazan `studioUrl` znaci da se potpis ispisuje kao obican tekst, bez linka.
Red u `phones` se mice brisanjem reda; ako niz ostane prazan, nestaju i redovi na stranici.

Prazan link = kartica se sama ugasi, red u kontaktu nestane. Ništa se ne lomi.
Spotify embed se gradi automatski iz `CFG.spotify` - radi i za album i za playlistu.

### 2. Pjesme - `SONGS`

Poredane od najnovije. `own: true` dodaje zlatnu oznaku **AUTORSKA / ORIGINAL**.

```js
{ id:"YOUTUBE_ID", t:"NASLOV", len:"4:12", yr:"2026", own:true,
  hr:"glazba i tekst: ...", en:"music & lyrics: ..." }
```
Za obrade izostavi `own` i napiši `hr:"obrada: Original - Autor"`.

### 3. Postava - `MEMBERS`

```js
{ n:"Ime Prezime", hr:"uloga", en:"role" }
```

### 3b. Nastupi - `GIGS`

```js
const GIGS = [
  { d:"2026-08-14", t:"21:00", place:"Trg kneza Branimira", city:"Vodice",
    hr:"Naziv događaja", en:"Event name" }
];
```

Dodaj red i to je sve. Iz istog niza rade se **i popis na stranici i podaci za
tražilice** (`MusicEvent` u JSON-LD-u), pa se ne mogu razići. `t`, `place` i
`en` smiju izostati. Datum ide u obliku `YYYY-MM-DD`, a ljetno računanje vremena
se postavlja samo.

### 4. Tekstovi (HR / EN) - `T`

Svaki ključ postoji dvaput, pod `hr` i pod `en`. U HTML-u se veže preko `data-i18n="kljuc"`.
`doc.title` i `doc.desc` mijenjaju i naslov taba i meta description pri promjeni jezika.

### 5. Slike

`assets/img/`. Galerija koristi `band-1.jpg` (veliki kadar) do `band-5.jpg`.
Zamijeni ih fotkama - isti naziv, isti folder, gotovo. Široke ~1400 px, JPG, do ~300 KB.
`og.jpg` (1200×675) je slika koja se vidi kad se link dijeli na društvenim mrežama.

### 5b. Galerija i lightbox

Galerija ima devet fotografija (mreza se cisto popuni s 5 ili 9). Svaka je WebP u dvije verzije:
`band-N.webp` (ono sto se vidi u mrezi) i `band-N-full.webp` (1800 px, otvara se na klik).
Da zamijenis fotografiju, prepisi oba fajla i podigni `?v=` broj u `index.html`.

Na full verzijama je vodeni zig: natpis Isaiah35 dolje desno, 17% sirine, 55% neprozirnosti,
s mekom sjenom da se drzi i na svijetloj fotografiji. Male slike u mrezi su ciste.
Zig se dodaje skriptom pri izradi slika, nije CSS - ne da se maknuti iz preglednika.

Slike su uz to zasticene koliko preglednik dopusta: desni klik, povlacenje i dugi pritisak
su onemoguceni, a velika slika se crta kao CSS pozadina pa nema "Spremi sliku kao".
**To nije prava zastita** - tko otvori alate za razvojne programere ili napravi snimku
zaslona, doci ce do fotografije. Jedino sto stvarno stiti je vodeni zig utisnut u sliku.

### 6. Hero video

`assets/video/hero.mp4` + `hero.webm` - 18,7 s, bez zvuka, montaža od 11 kadrova:
devet iz spota *HVALA TI* (2025.) i dva iz *ŠAPAT* (2022.), po otprilike 2 sekunde po članu
dok svira ili pjeva, zadnji kadar je cijeli bend. Kadrovi iz *ŠAPAT* su utopljeni
(manje plavog, više crvenog) da sjednu uz crveni studio iz *HVALA TI*.
Prijelazi su kratke blende, a redoslijed kadrova složen je tako da lice sljedećeg kadra počinje
blizu mjesta gdje je oko stalo u prethodnom - zato rezovi ne „bodu“. Počinje i završava zatamnjeno,
pa se vrti u krug bez vidljivog skoka.

Isključuje se sam na Data Saveru; tada ostaje `assets/img/hero-poster.jpg`.
Namjerno se **ne** isključuje na `prefers-reduced-motion` - na Windowsima je ta postavka vezana
uz animacije sustava, pa bi hero nestao većini desktop korisnika. Povratak: vrati provjeru
u `initHeroVideo()` u `js/main.js`.

---

## Lokalni pregled

```
python -m http.server 8080
```
pa otvori http://localhost:8080

## Objava

Push na `main` → Vercel objavi za pola minute na **https://isaiah35.vercel.app**.

Ta adresa je **preview za pregled i revizije**, ne konacna stranica. `vercel.json`
salje `X-Robots-Tag: noindex` za svaki zahtjev na `*.vercel.app`, pa je trazilice
ne indeksiraju i preview se ne natjece s buducom pravom domenom.

### Kad kupimo domenu

```powershell
.\tools\postavi-domenu.ps1 isaiah35.hr
```

Skripta mijenja adresu na svim mjestima odjednom: canonical, hreflang, `og:url`,
JSON-LD, `sitemap.xml` i `robots.txt`. Nakon toga:

1. u Vercelu dodaj domenu (Settings → Domains) i namjesti DNS kako ti Vercel kaze
2. `git add -A`, `git commit`, `git push`

Pravilo za noindex se tada vise ne poklapa s adresom i prestaje vrijediti samo od
sebe - nista ne treba rucno micati.

### Cache

`vercel.json` drzi HTML na `must-revalidate` pa se revizije vide odmah, a slike i
video jedan dan uz `stale-while-revalidate`. Kad zamijenis sliku ili video, podigni
`?v=` broj u `index.html` odnosno u `initHeroVideo()` da nitko ne gleda staru verziju.

---

## Porijeklo materijala

- **Logo** - `assets/img/wordmark.png` je natpis „Isaiah35" izvučen iz thumbnaila spota
  *HVALA TI* (bijeli tekst s prozirnom pozadinom); koristi se u headeru.
  `assets/img/logo-light.png` je profilna ikona benda s društvenih mreža, prebačena na
  prozirnu pozadinu i prebojana za tamnu podlogu; koristi se u footeru i kao favicon.
  Ako bend pošalje originalne datoteke (SVG ili PNG s alfom), zamijeni ta dva fajla -
  ostalo ne treba dirati.
- **Hero video i fotografije u galeriji** izrezani su iz službenog spota *HVALA TI* (2025.).
- **Autorska prava:** pjesme označene s AUTORSKA su djela članova benda; ostale su obrade
  i originalni autori navedeni su uz svaku pjesmu. Tekstovi pjesama namjerno **nisu** na stranici.
