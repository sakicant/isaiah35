# Isaiah 35 — službena web stranica

Jednostranična statična stranica kršćanskog worship benda **Isaiah 35** iz Šibenika (osnovan 2022).
Hrvatski + engleski, bez buildа, bez frameworka. Hosta se na GitHub Pages.

**Live:** https://sakicant.github.io/isaiah35/

---

## Kako nešto promijeniti

### Linkovi i kontakt
Sve je na jednom mjestu — vrh datoteke [`js/main.js`](js/main.js), objekt `CFG`:

```js
const CFG = {
  youtube:   "...",   // kanal
  spotify:   "",      // <- dodaj Spotify artist URL
  instagram: "",      // <- dodaj Instagram profil
  email:     "isaiah35music@gmail.com",
  phone:     "",      // <- dodaj broj ako želite
  ...
};
```
Prazan link = kartica se sama zatamni i isključi. Ništa se ne lomi.

### Pjesme
Isti datoteka, polje `SONGS`. Dodaj novi red s YouTube ID-em:

```js
{ id:"YOUTUBE_ID", t:"NASLOV", len:"4:12", orig:"Original — Autor" }
```

### Postava
Polje `MEMBERS` u istoj datoteci.

### Tekstovi (HR / EN)
Objekt `T` u `js/main.js`. Svaki ključ postoji dvaput — jednom pod `hr`, jednom pod `en`.
U HTML-u se veže preko `data-i18n="kljuc"`.

### Slike
`assets/img/`. Galerija koristi `band-1.jpg` … `band-4.jpg`.
Zamijeni ih fotkama s Instagrama — isti naziv, isti folder, gotovo.
Preporuka: široke ~1400px, JPG, do ~300 KB.

### Hero video
`assets/video/hero.mp4` + `hero.webm` (18 s, bez zvuka, ping-pong loop — nema vidljivog skoka).
Isključuje se sam na `prefers-reduced-motion` i na Data Saveru; tada ostaje `assets/img/hero-poster.jpg`.

---

## Lokalni pregled

```
python -m http.server 8080
```
pa otvori http://localhost:8080

---

## Napomene o autorskim pravima
Sve objavljene snimke su **obrade** (cover verzije) — originalni autori navedeni su uz svaku pjesmu
na stranici i u opisima na YouTubeu. Tekstovi pjesama namjerno **nisu** na stranici.

Video i fotografije izrezani su iz službenog videa *BLAGOSLOV* (produkcija: Jasmin Avdagić,
kamera i montaža: Jasmin Avdagić / Tomislav Plenča).
