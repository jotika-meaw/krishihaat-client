/* KrishiHaat mockup screens. Sample data only, for the design review. */
const A = 'assets/';
const IMG = {
  mangoGreen: A + 'rajshahi-mango-in-the-garden.jpg', mangoRipe: A + 'a-vibrant-pile-of-ripe-mangoes-in.jpg',
  mangoBox: A + 'a-box-filled-with-ripe-mangoes-featuring.jpg', ashwina: A + 'assina-mango-of-rajshahi.jpg',
  lychee: A + 'lychee-fruits-and-seed.jpg', honey: A + 'honey-collection-in-sundarbans.jpg',
  hilsa: A + 'hilsa-fish-in-dhaka-9-cropped.jpg', rice: A + 'mushqbudji-rice-grains-close-up.jpg',
  paddy: A + 'rice-harvesting-by-farmers-in-a-wetland.jpg', gur: A + 'date-palm-jaggery-jessore-bangladesh-dsc00369.jpg',
  potato: A + 'potato-harvest-matlab.jpg', chili: A + 'green-chilis.jpg', sickles: A + 'traditional-hand-sickles-kachhi-on-harvested-rice.jpg',
  farmer: A + 'farmer-of-bangladesh.jpg', cattle: A + 'a-farmer-walking-with-his-cattle-on.jpg',
  orchard: A + 'mango-orchard-beside-paddy-field.jpg', market: A + 'kanaighat-vegetable-market.jpg',
};

const P = {
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>', down: '<path d="m6 9 6 6 6-6"/>',
  right: '<path d="m9 18 6-6-6-6"/>', left: '<path d="m15 18-6-6 6-6"/>', arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  cal: '<rect x="3" y="4" width="18" height="18"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  pkg: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.27 6.96 12 12.01l8.73-5.05M12 22.08V12"/>',
  truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  card: '<rect x="2" y="5" width="20" height="14"/><path d="M2 10h20"/>',
  receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>', plus: '<path d="M5 12h14M12 5v14"/>', minus: '<path d="M5 12h14"/>',
  pencil: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
  trash: '<path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>', menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',
  chart: '<path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/>',
  alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  mail: '<rect x="2" y="4" width="20" height="16"/><path d="m22 7-10 5L2 7"/>',
  msg: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>', send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  image: '<rect x="3" y="3" width="18" height="18"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
  sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  more: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
  panel: '<rect x="3" y="3" width="18" height="18"/><path d="M9 3v18"/>', eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  undo: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>', lock: '<rect x="3" y="11" width="18" height="11"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  scale: '<path d="M12 3v18M5 7h14M5 7l-3 7a4 4 0 0 0 6 0Zm14 0-3 7a4 4 0 0 0 6 0Z"/>', wand: '<path d="m15 4 5 5L9 20H4v-5Z"/><path d="M13 6l5 5"/>',
  fb: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  ig: '<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/>',
  yt: '<path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>',
};
const ic = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
const X_LOGO = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true" style="fill:currentColor;stroke:none"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>';
const G_LOGO = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.84 14.09A6.6 6.6 0 0 1 5.5 12c0-.72.13-1.43.34-2.09V7.07H2.18A11 11 0 0 0 1 12c0 1.78.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"/></svg>';
const MARK = '<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#15803d"/><path d="M16 25V13" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M16 18c-4.2 0-7-2.9-7-7.5 4.2 0 7 2.9 7 7.5Zm0-2.5c3.6 0 6-2.5 6-6.5-3.6 0-6 2.5-6 6.5Z" fill="#fff"/></svg>';
const logo = (s = '') => `<a class="logo" href="#" style="${s}">${MARK}<span>KrishiHaat</span></a>`;
const tk = n => '৳' + Number(n).toLocaleString('en-IN');

const CROPS = [
  { name: 'Himsagar Mango', cat: 'Fruit', season: 'May to July', img: IMG.mangoGreen, m: [5, 7], peak: [6, 6], batches: 4, active: true },
  { name: 'Langra Mango', cat: 'Fruit', season: 'June to July', img: IMG.mangoRipe, m: [6, 7], peak: [6, 7], batches: 2, active: true },
  { name: 'Bombai Lychee', cat: 'Fruit', season: 'May to June', img: IMG.lychee, m: [5, 6], peak: [5, 5], batches: 1, active: true },
  { name: 'Sundarbans Honey', cat: 'Honey & Dairy', season: 'April to June', img: IMG.honey, m: [4, 6], peak: [5, 5], batches: 2, active: true },
  { name: 'Padma Hilsa', cat: 'Fish', season: 'June to October', img: IMG.hilsa, m: [6, 10], peak: [8, 9], batches: 2, active: true },
  { name: 'Chinigura Rice', cat: 'Rice & Grain', season: 'November to January', img: IMG.rice, m: [11, 13], peak: [12, 12], batches: 1, active: true },
  { name: 'Katarivog Rice', cat: 'Rice & Grain', season: 'November to December', img: IMG.paddy, m: [11, 12], peak: [11, 11], batches: 1, active: true },
  { name: 'Khejur Gur', cat: 'Honey & Dairy', season: 'December to February', img: IMG.gur, m: [12, 14], peak: [1, 1], batches: 1, active: true },
  { name: 'Munshiganj Potato', cat: 'Vegetable', season: 'January to March', img: IMG.potato, m: [1, 3], peak: [2, 2], batches: 1, active: true },
  { name: 'Bogura Green Chili', cat: 'Spice', season: 'June to September', img: IMG.chili, m: [6, 9], peak: [7, 7], batches: 1, active: false },
];
const B = [
  { id: 1, t: 'Rajshahi Himsagar Mango, early harvest', crop: 'Himsagar Mango', cat: 'Fruit', d: 'Rajshahi', date: '10 Jun 2027', in: 'in 23 days', total: 2000, left: 760, p: 120, min: 5, del: 150, farm: 'Barind Mango Growers', img: IMG.mangoGreen, st: 'open' },
  { id: 2, t: 'Chapainawabganj Langra, tree-ripened', crop: 'Langra Mango', cat: 'Fruit', d: 'Chapainawabganj', date: '24 Jun 2027', in: 'in 37 days', total: 1500, left: 1120, p: 110, min: 5, del: 150, farm: 'Shibganj Krishi Samabay', img: IMG.mangoRipe, st: 'open' },
  { id: 3, t: 'Koyra wild Khalisha honey, spring flow', crop: 'Sundarbans Honey', cat: 'Honey & Dairy', d: 'Khulna', date: '15 May 2027', in: 'in 27 days', total: 300, left: 84, p: 1200, min: 1, del: 120, farm: 'Koyra Mouali Cooperative', img: IMG.honey, st: 'open' },
  { id: 4, t: 'Padma Hilsa, Chandpur landing', crop: 'Padma Hilsa', cat: 'Fish', d: 'Chandpur', date: '20 Aug 2027', in: 'in 94 days', total: 600, left: 410, p: 1450, min: 2, del: 200, farm: 'Chandpur Jele Samity', img: IMG.hilsa, st: 'open' },
  { id: 5, t: 'Setabganj Chinigura, new crop', crop: 'Chinigura Rice', cat: 'Rice & Grain', d: 'Dinajpur', date: '5 Dec 2027', in: 'in 201 days', total: 3000, left: 2340, p: 165, min: 10, del: 180, farm: 'Setabganj Aromatic Rice Growers', img: IMG.rice, st: 'open' },
  { id: 6, t: 'Jashore Khejur Gur, first tapping', crop: 'Khejur Gur', cat: 'Honey & Dairy', d: 'Jashore', date: '10 Jan 2028', in: 'in 237 days', total: 400, left: 260, p: 520, min: 2, del: 150, farm: 'Khajura Gachhi Group', img: IMG.gur, st: 'open' },
  { id: 7, t: 'Dinajpur Bombai Lychee, morning pick', crop: 'Bombai Lychee', cat: 'Fruit', d: 'Dinajpur', date: '28 May 2027', in: 'in 10 days', total: 800, left: 0, p: 320, min: 3, del: 150, farm: 'Birol Lichu Chashi Group', img: IMG.lychee, st: 'open' },
  { id: 8, t: 'Birganj Katarivog paddy, sun-dried', crop: 'Katarivog Rice', cat: 'Rice & Grain', d: 'Dinajpur', date: '18 Nov 2027', in: 'in 184 days', total: 2500, left: 1900, p: 98, min: 10, del: 180, farm: 'Birganj Paddy Farmers', img: IMG.paddy, st: 'open' },
  { id: 9, t: 'Sirajdikhan red potato, field-cured', crop: 'Munshiganj Potato', cat: 'Vegetable', d: 'Munshiganj', date: '12 Feb 2028', in: 'in 270 days', total: 5000, left: 3600, p: 32, min: 20, del: 200, farm: 'Sirajdikhan Alu Chashi', img: IMG.potato, st: 'open' },
];
const LATEST = [B[0], B[1], B[2], B[3], B[4], B[5]];

function bcard(b) {
  const sold = b.left === 0, pct = Math.round((1 - b.left / b.total) * 100);
  return `<article class="bcard ${sold ? 'is-soldout' : ''}">
    <div class="ph"><img src="${b.img}" alt="${b.crop}" loading="lazy"><span class="badge ${sold ? 'b-soldout' : 'nodot'}" style="${sold ? '' : 'background:var(--paper)'}">${sold ? 'Sold out' : b.cat}</span>
      <span class="date">${ic('cal', 'i-sm')} Harvest ${b.date}</span></div>
    <div class="body">
      <div class="meta">${b.crop} <span aria-hidden="true">·</span> ${ic('pin', 'i-sm')} ${b.d}</div>
      <h3>${b.t}</h3>
      <div class="farm">${ic('shield', 'i-sm')} ${b.farm}</div>
      <div class="stock"><div class="meter"><i style="width:${pct}%"></i></div>
        <div class="row num"><span>${sold ? 'All ' + b.total.toLocaleString('en-IN') + ' kg booked' : '<b>' + b.left.toLocaleString('en-IN') + ' kg</b> available'}</span><span class="muted">of ${b.total.toLocaleString('en-IN')} kg</span></div></div>
      <div class="foot"><div class="price">${tk(b.p)}<small>/kg</small></div>
        ${sold ? '<button class="btn btn-sm is-disabled" disabled>Sold out</button>' : '<a class="btn btn-sm btn-secondary" href="#">View details ' + ic('arrow', 'i-sm') + '</a>'}</div>
    </div></article>`;
}

