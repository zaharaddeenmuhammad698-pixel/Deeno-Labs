// Deeno Labs - script.js
// Handles the "Request your app" form and opens WhatsApp with the request.

const WA='2347016660493';
// Optional: when this page is hosted on your own site, set SAVE_URL to a form or database endpoint to also save each request in a list.
const SAVE_URL='';
const $=s=>document.querySelector(s);
$('#send').addEventListener('click',()=>{
  const v=id=>$(id).value.trim();
  const d={name:v('#f-name'),biz:v('#f-biz'),phone:v('#f-phone'),sell:v('#f-sell'),type:$('#f-type').value};
  if(!d.name||!d.biz||d.phone.replace(/\D/g,'').length<7||!d.sell){$('#err').textContent='Add your name, business name, a valid phone number, and what you sell.';return}
  $('#err').textContent='';
  const msg=`Hello Deeno Labs, I would like an app for my business.\nName: ${d.name}\nBusiness: ${d.biz}\nPhone: ${d.phone}\nI sell: ${d.sell}\nI need: ${d.type}`;
  const url='https://wa.me/'+WA+'?text='+encodeURIComponent(msg);
  if(SAVE_URL){try{fetch(SAVE_URL,{method:'POST',mode:'no-cors',body:JSON.stringify({...d,at:new Date().toISOString()})}).catch(()=>{})}catch(e){}}
  $('#fallback').href=url;$('#sent').style.display='block';
  window.open(url,'_blank','noopener');
});
