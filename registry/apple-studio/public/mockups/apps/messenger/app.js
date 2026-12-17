/* Viper Messenger, interactive demo for the 3D showcase. Demo data only, no network.
   ?form=mac|iphone  ?lang=en|ru|uk|es|pt-br  ?tab=chats|contacts|profile|ai  ?chat=<id> */
(() => {
'use strict';
const Q = new URLSearchParams(location.search);
const FORM = Q.get('form') === 'mac' || (Q.get('form') !== 'iphone' && innerWidth > 600) ? 'mac' : 'iphone';
const MAC = FORM === 'mac';

// UI strings and demo lines are translated in i18n.js (keys = the English text below).
const t = I18N.t;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// ---- icons: inline SVG drawn after the SF Symbols the app uses ----
const P = {
  chevL:'<path d="M15 4.5 7.5 12 15 19.5"/>',
  chevR:'<path d="M9.5 5.5 16 12l-6.5 6.5"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',
  phone:'<path d="M20.5 16.6v2.8a1.9 1.9 0 0 1-2 1.9A18.5 18.5 0 0 1 2.7 5.5a1.9 1.9 0 0 1 1.9-2h2.8a1.9 1.9 0 0 1 1.9 1.6c.1.9.4 1.8.7 2.6a1.9 1.9 0 0 1-.4 2L8.4 10.9a15 15 0 0 0 4.7 4.7l1.2-1.2a1.9 1.9 0 0 1 2-.4c.8.3 1.7.6 2.6.7a1.9 1.9 0 0 1 1.6 1.9z"/>',
  video:'<rect x="2" y="6" width="13.5" height="12" rx="3"/><path d="m15.5 10.5 6-3.5v10l-6-3.5z"/>',
  clip:'<path d="m20.5 11.5-8.6 8.6a5.6 5.6 0 0 1-7.9-7.9l8.6-8.6a3.7 3.7 0 0 1 5.3 5.3l-8.6 8.6a1.9 1.9 0 0 1-2.6-2.6l7.9-7.9"/>',
  mic:'<rect x="9" y="2.5" width="6" height="11.5" rx="3" fill="currentColor"/><path d="M5.5 10.5a6.5 6.5 0 0 0 13 0M12 17v4M8.5 21h7"/>',
  up:'<path d="M12 19V5.5M6 11.5l6-6 6 6"/>',
  boltHFill:'<circle cx="12" cy="12" r="10" fill="currentColor" stroke="none"/><path d="M5.5 13.2 9 9.6l3.4 4.4 3.3-4.3 2.8 3.4" stroke="#000" stroke-width="2.2"/>',
  boltH:'<circle cx="12" cy="12" r="9.5"/><path d="M5.8 13.2 9 9.8l3.3 4.2 3.2-4.1 2.7 3.3"/>',
  boltC:'<circle cx="12" cy="12" r="9.5"/><path d="M13 5.8 8.3 13h3.9l-1.1 5.2 4.6-7.2h-3.9z" fill="currentColor" stroke-width="1"/>',
  clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  read:'<circle cx="12" cy="12" r="10" fill="currentColor" stroke="none"/><path d="m7.5 12.3 3 3 6-6.3" stroke="#000" stroke-width="2.4"/>',
  people:'<circle cx="8.5" cy="7.5" r="3.6" fill="currentColor" stroke="none"/><circle cx="16.5" cy="7.5" r="3.2" fill="currentColor" stroke="none"/><path d="M1.5 20c0-4 3-6.5 7-6.5s7 2.5 7 6.5zM14 20c0-2.4-.8-4.3-2-5.6 1.3-.7 2.8-.9 4.5-.9 3.5 0 6 2.2 6 6.5z" fill="currentColor" stroke="none"/>',
  bubble:'<path d="M12 3C6.5 3 2 6.6 2 11c0 2.5 1.4 4.7 3.6 6.2L4.6 21l4.5-2.2c.9.2 1.9.3 2.9.3 5.5 0 10-3.6 10-8.1S17.5 3 12 3z" fill="currentColor" stroke="none"/>',
  person:'<circle cx="12" cy="7.5" r="4.3" fill="currentColor" stroke="none"/><path d="M3.5 21c0-4.6 3.8-7.4 8.5-7.4s8.5 2.8 8.5 7.4z" fill="currentColor" stroke="none"/>',
  ai:'<path d="M7 4.2h10M8.8 1.8h6.4" stroke-width="1.6"/><rect x="3.5" y="6.5" width="17" height="15" rx="3.5" fill="currentColor" stroke="none"/><path d="M12 9.3c.4 2.6 1.4 3.6 4 4-2.6.4-3.6 1.4-4 4-.4-2.6-1.4-3.6-4-4 2.6-.4 3.6-1.4 4-4z" fill="#000" stroke="none"/><path d="M8 16.8c.2 1 .5 1.3 1.5 1.5-1 .2-1.3.5-1.5 1.5-.2-1-.5-1.3-1.5-1.5 1-.2 1.3-.5 1.5-1.5z" fill="#000" stroke="none"/>',
  more:'<circle cx="12" cy="12" r="10"/><circle cx="7.5" cy="12" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="16.5" cy="12" r="1.2" fill="currentColor"/>',
  gear:'<circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  at:'<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.9 7.9"/>',
  people2:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6z"/><path d="M15.5 4.8a3.4 3.4 0 0 1 0 6.4M18 14.4c2.2.7 3.5 2.7 3.5 5.6h-3"/>',
  note:'<path d="M14 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8z"/><path d="M14 2.5V8h5.5"/><rect x="9" y="13" width="6" height="5" rx="1" fill="currentColor"/><path d="M10.2 13v-1.3a1.8 1.8 0 0 1 3.6 0V13"/>',
  star:'<circle cx="12" cy="12" r="10" fill="currentColor" stroke="none"/><path d="m12 6.3 1.7 3.6 3.9.5-2.9 2.7.7 3.9-3.4-1.9-3.4 1.9.7-3.9-2.9-2.7 3.9-.5z" fill="#000" stroke="none"/>',
  brush:'<path d="M18.5 3.5a2 2 0 0 1 2.8 2.8L13 14.6 10.4 12z" fill="currentColor" stroke="none"/><path d="M9.5 13c-2.3 0-3.5 1.5-3.5 3.5 0 1.6-1 2.7-2.5 3 4.5 1.7 9.5-.5 8.4-4z" fill="currentColor" stroke="none"/>',
  antenna:'<circle cx="12" cy="10" r="1.8" fill="currentColor"/><path d="M12 12v9M8.5 6.5a5 5 0 0 0 0 7M15.5 6.5a5 5 0 0 1 0 7M5.6 3.6a9 9 0 0 0 0 12.8M18.4 3.6a9 9 0 0 1 0 12.8"/>',
  hand:'<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11M11 10.5V4a1.5 1.5 0 0 1 3 0v6.5M14 10.5V5.5a1.5 1.5 0 0 1 3 0V13M17 9.5a1.5 1.5 0 0 1 3 0V14a8 8 0 0 1-8 8h-.6a7 7 0 0 1-5.3-2.4L3 15.5a1.6 1.6 0 0 1 2.3-2.2L8 15.5" fill="currentColor" stroke="none"/><path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11M11 10.5V4a1.5 1.5 0 0 1 3 0v6.5M14 10.5V5.5a1.5 1.5 0 0 1 3 0V13M17 9.5a1.5 1.5 0 0 1 3 0V14a8 8 0 0 1-8 8h-.6a7 7 0 0 1-5.3-2.4L3 15.5a1.6 1.6 0 0 1 2.3-2.2L8 15.5"/>',
  shield:'<path d="M12 2.5 4 5.5v6c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10v-6z" fill="currentColor" stroke="none"/><rect x="9" y="11" width="6" height="5" rx="1" fill="#000"/><path d="M10.2 11V9.8a1.8 1.8 0 0 1 3.6 0V11" stroke="#000" stroke-width="1.5"/>',
  help:'<circle cx="12" cy="12" r="10" fill="currentColor" stroke="none"/><path d="M9.3 9.3a2.8 2.8 0 0 1 5.4 1c0 1.8-2.7 2.2-2.7 4" stroke="#000"/><circle cx="12" cy="17.6" r="1.2" fill="#000" stroke="none"/>',
  sliders:'<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
  reply:'<path d="M9.5 14.5 4.5 9.5l5-5M4.5 9.5H14a6 6 0 0 1 6 6v4"/>',
  fwd:'<path d="m14.5 14.5 5-5-5-5M19.5 9.5H10a6 6 0 0 0-6 6v4"/>',
  copy:'<rect x="8.5" y="8.5" width="12" height="12" rx="2"/><path d="M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"/>',
  trash:'<path d="M4 6.5h16M9.5 6.5V4h5v2.5M6 6.5l1 14h10l1-14"/>',
  smile:'<circle cx="12" cy="12" r="9.5"/><path d="M8 14.5a5 5 0 0 0 8 0"/><circle cx="9" cy="9.5" r=".8" fill="currentColor"/><circle cx="15" cy="9.5" r=".8" fill="currentColor"/>',
  cam:'<path d="M3 8.5a2 2 0 0 1 2-2h2.3l1.5-2h6.4l1.5 2H19a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="currentColor" stroke="none"/><circle cx="12" cy="13" r="3.6" fill="#3ED9A4" stroke="#fff" stroke-width="1.6"/>',
  bookmark:'<path d="M6 3h12v18l-6-4.2L6 21z" fill="currentColor" stroke="none"/>',
  key:'<circle cx="12" cy="7" r="4.5"/><path d="M12 11.5V21M12 16.5h3M12 19.5h2"/>',
  info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r="1.1" fill="currentColor" stroke="none"/>',
  checkc:'<circle cx="12" cy="12" r="9.5"/><path d="m8 12.3 2.8 2.8L16.3 9.5"/>',
  wave:'<circle cx="12" cy="12" r="1.8" fill="currentColor"/><path d="M8.6 8.6a4.8 4.8 0 0 0 0 6.8M15.4 8.6a4.8 4.8 0 0 1 0 6.8M5.8 5.8a8.8 8.8 0 0 0 0 12.4M18.2 5.8a8.8 8.8 0 0 1 0 12.4"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  tick:'<path d="m6 12.5 4 4L18 8" stroke-width="3"/>'
};
const I = (n, s = 22, sw = 2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;

// ---- demo data (invented people, no real keys) ----
// route: 'direct' (P2P, green frame) | 'bt' (Bluetooth, blue frame) | 'relay' (no frame)
// m: [out?, en (translated in i18n.js), minuteOfDay, state('read'|'sent'|'clock'), route]
const M = (o, en, min, st, r) => ({id: ++uid, out: o, text: t(en), min, st: st || 'read', route: r || 'relay'});
let uid = 0;
const chats = [
  {id:'alice', name:'Alice', online:true, route:'direct', unread:0,
   replies:['Got it, over the direct link 👌','Nice, no server in between.','The green frame means P2P, right?'],
   msgs:[M(1,'Yes, the account is a key. Sending you mine.',526),
     M(0,'Hi! Added you by your key, no phone number needed 🙂',536),
     M(1,'Great. Everything is encrypted on the device; the server only sees ciphertext.',538),
     M(0,'What if the relay is down?',547),
     M(1,'We can go direct: ⚡ → Connect, and messages travel P2P.',548),
     M(0,'Connected. I see a green frame around the messages.',566,0,'direct'),
     M(1,'That is the direct link, no server in between.',567,0,'direct'),
     M(0,"I'll drop the mockups here 👍",576,0,'direct')]},
  {id:'ton', name:'TON Dev Chat', online:true, route:'relay', unread:3,
   replies:['Build 214 is green on testnet.','Merged, thanks!'],
   msgs:[M(1,'Pushed the relay config for the test node.',540),
     M(0,'Pulling it now.',551),
     M(0,'Testnet node is synced 🚀',558),
     M(0,'Try the new build when you can',560)]},
  {id:'bob', name:'Bob', online:true, route:'bt', dist:'~2 m', unread:1,
   replies:['Still here, ~2 m away 📶','Works with no internet at all.'],
   msgs:[M(1,'Hi Bob! No network here, writing over Bluetooth',482,'sent','bt'),
     M(0,'Got it! No network here, this is all over Bluetooth.',482,0,'bt')]},
  {id:'nora', name:'Nora', online:false, route:'relay', unread:0, day:'Yesterday',
   replies:['Sure, see you there!'],
   msgs:[M(0,'Are you coming to the meetup?',1180), M(1,'Yes, see you at the meetup',1184)]},
  {id:'leo', name:'Leo', online:false, route:'relay', unread:0, day:'Mon',
   replies:['Thanks!'],
   msgs:[M(0,'Sent you the file 📎 slides.pdf',900)]}
];
const saved = {id:'saved', name:t('Saved Messages'), saved:true, online:false, route:'relay', unread:0, replies:[],
  msgs:[M(1,'Seed phrase is on paper, not here 🙂',500)]};
const all = [saved, ...chats];
const byId = id => all.find(c => c.id === id);
let clock = 577; // demo "now": 9:37
const uname = {alice:'@alice', ton:'@tondev', bob:'@bob', nora:'@nora', leo:'@leo'};

const fmt = (min, h24) => new Date(2026, 0, 1, Math.floor(min / 60) % 24, min % 60)
  .toLocaleTimeString(I18N.locale, h24 ? {hour:'2-digit', minute:'2-digit', hour12:false} : {hour:'numeric', minute:'2-digit'});
const last = c => c.msgs[c.msgs.length - 1];
const listTime = c => c.day ? t(c.day) : fmt(last(c).min, true); // ChatRowView: HH:mm today, then Yesterday, weekday
const routeLabel = r => t(r === 'direct' ? 'direct' : r === 'bt' ? 'via Bluetooth' : 'via relay');

// ---- state ----
const S = {tab: Q.get('tab') || 'chats', open: Q.get('chat') || (MAC ? 'alice' : null), q: '', reply: null, settings: false, typing: {}};
const app = document.getElementById('app');
app.className = FORM;
if (S.open && byId(S.open)) byId(S.open).unread = 0; else S.open = null;

// ---- shell ----
const TABS = [['contacts','Contacts','people'],['chats','Chats','bubble'],['profile','Profile','person'],['ai','AI Chat','ai']];
function shell() {
  if (MAC) {
    app.innerHTML = `<div class="mtop"><div class="seg">${TABS.map(([k, n]) => `<button data-tab="${k}" class="${S.tab === k ? 'on' : ''}">${t(n)}</button>`).join('')}</div>
      <button class="ib more" id="aimore" style="display:${S.tab === 'ai' ? 'grid' : 'none'}">${I('more', 26, 1.6)}</button></div><div class="mbody" id="body"></div>`;
  } else {
    app.innerHTML = `<div class="mbody" id="body" style="height:100%"></div><nav class="tabbar">${TABS.map(([k, n, ic]) =>
      `<button data-tab="${k}" class="${S.tab === k ? 'on' : ''}">${I(ic, 26)}${t(n)}</button>`).join('')}</nav>`;
  }
  app.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => go(b.dataset.tab));
  render();
}
function go(tab) {
  if (tab === S.tab && tab === 'chats' && !MAC) S.open = null;
  if (tab === S.tab && tab === 'profile') S.settings = false;
  S.tab = tab; shell();
}
function render() {
  const body = document.getElementById('body');
  if (S.tab === 'chats') {
    if (MAC) {
      body.innerHTML = `<div class="split"><div class="side"><div class="page" id="list"></div></div><div class="main"><div class="chat" id="main"></div></div></div>`;
      renderList(document.getElementById('list'));
      const main = document.getElementById('main');
      S.open ? renderChat(main, byId(S.open)) : main.innerHTML = `<div class="empty"><span>${t('Select a chat')}</span></div>`;
    } else {
      body.innerHTML = `<div class="page" id="list"></div>`;
      renderList(document.getElementById('list'));
      if (S.open) { const d = document.createElement('div'); d.className = 'chat push'; body.appendChild(d); renderChat(d, byId(S.open)); }
    }
  } else if (S.tab === 'contacts') renderContacts(body);
  else if (S.tab === 'profile') S.settings ? renderSettings(body) : renderProfile(body);
  else renderAI(body);
}

// ---- chats list ----
function avatar(c) {
  return `<div class="av">${c.saved ? I('bookmark', 20) : esc(c.name[0].toUpperCase())}${c.online && !c.saved ? '<i class="dot"></i>' : ''}</div>`;
}
function renderList(el) {
  el.innerHTML = `${MAC ? '' : `<div class="title">${t('Chats')}</div>`}
    <label class="search">${I('search', 16, 2.4)}<input id="q" placeholder="${t('Search')}" value="${esc(S.q)}" autocomplete="off"></label>
    <div class="scroll" id="rows"></div>`;
  const q = el.querySelector('#q');
  q.oninput = () => { S.q = q.value; rows(); };
  const rows = () => {
    const s = S.q.trim().toLowerCase();
    const list = [saved, ...chats.slice().sort((a, b) => (b.day ? 0 : 1) - (a.day ? 0 : 1) || last(b).min - last(a).min)]
      .filter(c => !s || c.name.toLowerCase().includes(s) || (uname[c.id] || '').includes(s) || c.msgs.some(m => m.text.toLowerCase().includes(s)));
    el.querySelector('#rows').innerHTML = list.map(c => {
      const typing = S.typing[c.id];
      const lm = last(c);
      return `<div class="row${MAC && S.open === c.id ? ' sel' : ''}" data-open="${c.id}">${avatar(c)}<div class="mid">
        <div class="top"><span class="nm">${esc(c.name)}</span><span class="tm">${listTime(c)}</span></div>
        <div class="bot"><span class="pv"${typing ? ' style="color:var(--accent)"' : ''}>${typing ? t('typing…') : esc(lm.text)}</span>${c.unread ? `<span class="badge">${c.unread}</span>` : ''}</div></div></div>`;
    }).join('');
    el.querySelectorAll('[data-open]').forEach(r => r.onclick = () => openChat(r.dataset.open));
  };
  rows();
}
function openChat(id) {
  S.tab = 'chats'; S.open = id; S.reply = null; byId(id).unread = 0;
  MAC ? shell() : (shell(), 0);
}

// ---- chat screen ----
function stIcon(st) { return st === 'read' ? `<span class="st-read">${I('read', 13)}</span>` : st === 'sent' ? I('check', 13, 2.2) : I('clock', 13, 2); }
function msgHTML(m, isNew) {
  const rc = m.reply ? `<span class="rq"><b>${esc(m.reply.who)}</b>${esc(m.reply.text.slice(0, 60))}</span>` : '';
  const fr = m.route === 'direct' ? ' direct' : m.route === 'bt' ? ' bt' : '';
  return `<div class="m ${m.out ? 'out' : 'in'}${isNew ? ' new' : ''}" data-mid="${m.id}"><div class="b${fr}">${rc}${esc(m.text)}</div>
    ${m.react ? `<span class="react">${m.react} 1</span>` : ''}
    <div class="meta">${fmt(m.min)}${m.out ? ' ' + stIcon(m.st) : ''}</div></div>`;
}
function headSub(c) {
  if (S.typing[c.id]) return `<small>${t('typing…')}</small>`;
  if (c.saved) return '';
  if (!c.online) return `<small class="off">${t('last seen recently')}</small>`;
  return `<small>${c.route === 'bt' ? routeLabel('bt') + ' · ' + t(c.dist) : t('online') + ' · ' + routeLabel(c.route)}</small>`;
}
const boltIcon = c => c.route === 'direct' ? `<span style="color:var(--green)">${I('boltHFill', 24)}</span>` : I(c.route === 'bt' ? 'boltC' : 'boltH', 24);
function renderChat(el, c) {
  el.innerHTML = `<div class="chead">
      ${MAC ? '' : `<button class="ib" id="back" aria-label="${t('Back')}">${I('chevL', 22, 2.6)}</button>`}
      ${c.saved ? '' : `<button class="ib" id="route" aria-label="${t('Route')}">${boltIcon(c)}</button>`}
      <button class="ib" id="fs" aria-label="${t('Search')}">${I('search', 22, 2.4)}</button>
      <div class="who"><b>${esc(c.name)}</b><span id="sub">${headSub(c)}</span></div>
      <span class="sp"></span>
      ${c.saved ? '' : `<button class="ib">${I('phone', 22, 2)}</button><button class="ib">${I('video', 24, 2)}</button>`}
      <div class="cav">${c.saved ? I('bookmark', 18) : esc(c.name[0])}</div></div>
    <div class="csearch"><label class="search">${I('search', 16, 2.4)}<input id="cq" placeholder="${t('Search')}"></label></div>
    <div class="scroll" id="sc"><div class="msgs" id="msgs">${c.day ? `<div class="day">${t(c.day)}</div>` : ''}${c.msgs.map(m => msgHTML(m)).join('')}</div></div>
    <div class="replybar" id="rb"><span class="acc">${I('reply', 20)}</span><div class="q"><b></b><span></span></div><button class="ib" id="rbx">${I('x', 18)}</button></div>
    <div class="inbar"><button class="round clip" aria-label="${t('Attach')}">${I('clip', MAC ? 17 : 22)}</button>
      <label class="field"><input id="in" placeholder="${t('Message')}" autocomplete="off"></label>
      <button class="round sendb" id="send" aria-label="${t('Send')}">${I('mic', MAC ? 17 : 22)}</button></div>`;
  const $ = s => el.querySelector(s);
  const sc = $('#sc'), inp = $('#in'), send = $('#send');
  sc.scrollTop = 1e6;
  if ($('#back')) $('#back').onclick = () => { S.open = null; render(); };
  if ($('#route')) $('#route').onclick = () => routeSheet(c);
  $('#fs').onclick = () => { const b = $('.csearch'); b.classList.toggle('on'); b.classList.contains('on') ? $('#cq').focus() : ($('#cq').value = '', hl('')); };
  const hl = s => { let first; el.querySelectorAll('.m').forEach(n => { const on = s && n.querySelector('.b').textContent.toLowerCase().includes(s); n.querySelector('.b').classList.toggle('hl', !!on); if (on) first = n; }); if (first) first.scrollIntoView({block:'center'}); };
  $('#cq').oninput = e => hl(e.target.value.trim().toLowerCase());
  inp.oninput = () => { send.innerHTML = I(inp.value.trim() ? 'up' : 'mic', MAC ? 17 : 22, inp.value.trim() ? 2.6 : 2); };
  const go = () => { const v = inp.value.trim(); if (!v) return; inp.value = ''; inp.oninput(); sendMsg(c, v, el); };
  send.onclick = go;
  inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); go(); } };
  $('#rbx').onclick = () => setReply(el, null);
  bindMenus(el, c);
  // Only for a real mouse: on a touch device (the 3D demo on a phone) a focus without a tap opens the keyboard and iOS zooms and scrolls the host page to it.
  if (MAC && matchMedia('(hover: hover) and (pointer: fine)').matches) inp.focus({preventScroll: true});
}
function setReply(el, m) {
  S.reply = m;
  const rb = el.querySelector('#rb');
  rb.classList.toggle('on', !!m);
  if (m) { rb.querySelector('b').textContent = m.out ? t('You') : byId(S.open).name; rb.querySelector('span').textContent = m.text; el.querySelector('#in').focus(); }
}
function addMsg(el, c, m) {
  const box = el.querySelector('#msgs');
  if (!box) return;
  box.insertAdjacentHTML('beforeend', msgHTML(m, true));
  el.querySelector('#sc').scrollTo({top: 1e6, behavior: 'smooth'});
}
function updMsg(el, m) {
  const n = el.querySelector(`[data-mid="${m.id}"]`);
  if (n) n.outerHTML = msgHTML(m);
}
const live = () => S.tab === 'chats' && document.querySelector('.chat'); // chat element if the screen is open
function sendMsg(c, text, el) {
  const m = {id: ++uid, out: 1, text, min: ++clock, st: 'clock', route: c.route};
  if (S.reply) { m.reply = {who: S.reply.out ? t('You') : c.name, text: S.reply.text}; setReply(el, null); }
  c.msgs.push(m); c.day = null;
  addMsg(el, c, m); refreshList();
  const upd = () => { const e = live(); if (e && S.open === c.id) updMsg(e, m); refreshList(); };
  // clock → check (relay accepted / link delivered) → read (filled check), as messageStateIconName()
  setTimeout(() => { m.st = 'sent'; upd(); }, c.route === 'relay' ? 900 : 500);
  if (c.saved) return;
  if (!c.online) return;
  setTimeout(() => { m.st = 'read'; upd(); }, 1700);
  setTimeout(() => { S.typing[c.id] = 1; setSub(c); refreshList(); }, 2100);
  setTimeout(() => {
    delete S.typing[c.id];
    const en = c.replies[(c.ri = (c.ri || 0) + 1) % c.replies.length];
    const r = {id: ++uid, out: 0, text: t(en), min: ++clock, st: 'read', route: c.route};
    c.msgs.push(r);
    const e = live();
    if (e && S.open === c.id) { addMsg(e, c, r); setSub(c); } else c.unread++;
    refreshList();
  }, 3600);
}
function setSub(c) { const e = live(); if (e && S.open === c.id) { const s = e.querySelector('#sub'); if (s) s.innerHTML = headSub(c); } }
function refreshList() {
  const l = document.getElementById('list');
  if (l && S.tab === 'chats') { const st = l.querySelector('#rows')?.scrollTop || 0; renderList(l); l.querySelector('#rows').scrollTop = st; }
}