/* ---------- chrome ---------- */
function nav(active = 'Home', who = null) {
  const L = [['Home', 'home'], ['Harvest batches', 'grid'], ['Harvest assistant', 'msg'], ['About', 'leaf']];
  const right = who
    ? `<button class="user-chip"><strong class="hide-sm">${who.name}</strong><span class="avatar sm">${who.ini}</span>${ic('down', 'i-sm')}</button>`
    : `<a class="btn btn-ghost btn-sm hide-xs" href="#">Log in</a><a class="btn btn-primary btn-sm hide-xs" href="#">Register</a>`;
  return `<header class="nav">${logo()}<nav class="nav-links" aria-label="Main">${L.map(([l]) => `<a href="#" ${l === active ? 'aria-current="page"' : ''}>${l}</a>`).join('')}</nav>
    <div class="nav-actions">${right}<button class="btn-icon btn menu-btn" aria-label="Open menu">${ic('menu', 'i-lg')}</button></div></header>`;
}
const FOOTER_STYLE = { v: 'photo' }; let FT_ID = 0;
function footer(v = FOOTER_STYLE.v) {
  const links = [['Explore', ['Harvest batches', 'Harvest assistant', 'How it works', 'Sell your harvest']], ['Categories', ['Fruit', 'Rice &amp; Grain', 'Fish', 'Honey &amp; Dairy', 'Vegetable']], ['Company', ['About', 'Contact', 'Privacy', 'Terms', 'Refund policy']]];
  const cols = links.map(([h, items]) => `<div><h4>${h}</h4><ul>${items.map(t => `<li><a href="#">${t}</a></li>`).join('')}</ul></div>`).join('');
  const social = `<div class="social"><a href="#" aria-label="KrishiHaat on X">${X_LOGO}</a><a href="#" aria-label="Facebook">${ic('fb')}</a><a href="#" aria-label="Instagram">${ic('ig')}</a><a href="#" aria-label="YouTube">${ic('yt')}</a></div>`;
  const credits = `<p class="credits">Photographs: Wikimedia Commons, Flickr and the WordPress Photo Directory (CC0, CC BY, CC BY-SA). Full credits in design/CREDITS.md.</p>`;
  if (v === 'card') return `<footer class="ft ft-card"><div class="ftc-panel">
      <div class="ftc-top"><div class="ftc-cta"><h2>Get the next harvest first</h2><p>One email when a crop you follow opens for pre-order. No spam.</p>
        <form class="ftc-news"><label class="vh" for="ftn">Email</label><input id="ftn" placeholder="you@example.com"><button type="button">Notify me ${ic('arrow', 'i-sm')}</button></form></div>
        <div class="ftc-cols">${cols}</div></div>
      <div class="ftc-base">${logo()}<span>© 2027 KrishiHaat · Payments by SSLCommerz</span>${social}</div></div>${credits}</footer>`;
  const gid = 'ftsg' + (++FT_ID);
  if (v === 'spot') return `<footer class="ft ft-spot"><div class="fts-in"><div class="fts-top"><div class="fts-brand">${logo()}<p>Pre-order the harvest straight from verified farmer groups. Paid before picking, delivered after.</p>${social}</div><div class="fts-cols">${cols}</div></div>
      <svg class="fts-word" viewBox="0 0 1000 170" aria-hidden="true" onmousemove="const r=this.getBoundingClientRect(),g=this.querySelector('radialGradient');g.setAttribute('cx',((event.clientX-r.left)/r.width*100)+'%');g.setAttribute('cy',((event.clientY-r.top)/r.height*100)+'%')"><defs><radialGradient id="${gid}" cx="62%" cy="45%" r="38%"><stop offset="0" stop-color="#4ade80"/><stop offset=".45" stop-color="#22c55e"/><stop offset="1" stop-color="rgba(255,255,255,0.14)"/></radialGradient></defs><text x="500" y="138" text-anchor="middle" textLength="980" lengthAdjust="spacingAndGlyphs" stroke="url(#${gid})">KrishiHaat</text></svg>
      <div class="fts-base"><span>© 2027 KrishiHaat</span><nav aria-label="Legal"><a href="#">Privacy</a> · <a href="#">Terms</a> · <a href="#">Refund policy</a></nav><span>Payments by SSLCommerz · bKash · Nagad · Visa</span></div></div>${credits}</footer>`;
  return `<footer class="ft ft-photo"><img src="${IMG.orchard}" alt=""><div class="ftp-in">
      <h2>From the field<br>to your door.</h2>
      <div class="ftp-row"><div class="ftp-brand">${logo()}<p>Verified farmer groups across 64 districts. Paid before picking, delivered after.</p><a class="btn btn-paper" href="#">Browse harvests ${ic('arrow', 'i-sm')}</a></div><div class="ftp-cols">${cols}</div></div>
      <div class="ftp-base"><span>© 2027 KrishiHaat</span>${social}<span>Payments by SSLCommerz · bKash · Nagad · Visa</span></div></div>${credits}</footer>`;
}

/* Magic UI FlickeringGrid with text mask (vanilla port for the mockups) */
function khFlicker(root = document) {
  const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.querySelectorAll('canvas[data-flicker]').forEach(cv => {
    if (cv.dataset.on) return; cv.dataset.on = 1;
    const box = cv.parentElement, ctx = cv.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = box.clientWidth, H = box.clientHeight; if (!W || !H) return;
    cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px';
    const css = getComputedStyle(box), color = css.getPropertyValue('--flk').trim() || '#15803d';
    const sq = W < 600 ? 2 : 3, gap = W < 600 ? 2 : 3, step = sq + gap, cols = Math.ceil(W / step), rows = Math.ceil(H / step);
    const m = document.createElement('canvas'); m.width = W; m.height = H; const mc = m.getContext('2d');
    let fs = W * 0.2; mc.font = `700 ${fs}px Geist, system-ui, sans-serif`;
    const tw = mc.measureText(cv.dataset.flicker).width; fs = fs * Math.min(1, (W * 0.92) / tw); fs = Math.min(fs, H * 1.15);
    mc.font = `700 ${fs}px Geist, system-ui, sans-serif`; mc.textAlign = 'center'; mc.textBaseline = 'middle'; mc.fillStyle = '#000';
    if (mc.letterSpacing !== undefined) mc.letterSpacing = `${-fs * 0.05}px`;
    mc.fillText(cv.dataset.flicker, W / 2, H * 0.55);
    const md = mc.getImageData(0, 0, W, H).data, inText = new Uint8Array(cols * rows), op = new Float32Array(cols * rows);
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) { const px = Math.min(W - 1, Math.floor(x * step + sq / 2)), py = Math.min(H - 1, Math.floor(y * step + sq / 2)); inText[y * cols + x] = md[(py * W + px) * 4 + 3] > 128 ? 1 : 0; }
    const seed = i => inText[i] ? 0.55 + Math.random() * 0.45 : Math.random() * 0.14;
    for (let i = 0; i < op.length; i++) op[i] = seed(i);
    const draw = () => { ctx.clearRect(0, 0, cv.width, cv.height); ctx.fillStyle = color;
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) { const i = y * cols + x; ctx.globalAlpha = op[i]; ctx.fillRect(x * step * dpr, y * step * dpr, sq * dpr, sq * dpr); } ctx.globalAlpha = 1; };
    draw(); if (reduce) return;
    let vis = true; if (typeof IntersectionObserver !== 'undefined') new IntersectionObserver(([e]) => { vis = e.isIntersecting; }).observe(cv);
    let last = 0; const tick = t => { if (!cv.isConnected) return; if (vis && t - last > 90 && !document.hidden) { last = t; for (let i = 0; i < op.length; i++) if (Math.random() < 0.06) op[i] = seed(i); draw(); } requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  });
}

/* ---------- public ---------- */
function home() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const bn = ['পৌষ', 'মাঘ', 'ফাল্গুন', 'চৈত্র', 'বৈশাখ', 'জ্যৈষ্ঠ', 'আষাঢ়', 'শ্রাবণ', 'ভাদ্র', 'আশ্বিন', 'কার্তিক', 'অগ্রহায়ণ'];
  const rows = CROPS.slice(0, 9).map(c => {
    const segs = [];
    const add = (a, z, cls) => { for (let m = a; m <= z; m++) { const mm = ((m - 1) % 12) + 1; segs.push(`<span class="span ${cls}" style="grid-column:${mm + 1}"></span>`); } };
    add(c.m[0], c.m[1], ''); add(c.peak[0], c.peak[1], 'peak');
    return `<div class="cal-row" data-m="${c.m.join(',')}"><div class="name"><img src="${c.img}" alt="">${c.name}</div>${segs.join('')}</div>`;
  }).join('');
  const marq = [[IMG.mangoGreen, 'Himsagar mango', 'Rajshahi'], [IMG.paddy, 'Katarivog rice', 'Dinajpur'], [IMG.honey, 'Khalisha honey', 'Satkhira'], [IMG.lychee, 'Bombai lychee', 'Dinajpur'], [IMG.hilsa, 'Padma hilsa', 'Chandpur'], [IMG.gur, 'Date-palm gur', 'Jessore'], [IMG.potato, 'Diamond potato', 'Munshiganj'], [IMG.chili, 'Bogura chilli', 'Bogura']]
    .map(([s, n, d]) => `<span class="mq-item"><img src="${s}" alt=""><b>${n}</b><span>${d}</span></span>`).join('');
  const steps = [['search', 'Choose a harvest', 'Browse open batches by crop, district and harvest date.', 'Picking in 18 days'], ['scale', 'Pre-order in kilos', 'Book whole kilos from the batch minimum. See stock update live.', '12 kg × ৳120'], ['lock', 'Pay securely', 'bKash, Nagad, Rocket or card through SSLCommerz. Kilos are held once it clears.', 'Payment verified'], ['truck', 'Delivered after harvest', 'Track it from confirmed to dispatched to your door.', '2 to 4 days']];
  return `${nav('Home')}
  <section class="hero2"><div class="dots" aria-hidden="true"></div>
    <div class="hero-copy">
      <a class="shiny" href="#"><span class="dot-live"></span><span class="shine">Mango season is open · 14 batches taking orders</span>${ic('right', 'i-sm')}</a>
      <h1 class="display">Book the harvest before it’s picked</h1>
      <p class="lead">Pre-order Rajshahi mango, Dinajpur rice or Sundarbans honey straight from verified farmer groups. Pay now; it reaches your door after harvest.</p>
      <div class="ctas"><a class="btn btn-primary btn-lg" href="#">Browse harvests ${ic('arrow', 'i-sm')}</a><a class="btn btn-secondary btn-lg" href="#">Sell your harvest</a></div>
    </div>
    <div class="hero-stage">
      <div class="hero-photo" data-fade>
        <img class="on" src="${IMG.paddy}" alt="Farmers cutting paddy in a wet field" data-bar="<span class='k'>Now harvesting</span><b>Katarivog paddy · Birganj</b><span class='num m'>1,900 of 2,500 kg open</span>">
        <img src="${IMG.orchard}" alt="Mango orchard beside a paddy field" data-bar="<span class='k'>Next · 10 Jun</span><b>Himsagar mango · Rajshahi</b><span class='num m'>760 of 2,000 kg open</span>">
        <img src="${IMG.honey}" alt="Honey collectors in the Sundarbans mangrove" data-bar="<span class='k'>Next · 15 May</span><b>Khalisha honey · Koyra</b><span class='num m'>84 of 300 kg open</span>">
      </div>
      <div class="float-card beam"><div class="bar"><span class="k">Now harvesting</span><b>Katarivog paddy · Birganj</b><span class="num m">1,900 of 2,500 kg open</span></div><div class="meter"><i style="width:24%"></i></div></div>
      <div class="float-chip">${ic('shield', 'i-sm')} <span><b>32 verified</b> farmer groups</span></div>
    </div>
  </section>
  <section class="marquee" aria-label="Crops on KrishiHaat"><div class="mq-track">${marq}${marq}</div></section>
  <section class="sec wrap"><div class="sec-head"><div><h2 class="head">Open for pre-order</h2><p class="muted">The six newest batches still taking orders. Prices are per kg, set by the farmer group.</p></div><a class="btn btn-secondary" href="#">View all 14 ${ic('arrow', 'i-sm')}</a></div>
    <div class="card-grid">${LATEST.map(bcard).join('')}</div></section>
  <section class="sec wrap"><div class="sec-head center"><div><h2 class="head">From the field to your door</h2><p class="muted">Four steps, and the farmer is paid before anyone picks.</p></div></div>
    <div class="bento">${steps.map(([i, t, p, chip], n) => `<article class="tile t${n + 1}"><span class="tile-ico">${ic(i)}</span><h3>${t}</h3><p>${p}</p><span class="tile-chip num">${chip}</span>${n === 0 ? `<img src="${IMG.mangoRipe}" alt="">` : ''}</article>`).join('')}</div></section>
  <section class="sec wrap"><div class="sec-head"><div><h2 class="head">What’s ripe, month by month</h2><p class="muted">Bangladesh harvests to its own calendar. Pick a month.</p></div></div>
    <div class="cal"><div class="cal-scroll"><div class="cal-months"><div class="corner">Crop</div>${months.map((m, i) => `<button aria-pressed="${i === 5}" data-month="${i + 1}">${m}<small>${bn[i]}</small></button>`).join('')}</div>
      <div class="cal-body" style="position:relative">${rows}</div></div>
      <div class="cal-foot"><div class="key"><span><i style="background:#bbf7d0"></i>In season</span><span><i style="background:var(--brand)"></i>Peak</span></div><p class="now" data-now><b>June:</b> Himsagar, Langra, honey and hilsa are in season.</p></div></div></section>
  <section class="sec wrap"><div class="farmers2"><div class="grid-bg" aria-hidden="true"></div>
    <div class="txt"><span class="f-tag">${ic('leaf', 'i-sm')} For farmer groups</span>
      <h2 class="head">Sell your harvest before it’s picked</h2>
      <p>List a batch, set your own price per kg, and get paid weeks before harvest. No faria, bepari or aratdar in between.</p>
      <ul class="f-list">${['Verified by our team within a day', 'Your price per kg, your harvest date', 'Every buyer and payment in one dashboard'].map(t => `<li>${ic('check', 'i-sm')}${t}</li>`).join('')}</ul>
      <div class="ctas"><a class="btn btn-paper btn-lg" href="#">Register your farmer group ${ic('arrow', 'i-sm')}</a><a class="btn btn-onDark btn-lg" href="#">How it works</a></div>
      <dl class="f-stats"><div><dt>Middlemen</dt><dd class="num" data-count="0">0</dd></div><div><dt>Paid before picking</dt><dd class="num"><span data-count="100">100</span>%</dd></div><div><dt>Districts served</dt><dd class="num" data-count="64">64</dd></div></dl></div>
    <div class="f-photo"><img src="${IMG.cattle}" alt="A farmer walking his cattle between paddy fields">
      <div class="f-card"><span class="avatar">BM</span><div><b>Barind Mango Growers</b><span>Himsagar batch · 62% pre-sold</span></div><span class="f-amt num">৳1,48,800</span></div></div></div></section>
  <div style="height:120px"></div>${footer()}`;
}

