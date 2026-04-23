function hideLoader(){const l=document.getElementById('loader');if(l)l.classList.add('hidden')}
document.addEventListener('DOMContentLoaded',()=>setTimeout(hideLoader,600));
setTimeout(hideLoader,2000);
const ham=document.getElementById('hamburger'),nav=document.getElementById('navLinks');
if(ham&&nav){ham.addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));}
const IS_FILE=window.location.protocol==='file:';
const TR={'La La Land':'0pdqf4P9MB8','Diário de uma Paixão':'k9mutRTwzAA','Titanic':'2e-eXJ6HgkQ','Antes do Amanhecer':'0KSOMA3QBU0','Carol':'bUIlANyaUbQ','500 Dias com Ela':'PGh33UxOGlk'};
function openModal(t){const v=TR[t];if(!v)return;const bg=document.getElementById('modalBg'),fr=document.getElementById('modalIframe'),w=document.getElementById('modalWarn'),wl=document.getElementById('warnLink');document.getElementById('modalTitle').textContent='♥ '+t;if(IS_FILE){fr.parentElement.style.display='none';w.style.display='block';wl.href='https://www.youtube.com/watch?v='+v;}else{fr.parentElement.style.display='';w.style.display='none';fr.src='https://www.youtube-nocookie.com/embed/'+v+'?autoplay=1&rel=0';}bg.classList.add('active');document.body.style.overflow='hidden';}
function closeModal(){const bg=document.getElementById('modalBg'),fr=document.getElementById('modalIframe');bg.classList.remove('active');fr.src='';document.body.style.overflow='';}
document.getElementById('modalBg')?.addEventListener('click',e=>{if(e.target===e.currentTarget)closeModal();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});
