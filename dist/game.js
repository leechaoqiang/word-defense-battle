'use strict';
(() => {
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const icon = name => '<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const art = name => '<img src="./art/'+name+'.webp" draggable="false" alt="">';
const labels = ['3–5 岁','6–7 岁','8–10 岁'];
const settings = [
  {lanes:1, cards:3, seconds:18},
  {lanes:2, cards:4, seconds:19},
  {lanes:3, cards:5, seconds:14}
];
const storeKey = 'garden-defense-v1';
let save = {};
try { save = JSON.parse(localStorage.getItem(storeKey)) || {}; } catch {}
let age = [0,1,2].includes(save.age) ? save.age : 0;
let mode = save.mode === 'en' ? 'en' : 'zh';
let sound = save.sound !== false;
let records = save.records && typeof save.records === 'object' ? save.records : {};
let game = null, frame = 0, modal = '', lastTime = 0, toastTimer;
const menu = $('#menu'), board = $('#battle'), panel = $('#panel');
const lanes = $('#lanes'), cards = $('#cards'), tip = $('#tip');

function saveProgress(){
  try { localStorage.setItem(storeKey, JSON.stringify({age,mode,sound,records})); } catch {}
}
function best(i){ return Number(records[mode+'-'+age+'-'+i]) || 0; }
function nextIndex(){
  const next = courses[age].findIndex((_, i) => !best(i));
  return next < 0 ? 0 : next;
}
function shuffle(words){
  const arr = words.slice();
  for(let i=arr.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
function toast(msg){
  const t = $('#toast');
  if(panel.open) panel.append(t);
  else document.body.append(t);
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>t.hidden=true,2400);
}
let audio;
function play(notes, interval=.085, volume=.052){
  if(!sound) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if(!AC) return;
    audio ||= new AC();
    if(audio.state === 'suspended') audio.resume().catch(()=>{});
    notes.forEach((n,i)=>{
      const o=audio.createOscillator(), g=audio.createGain(), time=audio.currentTime+i*interval;
      o.type='sine';
      o.frequency.setValueAtTime(n,time);
      o.frequency.exponentialRampToValueAtTime(n*1.03,time+.1);
      g.gain.setValueAtTime(.001,time);
      g.gain.exponentialRampToValueAtTime(volume,time+.016);
      g.gain.exponentialRampToValueAtTime(.0001,time+.28);
      o.connect(g).connect(audio.destination);
      o.start(time);o.stop(time+.31);
    });
  } catch {}
}
const click = ()=>play([590,784],.05,.035);
let voiceId = 0;
function silence(){
  voiceId++;
  try { window.speechSynthesis?.cancel(); } catch {}
}
function speak(w, manual=false){
  if(!sound){
    if(manual) toast('声音已关闭，点小喇叭开启');
    return;
  }
  silence();
  const id=voiceId;
  function unavailable(){
    if(manual && id===voiceId) toast('设备暂时无法朗读，试试看字卡吧');
  }
  try{
    const synth=window.speechSynthesis;
    if(!synth || !window.SpeechSynthesisUtterance) return unavailable();
    const u = new SpeechSynthesisUtterance(w[mode]);
    u.lang=mode==='en'?'en-US':'zh-CN';
    const voices=synth.getVoices();
    const language=v=>v.lang.replace('_','-').toLowerCase();
    const exact=voices.filter(v=>language(v)===u.lang.toLowerCase());
    const voice=exact.find(v=>v.localService) || exact[0] ||
      voices.find(v=>language(v).startsWith(mode==='zh'?'zh-hans':'en-'));
    if(voice) u.voice=voice;
    u.rate=mode==='zh'?.82:.78;
    u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error)) unavailable();};
    synth.speak(u);
  }catch{unavailable();}
}
function syncMenu(){
  for(const b of $$('[data-sub]')) b.setAttribute('aria-pressed',String(b.dataset.sub===mode));
  for(const b of $$('[data-age]')) b.setAttribute('aria-pressed',String(Number(b.dataset.age)===age));
  const example = courses[age][0].words;
  $('.leader .bubble').textContent = example[0][mode];
  $('.buddy .bubble').textContent = example[1][mode];
  for(const b of $$('.sound')){
    b.setAttribute('aria-label',sound?'关闭声音':'开启声音');
    b.innerHTML=icon(sound?'audio':'muted');
  }
}
for(const b of $$('[data-sub], [data-age]')) b.onclick=()=>{
  mode=b.dataset.sub || mode;
  age=Number(b.dataset.age ?? age);
  syncMenu();
  saveProgress();
  click();
};
for(const b of $$('.sound')) b.onclick=()=>{
  sound=!sound; silence(); click(); syncMenu(); saveProgress();
};
function openPanel(type, html){
  modal=type;
  $('#toast').hidden=true;
  $('#content').innerHTML=html;
  panel.className=type;
  if(!panel.open) panel.showModal();
  panel.scrollTop=0;
}
function closePanel(){
  silence();
  $('#toast').hidden=true;
  modal='';
  if(panel.open) panel.close();
}
function dismiss(){
  click();
  if(modal==='paused'||modal==='quit') resume();
  else if(modal==='result') home();
  else closePanel();
}
$('#dismiss').onclick=dismiss;
panel.oncancel=e=>{e.preventDefault();dismiss();};
panel.onclick=e=>{if(e.target===panel && modal!=='result') dismiss();};
function action(id,label,primary=false){
  return '<button class="action'+(primary?' primary':'')+'" id="'+id+'"><span>'+label+'</span></button>';
}
function header(text){return '<h2 id="panelTitle">'+text+'</h2>';}
function starRow(n){
  return '<div class="stars" role="img" aria-label="'+n+' 颗星">'+[1,2,3].map(i=>'<span class="'+(i>n?'empty':'')+'">'+icon('star')+'</span>').join('')+'</div>';
}
function wordButtons(words){
  return '<div class="study">'+words.map((w,i)=>
    '<button class="word" aria-label="听读 '+w[mode]+'" data-word="'+i+'">'+icon('audio')+
    '<strong lang="'+mode+'" class="'+(w[mode].length>7?'long':'')+'">'+w[mode]+'</strong><small>'+(mode==='zh'?w.py:w.zh)+'</small></button>'
  ).join('')+'</div>';
}
function wireWords(words){
  $$('.word').forEach(b=>b.onclick=()=>{
    $$('.word').forEach(x=>x.classList.remove('listening'));
    b.classList.add('listening');
    speak(words[Number(b.dataset.word)],true);
  });
}
function wordBook(index){
  const course=courses[age], level=course[index];
  openPanel('dictionary',header('字词本')+
    '<div class="subhead">'+labels[age]+' · '+(mode==='zh'?'认汉字':'学英语')+' · 点字卡听读音</div>'+
    '<div class="levels">'+course.map((l,i)=>
       '<button data-page="'+i+'" aria-pressed="'+(index===i)+'">'+l.name+starRow(best(i))+'</button>'
    ).join('')+'</div>'+wordButtons(level.words)+
    '<div class="buttons">'+action('tryLevel','挑战第 '+(index+1)+' 关',true)+'</div>');
  wireWords(level.words);
  $$('[data-page]').forEach(b=>b.onclick=()=>{
    silence();click();wordBook(Number(b.dataset.page));
  });
  $('#tryLevel').onclick=()=>start(index);
}
$('#library').onclick=()=>{click();wordBook(nextIndex());};
$('#helpBtn').onclick=()=>{
  click();
  const sample=mode==='zh'?'花':'cat';
  openPanel('guide',header('怎么玩？')+
    '<div class="demo">'+art('cat')+'<div class="example">'+sample+'</div>'+icon('star')+
      '<div class="named"><span>'+sample+'</span>'+art('mint')+'</div></div>'+
    '<ol><li>看看小僵尸头顶的名字，点它能听读音。</li>'+
    '<li>点下面写着「'+sample+'」的同名卡片，小猫就会发射星星！</li>'+
    '<li>找不到时，点小灯泡，正确的卡片会发光。</li></ol>'+
    '<p class="rule">'+(age===0?'启蒙模式下，小僵尸会停下来等你。':'守住果园的 3 颗爱心。僵尸闯过防线会掉一颗，点错卡片可以再试。')+'</p>'+
    '<div class="buttons">'+action('gotIt','知道啦',true)+'</div>');
  $('#gotIt').onclick=dismiss;
};
$('#start').onclick=()=>start(nextIndex());
function home(){
  cancelAnimationFrame(frame); closePanel();
  game=null; board.hidden=true; menu.hidden=false;
  lanes.replaceChildren();cards.replaceChildren();syncMenu();
}
function pause(quit=false){
  if(!game || game.state!=='playing') return;
  game.state='paused';
  cancelAnimationFrame(frame); silence(); board.classList.add('paused');
  const title=quit?'先回首页吗？':'休息一下';
  const msg=quit?'回到首页后，本关要重新开始。':'第 '+(game.index+1)+' 关 · '+game.level.name+'　已击退 '+game.done+' / '+game.level.words.length;
  openPanel(quit?'quit':'paused',art('cat')+header(title)+'<p class="subhead">'+msg+'</p>'+
    '<div class="buttons">'+action('leave','回首页')+(quit?'':action('restart','重新开始'))+action('resume','继续游戏',true)+'</div>');
  $('#leave').onclick=()=>{click();home();};
  $('#resume').onclick=()=>{click();resume();};
  if(!quit) $('#restart').onclick=()=>start(game.index);
}
function resume(){
  closePanel();
  board.classList.remove('paused');
  game.state='playing'; lastTime=performance.now(); frame=requestAnimationFrame(tick);
}
$('#goHome').onclick=()=>{click();pause(true);};
$('#pauseBtn').onclick=()=>{click();pause();};
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();silence();}});
document.addEventListener('keydown',e=>{
  if(e.repeat || e.metaKey || e.ctrlKey || e.altKey || panel.open || !game) return;
  if(e.key==='Escape'){e.preventDefault();pause();}
  else if(/^[1-5]$/.test(e.key)) cards.children[Number(e.key)-1]?.click();
});
function start(index){
  closePanel(); cancelAnimationFrame(frame); play([523,660,784]);
  const level=courses[age][index];
  const list=shuffle(level.words);
  // Start a new set with a familiar word from the illustrated menu.
  if(!best(index)) {
    list.splice(list.indexOf(level.words[0]),1); list.unshift(level.words[0]);
  }
  game={
    state:'playing',level,index,queue:list,wave:0,targets:[],done:0,
    hearts:3,errors:0,helped:0,streak:0,nextWave:0,elapsed:0,
    frozen:0,feedback:0,setting:settings[age]
  };
  menu.hidden=true; board.hidden=false;board.className='age'+age+' '+mode;
  $('#levelName').innerHTML='第 '+(index+1)+' 关<span>'+level.name+'</span>';
  $('#hearts').hidden=age===0;
  hud(); deal();
  lastTime=performance.now(); frame=requestAnimationFrame(tick);
}
function hud(){
  $('#count').textContent=game.done+' / '+game.level.words.length;
  $('#fill').style.width=game.done/game.level.words.length*100+'%';
  $('#hearts').innerHTML=[1,2,3].map(n=>'<span class="'+(n>game.hearts?'empty':'')+'">'+icon('heart')+'</span>').join('');
  $('#hearts').setAttribute('aria-label','还剩 '+game.hearts+' 颗爱心');
}
function instruction(){
  return mode==='zh'?'点和僵尸名字一样的字卡':'点和僵尸名字一样的单词';
}
function sayTip(text,duration=1.5){
  tip.textContent=text;game.feedback=duration;
}
function deal(){
  const g=game, set=g.setting;
  const matched=g.queue.splice(0,set.lanes);
  const pool=g.level.words.filter(w=>!matched.includes(w));
  const pack=shuffle(matched.concat(shuffle(pool).slice(0,set.cards-matched.length)));
  lanes.replaceChildren();cards.replaceChildren();
  g.targets=[]; g.nextWave=0; g.frozen=0; g.wave++;
  sayTip(instruction(),0);
  for(const word of pack){
    const b=document.createElement('button');
    b.className='card'+(word[mode].length>7?' long':word[mode].length>5?' medium':'');
    b.innerHTML='<span lang="'+mode+'">'+word[mode]+'</span><small>'+(mode==='zh'?word.py:word.zh)+'</small>';
    b.onclick=()=>answer(word,b);
    cards.append(b);
  }
  const names=['mint','pumpkin','bucket'];
  const rows=matched.length;
  lanes.dataset.rows=rows;
  matched.forEach((word,i)=>{
    const lane=document.createElement('div');
    lane.className='lane';
    const name=names[(g.wave+i-1)%3];
    lane.innerHTML='<div class="guard">'+art('cat')+'</div>'+
      '<button class="foe" aria-label="听读 '+word[mode]+'"><span class="tag'+(word[mode].length>7?' long':'')+'" lang="'+mode+'">'+icon('audio')+word[mode]+'</span>'+art(name)+'</button>';
    lanes.append(lane);
    const foe=lane.querySelector('.foe');
    const initial=rows===1?.92:rows===2?[.77,.96][i]:[.76,.96,.86][i];
    const t={lane,foe,word,card:cards.children[pack.indexOf(word)],progress:initial,
      speed:(1+g.index*.032)/set.seconds,hit:false,waited:false,missed:0,fly:0,burst:0};
    foe.onclick=()=>{
      if(t.hit) return;
      speak(t.word,true);
      const tag=foe.querySelector('.tag');
      tag.animate([{scale:1},{scale:1.12},{scale:1}],{duration:350});
    };
    g.targets.push(t); position(t);
  });
  if(age===0) speak(matched[0]);
}
function position(t){
  t.lane.style.setProperty('--pos',t.progress.toFixed(5));
}
function mark(t){
  if(t.hit) return;
  t.card.classList.add('glow');
  t.foe.classList.add('noted');
}
function closest(){
  return game.targets.filter(x=>!x.hit).sort((a,b)=>a.progress-b.progress)[0];
}
$('#hint').onclick=()=>{
  const t=closest();if(!t || game.state!=='playing') return;
  if(!t.card.classList.contains('glow')) game.helped++;
  mark(t);speak(t.word);sayTip('找一找「'+t.word[mode]+'」');
};
function answer(word,b){
  const g=game;
  if(!g || g.state!=='playing' || b.disabled || !closest()) return;
  const t=g.targets.find(x=>x.word===word && !x.hit);
  if(!t){
    g.errors++;g.streak=0;play([330,275]);
    b.animate([{translate:'0'},{translate:'-6%'},{translate:'6%'},{translate:'-4%'},{translate:'0'}],{duration:330});
    const near=closest();near.missed++;
    if(age===0 || near.missed>=2){
      mark(near);speak(near.word);sayTip('再试试，找「'+near.word[mode]+'」');
    } else sayTip('再看看小僵尸的名字吧');
    return;
  }
  t.hit=true;t.fly=.34;g.streak++;
  t.foe.disabled=true;b.disabled=true;b.classList.remove('glow');
  b.classList.add('right');b.insertAdjacentHTML('beforeend',icon('check'));
  t.lane.querySelector('.guard').classList.add('shoot');
  t.projectile=document.createElement('div');
  t.projectile.className='shot';
  t.projectile.innerHTML=icon('star');
  t.lane.append(t.projectile);
  play([660,988],.06,.04);speak(word);
  sayTip((g.streak>=3?g.streak+' 连中！':'答对啦！')+' '+word.zh+' · '+word.en);
  if(!closest()){
    for(const card of cards.children) card.disabled=true;
    g.nextWave=age===0?1.18:.99;
  }
}
function hit(t){
  t.projectile.remove();
  t.foe.classList.add('gone');t.burst=.51;
  const particles=document.createElement('div');
  particles.className='particles';
  for(let i=0;i<10;i++){
    const a=Math.PI*2*i/10;
    const dot=document.createElement('i');
    dot.innerHTML=icon('star');
    dot.style.setProperty('--dx',(Math.cos(a)*(2+i%3))+'em');
    dot.style.setProperty('--dy',(Math.sin(a)*(2+i%2))+'em');
    particles.append(dot);
  }
  t.lane.append(particles);
  game.done++;hud();
}
function breach(t){
  if(age===0){
    if(!t.waited) { mark(t); sayTip('慢慢找，不着急'); t.waited=true; }
    return;
  }
  const g=game;
  g.hearts--;g.streak=0;hud();play([390,292,196]);
  if(g.hearts<=0){finish(false);return;}
  sayTip('掉了一颗心，再试一次吧！',1.8);
  g.frozen=1.25;
  // Give the whole group some breathing room after one crosses.
  for(const x of g.targets){
    if(!x.hit){ x.progress=x===t?1:Math.max(.4,x.progress);position(x); }
  }
  mark(t);
}
function tick(time){
  const g=game;
  if(!g || g.state!=='playing') return;
  const dt=Math.min(.1,Math.max(0,(time-lastTime)/1000));lastTime=time;
  g.elapsed+=dt;g.frozen-=dt;
  if(g.feedback>0 && (g.feedback-=dt)<=0) tip.textContent=instruction();
  for(const t of g.targets){
    if(t.hit){
      if(t.fly>0){
        t.fly-=dt;
        const p=1-Math.max(t.fly,0)/.34;
        t.projectile.style.setProperty('--p',p);
        t.projectile.style.setProperty('--lift',(-Math.sin(Math.PI*p)*.9)+'em');
        if(t.fly<=0)hit(t);
      }else if(t.burst>0 && (t.burst-=dt)<=0) t.foe.hidden=true;
    } else if(g.frozen<=0 && !t.waited){
      t.progress=Math.max(0,t.progress-t.speed*dt);
      position(t);
      if(t.progress===0)breach(t);
      if(g.state!=='playing') return;
    }
  }
  if(g.nextWave>0 && (g.nextWave-=dt)<=0) {
    if(!g.queue.length){finish(true);return;}
    deal();
  }
  frame=requestAnimationFrame(tick);
}
function finish(won){
  game.state='finished';board.classList.add('paused');
  const {level,index,done,errors,hearts}=game;
  const last=index===courses[age].length-1;
  const stars=won?1+Number(hearts===3)+Number(errors===0):0;
  if(won){
    records[mode+'-'+age+'-'+index]=Math.max(best(index),stars); saveProgress();
    play([523,659,784,1047,1318],.115);
  }
  const full=won && courses[age].every((_,i)=>best(i)>0);
  const title=won?(full?'全部通关啦！':'果园守住啦！'):'再来挑战吧！';
  const next=last?nextIndex():index+1;
  openPanel('result',(won?starRow(stars):art('cat'))+header(title)+
    '<p class="subhead">'+(won?'成功击退 '+done+' 只小僵尸，点字卡再听一遍吧！':'已击退 '+done+' 只小僵尸，先练练这些字词吧！')+'</p>'+
    wordButtons(level.words)+
    '<div class="buttons">'+action('backMenu','回首页')+action('again','再玩一次',!won || (full && last))+
    (won && !(full && last)?action('continue',last?'挑战第 '+(next+1)+' 关':'下一关',true):'')+'</div>');
  wireWords(level.words);
  $('#backMenu').onclick=()=>{click();home();};
  $('#again').onclick=()=>start(index);
  if($('#continue')) $('#continue').onclick=()=>start(next);
}
syncMenu();
})();