// ---- long press / right click menu: reactions + Reply, Copy, Forward, Delete ----
function bindMenus(el, c) {
  let timer;
  const open = (node, x, y) => {
    const m = c.msgs.find(z => z.id === +node.dataset.mid);
    if (!m) return;
    const v = document.createElement('div');
    v.className = 'veil';
    v.innerHTML = `<div class="cm"><div class="rx">${['👍','❤️','😂','😮','😢','🔥'].map(e => `<button data-r="${e}">${e}</button>`).join('')}</div>
      <div class="menu"><button data-a="reply">${t('Reply')}${I('reply', 18)}</button><button data-a="copy">${t('Copy')}${I('copy', 18)}</button>
      <button data-a="fwd">${t('Forward')}${I('fwd', 18)}</button><button data-a="del" style="color:#FF453A">${t('Delete')}${I('trash', 18)}</button></div></div>`;
    app.appendChild(v);
    const cm = v.firstChild, W = app.clientWidth, H = app.clientHeight, w = cm.offsetWidth, h = cm.offsetHeight;
    cm.style.left = Math.max(8, Math.min(W - w - 8, m.out ? x - w + 20 : x - 20)) + 'px';
    cm.style.top = Math.max(8, Math.min(H - h - (MAC ? 8 : 90), y - 30)) + 'px';
    cm.style.alignItems = m.out ? 'flex-end' : 'flex-start';
    const close = () => v.remove();
    v.onclick = e => {
      const r = e.target.closest('[data-r]'), a = e.target.closest('[data-a]');
      if (r) { m.react = m.react === r.dataset.r ? null : r.dataset.r; updMsg(el, m); }
      if (a) {
        const k = a.dataset.a;
        if (k === 'reply') setReply(el, m);
        if (k === 'copy') { navigator.clipboard?.writeText(m.text).catch(() => {}); toast(t('Copied')); }
        if (k === 'del') { c.msgs.splice(c.msgs.indexOf(m), 1); node.remove(); refreshList(); }
        if (k === 'fwd') toast(t('Forward: demo only'));
      }
      close();
    };
    v.oncontextmenu = e => { e.preventDefault(); close(); };
  };
  const box = el.querySelector('#msgs');
  box.addEventListener('contextmenu', e => { const n = e.target.closest('.m'); if (n) { e.preventDefault(); open(n, e.clientX, e.clientY); } });
  box.addEventListener('pointerdown', e => {
    const n = e.target.closest('.m'); if (!n || e.pointerType === 'mouse') return;
    timer = setTimeout(() => open(n, e.clientX, e.clientY), 450);
  });
  ['pointerup', 'pointercancel', 'pointermove'].forEach(ev => box.addEventListener(ev, e => { if (ev !== 'pointermove' || Math.abs(e.movementY) > 3) clearTimeout(timer); }));
}
function toast(s) {
  const d = document.createElement('div'); d.className = 'toast'; d.textContent = s;
  if (MAC) d.style.bottom = '70px';
  app.appendChild(d); setTimeout(() => d.remove(), 1600);
}

