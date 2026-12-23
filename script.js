const $=s=>document.querySelector(s);const $$=s=>[...document.querySelectorAll(s)];
const cover=$('#cover'),main=$('#main'),envelope=$('#envelope');let opened=false;
function openInvite(){if(opened)return;opened=true;startMusic();envelope.classList.add('opened');setTimeout(()=>{cover.classList.add('dismiss');main.classList.remove('locked');main.classList.add('unlocked');observeReveals();},950);setTimeout(()=>cover.remove(),2200)}
$('#openSeal').addEventListener('click',e=>{e.stopPropagation();openInvite()});envelope.addEventListener('click',openInvite);envelope.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openInvite()}});
function observeReveals(){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});$$('.reveal').forEach(el=>io.observe(el))}observeReveals();
// Delicate floating petals
for(let i=0;i<18;i++){const p=document.createElement('i');p.className='petal';p.style.left=Math.random()*100+'%';p.style.animationDuration=(13+Math.random()*13)+'s';p.style.animationDelay=(-Math.random()*24)+'s';p.style.setProperty('--drift',(Math.random()*140-70)+'px');p.style.opacity=(.2+Math.random()*.38).toFixed(2);$('#petals').append(p)}
// Countdown to the wedding muhurtham: 31 January 2027, 10:00 AM India time
const target=Date.parse('2027-01-31T10:00:00+05:30');function tick(){let diff=Math.max(0,target-Date.now());const d=Math.floor(diff/86400000);diff%=86400000;const h=Math.floor(diff/3600000);diff%=3600000;const m=Math.floor(diff/60000);const s=Math.floor(diff%60000/1000);$('#days').textContent=String(d).padStart(2,'0');$('#hours').textContent=String(h).padStart(2,'0');$('#minutes').textContent=String(m).padStart(2,'0');$('#seconds').textContent=String(s).padStart(2,'0')}tick();setInterval(tick,1000);
// Swipeable carousel with tap-to-open lightbox
const track=$('#galleryTrack'),items=$$('.gallery-item'),dots=$$('#galleryDots button');let active=0;function setActive(n){active=(n+items.length)%items.length;items[active].scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});$('#galleryCount').textContent=String(active+1).padStart(2,'0')+' / '+String(items.length).padStart(2,'0');dots.forEach((d,i)=>d.classList.toggle('active',i===active))}$('#prev').onclick=()=>setActive(active-1);$('#next').onclick=()=>setActive(active+1);dots.forEach((d,i)=>d.onclick=()=>setActive(i));track.addEventListener('scroll',()=>{let mid=track.scrollLeft+track.clientWidth/2;let best=0,dist=Infinity;items.forEach((it,i)=>{let c=it.offsetLeft+it.offsetWidth/2-track.offsetLeft;let dd=Math.abs(c-mid);if(dd<dist){dist=dd;best=i}});active=best;$('#galleryCount').textContent=String(best+1).padStart(2,'0')+' / '+String(items.length).padStart(2,'0');dots.forEach((d,i)=>d.classList.toggle('active',i===best))},{passive:true});
const lightbox=$('#lightbox'),lbImg=$('#lightboxImage'),captions=['THE BEGINNING','TOGETHER','THE LITTLE MOMENTS','FOREVER & ALWAYS'];function showLight(n){active=(n+items.length)%items.length;lbImg.src=items[active].querySelector('img').src;lbImg.alt=items[active].querySelector('img').alt;$('#lightboxCaption').textContent=captions[active];lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false')}items.forEach((it,i)=>it.addEventListener('click',()=>showLight(i)));function closeLight(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true')}$('#closeLightbox').onclick=closeLight;$('#lightPrev').onclick=()=>showLight(active-1);$('#lightNext').onclick=()=>showLight(active+1);lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLight()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLight();if(lightbox.classList.contains('open')&&e.key==='ArrowRight')showLight(active+1);if(lightbox.classList.contains('open')&&e.key==='ArrowLeft')showLight(active-1)});
// WhatsApp share text. Replace URL after deployment with the final public website URL.
const shareText='You are invited to celebrate the wedding of Arjun Rajkamal & Aleesha Joshny 💍\nWedding: Sunday, 31 January 2027 · Muhurtham 10:00 AM–11:00 AM\nVenue: SN Auditorium, Ayyappankavu\nWedding map: https://maps.app.goo.gl/rvhUjkuyfueCZP2bA\nReception: Monday, 01 February 2027 · From 06:00 PM\nRita’s Silent Waters, Near Sree Krishna Temple Road, Padanakari, Kumbalangi\nWith love & warm regards from Reshma, Keerthana, Rajitha, Sachin, Surya & Archana.';$('#shareInvite').href='https://wa.me/?text='+encodeURIComponent(shareText+'\n');
// Cross-browser background music. Browsers may block audible autoplay until a
// user gesture; we attempt autoplay on load and retry when the invitation opens.
const audio=$('#music'),musicButton=$('#musicButton'),musicLabel=$('#musicLabel');
function syncMusicControl(){
  const playing=!audio.paused&&!audio.ended;
  musicButton.classList.toggle('playing',playing);
  musicButton.setAttribute('aria-pressed',String(playing));
  musicButton.setAttribute('aria-label',playing?'Pause background music':'Play background music');
  musicLabel.textContent=playing?'PAUSE MUSIC':'PLAY MUSIC';
}
async function startMusic(){
  try{audio.volume=0.72;await audio.play();syncMusicControl();return true;}
  catch(err){syncMusicControl();return false;}
}
musicButton.addEventListener('click',async()=>{
  if(audio.paused){const ok=await startMusic();if(!ok){musicLabel.textContent='TAP TO PLAY';}}
  else{audio.pause();syncMusicControl();}
});
audio.addEventListener('play',syncMusicControl);
audio.addEventListener('pause',syncMusicControl);
audio.addEventListener('ended',syncMusicControl);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncMusicControl();});
// Best-effort autoplay. If the browser blocks it, opening the envelope or
// pressing the compact music control starts playback after a user gesture.
startMusic();
