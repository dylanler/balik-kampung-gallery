# Balik Kampung — 100 Everyday Malaysian Memories in 100 JavaScript Brush Styles

**Live Gallery**: [balik-kampung-gallery.vercel.app](https://balik-kampung-gallery.vercel.app/)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fdylanler%2Fbalik-kampung-gallery)

An interactive **5 × 20 digital art museum** celebrating growing up in 1990s–2000s Malaysia — 100 everyday moments of nostalgia, belonging, and coming home, each hand-coded in JavaScript (`p5.js` + `p5.brush` WebGL) and inspired 1-to-1 by 100 distinct generative brushwork styles explored from [BrushArena](https://brusharena.art).

## Exhibition Highlights

- **100 Hand-Coded JavaScript Artworks (`public/sketches/001.js` – `100.js`)**: Every single canvas is a self-contained `1200×1200` WebGL `p5.brush` program (Chinese Gongbi silk wash, Edo woodblock, Ben-Day Pop Art, Shōnen manga, Petrykivka black lacquer, Victorian paper lace, banknote guilloche, Polaroid instant film, postage stamp intaglio, blue-and-white transferware, batik patchwork, Barragán color-field, Klimt Secession mosaic, Super-8 film strip, and 86 more unique styles).
- **10 Thematic Chapters (5 Columns × 20 Rows)**:
  1. **Bab 01** · Morning Rituals & Kopitiam (*Peeling Open a Nasi Lemak*, *Pulling Teh Tarik at Dawn*, *Half-Boiled Eggs & Kaya Toast*, *Sarawak Kolo Mee*, *Sabah Sunday Tamu*...)
  2. **Bab 02** · Padang, Corridor & Kampung Games (*Plastic Bottle Soccer & Slipper Goalposts*, *Playing Batu Seremban*, *Zero Point*, *Guli*, *Congkak*, *Wau Bulan*, *Baling Selipar*...)
  3. **Bab 03** · Sekolah Rendah & Canteen Bells (*Milo Truck Sports Day*, *Chalking White Bata Shoes*, *Lawan Pemadam*, *Magnetic Pencil Case*, *Orange Bas Sekolah*, *Susu Kotak*...)
  4. **Bab 04** · Kedai Runcit, 90s Toys & Cybercafes (*Racing Tamiya Mini 4WD in Retro Shops*, *Kedai Runcit Snack Haul*, *Aiskrim Malaysia*, *Beyblade Stadium*, *Cybercafe LAN Night*, *Telekom Payphone*...)
  5. **Bab 05** · Tropical Skies & Monsoon Rain (*Monsoon Rain on Zinc Roof*, *Chasing Aedes Fogging Smoke*, *Paper Boats in Longkang*, *Maggi Kari Rainy Afternoon*, *Kelekatu Porch Light*...)
  6. **Bab 06** · Pasar Malam & Street Flavors (*Canopy Glow*, *Charcoal Satay*, *Ramly Burger Special*, *Apam Balik*, *Cendol Van*, *Char Kuey Teow Wok Hei*, *Air Balang*, *Musang King Durian*...)
  7. **Bab 07** · Mamak Nights & Supper Tables (*Roti Tissue Tower*, *Mamak Football Projector*, *Milo Dinosaur*, *Nasi Kandar*, *Lok-Lok Van*, *Claypot Chicken Rice*, *Midnight Guitar Lepak*...)
  8. **Bab 08** · Journeys, Highways & Landscapes (*Balik Kampung Highway Jam*, *Old Penang Ferry*, *Proton Saga & Kancil*, *R&R Tapah Midnight Stop*, *KTM Jungle Railway*, *Sekinchan Paddy Fields*, *Petronas Twin Towers*...)
  9. **Bab 09** · Festive Lights & Open Houses (*Pelita Malam Raya*, *Weaving Ketupat*, *Bunga Api Sparklers*, *Lion Dance*, *Yee Sang Toss*, *Mid-Autumn Lanterns*, *Deepavali Kolam*, *Gawai & Kaamatan Longhouse*...)
  10. **Bab 10** · Quiet Home & Coming Back (*Nap Under KDK Fan*, *Ubat Nyamuk Coil*, *Nenek's Kampung House*, *Lesung Batu Sambal*, *Bantal Busuk*, *Sarong Buaiyan*, *Kampung Fireflies*, *Coming Home Dinner Table*...)

## Gallery Features (Malaysian Urban Retro 90s Kid Museum UI)

- **Pagi & Malam Themes**: Warm 90s Kopitiam & *Buku Latihan* archival paper day mode + Night Mamak & sodium-lamp charcoal mode, accented with Kopitiam mosaic tile strips and exhibition catalog stamps.
- **Art Museum Wall-Label Placards**: Toggleable subtle curatorial memory descriptions, Malay local subtitles, era stamps, pigment palettes, and medium badges on every print.
- **Full-Size Immersive Lightbox**:
  - **Artwork Mode**: Crisp `1200×1200` view with `1× / 1.75× / 2.5×` zoom & pan, browser fullscreen (`F`), and distraction-free Zen mode (`H`).
  - **Paint Live (`p5.brush` WebGL)**: Execute the live JavaScript program inside an isolated sandbox iframe and **Repaint with a New Seed** (`R`).
  - **JS Code Inspector (`C`)**: Read syntax-tinted, line-numbered source code (`public/sketches/NNN.js`) directly in the viewer with one-click **Copy JS**.
  - **One-Click Downloads**: Download the lossless `1200×1200` `.png` artwork or the complete `.js` drawing script for any scene.
- **Zen Quality-of-Life & Multi-Screen Mobile UX**: Responsive `375px` mobile through `1440px+` desktop layouts, touch swipe navigation, mobile filter & chapter drawers, instant search, Chapter / Style Family / Mood / Favorites (`♥`) filtering, **Surprise Me**, **Zen Slideshow (`Space`)**, deep-linkable URLs (`#scene=1&view=code`), keyboard shortcuts (`?`), and an optional zero-asset **Web Audio Tropical Rain & Dusk** ambient soundscape.

## Local Development

```bash
npm install
npm run dev
```

To re-render any JavaScript sketch via headless Chrome WebGL:

```bash
node scripts/render-sketches.mjs --ids=1,11,12,31 --force
```

## Deploy to Vercel

This project includes a zero-config [`vercel.json`](./vercel.json) with immutable asset caching for `/artworks/*` and `/lib/*`. Import the GitHub repository directly in [Vercel](https://vercel.com/new/import?s=https://github.com/dylanler/balik-kampung-gallery) or run:

```bash
npx vercel --prod
```