// ---- route sheet (ChatRouteSheet.swift) ----
function routeSheet(c) {
  const v = document.createElement('div'); v.className = 'veil'; v.style.background = 'rgba(0,0,0,.5)';
  const draw = () => {
    const r = c.route;
    const pref = c.pref || 'auto';
    const nextIc = r === 'direct' ? `<span style="color:var(--accent)">${I('boltHFill', 28)}</span>` : r === 'bt' ? `<span class="acc">${I('wave', 28)}</span>` : `<span class="acc">${I('boltH', 28)}</span>`;
    const nextSub = r === 'direct' ? 'Over the direct link: the relay sees nothing.' : r === 'bt' ? 'Over Bluetooth: no internet needed.' : 'Through the relay: it only sees ciphertext.';
    const opt = (k, title, sub) => `<button class="card" data-p="${k}"><span class="radio${pref === k ? ' on' : ''}">${pref === k ? I('tick', 14) : ''}</span><span class="t"><b>${t(title)}</b><small>${t(sub)}</small></span></button>`;
    v.innerHTML = `<div class="sheet" onclick="event.stopPropagation()"><div class="grab"></div><div class="sh"><b>${t('Route')}</b><button class="acc" data-done>${t('Done')}</button></div><div class="bd">
      <div class="card next">${nextIc}<span class="t"><b>${t('Next message: ')}${routeLabel(r)}</b><small>${t(nextSub)}</small></span></div>
      <div class="lbl">${t('For')} ${esc(c.name)}</div>
      ${opt('auto', 'Auto', 'Follows Settings: Direct P2P first.')}
      ${opt('bt', 'Use Bluetooth for this person', 'Nearby — Connect asks them; it starts once they allow it.')}
      ${opt('relay', 'Relay only (stop Bluetooth for this person)', 'Bluetooth and direct links stop carrying your messages to them. Their phone may still reach you over Bluetooth.')}
      <div class="lbl">${t('Links')}</div>
      <div class="card"><span style="color:${r === 'direct' ? 'var(--green)' : 'var(--sec)'}">${I('boltH', 26)}</span><span class="t"><b>${t('Direct P2P')}</b><small>${t(r === 'direct' ? 'Connected' : 'Not connected')}</small></span><button class="act" data-l="direct">${t(r === 'direct' ? 'Disconnect' : 'Connect')}</button></div>
      <div class="card"><span style="color:${r === 'bt' ? 'var(--blue)' : 'var(--sec)'}">${I('wave', 26, 1.6)}</span><span class="t"><b>Bluetooth</b><small>${t(r === 'bt' ? 'Linked' : c.dist ? 'Nearby, not linked' : 'Not nearby')}</small></span>${c.dist || r === 'bt' ? `<button class="act" data-l="bt">${t(r === 'bt' ? 'Disconnect' : 'Connect')}</button>` : ''}</div>
      <div class="foot">${t('Default for all chats: Direct P2P first. Change it in Profile → Settings → Connectivity.')}</div></div></div>`;
  };
  draw(); app.appendChild(v);
  const close = () => { v.remove(); const e = live(); if (e) renderChat(e, c); };
  v.onclick = e => {
    const p = e.target.closest('[data-p]'), l = e.target.closest('[data-l]');
    if (e.target.closest('[data-done]') || e.target === v) return close();
    if (p) { c.pref = p.dataset.p; if (c.pref === 'relay') c.route = 'relay'; if (c.pref === 'bt' && c.dist) c.route = 'bt'; }
    if (l) { const k = l.dataset.l; c.route = c.route === k ? 'relay' : k; if (k === 'bt' && !c.dist) c.dist = '~3 m'; }
    draw();
  };
}

