'use strict';

// A short voiced growl. The snout opens quickly, then the pitch and vowels fall.
function playRoar(audio,speciesId){
  const [pitch,seconds,rise]={
    rex:[104,.96,.56],spino:[129,.89,.75],raptor:[194,.72,.92],
    trike:[117,.83,.33],pachy:[157,.77,.52]
  }[speciesId] || [120,.85,.6];
  const rate=24000, tau=2*Math.PI;
  const buffer=audio.createBuffer(1,Math.round(rate*seconds),rate);
  const samples=buffer.getChannelData(0);
  let phase=0, jitter=1, breath=0, rumble=0;
  for(let i=0;i<samples.length;i++){
    const t=i/samples.length;
    const open=Math.min(1,t*4.5)*(1-t*t);
    const vibrato=Math.sin(tau*(11*t+5*t*t));
    const freq=pitch*(.82+rise*open-.22*t+.055*vibrato)*jitter;
    phase+=freq/rate;
    // Vary the length of each vocal pulse so the roar sounds less like a note.
    if(phase>=1){phase--;jitter=.93+Math.random()*.14;}
    const age=phase/freq;
    const vowel=Math.sin(tau*age*(260+380*open))+.45*Math.sin(tau*age*(890+300*open));
    breath=.84*breath+.16*(Math.random()*2-1);
    rumble+=(.48+.04*vibrato)*freq/rate;
    const voice=vowel*Math.exp(-4*phase)+.36*Math.sin(tau*phase)+.21*Math.sin(tau*rumble)+breath*.55;
    samples[i]=.12*voice*Math.min(1,t*11,(1-t)*2.1)*(.8+.2*vibrato);
  }
  const source=audio.createBufferSource(), volume=audio.createGain();
  source.buffer=buffer;
  source.connect(volume).connect(audio.destination);
  source.start();
  let stopped=false;
  return ()=>{
    if(stopped) return;
    stopped=true;
    const now=audio.currentTime;
    volume.gain.setTargetAtTime(0,now,.004);
    source.stop(now+.025);
  };
}