function batches(opts = {}) {
  const list = opts.empty ? [] : B;
  return `${nav('Harvest batches')}
  <div class="phead"><h1 class="display">Harvest batches</h1><p>Every batch is one upcoming harvest from one verified farmer group. Order in whole kilos before the harvest date.</p></div>
  <form class="toolbar" role="search"><label class="input-icon search"><span class="vh">Search</span>${ic('search')}<input class="input" placeholder="Search by batch or crop, e.g. mango" value="${opts.empty ? 'durian' : ''}"></label>
    <select class="select desk-only" aria-label="Category"><option>All categories</option></select><select class="select desk-only" aria-label="District"><option>All districts</option></select>
    <select class="select desk-only" aria-label="Sort"><option>Harvest date: soonest</option><option>Price: low to high</option><option>Price: high to low</option></select>
    <button class="btn btn-ghost desk-only" type="button">Clear</button><button class="btn btn-secondary mobile-only" type="button">${ic('sliders', 'i-sm')} Filters</button></form>
  ${opts.empty ? `<div style="margin:24px var(--margin) 0" class="panel">${emptyState('No harvest matches “durian”', 'Try another crop name, or clear the filters to see all 14 open batches.', '<button class="btn btn-primary">Clear search and filters</button>')}</div>` : `
  <div class="result-line"><span class="num"><b>14</b> open batches · showing 1–9</span><div class="chips"><span class="chip">Sorted by harvest date</span></div></div>
  <div class="card-grid" style="padding:0 var(--margin)">${list.map(bcard).join('')}</div>
  <div class="pager-row"><span class="muted num">Page 1 of 2</span><nav class="pager" aria-label="Pagination"><a class="wide off" href="#">${ic('left', 'i-sm')} Previous</a><a href="#" aria-current="page">1</a><a href="#">2</a><a class="wide" href="#">Next ${ic('right', 'i-sm')}</a></nav></div>`}
  <div style="height:120px"></div>${footer()}`;
}

function detail(mode = 'view') {
  const b = B[0];
  const facts = `<ul class="facts num">
    <li><span>${ic('cal', 'i-sm')} Harvest date</span><span>${b.date} · ${b.in}</span></li>
    <li><span>${ic('clock', 'i-sm')} Orders close</span><span>${b.date}</span></li>
    <li><span>${ic('pin', 'i-sm')} District</span><span>${b.d}</span></li>
    <li><span>${ic('scale', 'i-sm')} Minimum order</span><span>${b.min} kg</span></li>
    <li><span>${ic('truck', 'i-sm')} Delivery charge</span><span>${tk(b.del)} per order</span></li></ul>`;
  const view = `
    <div class="pricebox"><div class="p">${tk(b.p)}<small> /kg</small></div>
      <div class="avail"><div class="meter tall"><i style="width:62%"></i></div><div class="row num"><span><b>760 kg</b> left of 2,000 kg</span><span class="muted">62% booked</span></div></div></div>
    ${facts}
    <div class="order-cta"><button class="btn btn-primary btn-block" style="height:56px;font-size:16px">Pre-order now ${ic('arrow', 'i-sm')}</button>
      <p class="note">${ic('lock', 'i-sm')} Pay with bKash, Nagad or card through SSLCommerz. If the harvest fails, every paid order is refunded.</p></div>
    <div class="desc"><h2>About this batch</h2><p>Himsagar from 40-year-old trees on the Barind tract, picked by hand at first colour and packed the same day in 10 kg ventilated crates lined with straw.</p><p>No carbide, no formalin. Expect fruit of 250 to 350 g, ripening 3 to 5 days after it reaches you.</p></div>
    <div class="op"><h2 style="margin:0">Farmer group</h2><div class="who"><span class="avatar lg">BM</span><div><strong>${b.farm}</strong><span class="muted small">Abdul Karim · Godagari, Rajshahi</span></div></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><span class="badge b-confirmed">Verified by KrishiHaat</span><span class="badge nodot">4 batches this season</span></div></div>`;
  const order = `
    <div class="panel" style="background:var(--bone);padding:16px 18px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><span class="num"><b>${tk(b.p)}/kg</b> · min ${b.min} kg · 760 kg left</span><a class="link" href="#">Back to details</a></div>
    <form class="form-grid" aria-label="Pre-order form">
      <label class="field"><span>Name</span><input class="input" readonly value="Nusrat Jahan"></label>
      <label class="field"><span>Email</span><input class="input" readonly value="nusrat.j@example.com"></label>
      <label class="field"><span>Phone</span><input class="input" value="01712-345678"></label>
      <label class="field"><span>Delivery district</span><select class="select"><option>Dhaka</option></select></label>
      <label class="field full"><span>Delivery address</span><textarea class="textarea" style="min-height:84px">House 7, Road 3, Block C, Mirpur 10, Dhaka 1216</textarea></label>
      <div class="field full"><span>Quantity (kg)</span><div class="stepper" data-stepper><button type="button" aria-label="Less">${ic('minus')}</button><input value="12" inputmode="numeric" aria-label="Kilograms"><button type="button" aria-label="More">${ic('plus')}</button></div><span class="hint">Whole kilos, from ${b.min} to 760.</span></div>
    </form>
    <div class="summary" data-summary><div class="row"><span data-kgline>12 kg × ৳120</span><span data-sub>৳1,440</span></div><div class="row"><span>Delivery</span><span>৳150</span></div>
      <div class="tot"><span>Total</span><b data-total>৳1,590</b></div></div>
    <div class="order-cta"><button class="btn btn-primary btn-block" style="height:56px;font-size:16px">Continue to payment ${ic('arrow', 'i-sm')}</button>
      <p class="note">${ic('lock', 'i-sm')} You’ll pay on SSLCommerz. Your kilos are held only after the payment is confirmed.</p></div>`;
  return `${nav('Harvest batches', mode === 'order' ? { name: 'Nusrat', ini: 'NJ' } : null)}
  <div class="detail"><div class="detail-photo"><img src="${b.img}" alt="A Himsagar mango held on the branch"><div class="cap">Himsagar on the branch, Godagari orchard</div>
    <div class="thumbs"><img class="on" src="${IMG.mangoGreen}" alt=""><img src="${IMG.orchard}" alt=""><img src="${IMG.mangoBox}" alt=""></div></div>
    <div class="detail-col"><div><nav class="crumbs" aria-label="Breadcrumb"><a href="#">Harvest batches</a>${ic('right', 'i-sm')}<a href="#">Fruit</a>${ic('right', 'i-sm')}<span>Himsagar Mango</span></nav>
      <h1 style="margin-top:18px">${mode === 'order' ? 'Pre-order Himsagar mango' : b.t}</h1>
      <div class="byline"><span class="badge b-open">Open</span><span>${b.crop} · Fruit</span><span class="muted">·</span><span>${ic('shield', 'i-sm')} ${b.farm}</span></div></div>
      ${mode === 'order' ? order : view}</div></div>
  ${mode === 'order' ? '' : `<section class="related"><div class="sec-head"><h2 class="head">More from this season</h2><a class="btn btn-secondary" href="#">All batches</a></div><div class="card-grid">${[B[1], B[2], B[6]].map(bcard).join('')}</div></section>`}
  <div style="height:120px"></div>${footer()}`;
}

function about() {
  return `${nav('About')}
  <section class="about-intro"><div class="txt"><h1 class="display" style="font-size:68px">A shorter road from field to kitchen</h1>
    <p class="lead">Mangoes, lychees, aromatic rice, honey and river fish pass through three or four traders before they reach a city buyer. Each one takes a margin, and nobody can tell you which farm the food came from.</p>
    <p>KrishiHaat lets a farmer group sell an upcoming harvest directly. Buyers book kilos before picking and pay upfront, so the farmer knows the demand and is paid before harvest. The buyer gets food that is fresh, fairly priced and traceable to a district and a farm.</p></div>
    <img src="${IMG.market}" alt="A vegetable market in Kanaighat, Sylhet"></section>
  <section class="sec"><div class="sec-head"><h2 class="head">Who sits between you and the farm</h2></div>
    <div class="chain"><div class="chain-row"><b>The usual road</b><div class="chain-steps"><span>Farmer</span><span class="arr">${ic('arrow')}</span><span>Faria</span><span class="arr">${ic('arrow')}</span><span>Bepari</span><span class="arr">${ic('arrow')}</span><span>Aratdar</span><span class="arr">${ic('arrow')}</span><span>Retailer</span><span class="arr">${ic('arrow')}</span><span>You</span></div><div class="share">Traders in between<b>3 to 4</b></div></div>
      <div class="chain-row"><b>On KrishiHaat</b><div class="chain-steps"><span>Farmer group</span><span class="arr">${ic('arrow')}</span><span class="us">KrishiHaat</span><span class="arr">${ic('arrow')}</span><span>You</span></div><div class="share">Traders in between<b>None</b></div></div></div></section>
  <section class="sec two-col" style="padding-left:12px;padding-right:12px"><div><h2 class="title">For buyers</h2><ul class="ticks">
      <li>${ic('check')} Browse open batches and see exactly how many kilos are left.</li><li>${ic('check')} Pre-order whole kilos, from the batch’s minimum.</li><li>${ic('check')} Pay with bKash, Nagad, Rocket or card through SSLCommerz.</li><li>${ic('check')} Follow your order from confirmed to dispatched to delivered.</li></ul></div>
    <div><h2 class="title">For farmer groups</h2><ul class="ticks">
      <li>${ic('check')} Register as a farmer group; an admin verifies you.</li><li>${ic('check')} Post a batch: crop, district, harvest date, kilos and your price.</li><li>${ic('check')} See every buyer, their address and what they paid.</li><li>${ic('check')} Storm or flood? Cancel the batch and every buyer is refunded.</li></ul></div></section>
  <section class="sec faq"><h2 class="head">Questions people ask</h2><dl>
    <dt>When am I charged? ${ic('down', 'i-sm')}</dt><dd>When you place the pre-order. Your kilos are only held once SSLCommerz confirms the payment.</dd>
    <dt>What if the harvest fails? ${ic('down', 'i-sm')}</dt><dd>The farmer group cancels the batch and every paid order is marked refund pending.</dd>
    <dt>What if two people buy the last kilos at once? ${ic('down', 'i-sm')}</dt><dd>Only one payment can take them. The other buyer sees a clear message and is refunded.</dd>
    <dt>Who checks the farmer groups? ${ic('down', 'i-sm')}</dt><dd>Our admin team verifies each group before it can post a batch.</dd></dl></section>
  <div style="height:144px"></div>${footer()}`;
}

