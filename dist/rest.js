'use strict';

// One play allowance per browser, independent of player and course saves.
function createRestScreen({onLock,onRelease,soundEnabled}){
  const key='garden-rest-v1';
  const dialog=document.getElementById('restScreen');
  const find=selector=>dialog.querySelector(selector);
  const audio=find('#poemAudio'), music=find('#restMusic');
  const toggle=find('#parentToggle'), form=find('#parentForm'), input=find('#restCode');
  const verse=find('#verse'), error=find('#codeError');
  let clock=RestClock.create(null,restPoems.length);
  let timer, savedMs=0, listen=false, currentLine=-1;

  function save(){
    savedMs=clock.state.activeMs;
    try { localStorage.setItem(key,JSON.stringify(clock.state)); } catch {}
  }
  function load(){
    try {
      const data=localStorage.getItem(key);
      if(data) clock=RestClock.create(JSON.parse(data),restPoems.length);
    } catch {}
    savedMs=clock.state.activeMs;
    if(clock.state.until){
      if(clock.remaining(Date.now())) show();
      else {save();hide();}
    }else hide();
  }
  function highlight(){
    const t=audio.currentTime;
    const line=audio.paused || t<3 || t>=27 ? -1 : Math.floor((t-3)/6);
    if(line===currentLine) return;
    verse.children[currentLine]?.classList.remove('singing');
    verse.children[line]?.classList.add('singing');
    currentLine=line;
  }
  audio.ontimeupdate=highlight;
  function syncMusic(){
    const playing=!audio.paused;
    music.querySelector('span').textContent=playing?'暂停音乐':'播放诗歌';
    music.querySelector('use').setAttribute('href',playing?'#audio':'#muted');
    highlight();
  }
  audio.onplay=audio.onpause=syncMusic;
  function playSong(){
    if(!dialog.open || document.hidden || !listen) return;
    // Some browsers require a fresh tap when a locked page is reloaded.
    audio.play().catch(()=>{if(dialog.open) syncMusic();});
  }
  music.onclick=()=>{
    listen=audio.paused;
    if(listen) playSong();
    else audio.pause();
  };
  function parentView(open){
    form.hidden=!open;
    find('#restReading').hidden=open;
    toggle.setAttribute('aria-expanded',String(open));
    toggle.querySelector('span').textContent=open?'返回听诗':'家长解锁';
    error.textContent='';
    input.value='';
    if(open) input.focus();
  }
  toggle.onclick=()=>parentView(form.hidden);
  dialog.oncancel=e=>e.preventDefault();
  form.onsubmit=e=>{
    e.preventDefault();
    if(!clock.unlock(input.value)){
      error.textContent='数字不对，请再核对一下';
      input.focus();
      input.select();
      return;
    }
    save();
    hide(true);
  };
  function hide(manual=false){
    if(!dialog.open) return;
    clearInterval(timer);
    listen=false;
    audio.pause();
    dialog.close();
    onRelease(manual);
  }
  function countdown(){
    const ms=clock.remaining(Date.now());
    if(!ms){
      save();
      hide();
      return;
    }
    const seconds=Math.ceil(ms/1000);
    const two=n=>String(n).padStart(2,'0');
    const display=two(Math.floor(seconds/60))+':'+two(seconds%60);
    if(find('#restTime').textContent!==display) find('#restTime').textContent=display;
  }
  function show(){
    if(dialog.open) return;
    onLock();
    const poem=restPoems[clock.state.poem];
    find('#poemTitle').textContent=poem.title;
    find('#poemAuthor').textContent='唐 · '+poem.author;
    verse.replaceChildren(...poem.lines.map(line=>{
      const p=document.createElement('p');
      p.textContent=line;
      return p;
    }));
    find('#codeHint').textContent=RestClock.display(clock.state.code);
    parentView(false);
    dialog.showModal();
    currentLine=-1;
    audio.src='./audio/'+poem.id+'.mp3';
    listen=soundEnabled();
    syncMusic();
    playSong();
    timer=setInterval(countdown,250);
    countdown();
  }
  // Only the game loop calls play(), including time spent on bonus questions.
  function play(ms,flush=false){
    if(dialog.open) return true;
    const locked=clock.add(ms,Date.now());
    if(locked || flush || clock.state.activeMs-savedMs>=1000) save();
    if(locked) show();
    return locked;
  }
  window.addEventListener('storage',e=>{if(e.key===key) load();});
  window.addEventListener('pageshow',e=>{if(e.persisted) load();});
  document.addEventListener('visibilitychange',()=>{
    if(!dialog.open) return;
    if(document.hidden) audio.pause();
    else {countdown();playSong();}
  });
  load();
  return {play,get locked(){return dialog.open;}};
}
