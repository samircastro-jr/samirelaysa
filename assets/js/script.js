const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('on')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(x=>obs.observe(x));
const loveAudio=document.getElementById('loveAudio');
const musicBtn=document.getElementById('musicBtn');
const musicStatus=document.getElementById('musicStatus');
function toggleMusic(){
  if(loveAudio.paused){
    loveAudio.play();
    musicBtn.textContent='❚❚ pausar';
    musicStatus.textContent='L-O-V-E tocando para Laysa 🤎 & Samir 🤎';
  }else{
    loveAudio.pause();
    musicBtn.textContent='▶ tocar';
    musicStatus.textContent='Música pausada';
  }
}
loveAudio.addEventListener('ended',()=>{musicBtn.textContent='▶ tocar';});