function auth(kind = 'login') {
  const login = `<form><a class="logo" href="#" style="margin-bottom:8px">${MARK}<span>KrishiHaat</span></a><h1>Welcome back</h1><p class="muted">Log in to pre-order, track deliveries or manage your batches.</p>
    <button type="button" class="btn btn-google btn-block">${G_LOGO} Continue with Google</button><div class="or">or with email</div>
    <label class="field"><span>Email</span><input class="input" type="email" value="nusrat.j@example.com"></label>
    <label class="field has-error"><span>Password</span><input class="input" type="password" value="wrongpass"><span class="error-text">${ic('alert', 'i-sm')} Email or password is incorrect.</span></label>
    <button class="btn btn-primary btn-block">Log in</button><p class="muted" style="text-align:center">New to KrishiHaat? <a class="link" href="#">Create an account</a></p></form>`;
  const reg = `<form><a class="logo" href="#" style="margin-bottom:4px">${MARK}<span>KrishiHaat</span></a><h1>Create your account</h1>
    <div class="field"><span>Account type</span><div class="seg"><button type="button" aria-pressed="false">Buyer<small>Pre-order harvests</small></button><button type="button" aria-pressed="true">Farmer group<small>Sell your harvest</small></button></div></div>
    <div class="form-grid"><label class="field full"><span>Full name</span><input class="input" value="Abdul Karim"></label>
    <label class="field full"><span>Farm or group name</span><input class="input" value="Barind Mango Growers"><span class="hint">Shown on every batch you post.</span></label>
    <label class="field"><span>Email</span><input class="input" value="karim@barindmango.com"></label><label class="field"><span>Phone</span><input class="input" value="01811-223344"></label>
    <label class="field"><span>District</span><select class="select"><option>Rajshahi</option></select></label>
    <label class="field"><span>Password</span><input class="input" type="password" value="mangoes1" aria-describedby="pw-rules"></label>
    <ul class="rules full" id="pw-rules"><li class="ok">${ic('check', 'i-sm')} At least 6 characters</li><li class="ok">${ic('check', 'i-sm')} One lowercase letter</li><li class="no">${ic('x', 'i-sm')} One uppercase letter</li></ul></div>
    <div class="banner info" style="padding:14px 16px">${ic('shield')}<p class="small">Farmer groups can post batches after an admin verifies the account, usually within a day.</p></div>
    <button class="btn btn-primary btn-block">Create account</button><button type="button" class="btn btn-google btn-block">${G_LOGO} Sign up with Google</button>
    <p class="muted" style="text-align:center">Already have an account? <a class="link" href="#">Log in</a></p></form>`;
  return `<div class="auth"><div class="auth-photo"><img src="${kind === 'login' ? IMG.sickles : IMG.farmer}" alt="">${logo('color:#fafaf9;--mark-ink:#15803d')}
    <div class="q"><p>${kind === 'login' ? 'The farmer is paid before the sickle comes out.' : 'Set your price. Know your demand before harvest.'}</p><span class="muted small">${kind === 'login' ? 'Kachhi sickles on cut paddy straw' : 'A farmer in his field, Bangladesh'}</span></div></div>
    <div class="auth-form">${kind === 'login' ? login : reg}</div></div>`;
}

function assistant() {
  return `${nav('Harvest assistant', { name: 'Nusrat', ini: 'NJ' })}
  <div class="assist"><aside class="assist-side"><h1>Harvest assistant</h1><p>Ask what’s in season, what to order for your family, or how to store it. Answers come from the batches open on KrishiHaat right now.</p>
    <h2 class="label">Try asking</h2><div class="prompts">${['10 kg of good mango in Dhaka this month', 'Which honey is harvested next?', 'Rice for a wedding of 200 guests', 'How do I store lychee for a week?'].map(q => `<button>${q} ${ic('arrow', 'i-sm')}</button>`).join('')}</div>
    <p class="small muted" style="margin-top:auto">Powered by Google Gemini. It can be wrong; check the batch page before you pay.</p></aside>
  <section class="chat" aria-label="Conversation"><div class="chat-log">
    <div class="msg me"><div class="bub">I need 10 kg of good mango in Dhaka this month</div></div>
    <div class="msg ai"><div class="who">${MARK.replace('<svg', '<svg width="18" height="18"')} Harvest assistant</div><div class="bub">
      <p>Two batches can reach Dhaka this month and both take a 10 kg order. Himsagar is sweeter with no fibre; Langra is more aromatic and ripens a little later.</p>
      <div class="rec"><img src="${IMG.mangoGreen}" alt=""><div><strong>Rajshahi Himsagar Mango, early harvest</strong><span>Barind Mango Growers · harvest 10 Jun · 760 kg left</span></div><div class="pr num">৳1,350<span style="display:block">10 kg + delivery</span></div></div>
      <div class="rec"><img src="${IMG.mangoRipe}" alt=""><div><strong>Chapainawabganj Langra, tree-ripened</strong><span>Shibganj Krishi Samabay · harvest 24 Jun · 1,120 kg left</span></div><div class="pr num">৳1,250<span style="display:block">10 kg + delivery</span></div></div>
      <p>Tip: order Himsagar if you need it before Eid; the harvest is two weeks earlier.</p></div></div>
    <div class="msg me"><div class="bub">And how long will it keep?</div></div>
    <div class="msg ai"><div class="who">Harvest assistant</div><div class="bub"><div class="thinking"><i></i><i></i><i></i><span style="margin-left:6px">Checking storage notes for Himsagar…</span></div></div></div>
  </div><form class="composer"><div class="box"><label class="vh" for="ask">Ask the harvest assistant</label><input id="ask" placeholder="Ask about crops, prices or delivery…"><button class="btn btn-primary btn-sm">Send ${ic('send', 'i-sm')}</button></div></form></section></div>`;
}

/* ---------- dashboards ---------- */
const MENUS = {
  user: [['Overview', 'home'], ['My orders', 'pkg'], ['Payment history', 'receipt'], ['Harvest assistant', 'msg'], ['Profile', 'user']],
  operator: [['Overview', 'home'], ['Add batch', 'plus'], ['My batches', 'list'], ['Profile', 'user']],
  admin: [['Overview', 'chart'], ['Crops', 'leaf'], ['Users', 'users'], ['All batches', 'grid'], ['Transactions', 'card'], ['Profile', 'user']],
};
const WHO = { user: { name: 'Nusrat Jahan', ini: 'NJ', role: 'Buyer' }, operator: { name: 'Abdul Karim', ini: 'AK', role: 'Operator' }, admin: { name: 'Rafiq Islam', ini: 'RI', role: 'Admin' } };
function dash(role, active, content, crumb) {
  const w = WHO[role];
  return `<div class="dash"><aside class="side">${logo()}<nav aria-label="Dashboard">${MENUS[role].map(([l, i]) => `<a href="#" ${l === active ? 'aria-current="page"' : ''} title="${l}">${ic(i)}<span class="t">${l}</span></a>`).join('')}</nav>
    <div class="bottom"><a href="#" title="Back to home">${ic('home')}<span class="t">Back to home</span></a><a href="#" title="Log out">${ic('out')}<span class="t">Log out</span></a><button class="collapse">${ic('panel')}<span class="t">Collapse sidebar</span></button></div></aside>
    <div class="main"><header class="topbar"><button class="btn btn-icon" aria-label="Toggle sidebar">${ic('panel')}</button><div class="crumb">Dashboard ${ic('right', 'i-sm')} <b style="color:var(--ink)">${crumb || active}</b></div>
      <div class="right"><a class="btn btn-ghost btn-sm hide-xs" href="#">${ic('home', 'i-sm')} Home</a><div class="me"><span class="avatar">${w.ini}</span><div><strong>${w.name}</strong><span class="badge b-role">${w.role}</span></div></div></div></header>
    <main class="content">${content}</main></div></div>`;
}
const stats = arr => `<div class="stats">${arr.map(([k, v, d, u]) => `<div class="stat"><span class="k">${k}</span><span class="v">${v}${u ? `<small>${u}</small>` : ''}</span><span class="d">${d}</span></div>`).join('')}</div>`;
const ph = (h, p, right = '') => `<div class="page-head"><div><h1>${h}</h1>${p ? `<p>${p}</p>` : ''}</div>${right}</div>`;
const badge = s => ({ open: '<span class="badge b-open">Open</span>', pending: '<span class="badge b-pending">Pending</span>', confirmed: '<span class="badge b-confirmed">Confirmed</span>', dispatched: '<span class="badge b-dispatched">Dispatched</span>', delivered: '<span class="badge b-delivered">Delivered</span>', cancelled: '<span class="badge b-cancelled">Cancelled</span>', failed: '<span class="badge b-failed">Failed</span>', paid: '<span class="badge b-paid">Paid</span>', unpaid: '<span class="badge b-unpaid">Unpaid</span>', refund: '<span class="badge b-refund">Refund pending</span>', VALID: '<span class="badge b-valid">Valid</span>', FAILED: '<span class="badge b-failed">Failed</span>', CANCELLED: '<span class="badge">Cancelled</span>' }[s]);

