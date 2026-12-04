// Deeno Labs - script.js
// Handles the "Request your app" form and opens WhatsApp with the request.

const WA='2347016660493';
// Optional: when this page is hosted on your own site, set SAVE_URL to a form or database endpoint to also save each request in a list.
const SAVE_URL='';
const $=s=>document.querySelector(s);
$('#send').addEventListener('click',()=>{
  const v=id=>$(id).value.trim();
  const d={name:v('#f-name'),biz:v('#f-biz'),phone:v('#f-phone'),sell:v('#f-sell'),type:$('#f-type').value};
  if(!d.name||!d.biz||d.phone.replace(/\D/g,'').length<7||!d.sell){$('#err').textContent=t('Add your name, business name, a valid phone number, and what you sell.');return}
  $('#err').textContent='';
  const msg=`${t('Hello Deeno Labs, I would like an app for my business.')}\n${t('Name')}: ${d.name}\n${t('Business')}: ${d.biz}\n${t('Phone')}: ${d.phone}\n${t('I sell')}: ${d.sell}\n${t('I need')}: ${d.type}`;
  const url='https://wa.me/'+WA+'?text='+encodeURIComponent(msg);
  if(SAVE_URL){try{fetch(SAVE_URL,{method:'POST',mode:'no-cors',body:JSON.stringify({...d,at:new Date().toISOString()})}).catch(()=>{})}catch(e){}}
  $('#fallback').href=url;$('#sent').style.display='block';
  window.open(url,'_blank','noopener');
});

// Mobile menu (hamburger)
const menuBtn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
function setMenu(open) {
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// Footer year updates by itself
document.getElementById('year').textContent = new Date().getFullYear();

// Language switch (English / Hausa). Hausa text lives in translations.js
function t(text) {
  return document.documentElement.lang === 'ha' && HAUSA[text] ? HAUSA[text] : text;
}

const langBtn = document.getElementById('lang-btn');
const texts = [];  // [text node, original English]
const placeholders = [];  // [input, original English placeholder]

const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
let node;
while ((node = walker.nextNode())) {
  const key = node.nodeValue.trim();
  if (key && HAUSA[key]) texts.push([node, node.nodeValue]);
}
document.querySelectorAll('[placeholder]').forEach(el => {
  if (HAUSA[el.placeholder]) placeholders.push([el, el.placeholder]);
});

function setLang(lang) {
  const ha = lang === 'ha';
  document.documentElement.lang = lang;
  texts.forEach(([n, en]) => { n.nodeValue = ha ? en.replace(en.trim(), HAUSA[en.trim()]) : en; });
  placeholders.forEach(([el, en]) => { el.placeholder = ha ? HAUSA[en] : en; });
  langBtn.textContent = ha ? 'English' : 'Hausa';
  try { localStorage.setItem('deeno_lang', lang); } catch (e) {}
}

langBtn.addEventListener('click', () => setLang(document.documentElement.lang === 'ha' ? 'en' : 'ha'));
try { if (localStorage.getItem('deeno_lang') === 'ha') setLang('ha'); } catch (e) {}

// Colour mode (light / dark). Starts from the phone setting, then remembers the visitor's choice.
const themeBtn = document.getElementById('theme-btn');
const root = document.documentElement;
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

function showTheme(theme) {
  root.dataset.theme = theme;
  const dark = theme === 'dark';
  themeBtn.setAttribute('aria-pressed', dark);
  themeBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
}

showTheme(root.dataset.theme || (systemDark.matches ? 'dark' : 'light'));

themeBtn.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  showTheme(next);
  try { localStorage.setItem('deeno_theme', next); } catch (e) {}
});