// ---- contacts ----
function renderContacts(body) {
  body.innerHTML = `<div class="page">${MAC ? '' : `<div class="title">${t('Contacts')}</div>`}<div class="scroll"><div class="wrap" style="padding-top:6px">${chats.slice().sort((a, b) => a.name.localeCompare(b.name)).map(c =>
    `<div class="row" data-open="${c.id}">${avatar(c)}<div class="mid"><div class="top"><span class="nm">${esc(c.name)}</span></div><div class="bot"><span class="pv">${c.online ? t('online') : t('last seen recently')} · ${uname[c.id]}</span></div></div></div>`).join('')}</div></div></div>`;
  body.querySelectorAll('[data-open]').forEach(r => r.onclick = () => openChat(r.dataset.open));
}

// ---- profile (iphone-1-profile) ----
const DEMO_KEY = '5e7a0c93d1b24f68a0c4e7f1b39d2a56c8e04f71ab92d63e5f0817c4a9b2e3d1';
function renderProfile(body) {
  const pct = .78, R = 20, C = 2 * Math.PI * R;
  body.innerHTML = `<div class="page">${MAC ? '' : `<div class="title">${t('Profile')}</div>`}<div class="scroll"><div class="prof wrap">
    <div class="pav">${I('person', MAC ? 54 : 70)}<span class="cam">${I('cam', 18)}</span></div>
    <div class="cap">${t('Nickname')}</div>
    <div class="inp"><div class="box">${t('Demo User')}</div><span class="sec" style="font-weight:600">${t('Save')}</span></div>
    <div class="cap low">${t('Your name and photo are public: anyone who has your key can see them.')}</div>
    <div class="cap">${t('Public Key')}</div>
    <div class="key"><span>${DEMO_KEY.slice(0, 26)}…${DEMO_KEY.slice(-20)}</span><button id="cp" class="acc">${I('copy', 18)}</button></div>
    <div class="srow"><div class="ring"><svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="${R}" stroke="#333" stroke-width="4" fill="none"/><circle cx="24" cy="24" r="${R}" stroke="var(--accent)" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="${C * pct} ${C}" transform="rotate(-90 24 24)"/></svg>78</div>
      <div class="t"><div class="cap" style="margin:0">${t('Reputation')}</div><b>${t('Established')}</b></div><span class="sec">${I('chevR', 16)}</span></div>
    <div class="srow"><span class="ic">${I('at')}</span><span class="t">${t('Username')}</span><span class="v">@demo</span><span class="sec">${I('chevR', 16)}</span></div>
    <div class="srow"><span class="ic">${I('people2')}</span><span class="t">${t('Accounts')}</span><span class="sec">${I('chevR', 16)}</span></div>
    <div class="srow"><span class="ic">${I('note')}</span><span class="t">${t('Encrypted Notes')}</span><span class="sec">${I('chevR', 16)}</span></div>
    <button class="srow" id="set"><span class="ic">${I('gear')}</span><span class="t">${t('Settings')}</span><span class="sec">${I('chevR', 16)}</span></button>
    <div class="cap" style="margin-top:26px;display:flex;justify-content:space-between;align-items:center">${t('Shared Files')}<span class="acc" style="background:var(--accent);color:#000;border-radius:50%;width:24px;height:24px;display:grid;place-items:center;font-size:20px;line-height:0">+</span></div>
    <div class="cap low">${t('Share files from your profile so other users can download them.')}</div>
  </div></div></div>`;
  body.querySelector('#set').onclick = () => { S.settings = true; render(); };
  body.querySelector('#cp').onclick = () => toast(t('Copied'));
}