const ORDERS = [
  [B[0], 12, 'confirmed', 'paid'], [B[2], 3, 'confirmed', 'paid'], [B[7], 25, 'dispatched', 'paid'], [{ ...B[1], t: 'Satkhira Himsagar, last season', img: IMG.mangoBox, date: '2 Jun 2026', farm: 'Kalaroa Fruit Growers' }, 10, 'delivered', 'paid'],
  [B[6], 6, 'cancelled', 'refund'], [B[3], 2, 'failed', 'unpaid'], [B[4], 10, 'pending', 'unpaid'],
];
function userOverview() {
  return dash('user', 'Overview', `${ph('Good afternoon, Nusrat', 'Three orders are on their way from the farm. Here is where each one stands.')}
  ${stats([['Total orders', '7', 'Since you joined in March'], ['Active orders', '3', 'Confirmed or dispatched'], ['Kg purchased', '68', 'Across 5 farmer groups', 'kg'], ['Total spent', '৳14,920', 'Valid payments only']])}
  <div class="grid-2"><section class="panel"><div class="panel-head"><h2>Recent orders</h2><a class="link" href="#">All orders</a></div>${ordersTable(ORDERS.slice(0, 4))}</section>
    <section class="panel"><div class="panel-head"><h2>Arriving next</h2></div><ul class="next-list">${ORDERS.slice(0, 3).map(([b, kg, s]) => `<li><img src="${b.img}" alt=""><div><strong>${b.crop}, ${kg} kg</strong><span>Harvest ${b.date} · ${b.farm}</span></div>${badge(s)}</li>`).join('')}</ul></section></div>`);
}
function ordersTable(rows) {
  return `<div class="tbl-wrap cards-sm"><table class="tbl"><thead><tr><th>Batch</th><th class="r">Kg</th><th class="r">Total</th><th>Harvest</th><th>Order</th><th>Payment</th></tr></thead><tbody>
  ${rows.map(([b, kg, s, p]) => `<tr><td><div class="cell-main"><img class="thumb" src="${b.img}" alt=""><div><strong>${b.t}</strong><span>${b.farm}</span></div></div></td><td class="r">${kg}</td><td class="r">${tk(kg * b.p + b.del)}</td><td class="num">${b.date}</td><td>${badge(s)}</td><td>${badge(p)}</td></tr>`).join('')}</tbody></table></div>
  <div class="ocards">${rows.map(([b, kg, s, p]) => `<article class="ocard"><div class="top"><img src="${b.img}" alt=""><div><strong>${b.t}</strong><span class="meta">${b.farm} · harvest ${b.date}</span></div></div><div class="row num"><span>${kg} kg · <b>${tk(kg * b.p + b.del)}</b></span><span style="display:flex;gap:6px">${badge(s)}${badge(p)}</span></div></article>`).join('')}</div>`;
}
function userOrders() {
  return dash('user', 'My orders', `${ph('My orders', 'Every pre-order you have placed, newest first.')}
  <div class="tabs" role="group" aria-label="Filter by status">${['All', 'Confirmed', 'Dispatched', 'Delivered', 'Cancelled', 'Failed'].map((t, i) => `<button aria-pressed="${i === 0}">${t}</button>`).join('')}</div>
  <section class="panel">${ordersTable(ORDERS)}<div class="tbl-foot"><span>7 orders</span></div></section>`);
}
function userPayments() {
  const rows = [['Himsagar Mango', 1590, 'KH-27060412-8F3A', 'bKash', 'VALID', '18 May 2027'], ['Sundarbans Honey', 3720, 'KH-27051203-11C9', 'VISA', 'VALID', '12 May 2027'], ['Padma Hilsa', 3100, 'KH-27050907-77B2', 'Nagad', 'FAILED', '9 May 2027'], ['Katarivog Rice', 2630, 'KH-27050118-04DE', 'bKash', 'VALID', '1 May 2027'], ['Bombai Lychee', 2070, 'KH-27042822-5A60', 'MasterCard', 'VALID', '28 Apr 2027'], ['Chinigura Rice', 1830, 'KH-27042015-9E11', '—', 'CANCELLED', '20 Apr 2027']];
  return dash('user', 'Payment history', `${ph('Payment history', 'Every attempt to pay through SSLCommerz, including the ones that did not go through.')}
  <section class="panel"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Crop</th><th class="r">Amount</th><th>Transaction ID</th><th>Method</th><th>Status</th><th>Date</th></tr></thead><tbody>
  ${rows.map(r => `<tr><td><strong>${r[0]}</strong></td><td class="r">${tk(r[1])}</td><td class="mono-id">${r[2]}</td><td>${r[3]}</td><td>${badge(r[4])}</td><td class="num">${r[5]}</td></tr>`).join('')}</tbody></table></div><div class="tbl-foot"><span>6 records</span><span class="num">Paid in total: <b style="color:var(--ink)">৳10,010</b></span></div></section>`);
}
function profile(role = 'operator') {
  const w = WHO[role];
  return dash(role, 'Profile', `${ph('Profile', 'Changes to your name and photo show in the navbar and here straight away.')}
  <div class="grid-2" style="grid-template-columns:1fr 1.6fr"><section class="panel" style="padding:28px;display:grid;gap:16px;align-content:start;justify-items:start"><span class="avatar lg">${w.ini}</span><div><h2 class="title">${w.name}</h2><p class="muted">karim@barindmango.com</p></div><span class="badge b-role">${w.role}</span>
    <ul class="facts" style="width:100%"><li><span>Farm</span><span>Barind Mango Growers</span></li><li><span>District</span><span>Rajshahi</span></li><li><span>Verified</span><span>Yes, 2 Feb 2027</span></li><li><span>Joined</span><span>28 Jan 2027</span></li></ul></section>
  <form class="panel form-grid" style="padding:28px"><label class="field"><span>Full name</span><input class="input" value="${w.name}"></label><label class="field"><span>Farm or group name</span><input class="input" value="Barind Mango Growers"></label>
    <label class="field"><span>Email</span><input class="input" readonly value="karim@barindmango.com"></label><label class="field"><span>Role</span><input class="input" readonly value="Operator"></label>
    <label class="field"><span>Phone</span><input class="input" value="01811-223344"></label><label class="field"><span>District</span><select class="select"><option>Rajshahi</option></select></label>
    <label class="field full"><span>Address</span><input class="input" value="Village Matikata, Godagari, Rajshahi"></label>
    <div class="field full"><span>Photo</span><div class="drop">${ic('image', 'i-lg')}<b style="color:var(--ink)">Drop a photo or choose a file</b><span>JPG or PNG up to 2 MB, uploaded to ImgBB</span></div></div>
    <div class="full" style="display:flex;gap:8px;justify-content:flex-end"><button class="btn btn-ghost" type="button">Discard</button><button class="btn btn-primary">Save changes</button></div></form></div>`);
}
function opOverview(unverified = false) {
  return dash('operator', 'Overview', `${unverified ? `<div class="banner">${ic('clock', 'i-lg')}<div><strong>Your account is waiting for admin verification.</strong><p>You can create batches after you are verified. We usually review new farmer groups within a day.</p></div></div>` : ''}
  ${ph(unverified ? 'Welcome, Abdul' : 'Barind Mango Growers', unverified ? 'While you wait, complete your profile so buyers know who you are.' : 'Four batches this season. Himsagar closes for orders in 23 days.', unverified ? '<button class="btn btn-primary is-disabled" disabled>' + ic('lock', 'i-sm') + ' Add batch</button>' : '<a class="btn btn-primary" href="#">' + ic('plus', 'i-sm') + ' Add batch</a>')}
  ${unverified ? stats([['Total batches', '0', 'None yet'], ['Open batches', '0', '—'], ['Kg sold', '0', '—', 'kg'], ['Revenue', '৳0', 'From valid payments']]) + `<section class="panel">${emptyState('No batches yet', 'Once you are verified, post your first harvest: crop, district, harvest date, kilos and your price.', '<a class="btn btn-secondary" href="#">Complete your profile</a>')}</section>`
  : stats([['Total batches', '4', '1 delivered last season'], ['Open batches', '2', 'Taking orders now'], ['Kg sold', '2,418', 'Across 61 orders', 'kg'], ['Total revenue', '৳3,02,460', 'Sum of valid payments']]) + `<section class="panel"><div class="panel-head"><h2>My batches</h2><a class="link" href="#">Manage all</a></div>${opTable(true)}</section>`}`);
}
const OPB = [[B[0], 1240, 'open', 23], [{ ...B[1], t: 'Rajshahi Langra, Bagha orchards', farm: 'Barind Mango Growers' }, 380, 'open', 9], [{ ...B[0], t: 'Rajshahi Gopalbhog, early', img: IMG.mangoBox, date: '28 May 2027', total: 800 }, 800, 'dispatched', 22], [{ ...B[0], t: 'Rajshahi Ashwina, late season 2026', img: IMG.ashwina, date: '20 Sep 2026', total: 1200 }, 1150, 'delivered', 31]];
function opTable(compact = false) {
  return `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Batch</th><th>Crop</th><th>Harvest</th><th>Sold / total</th><th class="r">Price/kg</th><th>Status</th><th class="r">Actions</th></tr></thead><tbody>
  ${OPB.map(([b, sold, s, n]) => `<tr><td><div class="cell-main"><img class="thumb" src="${b.img}" alt=""><div><strong>${b.t}</strong><span>${n} orders</span></div></div></td><td>${b.crop}</td><td class="num">${b.date}</td>
   <td style="min-width:150px"><div class="num small" style="margin-bottom:6px">${sold.toLocaleString('en-IN')} / ${b.total.toLocaleString('en-IN')} kg</div><div class="meter"><i style="width:${sold / b.total * 100}%"></i></div></td><td class="r">${tk(b.p)}</td><td>${badge(s)}</td>
   <td><div class="acts">${compact ? `<a class="btn btn-xs btn-secondary" href="#">View orders</a>` : s === 'open' ? `<a class="btn btn-xs btn-secondary" href="#">Orders</a><button class="btn btn-xs btn-secondary">${ic('pencil', 'i-sm')} Edit</button><button class="btn btn-xs btn-primary">${ic('truck', 'i-sm')} Mark dispatched</button><button class="btn btn-xs btn-ghost" style="color:#dc2626">Cancel</button><button class="btn btn-xs btn-ghost is-disabled" title="Has confirmed orders" disabled>${ic('trash', 'i-sm')}</button>` : s === 'dispatched' ? `<a class="btn btn-xs btn-secondary" href="#">Orders</a><button class="btn btn-xs btn-primary">${ic('check', 'i-sm')} Mark delivered</button>` : `<a class="btn btn-xs btn-secondary" href="#">Orders</a>`}</div></td></tr>`).join('')}</tbody></table></div>`;
}
function myBatches() {
  return dash('operator', 'My batches', `${ph('My batches', 'Edit a batch only while it is open. A batch with confirmed orders can be cancelled, not deleted.', '<a class="btn btn-primary" href="#">' + ic('plus', 'i-sm') + ' Add batch</a>')}
  <section class="panel">${opTable()}<div class="tbl-foot"><span>4 batches</span></div></section>`);
}
function batchOrders() {
  const buyers = [['Nusrat Jahan', '01712-345678', 'Dhaka', 'Mirpur 10, Dhaka 1216', 12, 'confirmed', 'paid'], ['Tanvir Ahmed', '01911-202020', 'Chattogram', 'GEC Circle, Chattogram', 20, 'confirmed', 'paid'], ['Sharmin Akter', '01556-787878', 'Dhaka', 'Uttara Sector 7, Dhaka', 8, 'confirmed', 'paid'], ['Mahmudul Hasan', '01633-141414', 'Sylhet', 'Zindabazar, Sylhet', 15, 'confirmed', 'paid'], ['Farhana Rahman', '01799-565656', 'Khulna', 'Sonadanga, Khulna', 5, 'cancelled', 'refund'], ['Imran Kabir', '01822-909090', 'Dhaka', 'Bashundhara R/A, Dhaka', 10, 'failed', 'unpaid']];
  return dash('operator', 'My batches', `<a class="link" href="#" style="display:inline-flex;gap:6px;align-items:center">${ic('left', 'i-sm')} My batches</a>
  ${ph('Rajshahi Himsagar Mango, early harvest', 'Harvest 10 Jun 2027 · ৳120/kg · min 5 kg', '<div style="display:flex;gap:8px">' + badge('open') + '</div>')}
  ${stats([['Total orders', '23', '20 paid, 3 not'], ['Kg sold', '1,240', 'Confirmed orders only', 'kg'], ['Kg left', '760', 'Of 2,000 kg', 'kg'], ['Revenue', '৳1,51,800', 'Valid payments']])}
  <section class="panel"><div class="panel-head"><h2>Buyers</h2><div style="display:flex;gap:8px"><button class="btn btn-sm btn-primary">${ic('truck', 'i-sm')} Mark dispatched</button><button class="btn btn-sm btn-secondary" style="color:#dc2626">Cancel batch</button></div></div>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Buyer</th><th>Phone</th><th>Delivery</th><th class="r">Kg</th><th class="r">Amount</th><th>Order</th><th>Payment</th></tr></thead><tbody>
  ${buyers.map(r => `<tr><td><div class="cell-main"><span class="avatar sm">${r[0].split(' ').map(s => s[0]).join('')}</span><strong>${r[0]}</strong></div></td><td class="num">${r[1]}</td><td><strong style="font-weight:600">${r[2]}</strong><div class="small muted">${r[3]}</div></td><td class="r">${r[4]}</td><td class="r">${tk(r[4] * 120 + 150)}</td><td>${badge(r[5])}</td><td>${badge(r[6])}</td></tr>`).join('')}</tbody></table></div></section>`, 'Batch orders');
}
function addBatch() {
  return dash('operator', 'Add batch', `${ph('Add a batch', 'One upcoming harvest of one crop. Buyers can order until the harvest date.')}
  <div class="grid-2" style="grid-template-columns:1.55fr 1fr;align-items:start"><form class="panel form-grid" style="padding:28px">
    <label class="field"><span>Crop</span><select class="select"><option>Himsagar Mango</option></select><span class="hint">Only active crops are listed.</span></label><label class="field"><span>District</span><select class="select"><option>Rajshahi</option></select></label>
    <label class="field full"><span>Title</span><input class="input" value="Rajshahi Himsagar Mango, early harvest"></label>
    <div class="field full"><span style="display:flex;justify-content:space-between;align-items:center">Description <button type="button" class="ai-btn">${ic('wand', 'i-sm')} Write with AI</button></span><textarea class="textarea">Himsagar from 40-year-old trees on the Barind tract, picked by hand at first colour and packed the same day in 10 kg ventilated crates lined with straw. No carbide, no formalin.</textarea><span class="hint">AI drafts from the crop, district and your keywords. Edit before publishing.</span></div>
    <div class="field full"><span>Batch image</span><div class="drop" style="min-height:120px">${ic('image', 'i-lg')}<b style="color:var(--ink)">Drop an image or choose a file</b><span>Landscape works best, at least 1200 px wide</span></div></div>
    <label class="field"><span>Harvest date</span><input class="input" value="10 June 2027"><span class="hint">Must be a future date. Orders close on this day.</span></label><label class="field"><span>Total kg</span><input class="input num" value="2000"></label>
    <label class="field"><span>Price per kg (৳)</span><input class="input num" value="120"></label><label class="field"><span>Minimum order (kg)</span><input class="input num" value="5"></label>
    <label class="field has-error"><span>Delivery charge (৳)</span><input class="input num" value="-150"><span class="error-text">${ic('alert', 'i-sm')} Must be a positive number.</span></label>
    <div class="full" style="display:flex;gap:8px;justify-content:flex-end"><button class="btn btn-ghost" type="button">Cancel</button><button class="btn btn-primary">Publish batch</button></div></form>
  <aside class="preview-col"><h2 class="label">Buyers will see</h2><div style="max-width:380px">${bcard(B[0])}</div>
    <div class="ro"><span class="muted">Posted by (from your account)</span><b>Abdul Karim · karim@barindmango.com</b><b>Barind Mango Growers</b></div></aside></div>`);
}
function adminOverview() {
  const cats = [['Fruit', 412000], ['Fish', 238500], ['Honey & Dairy', 176400], ['Rice & Grain', 121900], ['Vegetable', 22300], ['Spice', 13400]];
  const max = 450000, H = 230, bw = 64, gap = 46;
  const svg = `<svg viewBox="0 0 ${cats.length * (bw + gap) + 60} 300" role="img" aria-label="Revenue by crop category: Fruit is highest at 4.1 lakh taka">
    ${[0, 1, 2, 3, 4].map(i => `<line x1="56" x2="100%" y1="${20 + H - i * H / 4}" y2="${20 + H - i * H / 4}" stroke="#f5f5f4" stroke-dasharray="3 3"/><text x="48" y="${24 + H - i * H / 4}" text-anchor="end" font-size="12" fill="#78716c">${i ? '৳' + (i * 1.125).toFixed(1).replace('.0', '') + 'L' : '0'}</text>`).join('')}
    ${cats.map(([c, v], i) => { const h = v / max * H, x = 70 + i * (bw + gap); return `<rect rx="6" x="${x}" y="${20 + H - h}" width="${bw}" height="${h}" fill="${i === 0 ? '#15803d' : '#bbf7d0'}"/><text x="${x + bw / 2}" y="${12 + H - h}" text-anchor="middle" font-size="13" font-weight="600" fill="#15803d">৳${Math.round(v / 1000)}k</text><text x="${x + bw / 2}" y="${H + 42}" text-anchor="middle" font-size="13" fill="#15803d">${c}</text>`; }).join('')}</svg>`;
  return dash('admin', 'Overview', `${ph('Platform overview', 'Figures are built from MongoDB aggregation and include valid payments only.')}
  ${stats([['Total users', '312', '281 buyers, 30 operators, 1 admin'], ['Operators', '30', '3 waiting for verification'], ['Total batches', '46', '14 open now'], ['Total revenue', '৳9,84,500', 'From 412 valid payments']])}
  <div class="grid-2"><section class="panel"><div class="panel-head"><h2>Revenue by crop category</h2><select class="select" style="width:160px;height:38px"><option>This season</option></select></div><div class="chart">${svg}</div><p class="small muted" style="padding:0 20px 20px">Fruit brings in 42% of revenue; mango batches alone are 36%.</p></section>
  <section class="panel"><div class="panel-head"><h2>Waiting for verification</h2><a class="link" href="#">All users</a></div><ul class="next-list">${[['Hakimpur Lichu Samity', 'Dinajpur · joined 2 days ago', 'HL'], ['Bhola Jele Group', 'Bhola · joined 3 days ago', 'BJ'], ['Tetulia Tea & Spice', 'Panchagarh · joined 5 days ago', 'TT']].map(([n, s, i]) => `<li><span class="avatar">${i}</span><div><strong>${n}</strong><span>${s}</span></div><button class="btn btn-xs btn-primary">Verify</button></li>`).join('')}</ul></section></div>`);
}
function crops(withModal = false) {
  return `<div style="position:relative">${dash('admin', 'Crops', `${ph('Crops', 'The master list farmer groups create batches from. A crop used by a batch can be made inactive but not deleted.', '<button class="btn btn-primary">' + ic('plus', 'i-sm') + ' Add crop</button>')}
  <section class="panel"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Crop</th><th>Category</th><th>Season</th><th class="r">Batches</th><th>Status</th><th class="r">Actions</th></tr></thead><tbody>
  ${CROPS.map(c => `<tr><td><div class="cell-main"><img class="thumb" src="${c.img}" alt=""><strong>${c.name}</strong></div></td><td>${c.cat}</td><td>${c.season}</td><td class="r">${c.batches}</td><td>${c.active ? '<span class="badge b-open">Active</span>' : '<span class="badge">Inactive</span>'}</td>
   <td><div class="acts"><button class="btn btn-xs btn-secondary">${ic('pencil', 'i-sm')} Edit</button><button class="btn btn-xs btn-secondary">${c.active ? 'Deactivate' : 'Activate'}</button><button class="btn btn-xs btn-ghost" aria-label="Delete ${c.name}">${ic('trash', 'i-sm')}</button></div></td></tr>`).join('')}</tbody></table></div><div class="tbl-foot"><span>10 crops · 9 active</span></div></section>`)}
  ${withModal ? `<div class="overlay"><form class="dialog" style="width:560px"><h2>Add a crop</h2><div class="form-grid"><label class="field"><span>Name</span><input class="input" value="Fazli Mango"></label><label class="field"><span>Category</span><select class="select"><option>Fruit</option></select></label>
    <label class="field"><span>Season</span><input class="input" value="July to August"></label><label class="field"><span>Status</span><select class="select"><option>Active</option></select></label>
    <label class="field full"><span>Image URL</span><input class="input" value="https://i.ibb.co/…/fazli.jpg"></label><label class="field full"><span>Short description</span><textarea class="textarea" style="min-height:80px">A very large late-season mango from Rajshahi and Chapainawabganj.</textarea></label></div>
    <div class="acts"><button class="btn btn-ghost" type="button">Cancel</button><button class="btn btn-primary">Save crop</button></div></form></div>` : ''}</div>`;
}
function users() {
  const rows = [['Abdul Karim', 'karim@barindmango.com', 'operator', 'Rajshahi', '28 Jan 2027', true], ['Hakimpur Lichu Samity', 'hakimpur.lichu@gmail.com', 'operator', 'Dinajpur', '15 May 2027', false], ['Nusrat Jahan', 'nusrat.j@example.com', 'user', 'Dhaka', '3 Mar 2027'], ['Bhola Jele Group', 'bholajele@gmail.com', 'operator', 'Bhola', '14 May 2027', false], ['Tanvir Ahmed', 'tanvir.a@example.com', 'user', 'Chattogram', '11 Feb 2027'], ['Rafiq Islam', 'admin@krishihaat.com.bd', 'admin', 'Dhaka', '1 Jan 2027']];
  return dash('admin', 'Users', `${ph('Users', 'Verify farmer groups before they can post batches.')}
  <div class="tabs">${['All 312', 'Buyers 281', 'Operators 30', 'Admins 1'].map((t, i) => `<button aria-pressed="${i === 0}">${t}</button>`).join('')}</div>
  <section class="panel"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>User</th><th>Role</th><th>District</th><th>Joined</th><th>Verification</th><th class="r">Action</th></tr></thead><tbody>
  ${rows.map(r => `<tr><td><div class="cell-main"><span class="avatar sm">${r[0].split(' ').map(s => s[0]).slice(0, 2).join('')}</span><div><strong>${r[0]}</strong><span>${r[1]}</span></div></div></td><td><span class="badge b-role">${{ user: 'Buyer', operator: 'Operator', admin: 'Admin' }[r[2]]}</span></td><td>${r[3]}</td><td class="num">${r[4]}</td>
   <td>${r[2] === 'operator' ? (r[5] ? '<span class="badge b-confirmed">Verified</span>' : '<span class="badge b-pending">Waiting</span>') : '<span class="muted">—</span>'}</td><td><div class="acts">${r[2] === 'operator' ? (r[5] ? '<button class="btn btn-xs btn-secondary">Unverify</button>' : '<button class="btn btn-xs btn-primary">Verify</button>') : ''}</div></td></tr>`).join('')}</tbody></table></div></section>`);
}
function allBatches() {
  const rows = [[B[0], 'Barind Mango Growers', 1240, 'open'], [B[7], 'Birganj Paddy Farmers', 600, 'open'], [B[6], 'Birol Lichu Chashi Group', 800, 'open'], [{ ...B[0], t: 'Rajshahi Gopalbhog, early', img: IMG.mangoBox, total: 800 }, 'Barind Mango Growers', 800, 'dispatched'], [{ ...B[0], t: 'Rajshahi Ashwina, late season 2026', img: IMG.ashwina, total: 1200 }, 'Barind Mango Growers', 1150, 'delivered'], [{ ...B[3], t: 'Meghna Hilsa, July landing' }, 'Chandpur Jele Samity', 120, 'cancelled']];
  return dash('admin', 'All batches', `${ph('All batches', 'Read-only. Farmer groups change their own batch status.')}
  <div class="tabs">${['All 46', 'Open 14', 'Dispatched 6', 'Delivered 22', 'Cancelled 4'].map((t, i) => `<button aria-pressed="${i === 0}">${t}</button>`).join('')}</div>
  <section class="panel"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Batch</th><th>Operator</th><th>Crop</th><th>Harvest</th><th>Sold / total</th><th>Status</th></tr></thead><tbody>
  ${rows.map(([b, f, s, st]) => `<tr><td><div class="cell-main"><img class="thumb" src="${b.img}" alt=""><strong>${b.t}</strong></div></td><td>${f}</td><td>${b.crop}</td><td class="num">${b.date}</td><td class="num">${s.toLocaleString('en-IN')} / ${b.total.toLocaleString('en-IN')} kg</td><td>${badge(st)}</td></tr>`).join('')}</tbody></table></div>
  <div class="tbl-foot"><span>Showing 1–6 of 46</span><nav class="pager"><a href="#" aria-current="page">1</a><a href="#">2</a><a href="#">3</a></nav></div></section>`);
}
function transactions() {
  const rows = [['KH-27060412-8F3A', 'Nusrat Jahan', 'Barind Mango Growers', 'Himsagar Mango', 1590, 'bKash', 'VALID', '18 May 2027'], ['KH-27060398-2B7C', 'Tanvir Ahmed', 'Barind Mango Growers', 'Himsagar Mango', 2550, 'VISA', 'VALID', '18 May 2027'], ['KH-27060344-6D02', 'Imran Kabir', 'Barind Mango Growers', 'Himsagar Mango', 1350, 'Nagad', 'FAILED', '17 May 2027'], ['KH-27051203-11C9', 'Nusrat Jahan', 'Koyra Mouali Cooperative', 'Sundarbans Honey', 3720, 'VISA', 'VALID', '12 May 2027'], ['KH-27050907-77B2', 'Nusrat Jahan', 'Chandpur Jele Samity', 'Padma Hilsa', 3100, '—', 'CANCELLED', '9 May 2027']];
  return dash('admin', 'Transactions', `${ph('Transactions', 'Every SSLCommerz attempt, valid or not.')}
  <div class="stats" style="grid-template-columns:2fr 1fr 1fr"><div class="stat"><span class="k">Total valid revenue</span><span class="v">৳9,84,500</span><span class="d">412 valid payments this season</span></div><div class="stat"><span class="k">Failed</span><span class="v">38</span><span class="d">Order marked failed</span></div><div class="stat"><span class="k">Refund pending</span><span class="v">5</span><span class="d">Cancelled batches and sold-out races</span></div></div>
  <div class="tabs">${['All', 'Valid', 'Failed', 'Cancelled'].map((t, i) => `<button aria-pressed="${i === 0}">${t}</button>`).join('')}</div>
  <section class="panel"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Transaction ID</th><th>Buyer</th><th>Operator</th><th>Crop</th><th class="r">Amount</th><th>Method</th><th>Status</th><th>Date</th></tr></thead><tbody>
  ${rows.map(r => `<tr><td class="mono-id">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td class="r">${tk(r[4])}</td><td>${r[5]}</td><td>${badge(r[6])}</td><td class="num">${r[7]}</td></tr>`).join('')}</tbody></table></div></section>`);
}

