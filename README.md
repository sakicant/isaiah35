# Isaiah 35 — službena web stranica

Jednostranična statična stranica kršćanskog **worship collectivea Isaiah 35** iz Šibenika.
Hrvatski + engleski, bez builda, bez frameworka. Hosta se na GitHub Pages.

**Live:** https://sakicant.github.io/isaiah35/

---

## Kako nešto promijeniti

Gotovo sve je u [`js/main.js`](js/main.js), u prva tri bloka na vrhu datoteke.

### 1. Linkovi i kontakt — `CFG`

```js
const CFG = {
  youtube:   "https://www.youtube.com/@isaiah3580",
  spotify:   "https://open.spotify.com/artist/2w8mKqBdzveJeXG5ONq4vE",
  instagram: "https://www.instagram.com/isaiah35music/",
  email:     "isaiah35music@gmail.com",
  phone:     "",            // prazno = red se sakrije
  featured:  "QsXkohOEkKs"  // video koji svira na vrhu sekcije Glazba
};
```
Prazan link = kartica se sama ugasi, red u kontaktu nestane. Ništa se ne lomi.
Spotify embed se gradi automatski iz `CFG.spotify` — radi i za album i za playlistu.

### 2. Pjesme — `SONGS`

Poredane od najnovije. `own: true` dodaje zlatnu oznaku **AUTORSKA / ORIGINAL**.

```js
{ id:"YOUTUBE_ID", t:"NASLOV", len:"4:12", yr:"2026", own:true,
  hr:"glazba i tekst: ...", en:"music & lyrics: ..." }
```
Za obrade izostavi `own` i napiši `hr:"obrada: Original — Autor"`.

### 3. Postava — `MEMBERS`

```js
{ n:"Ime Prezime", hr:"uloga", en:"role" }
```

### 4. Tekstovi (HR / EN) — `T`

Svaki ključ postoji dvaput, pod `hr` i pod `en`. U HTML-u se veže preko `data-i18n="kljuc"`.
`doc.title` i `doc.desc` mijenjaju i naslov taba i meta description pri promjeni jezika.

### 5. Slike

`assets/img/`. Galerija koristi `band-1.jpg` (veliki kadar) do `band-5.jpg`.
Zamijeni ih fotkama — isti naziv, isti folder, gotovo. Široke ~1400 px, JPG, do ~300 KB.
`og.jpg` (1200×675) je slika koja se vidi kad se link dijeli na društvenim mrežama.

### 6. Hero video

`assets/video/hero.mp4` + `hero.webm` — 18 s, bez zvuka, ping-pong loop (nema vidljivog skoka).
Isključuje se sam na `prefers-reduced-motion` i na Data Saveru; tada ostaje `assets/img/hero-poster.jpg`.

---

## Lokalni pregled

```
python -m http.server 8080
```
pa otvori http://localhost:8080

## Objava

Push na `main` → GitHub Pages objavi za ~1 minutu.

---

## Porijeklo materijala

- **Logo** u `assets/img/logo-light.png` prerađen je iz službenog logotipa benda
  (bijela pozadina maknuta, crni dio prebojan u svijetlo radi tamne pozadine).
  Mark u navigaciji je SVG crtan po motivu zraka iz logotipa.
- **Hero video i fotografije u galeriji** izrezani su iz službenih videa benda
  (*BLAGOSLOV*, 2022. i *HVALA TI*, 2025.).
- **Autorska prava:** pjesme označene s AUTORSKA su djela članova benda; ostale su obrade
  i originalni autori navedeni su uz svaku pjesmu. Tekstovi pjesama namjerno **nisu** na stranici.