// ---- settings (SettingsView: Viper Pro card + one row per SettingsGroup) ----
function renderSettings(body) {
  const groups = [['Appearance','brush'],['Connectivity','antenna'],['Privacy','hand'],['Subscription','star'],['Security and Data','shield'],['Help','help'],['Advanced','sliders']];
  body.innerHTML = `<div class="page${MAC ? '' : ' push'}"><div class="title"><button class="back" id="bk">${I('chevL', 20, 2.6)}${t('Profile')}</button>${t('Settings')}</div>
    <div class="scroll"><div class="prof wrap" style="padding-top:16px">
    <button class="pro" id="pro"><span class="t"><b>Viper Pro</b><small>${t('Anonymity, invisibility, 2 GB files, media backup')}</small></span><span class="s">${t('Subscribe')}</span></button>
    <div class="cap low" style="padding:0 13px">${t('Subscription unlocks anonymity, invisibility, 2 GB file transfers and media backup.')}</div>
    ${groups.map(([n, ic]) => `<button class="srow" data-g><span class="ic">${I(ic)}</span><span class="t">${t(n)}</span><span class="sec">${I('chevR', 14)}</span></button>`).join('')}
  </div></div></div>`;
  body.querySelector('#bk').onclick = () => { S.settings = false; render(); };
  body.querySelector('#pro').onclick = () => toast(t('Demo: purchases are off here'));
}