/* ---------- shared states ---------- */
function emptyState(h, p, act) {
  return `<div class="empty"><svg class="art" viewBox="0 0 180 120" aria-hidden="true"><path d="M10 100h160" stroke="#15803d" stroke-width="2"/><path d="M20 100c10-14 20-14 30 0M60 100c10-14 20-14 30 0M100 100c10-14 20-14 30 0M140 100c10-14 20-14 30 0" stroke="#bbf7d0" stroke-width="2" fill="none"/><path d="M90 100V52" stroke="#15803d" stroke-width="2"/><path d="M90 66c-10-1-16-7-17-17 10 1 16 7 17 17Zm0 0c10-1 16-7 17-17-10 1-16 7-17 17Z" fill="#15803d"/><circle cx="146" cy="30" r="12" fill="none" stroke="#bbf7d0" stroke-width="2"/></svg><h3>${h}</h3><p>${p}</p>${act || ''}</div>`;
}
function receipt(kind) {
  const K = {
    success: ['b-confirmed', 'check', 'Payment received', 'Your 12 kg of Himsagar is reserved. We’ll tell you when it is dispatched after the 10 June harvest.', [['Batch', 'Rajshahi Himsagar Mango, early harvest'], ['Quantity', '12 kg'], ['Amount paid', '৳1,590'], ['Transaction ID', 'KH-27060412-8F3A'], ['Paid with', 'bKash']], '<a class="btn btn-primary" href="#">Go to my orders</a><a class="btn btn-secondary" href="#">Keep browsing</a>'],
    refund: ['b-refund', 'undo', 'Paid, but the batch sold out', 'Another buyer’s payment took the last kilos a moment before yours. Your order is cancelled and your full payment will be refunded.', [['Batch', 'Dinajpur Bombai Lychee, morning pick'], ['Quantity', '6 kg'], ['Amount paid', '৳2,070'], ['Transaction ID', 'KH-27042822-5A60'], ['Refund', 'Pending, within 7 working days']], '<a class="btn btn-primary" href="#">Go to my orders</a><a class="btn btn-secondary" href="#">Find another lychee batch</a>'],
    fail: ['b-failed', 'x', 'Payment didn’t go through', 'Nothing was charged. Your order is saved as failed; you can try again from the batch page.', [['Batch', 'Padma Hilsa, Chandpur landing'], ['Amount', '৳3,100'], ['Transaction ID', 'KH-27050907-77B2']], '<a class="btn btn-primary" href="#">Back to the batch</a>'],
    cancel: ['', 'x', 'You cancelled the payment', 'Nothing was charged and no kilos were held. The batch is still open if you change your mind.', [['Batch', 'Setabganj Chinigura, new crop'], ['Amount', '৳1,830']], '<a class="btn btn-primary" href="#">Back to the batch</a>'],
  }[kind];
  return `${nav('Harvest batches', { name: 'Nusrat', ini: 'NJ' })}<div class="state"><section class="receipt"><span class="mark badge ${K[0]} nodot" style="width:56px;height:56px;justify-content:center">${ic(K[1], 'i-lg')}</span><h1>${K[2]}</h1><p>${K[3]}</p><div class="lines num">${K[4].map(([a, b]) => `<div><span>${a}</span><span>${b}</span></div>`).join('')}</div><div class="acts">${K[5]}</div></section></div>`;
}
function notFound() {
  return `${nav('')}<section class="nf"><div><h1 class="display">This field hasn’t been planted</h1><p class="lead">The page you’re looking for doesn’t exist, or the batch has been taken down by its farmer group.</p><a class="btn btn-primary" href="#">${ic('home', 'i-sm')} Back to home</a></div>
  <svg viewBox="0 0 560 420" role="img" aria-label="An empty ploughed field with a signpost reading 404"><rect width="560" height="420" fill="#fafaf9"/><circle cx="440" cy="96" r="42" fill="none" stroke="#bbf7d0" stroke-width="3"/>
  ${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${-40 + i * 10} ${250 + i * 26} Q 280 ${226 + i * 22} ${600 - i * 10} ${250 + i * 26}" fill="none" stroke="${i % 2 ? '#bbf7d0' : '#15803d'}" stroke-width="3"/>`).join('')}
  <path d="M170 286V150" stroke="#15803d" stroke-width="6"/><rect x="104" y="140" width="150" height="62" fill="#15803d"/><text x="179" y="184" text-anchor="middle" font-family="Geist, sans-serif" font-size="40" fill="#ffffff">404</text>
  <path d="M400 300v-54M400 262c-14-2-22-10-24-24 14 2 22 10 24 24Zm0 0c14-2 22-10 24-24-14 2-22 10-24 24Z" stroke="#15803d" stroke-width="3" fill="#15803d"/></svg></section>${footer()}`;
}
function forbidden() {
  return dash('operator', 'Overview', `<div class="panel">${emptyState('This page is for admins', 'You’re signed in as a farmer group, so this part of the dashboard isn’t available to you.', '<a class="btn btn-primary" href="#">Go to your dashboard</a>')}</div>`, 'Forbidden');
}
function loading() {
  const sk = (w, h) => `<div class="sk" style="width:${w};height:${h}px"></div>`;
  return `${nav('Harvest batches')}<div class="phead"><h1 class="display">Harvest batches</h1>${sk('70%', 18)}</div><div class="toolbar">${sk('100%', 46)}${sk('100%', 46)}${sk('100%', 46)}${sk('100%', 46)}${sk('80px', 46)}</div>
  <div class="card-grid" style="padding:40px var(--margin) 80px">${[1, 2, 3].map(() => `<div class="bcard">${sk('100%', 0).replace('height:0px', 'aspect-ratio:4/3')}<div class="body">${sk('50%', 14)}${sk('90%', 24)}${sk('60%', 14)}${sk('100%', 6)}<div class="foot">${sk('90px', 28)}${sk('110px', 36)}</div></div></div>`).join('')}</div>`;
}
function components() {
  const sec = (t, body) => `<section style="display:grid;gap:16px"><h2 class="label" style="font-size:15px">${t}</h2>${body}</section>`;
  return `<div style="padding:48px;display:grid;gap:44px">
  ${sec('Buttons · shadcn/ui', `<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><button class="btn btn-primary">Browse harvests</button><button class="btn btn-secondary">Sell your harvest</button><button class="btn btn-ghost">Log in</button><button class="btn btn-primary focus-demo">Focused</button><button class="btn is-disabled" disabled>Disabled</button><button class="btn btn-danger">Cancel batch</button><button class="btn btn-sm btn-primary">Small</button><button class="btn btn-xs btn-secondary">Extra small</button><a class="link" href="#">Text link</a></div>`)}
  ${sec('Pre-order button states on the batch page', `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px">
    ${[['Logged out', '<a class="btn btn-primary btn-block">Log in to pre-order</a>', 'Returns you to this batch after login.'], ['Operator or admin', '<button class="btn btn-block is-disabled" disabled>Pre-order now</button>', 'Only buyers can place orders.'], ['Sold out', '<button class="btn btn-block b-soldout" disabled style="background:var(--fg);color:#fff">Sold out</button>', 'All 800 kg have been booked.'], ['Harvest date passed', '<button class="btn btn-block is-disabled" disabled>Orders closed</button>', 'Orders closed on 28 May 2027.']].map(([a, b, c]) => `<div style="display:grid;gap:8px"><span class="small muted">${a}</span>${b}<span class="small">${c}</span></div>`).join('')}</div>`)}
  ${sec('Fields', `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px;align-items:start"><label class="field"><span>Default</span><input class="input" placeholder="e.g. 01712-345678"></label><label class="field"><span>Focused</span><input class="input" style="outline:2px solid var(--focus);outline-offset:1px;border-color:var(--ink)" value="Mirpur 10"></label><label class="field has-error"><span>Error</span><input class="input" value="3"><span class="error-text">${ic('alert', 'i-sm')} At least 5 kg for this batch.</span></label><label class="field"><span>Read-only</span><input class="input" readonly value="nusrat.j@example.com"></label>
    <label class="field"><span>Select</span><select class="select"><option>Rajshahi</option></select></label><div class="field"><span>Quantity</span><div class="stepper"><button aria-label="Less">${ic('minus')}</button><input value="12" aria-label="kg"><button aria-label="More">${ic('plus')}</button></div></div><div class="field"><span>Segmented</span><div class="seg"><button aria-pressed="true">Buyer<small>Pre-order</small></button><button aria-pressed="false">Farmer group<small>Sell</small></button></div></div><div class="field"><span>Filter tabs</span><div class="tabs"><button aria-pressed="true">All</button><button>Open</button><button>Delivered</button></div></div></div>`)}
  ${sec('Status badges · one colour per meaning', `<div style="display:flex;gap:8px;flex-wrap:wrap">${['open', 'pending', 'confirmed', 'dispatched', 'delivered', 'cancelled', 'failed'].map(badge).join('')}<span class="badge b-soldout">Sold out</span></div><div style="display:flex;gap:8px;flex-wrap:wrap">${['unpaid', 'paid', 'refund', 'VALID', 'FAILED', 'CANCELLED'].map(badge).join('')}<span class="badge b-role">Buyer</span><span class="badge b-role">Operator</span><span class="badge b-role">Admin</span></div>`)}
  ${sec('Feedback · Sonner toasts, Base UI menu and dialog', `<div style="display:grid;grid-template-columns:auto auto 1fr;gap:28px;align-items:start;background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:28px">
    <div style="display:grid;gap:10px"><div class="toast ok"><span class="ico">${ic('check', 'i-sm')}</span><div><strong>Batch published</strong><p>Rajshahi Himsagar Mango is open for orders.</p></div></div><div class="toast err"><span class="ico">${ic('x', 'i-sm')}</span><div><strong>Can’t delete Himsagar Mango</strong><p>4 batches use this crop. Make it inactive instead.</p></div></div><div class="toast info"><span class="ico">${ic('truck', 'i-sm')}</span><div><strong>Batch marked dispatched</strong><p>23 buyers will see the new status.</p></div></div></div>
    <div class="menu"><div class="menu-head"><span class="avatar">NJ</span><div class="who"><strong>Nusrat Jahan</strong><span>nusrat.j@example.com</span><span class="badge b-role" style="width:max-content">Buyer</span></div></div><a href="#" class="hl">${ic('grid', 'i-sm')} Dashboard</a><a href="#">${ic('user', 'i-sm')} Profile</a><div class="sep"></div><button class="item">${ic('out', 'i-sm')} Log out</button></div>
    <div class="dialog"><span class="warn-ico">${ic('alert', 'i-lg')}</span><h2>Cancel this batch?</h2><p>Rajshahi Himsagar Mango has <b>20 paid orders (1,240 kg)</b>. Cancelling marks every one of them <b>Refund pending</b>, and buyers are told straight away. This can’t be undone.</p><label class="field"><span>Reason buyers will see</span><select class="select"><option>Storm damage before harvest</option></select></label><div class="acts"><button class="btn btn-ghost">Keep batch</button><button class="btn btn-danger">Cancel batch and refund</button></div></div></div>`)}
  ${sec('Batch card, availability meter, pagination, avatars', `<div style="display:grid;grid-template-columns:380px 1fr;gap:32px;align-items:start">${bcard(B[0])}<div style="display:grid;gap:24px"><div class="meter tall" style="max-width:420px"><i style="width:62%"></i></div><nav class="pager"><a class="wide off">${ic('left', 'i-sm')} Previous</a><a aria-current="page">1</a><a>2</a><a class="wide">Next ${ic('right', 'i-sm')}</a></nav><div style="display:flex;gap:10px;align-items:center"><span class="avatar sm">NJ</span><span class="avatar">AK</span><span class="avatar lg">RI</span></div>${bcard(B[6]).replace('<article', '<article style="max-width:380px"')}</div></div>`)}
  </div>`;
}
function foundations() {
  const sw = (n, v, ink = '#0c0a09') => `<div style="display:grid;gap:6px"><div style="height:88px;border-radius:12px;background:${v};box-shadow:inset 0 0 0 1px rgba(12,10,9,.08);display:flex;align-items:flex-end;padding:10px;color:${ink};font-weight:600;font-size:13px">Aa</div><strong style="font-size:13.5px;font-weight:600">${n}</strong><span class="small muted num">${v}</span></div>`;
  return `<div style="padding:56px;display:grid;gap:64px">
  <section style="display:grid;gap:18px"><h2 class="head">Colour</h2><p class="muted" style="max-width:70ch">White ground, warm stone neutrals, and one fresh green for every action and active state. Photographs bring the rest. Status colours are soft tints with a matching ring, the shadcn/ui badge pattern.</p>
    <div style="display:grid;grid-template-columns:repeat(9,1fr);gap:14px">${sw('Background', '#ffffff')}${sw('Surface', '#fafaf9')}${sw('Muted', '#f5f5f4')}${sw('Border', '#e7e5e4')}${sw('Foreground', '#0c0a09', '#fff')}${sw('Muted text', '#78716c', '#fff')}${sw('Brand', '#15803d', '#fff')}${sw('Brand hover', '#166534', '#fff')}${sw('Brand tint', '#f0fdf4', '#15803d')}</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap">${['open', 'pending', 'confirmed', 'dispatched', 'delivered', 'cancelled', 'refund'].map(badge).join('')}</div></section>
  <section style="display:grid;gap:18px"><h2 class="head">Type</h2><div style="display:grid;grid-template-columns:1.2fr 1fr;gap:56px">
    <div style="display:grid;gap:14px"><span class="small muted">Geist · one family for everything · semibold headings at −4.5% tracking</span><p class="display" style="font-size:64px">Book the harvest</p><p class="head">Open for pre-order</p><p class="title">Rajshahi Himsagar Mango</p></div>
    <div style="display:grid;gap:14px;align-content:start"><span class="small muted">Hind Siliguri fills in Bangla and ৳ · tabular figures for prices</span><p class="lead">Reserve kilos straight from verified farmer groups. Lead 18/29</p><p>Running text and controls. Body 15/23</p><p class="small muted">Meta, captions and table notes. Small 13/20</p><p style="font-size:36px;font-weight:650;letter-spacing:-0.04em" class="num">৳1,51,800 · 2,418 kg</p><p class="small" style="font-size:22px">জ্যৈষ্ঠ মাসের আম</p></div></div></section>
  <section style="display:grid;gap:18px"><h2 class="head">Space, radius, depth</h2><div style="display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:32px;align-items:start">
    <div style="display:flex;gap:10px;align-items:flex-end">${[4, 8, 12, 16, 24, 32, 48, 64, 96, 128].map(s => `<div style="display:grid;gap:6px;justify-items:center"><div style="width:${Math.min(s, 56)}px;height:${s}px;border-radius:4px;background:#bbf7d0"></div><span class="small num muted">${s}</span></div>`).join('')}</div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">${[['8', 'Buttons, inputs'], ['12', 'Panels, stats'], ['20', 'Cards, hero']].map(([r, l]) => `<div style="height:96px;border:1px solid var(--border);border-radius:${r}px;display:grid;place-items:center;text-align:center" class="small"><span><b style="font-size:18px">${r}px</b><br><span class="muted">${l}</span></span></div>`).join('')}</div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">${[['var(--sh-1)', 'Rest'], ['var(--sh-2)', 'Hover'], ['var(--float)', 'Floating']].map(([s, l]) => `<div style="height:96px;background:#fff;border:1px solid var(--border);border-radius:12px;box-shadow:${s};display:grid;place-items:center" class="small">${l}</div>`).join('')}</div></div></section></div>`;
}
function cmdkPalette() {
  const g = (h, items) => `<div class="cmdk-group"><div class="cmdk-h">${h}</div>${items}</div>`;
  const it = (img, t, s, k, on) => `<div class="cmdk-item ${on ? 'on' : ''}">${img.startsWith('<') ? `<span class="cmdk-ico">${img}</span>` : `<img src="${img}" alt="">`}<div><b>${t}</b>${s ? `<span>${s}</span>` : ''}</div>${k ? `<kbd>${k}</kbd>` : ''}</div>`;
  return `<div style="position:relative;height:900px;overflow:hidden">${home()}<div class="overlay" style="place-items:start center;padding-top:120px"><div class="cmdk">
    <div class="cmdk-input">${ic('search')}<input value="mang" aria-label="Search"><kbd>Esc</kbd></div>
    <div class="cmdk-list">${g('Harvest batches', it(IMG.mangoGreen, 'Rajshahi Himsagar Mango, early harvest', 'Barind Mango Growers · ৳120/kg · 760 kg left', '', true) + it(IMG.mangoRipe, 'Chapainawabganj Langra, tree-ripened', 'Shibganj Krishi Samabay · ৳110/kg', '') + it(IMG.ashwina, 'Rajshahi Ashwina, late season', 'Opens 1 Aug', ''))}
      ${g('Crops', it(ic('leaf'), 'Mango', '6 open batches', '') + it(ic('leaf'), 'Mangosteen', 'No open batches', ''))}
      ${g('Go to', it(ic('pkg'), 'My orders', '', 'G O') + it(ic('msg'), 'Ask the harvest assistant about mango', '', '↵'))}</div>
    <div class="cmdk-foot"><span><kbd>↑</kbd><kbd>↓</kbd> to move</span><span><kbd>↵</kbd> to open</span><span style="margin-left:auto">cmdk</span></div></div></div></div>`;
}
function libraryMap() {
  const L = [
    ['shadcn/ui on Base UI', 'Base of every control', 'Button, Input, Select, Tabs, Dialog, Dropdown menu, Table, Badge, Card, Sidebar, Chart (Recharts), Form with react-hook-form + zod'],
    ['Magic UI', 'Home page motion', 'Animated shiny text (season pill), Dot pattern (hero ground), Marquee (crop strip), Bento grid (how it works), Border beam (now-harvesting card), Number ticker (farmer facts)'],
    ['Aceternity UI', 'One accent, used once', 'Grid background with spotlight on the farmer call-to-action'],
    ['Smooth UI', 'Small interactions', 'Stepper press, card lift, image zoom on hover'],
    ['Cult UI', 'Assistant page', 'Typewriter reply and the "thinking" dots in the harvest assistant'],
    ['Sonner', 'Every toast', 'Order placed, batch published, payment failed, crop in use'],
    ['Vaul', 'Phone bottom sheets', 'Filters sheet, pre-order sheet (drag to dismiss)'],
    ['cmdk', 'Search anywhere (⌘K)', 'Batches, crops and dashboard pages in one palette'],
    ['NumberFlow', 'Changing numbers', 'Live order total on the pre-order form, kg left on a batch, dashboard stats'],
    ['Motion', 'Page and section entrances', 'Hero text rise, staggered cards, hero photo crossfade'],
  ];
  return `<div style="padding:56px;display:grid;gap:28px"><div><h2 class="head">Where each library is used</h2><p class="muted" style="margin-top:6px;max-width:72ch">shadcn/ui is the base. The visual libraries add a few signature moments on public pages only; dashboards stay plain shadcn. Not used: 8bitcn (pixel style doesn’t fit), Park UI (Ark-based, would duplicate Base UI), Planes, Craftwork, Spell, Beautiful UI, RareUI, 21st.dev (browsed for patterns; nothing extra installed).</p></div>
    <div class="panel"><table class="tbl"><thead><tr><th>Library</th><th>Role</th><th>Components on the board</th></tr></thead><tbody>${L.map(([a, b, c]) => `<tr><td><strong>${a}</strong></td><td class="muted">${b}</td><td>${c}</td></tr>`).join('')}</tbody></table></div></div>`;
}
function mobileMenu() {
  return `<div style="position:relative;height:844px">${nav('Home')}<div class="mnav"><a href="#" aria-current="page">Home ${ic('right')}</a><a href="#">Harvest batches ${ic('right')}</a><a href="#">Harvest assistant ${ic('right')}</a><a href="#">About ${ic('right')}</a><div class="acts"><a class="btn btn-primary btn-block" href="#">Register</a><a class="btn btn-secondary btn-block" href="#">Log in</a></div></div></div>`;
}
function mobileFilters() {
  return `<div style="position:relative;height:844px;overflow:hidden">${batches().split('<div style="height:120px">')[0]}<div class="overlay" style="place-items:end;padding:0"></div><div class="sheet"><div class="grab"></div><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px"><h2 class="title">Filters</h2><button class="btn btn-icon" aria-label="Close">${ic('x')}</button></div>
  <div style="display:grid;gap:16px"><div class="field"><span>Category</span><div class="tabs">${['All', 'Fruit', 'Rice & Grain', 'Fish', 'Honey & Dairy', 'Vegetable', 'Spice'].map((t, i) => `<button aria-pressed="${i === 1}">${t}</button>`).join('')}</div></div><label class="field"><span>District</span><select class="select"><option>All districts</option></select></label><label class="field"><span>Sort</span><select class="select"><option>Price: low to high</option></select></label>
  <div style="display:grid;grid-template-columns:1fr 2fr;gap:8px;margin-top:6px"><button class="btn btn-secondary">Clear</button><button class="btn btn-primary">Show 6 batches</button></div></div></div></div>`;
}
function mobileOrderSheet() {
  return `<div style="position:relative;height:844px;overflow:hidden">${detail()}<div class="overlay" style="padding:0"></div><div class="sheet"><div class="grab"></div><h2 class="title" style="margin-bottom:14px">Pre-order Himsagar</h2>
  <div style="display:grid;gap:14px"><div class="field"><span>Quantity (kg)</span><div class="stepper"><button aria-label="Less">${ic('minus')}</button><input value="12" aria-label="kg"><button aria-label="More">${ic('plus')}</button></div><span class="hint">From 5 to 760 kg</span></div>
  <label class="field"><span>Delivery district</span><select class="select"><option>Dhaka</option></select></label><label class="field"><span>Delivery address</span><input class="input" value="House 7, Road 3, Mirpur 10"></label>
  <div class="summary num"><div class="row"><span>12 kg × ৳120</span><span>৳1,440</span></div><div class="row"><span>Delivery</span><span>৳150</span></div><div class="tot"><span>Total</span><b>৳1,590</b></div></div><button class="btn btn-primary btn-block">Continue to payment</button></div></div></div>`;
}
