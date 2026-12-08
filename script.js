const intro=document.querySelector('#intro');
const reveal=document.querySelector('#reveal');
const openButton=document.querySelector('#open');
const letterAudio=document.querySelector('#letter-audio');
const pianoAudio=document.querySelector('#piano-audio');
const soundToggle=document.querySelector('#sound-toggle');
let soundEnabled=true;
letterAudio.volume=0.65;
pianoAudio.volume=0.38;
soundToggle.addEventListener('click',()=>{
  soundEnabled=!soundEnabled;
  letterAudio.muted=!soundEnabled;
  pianoAudio.muted=!soundEnabled;
  if(!soundEnabled)pianoAudio.pause();
  else if(opening)playAudio(pianoAudio);
  if(!soundEnabled){letterAudio.pause();letterAudio.currentTime=0;}
  soundToggle.setAttribute('aria-pressed',String(soundEnabled));
  soundToggle.setAttribute('aria-label',soundEnabled?'Silenciar sons':'Ativar sons');
  soundToggle.querySelector('span').textContent=soundEnabled?'Som ligado':'Som desligado';
});
function playAudio(audio){
  const playback=audio.play();
  if(playback)playback.catch(()=>{});
}
function playLetterSound(){
  if(!soundEnabled)return;
  letterAudio.currentTime=0;
  pianoAudio.currentTime=0;
  playAudio(letterAudio);
  playAudio(pianoAudio);
}
let opening=false;
openButton.addEventListener('click',()=>{
  if(opening)return;
  opening=true;
  playLetterSound();
  intro.classList.add('opening');
  const delay=matchMedia('(prefers-reduced-motion: reduce)').matches?0:950;
  setTimeout(()=>{
    intro.hidden=true;
    reveal.hidden=false;
    document.body.classList.add('revealed');
    window.scrollTo({top:0,behavior:'instant'});
    document.querySelector('#message-title').focus({preventScroll:true});
  },delay);
});
document.querySelector('#again').addEventListener('click',()=>{
  pianoAudio.pause();
  pianoAudio.currentTime=0;
  letterAudio.pause();
  letterAudio.currentTime=0;
  reveal.hidden=true;
  intro.hidden=false;
  intro.classList.remove('opening');
  document.body.classList.remove('revealed');
  opening=false;
  window.scrollTo({top:0,behavior:'instant'});
  openButton.focus({preventScroll:true});
});