// ---- AI chat (on-device assistant, scripted) ----
const AI = [
  {k:/phone|number|email|номер|телефон|почт|пошт|telefon|teléfono|número|correo/i, src:[['key','Your keys'],['info','About Viper']],
   en:'No. Viper asks for no phone number and no email. Your account is a cryptographic key, and that key is your identity.\n\n• **Sign-in**: your key, no number or email\n• **Messages**: end-to-end encrypted\n• **Files**: can go directly, P2P\n\nViper is a decentralized messenger built on TON technologies.'},
  {k:/clock|check|mark|tick|час|годинн|галоч|отмет|позначк|reloj|relógio|palomita|visto/i, src:[['checkc','Message marks'],['info','About Viper']],
   en:'The marks show where your message is:\n\n• **Clock**: on its way, Viper keeps trying\n• **Check**: the relay or the direct link took it\n• **Filled check**: the person read it (if they send read receipts)'},
  {k:/bluetooth|internet|offline|nearby|интернет|інтернет|рядом|поруч|сети|мереж|cerca|perto/i, src:[['wave','Bluetooth'],['info','About Viper']],
   en:'Yes. With no internet, Viper links to people next to you over **Bluetooth**. The chat header says "via Bluetooth" and those messages get a blue frame.'},
  {k:/direct|p2p|relay|relé|green|frame|напрям|релей|рамк|directo|direto|verde|marco|moldura/i, src:[['boltH','Route'],['info','About Viper']],
   en:'Tap the bolt in a chat header and choose **Connect** under Direct P2P. While the direct link is up, messages skip the relay and get a **green frame**.'}
];
const AI_DEF = {src:[['info','About Viper']],
  en:'Viper Messenger is a private, decentralized messenger built on TON technologies. No phone number or email: your account is a key. Messages are end-to-end encrypted and can travel through a relay, directly P2P, or over Bluetooth.\n\nI run on this device, so this chat never leaves it.'};
