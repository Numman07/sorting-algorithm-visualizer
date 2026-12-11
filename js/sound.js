// Sound — Web Audio API. Pitch rises with bar height.
// Only plays when the sound toggle is on. Called from app.js / race
// rendering; safe to call before any user gesture (it resumes lazily).
let audioCtx=null;

function playTone(val){
  if(!$('soundToggle').checked) return;
  try{
    if(!audioCtx) audioCtx=new (window.AudioContext||window.webkitAudioContext)();
    if(audioCtx.state==='suspended') audioCtx.resume();
    const o=audioCtx.createOscillator(), g=audioCtx.createGain();
    o.frequency.value=180+val*5.2; o.type='sine';
    g.gain.setValueAtTime(0.06,audioCtx.currentTime); g.gain.exponentialRampToValueAtTime(0.001,audioCtx.currentTime+0.08);
    o.connect(g); g.connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime+0.09);
  }catch(e){}
}