const aiLog = [];
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
function aiAnswerHTML(a, text) {
  return `<div class="m in"><div class="b">${md(text)}</div><div class="note">${t('AI can make mistakes. Check important details.')}</div>
    <div class="srcs">${t('Sources:')} ${a.src.map(([ic, n]) => `<span class="chip">${I(ic, 14)}${t(n)}</span>`).join('')}</div></div>`;
}
function renderAI(body) {
  if (MAC) { const mm = document.getElementById('aimore'); if (mm) mm.style.display = 'grid'; }
  const sugg = [t('Do I need a phone number for Viper?'), t('What do the clock and the check mean?'), t('Can I chat with no internet?')];
  body.innerHTML = `<div class="page ai">${MAC ? '' : `<div class="title">${t('AI Chat')}<button class="ib" style="position:absolute;right:10px;top:4px">${I('more', 30, 1.5)}</button></div>`}
    <div class="scroll" id="sc"><div class="msgs wrap" id="msgs" style="max-width:${MAC ? 'none' : '100%'}">${aiLog.length ? aiLog.join('') :
      `<div class="sugg">${t('Ask about Viper')}${sugg.map(s => `<button data-s="${esc(s)}">${esc(s)}</button>`).join('')}</div>`}</div></div>
    <div class="inbar"><label class="field"><input id="in" placeholder="${t('Message')}" autocomplete="off"></label><button class="round sendb" id="send">${I('up', MAC ? 17 : 22, 2.6)}</button></div></div>`;
  const inp = body.querySelector('#in'), box = body.querySelector('#msgs'), sc = body.querySelector('#sc');
  sc.scrollTop = 1e6;
  const ask = q => {
    if (!q || S.aiBusy) return;
    if (!aiLog.length) box.innerHTML = '';
    S.aiBusy = true;
    const u = `<div class="m out"><div class="b">${esc(q)}</div></div>`;
    aiLog.push(u); box.insertAdjacentHTML('beforeend', u);
    box.insertAdjacentHTML('beforeend', `<div class="m in" id="think"><div class="b dots"><span></span><span></span><span></span></div></div>`);
    sc.scrollTo({top: 1e6, behavior: 'smooth'});
    const a = AI.find(x => x.k.test(q)) || AI_DEF, full = t(a.en);
    setTimeout(() => {
      const th = body.querySelector('#think'); if (!th) { S.aiBusy = false; aiLog.push(aiAnswerHTML(a, full)); return; }
      th.outerHTML = `<div class="m in" id="ans"><div class="b"></div></div>`;
      const words = full.split(/(\s+)/); let i = 0;
      const step = () => {
        const ans = body.querySelector('#ans');
        i = Math.min(words.length, i + 3);
        if (!ans) { S.aiBusy = false; aiLog.push(aiAnswerHTML(a, full)); return; }
        ans.firstChild.innerHTML = md(words.slice(0, i).join(''));
        sc.scrollTop = 1e6;
        if (i < words.length) return setTimeout(step, 45);
        const html = aiAnswerHTML(a, full); aiLog.push(html); ans.outerHTML = html; S.aiBusy = false; sc.scrollTop = 1e6;
      };
      step();
    }, 900);
  };
  body.querySelector('#send').onclick = () => { const v = inp.value.trim(); inp.value = ''; ask(v); };
  inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); body.querySelector('#send').click(); } };
  box.querySelectorAll('[data-s]').forEach(b => b.onclick = () => ask(b.dataset.s));
}

shell();
})();
