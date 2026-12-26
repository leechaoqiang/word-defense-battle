'use strict';
(() => {
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const icon = name => '<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const art = name => '<img src="./art/'+name+'.webp" draggable="false" alt="">';
const {tracks,grades}=lessons;
const faces=['🐱','🐰','🐼','🐿️','🐯','🐬'];
const {players,dinosaurs}=GardenProgress;
const settings = [
  {lanes:1, cards:3, seconds:18},
  {lanes:2, cards:4, seconds:19},
  {lanes:3, cards:5, seconds:14}
];
const storeKey = 'garden-defense-v1';
let save = {};
try { save = JSON.parse(localStorage.getItem(storeKey)) || {}; } catch {}
const {state,best,ranking,award,awardMedal}=GardenProgress.create(save,tracks);
const course=()=>tracks[state.track][state.mode];
const subject=mode=>mode==='zh'?'语文':'英语';
let canSave=true;
let game = null, frame = 0, modal = '', lastTime = 0, toastTimer;
const menu = $('#menu'), board = $('#battle'), panel = $('#panel');
const lanes = $('#lanes'), cards = $('#cards'), tip = $('#tip');
const dinoLane=$('#dinoLane'), dinoCards=$('#dinoCards');
$('#dinoPaint').innerHTML=DinoArt.defs;

function saveProgress(){
  try { localStorage.setItem(storeKey, JSON.stringify(state)); canSave=true; }
  catch { canSave=false; }
}
function nextIndex(){
  const next = course().findIndex((_, i) => !best(i));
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
let audio, stopRoar;
function soundContext(){
  const AC = window.AudioContext || window.webkitAudioContext;
  if(!AC) return;
  audio ||= new AC();
  if(audio.state === 'suspended') audio.resume().catch(()=>{});
  return audio;
}
function roar(species,element){
  silence();
  element.classList.remove('roaring');
  void element.offsetWidth;
  element.classList.add('roaring');
  if(!state.sound) return;
  try {
    const context=soundContext();
    if(context) stopRoar=playRoar(context,species.id);
  } catch {}
}
const playingNotes=new Set();
function stopNotes(){
  for(const note of playingNotes) note.stop();
  playingNotes.clear();
}
function play(notes, interval=.085, volume=.052){
  if(!state.sound) return;
  try {
    if(!soundContext()) return;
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
      playingNotes.add(o);
      o.onended=()=>playingNotes.delete(o);
    });
  } catch {}
}
const click = ()=>play([590,784],.05,.035);
let voiceId = 0, praiseTimer;
function silence(){
  stopRoar?.();
  stopRoar=null;
  clearTimeout(praiseTimer);
  voiceId++;
  try { window.speechSynthesis?.cancel(); } catch {}
}
function speak(w, manual=false, mode=state.mode){
  if(!state.sound){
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
  const {mode,sound,track,player,totals}=state;
  const {grade,term}=tracks[track];
  for(const b of $$('[data-sub]')) b.setAttribute('aria-pressed',String(b.dataset.sub===mode));
  for(const b of $$('[data-track]')){
    const id=Number(b.dataset.track);
    b.hidden=!!grade;
    b.setAttribute('aria-pressed',String(id===track));
  }
  for(const b of $$('[data-term]')){
    b.hidden=!grade;
    b.setAttribute('aria-pressed',String(Number(b.dataset.term)===term));
  }
  $('#zhLabel').textContent=grade?'学语文':'认汉字';
  $('#coursePicker span').textContent=grade?grades[grade-1]:'分龄练习';
  $('.ages').classList.toggle('classic',!grade);
  $('.sprouts').hidden=track===0;
  $('#face').textContent=faces[player];
  $('#total').textContent=totals[player];
  $('#player').title=players[player]+' · 累计 '+totals[player]+' 颗星，点击切换玩家';
  $('#player').setAttribute('aria-label',$('#player').title);
  const found=dinosaurs.filter(d=>state.medals[player][d.id]).length;
  $('#album').setAttribute('aria-label','恐龙勋章，已收集 '+found+' / '+dinosaurs.length+' 种');
  $('#album').title='每连对 3 题就能挑战恐龙，已收集 '+found+' / '+dinosaurs.length+' 种';
  const example = course()[0].words;
  $('.leader .bubble').textContent = example[0][mode];
  $('.buddy .bubble').textContent = example[1][mode];
  for(const b of $$('.sound')){
    b.setAttribute('aria-label',sound?'关闭声音':'开启声音');
    b.innerHTML=icon(sound?'audio':'muted');
  }
}
function selectCourse(track,mode){
  state.mode=mode;
  state.track=track;
  syncMenu();
  saveProgress();
  click();
}
for(const b of $$('[data-sub], [data-track]')) b.onclick=()=>
  selectCourse(Number(b.dataset.track ?? state.track),b.dataset.sub || state.mode);
for(const b of $$('[data-term]')) b.onclick=()=>
  selectCourse(state.track-tracks[state.track].term+Number(b.dataset.term),state.mode);
for(const b of $$('.sound')) b.onclick=()=>{
  state.sound=!state.sound; silence(); stopNotes(); click(); syncMenu(); saveProgress();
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
  if(modal==='result') stopNotes();
  silence();
  $('#toast').hidden=true;
  modal='';
  if(panel.open) panel.close();
}
function dismiss(){
  if((modal==='ranking'||modal==='collection') && game?.state==='finished'){ silence();click();showResult();return; }
  if(modal==='paused'||modal==='quit'||modal==='seeds') resume();
  else if(modal==='result') home();
  else closePanel();
  click();
}
$('#dismiss').onclick=dismiss;
panel.oncancel=e=>{e.preventDefault();dismiss();};
panel.onclick=e=>{if(e.target===panel && modal!=='result') dismiss();};
function action(id,label,primary=false){
  return '<button class="action'+(primary?' primary':'')+'" id="'+id+'"><span>'+label+'</span></button>';
}
function header(text){return '<h2 id="panelTitle">'+text+'</h2>';}
function starRow(n){
  return '<span class="stars" role="img" aria-label="'+n+' 颗星">'+[1,2,3].map(i=>'<span class="'+(i>n?'empty':'')+'">'+icon('star')+'</span>').join('')+'</span>';
}
$('#coursePicker').onclick=()=>{
  click();
  const choice=i=>{
    const t=tracks[i];
    const completed=t[state.mode].filter((_,n)=>best(n,i)).length;
    return '<button data-course="'+i+'" aria-label="'+t.title+'" aria-pressed="'+(state.track===i)+'">'+
      (i===state.track?icon('check'):'')+(t.grade?['上册','下册'][t.term]:t.title)+
      (t.grade?'<small>'+completed+'/'+t[state.mode].length+'</small>':'')+'</button>';
  };
  openPanel('pick courses',header('选择课程')+
    '<h3>上海小学 · '+subject(state.mode)+'<small>已通过 / 总关数</small></h3>'+
    grades.map((name,i)=>'<div class="pickRow"><strong>'+name.slice(2)+'</strong>'+choice(3+i*2)+choice(4+i*2)+'</div>').join('')+
    '<h3>分龄练习</h3><div class="pickRow">'+[0,1,2].map(choice).join('')+'</div>');
  for(const b of $$('[data-course]')) b.onclick=()=>{
    closePanel();
    selectCourse(Number(b.dataset.course),state.mode);
  };
};
function choosePlayer(){
  click();
  openPanel('pick',header('谁来守果园？')+
    '<p class="subhead">每位小卫士都有自己的星星、勋章和闯关进度</p>'+
    '<div class="players">'+players.map((name,i)=>
      '<button data-player="'+i+'" aria-pressed="'+(state.player===i)+'"><span aria-hidden="true">'+
      faces[i]+'</span>'+name+'<small>'+icon('star')+state.totals[i]+'</small></button>'
    ).join('')+'</div>');
  for(const b of $$('[data-player]')) b.onclick=()=>{
    state.player=Number(b.dataset.player);
    saveProgress();syncMenu();closePanel();click();
    toast(players[state.player]+'，轮到你啦！');
  };
}
$('#player').onclick=choosePlayer;
function medal(species){
  return '<span class="medal" aria-hidden="true">'+DinoArt.portrait(species.id)+'<i class="glint"></i></span>';
}
$('#album').innerHTML=medal(dinosaurs[0])+'<span class="ribbon">恐龙勋章</span>';
$('#album').onclick=showMedals;
function showMedals(){
  silence();stopNotes();click();
  const owned=state.medals[state.player];
  const found=dinosaurs.filter(d=>owned[d.id]).length;
  const fromGame=game?.state==='finished';
  openPanel('collection',header('恐龙勋章')+
    '<p class="subhead">'+players[state.player]+' · 已收集 '+found+' / '+dinosaurs.length+' 种</p>'+
    '<div class="cabinet">'+dinosaurs.map(({id,name},i)=>
      '<button data-dino="'+id+'" class="'+(owned[id]?'earned':'')+'" aria-label="'+name+'，'+owned[id]+' 枚，听咆哮">'+
        medal(dinosaurs[i])+'<strong>'+name+'</strong><small>'+(owned[id]?'× '+owned[id]:'待收集')+'</small></button>'
    ).join('')+'</div>'+
    '<p class="collectionTip">每连对 3 题，恐龙就来啦！<span>选对它头顶的字卡，赢得勋章。</span></p>'+
    '<p class="subhead">'+(state.sound?'点恐龙，听听它怎么叫。':'')+(canSave?'':'当前浏览器无法保存，勋章仅本次有效。')+'</p>'+
    action('albumBack',fromGame?'返回奖励':'开始游戏',true));
  $$('[data-dino]').forEach((button,i)=>button.onclick=()=>{
    if(!state.sound) toast('声音已关闭，点小喇叭开启');
    roar(dinosaurs[i],button);
  });
  $('#albumBack').onclick=fromGame?dismiss:()=>start(nextIndex());
}
function duration(run){return (run.tenths/10).toFixed(1)+' 秒';}
function showRanking(currentOnly=false){
  const list=ranking(currentOnly);
  const label=tracks[state.track].title+' · '+subject(state.mode);
  const fromGame=game?.state==='finished';
  const rows=list.map((r,i)=>{
    const track=tracks[r.track];
    return '<li class="'+(r===game?.reward?'mine':'')+'">'+
      '<b class="place">'+(i+1)+'</b>'+
      '<div class="who"><strong>'+players[r.player]+' · '+track[r.mode][r.index].name+'</strong>'+
      '<small>'+track.title.replace('上海','')+' · '+subject(r.mode)+' 第'+(r.index+1)+'关</small></div>'+
      starRow(r.stars)+'<b class="time">'+duration(r)+'</b></li>';
  }).join('');
  openPanel('ranking',header(icon('cup')+'排行榜 TOP 5')+
    '<div class="rankTabs"><button aria-pressed="'+!currentOnly+'" id="allRanks">本机总榜</button>'+
    '<button aria-pressed="'+currentOnly+'" id="trackRanks">'+label+'</button></div>'+
    (rows?'<ol class="podium">'+rows+'</ol>':'<div class="noResults">'+art('cat')+'<strong>等你来拿第一颗星！</strong>通过一关，成绩就会出现在这里。</div>')+
    '<p class="subhead">'+(canSave?'只记录本机通关成绩':'当前浏览器无法保存，成绩仅本次有效')+'。星星多的排在前面，星星一样就比用时。</p>'+
    '<div class="buttons">'+(fromGame?action('backResult','返回奖励',true):action('changePlayer','切换玩家')+action('goPlay','开始游戏',true))+'</div>');
  $('#allRanks').onclick=()=>{click();showRanking(false);};
  $('#trackRanks').onclick=()=>{click();showRanking(true);};
  if(fromGame) $('#backResult').onclick=dismiss;
  else {
    $('#changePlayer').onclick=choosePlayer;
    $('#goPlay').onclick=()=>start(nextIndex());
  }
}
$('#ranking').onclick=()=>{click();showRanking();};
function wordButtons(words){
  const {mode}=state;
  return '<div class="study">'+words.map((w,i)=>
    '<button class="word" aria-label="听读 '+w[mode]+'" data-word="'+i+'">'+icon('audio')+
    '<strong lang="'+mode+'" class="'+(w[mode].length>(mode==='zh'?3:7)?'long':'')+'">'+w[mode]+'</strong><small>'+(mode==='zh'?w.py:w.zh)+'</small></button>'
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
  const levels=course(), level=levels[index];
  const earned=levels.reduce((sum,_,i)=>sum+best(i),0);
  openPanel('dictionary',header('字词本')+
    '<div class="subhead">'+tracks[state.track].title+' · '+subject(state.mode)+'　'+icon('star')+earned+' / '+levels.length*3+'</div>'+
    '<div class="levels cols'+levels.length+'">'+levels.map((l,i)=>
       '<button data-page="'+i+'" aria-pressed="'+(index===i)+'">'+l.name+starRow(best(i))+'</button>'
    ).join('')+'</div><div class="studyBar"><span>点字卡听读音</span>'+
    action('tryLevel','挑战第 '+(index+1)+' 关',true)+'</div>'+wordButtons(level.words));
  wireWords(level.words);
  $$('[data-page]').forEach(b=>b.onclick=()=>{
    silence();click();wordBook(Number(b.dataset.page));
  });
  $('#tryLevel').onclick=()=>start(index);
}
$('#library').onclick=()=>{click();wordBook(nextIndex());};
$('#helpBtn').onclick=()=>{
  click();
  const sample=course()[0].words[0][state.mode];
  openPanel('guide',header('怎么玩？')+
    '<div class="demo'+(sample.length>3?' wide':'')+'">'+art('cat')+'<div class="example">'+sample+'</div>'+icon('star')+
      '<div class="named"><span>'+sample+'</span>'+art('mint')+'</div></div>'+
    '<ol><li>看看小僵尸头顶的名字，点它能听读音。</li>'+
    '<li>点下面写着「'+sample+'」的同名卡片，小猫就会发射星星！</li>'+
    '<li>找不到时，点小灯泡，正确的卡片会发光。</li>'+
    '<li>每连对 3 题，随机来一只恐龙！选对它头顶的字卡，就能拿到恐龙勋章。'+
    (state.track===0?'恐龙也会停下来等你。':'恐龙跑到防线前都能再试，错过也不掉爱心。')+'点首页的「恐龙勋章」看收藏。</li>'+
    (state.track===0?'':'<li>点小猫旁的嫩芽种伙伴。答对得 1 点阳光，每连中 3 次再送 1 点。伙伴会守到本关结束。</li>')+
    (tracks[state.track].grade>=2?'<li>最后一波是皇冠挑战！语文看拼音选字词，英语看中文选英文。点对手听读音。</li>':'')+'</ol>'+
    (state.track===0?'':'<div class="guideSeeds">'+Garden.seeds.map(s=>'<div>'+icon(s.id)+s.name+'<small>'+s.effect+'</small></div>').join('')+'</div>')+
    '<p class="rule">'+(state.track===0?'启蒙模式下，小僵尸会停下来等你。':'守住果园的 3 颗爱心。僵尸闯过防线会掉一颗，点错卡片可以再试。')+'</p>'+
    '<p class="rule">通关拿 1 颗星，爱心全满、没有点错各加 1 颗。每次通关都能攒星星，字词本保留每关最好成绩。</p>'+
    '<p class="rule">每玩满 20 分钟，小猫会陪你休息 3 分钟，听一首唐诗。休息时间到，再点「继续游戏」。</p>'+
    '<p class="rule">点首页的头像切换玩家。点课程名称，选择上海小学一至五年级的上册、下册，或按年龄练习。</p>'+
    '<div class="buttons">'+action('gotIt','知道啦',true)+'</div>');
  $('#gotIt').onclick=dismiss;
};
$('#start').onclick=()=>start(nextIndex());
function home(){
  cancelAnimationFrame(frame); closePanel();
  clearDino();
  game=null; board.hidden=true; menu.hidden=false;
  lanes.replaceChildren();cards.replaceChildren();syncMenu();
}
function pause(quit=false){
  if(!game || game.state!=='playing') return;
  if(rest.play(performance.now()-lastTime,true)) return;
  showPause(quit);
}
function showPause(quit=false){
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
window.addEventListener('pagehide',()=>pause());
document.addEventListener('keydown',e=>{
  if(e.repeat || e.metaKey || e.ctrlKey || e.altKey || panel.open || rest.locked || !game) return;
  if(e.key==='Escape'){e.preventDefault();pause();}
  else if(/^[1-5]$/.test(e.key)) (game.run?dinoCards:cards).children[Number(e.key)-1]?.click();
});
function start(index){
  closePanel(); cancelAnimationFrame(frame); play([523,660,784]);
  clearDino();
  const level=course()[index], age=tracks[state.track].difficulty;
  const list=shuffle(level.words);
  // Start a new set with a familiar word from the illustrated menu.
  if(!best(index)) {
    list.splice(list.indexOf(level.words[0]),1); list.unshift(level.words[0]);
  }
  game={
    state:'playing',level,index,queue:list,wave:0,targets:[],done:0,
    hearts:3,errors:0,helped:0,streak:0,nextWave:0,elapsed:0,run:null,medals:[],
    age,frozen:0,feedback:0,setting:settings[age],sun:2,plants:Array(settings[age].lanes).fill(''),
    waves:Math.ceil(list.length/settings[age].lanes)
  };
  menu.hidden=true; board.hidden=false;board.className='age'+age+' '+state.mode;
  $('#sunBank').hidden=age===0;
  $('#levelName').innerHTML='第 '+(index+1)+' 关<span>'+level.name+'</span>';
  $('#hearts').hidden=age===0;
  hud(); deal();
  lastTime=performance.now(); frame=requestAnimationFrame(tick);
}
function hud(){
  $('#sunCount').textContent=game.sun;
  $('#sunBank').setAttribute('aria-label','阳光 '+game.sun+' 点');
  $('#count').textContent=game.done+' / '+game.level.words.length;
  $('#fill').style.width=game.done/game.level.words.length*100+'%';
  $('#hearts').innerHTML=[1,2,3].map(n=>'<span class="'+(n>game.hearts?'empty':'')+'">'+icon('heart')+'</span>').join('');
  $('#hearts').setAttribute('aria-label','还剩 '+game.hearts+' 颗爱心');
}
function instruction(){
  if(game.run) return '选对恐龙头顶的字卡，赢勋章！';
  if(game.clue==='py') return '皇冠挑战 · 看拼音选字词';
  if(game.clue!==state.mode) return '皇冠挑战 · 看中文选英文';
  if(game.streak%3===2) return '再答对 1 题，恐龙就来啦！';
  if(game.age>0 && !game.plants.some(Boolean)) return '点字卡配对，点嫩芽种伙伴';
  return state.mode==='zh'?'点和僵尸名字一样的字卡':'点和僵尸名字一样的单词';
}
function sayTip(text,duration=1.5){
  tip.textContent=text;game.feedback=duration;
}
function updatePlant(t){
  const planted=game.plants[t.row];
  const slot=t.lane.querySelector('.soil');
  const seed=Garden.seeds.find(s=>s.id===planted);
  slot.innerHTML=icon(planted || 'sprout');
  slot.setAttribute('aria-label','第 '+(t.row+1)+' 路，'+(seed?seed.name+'，更换伙伴':'种下伙伴'));
  slot.classList.toggle('ready',!planted && game.sun>=2);
  t.lane.dataset.plant=planted;
  t.card.classList.toggle('litCard',planted==='lamp' && !t.hit);
  t.foe.classList.toggle('noted',planted==='lamp' || t.card.classList.contains('glow'));
}
function chooseSeed(t){
  const g=game;
  if(g.state!=='playing' || g.run || g.nextWave>0 || (t.hit && !g.queue.length)) return;
  if(rest.play(performance.now()-lastTime,true)) return;
  g.state='planting';
  cancelAnimationFrame(frame);silence();click();board.classList.add('paused');
  openPanel('seeds',header('第 '+(t.row+1)+' 路 · 种伙伴')+
    '<p class="lightBank">'+icon('sun')+'可用阳光 '+g.sun+'</p>'+
    '<div class="packets">'+Garden.seeds.map(seed=>{
      const current=g.plants[t.row]===seed.id, short=seed.cost-g.sun;
      const label=current?'守护中':short>0?'还差 '+short:'种下';
      return '<button data-seed="'+seed.id+'" '+(current || short>0?'disabled':'')+'>'+
        icon(seed.id)+'<strong>'+seed.name+'</strong><span>'+seed.effect+'</span>'+
        '<b>'+icon('sun')+seed.cost+'<em>'+label+'</em></b></button>';
    }).join('')+'</div>'+
    '<p class="rule">每答对一次得 1 点阳光。伙伴守到本关结束，更换伙伴需要重新花费阳光。</p>'+
    action('keepPlaying','继续答题'));
  $('#keepPlaying').onclick=dismiss;
  for(const b of $$('[data-seed]')) b.onclick=()=>{
    const id=b.dataset.seed;
    if(g!==game || g.state!=='planting' || !Garden.plant(g,t.row,id))return;
    const seed=Garden.seeds.find(s=>s.id===id);
    g.targets.forEach(updatePlant);
    hud();resume();
    sayTip(seed.name+'来帮忙啦！');
    play([523,784,1047],.08,.06);
  };
}
function harvest(t){
  game.sun+=t.sunGain;
  game.targets.forEach(x=>x.lane.querySelector('.soil').classList.toggle('ready',!game.plants[x.row] && game.sun>=2));
  const mote=document.createElement('span');
  mote.className='sunDrop';
  mote.innerHTML=icon('sun')+'+'+t.sunGain;
  mote.setAttribute('aria-hidden','true');
  const from=t.foe.getBoundingClientRect(), to=$('#sunBank').getBoundingClientRect();
  const x=from.left+from.width/2,y=from.top+from.height/2;
  mote.style.left=x+'px';mote.style.top=y+'px';
  mote.style.setProperty('--toX',to.left+to.width/2-x+'px');
  mote.style.setProperty('--toY',to.top+to.height/2-y+'px');
  mote.onanimationend=()=>mote.remove();
  t.lane.append(mote);
}
function drawCards(container,pack,showHints,onPick){
  const {mode}=state;
  container.replaceChildren();
  for(const word of pack){
    const b=document.createElement('button');
    b.lang=mode;
    b.className='card'+(word[mode].length>7?' long':word[mode].length>5?' medium':'');
    b.innerHTML='<span lang="'+mode+'">'+word[mode]+'</span>'+
      (showHints?'<small>'+(mode==='zh'?word.py:word.zh)+'</small>':'');
    b.onclick=()=>onPick(word,b);
    container.append(b);
  }
}
function shake(b){
  b.animate([{translate:'0'},{translate:'-6%'},{translate:'6%'},{translate:'-4%'},{translate:'0'}],{duration:330});
}
function checkCard(b){
  b.disabled=true;
  b.classList.remove('glow','litCard');
  b.classList.add('right');
  b.insertAdjacentHTML('beforeend',icon('check'));
}
function deal(){
  const g=game, set=g.setting, mode=state.mode;
  const matched=g.queue.splice(0,Garden.waveSize(g.queue.length,set.lanes));
  const pool=g.level.words.filter(w=>!matched.includes(w));
  const pack=shuffle(matched.concat(shuffle(pool).slice(0,set.cards-matched.length)));
  lanes.replaceChildren();
  g.targets=[]; g.nextWave=0; g.frozen=0; g.wave++;
  const final=!g.queue.length && g.age>0;
  g.clue=final && tracks[state.track].grade>=2 ? Garden.challenge(pack,mode) : mode;
  board.classList.toggle('finalWave',final);
  $('#wave').textContent=final?'最后一波':'第 '+g.wave+'/'+g.waves+' 波';
  if(final) play([392,523,784],.095,.044);
  sayTip(instruction(),0);
  drawCards(cards,pack,g.clue===mode,answer);
  const names=['mint','pumpkin','bucket'];
  const rows=matched.length;
  lanes.dataset.rows=rows;
  matched.forEach((word,i)=>{
    const lane=document.createElement('div');
    lane.className='lane';
    const name=names[(g.wave+i-1)%3];
    const clue=word[g.clue], boss=final && i===0;
    const tagType=g.clue==='py'?'pinyin':g.clue==='zh'?'hanzi':'english';
    lane.innerHTML='<div class="guard">'+art('cat')+'</div>'+
      (g.age>0?'<button class="soil" aria-haspopup="dialog"></button>':'')+
      '<button class="foe'+(boss?' boss':'')+'" aria-label="听读 '+clue+'">'+
      '<span class="tag '+tagType+(clue.length>7?' long':'')+'" lang="'+(g.clue==='en'?'en':'zh')+'">'+
      (boss?icon('crown'):'')+icon('audio')+clue+'</span>'+art(name)+'</button>';
    lanes.append(lane);
    const foe=lane.querySelector('.foe');
    const initial=rows===1?.92:rows===2?[.77,.96][i]:[.76,.96,.86][i];
    const t={lane,foe,word,row:i,card:cards.children[pack.indexOf(word)],progress:initial,
      speed:(1+g.index*.032)/set.seconds*(boss?1.13:1),hit:false,waited:false,missed:0,fly:0,burst:0};
    if(g.age>0){
      lane.querySelector('.soil').onclick=()=>chooseSeed(t);
      updatePlant(t);
    }
    foe.onclick=()=>{
      if(t.hit || g.run) return;
      speak(t.word,true);
      const tag=foe.querySelector('.tag');
      tag.animate([{scale:1},{scale:1.12},{scale:1}],{duration:350});
    };
    g.targets.push(t); position(t);
  });
  if(g.age===0) speak(matched[0]);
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
  if(game.run){
    if(game.state==='playing' && game.run.active) hintDino();
    return;
  }
  const t=closest();if(!t || game.state!=='playing') return;
  if(!t.card.classList.contains('glow')) game.helped++;
  mark(t);speak(t.word);sayTip('找一找「'+t.word[state.mode]+'」');
};
function answer(word,b){
  const g=game;
  if(!g || g.run || g.state!=='playing' || b.disabled || !closest()) return;
  const t=g.targets.find(x=>x.word===word && !x.hit);
  if(!t){
    g.errors++;g.streak=0;play([330,275]);
    shake(b);
    const near=closest();near.missed++;
    if(g.age===0 || near.missed>=2){
      mark(near);speak(near.word);sayTip('再试试，找「'+near.word[state.mode]+'」');
    } else sayTip('再看看小僵尸的名字吧');
    return;
  }
  t.hit=true;t.fly=.34;g.streak++;
  g.run=DinoRun.forStreak(g.streak,g.age,g.level.words);
  t.sunGain=Garden.harvest(g.streak);
  t.foe.disabled=true;checkCard(b);
  t.lane.querySelector('.guard').classList.add('shoot');
  t.projectile=document.createElement('div');
  t.projectile.className='shot';
  t.projectile.innerHTML=icon('star');
  t.lane.append(t.projectile);
  play([660,988],.06,.04);speak(word);
  const praise=g.streak>=3?g.streak+' 连中！':'答对啦！';
  sayTip(praise+(g.run?'恐龙来啦！':' '+word.zh+' · '+word.en));
  if(!closest()){
    for(const card of cards.children) card.disabled=true;
    g.nextWave=g.age===0?1.18:.99;
  }
}
// Keep the current wave's DOM, card order and plants intact during the bonus.
function enterDino(run){
  const {word,species}=run, {mode}=state;
  const others=shuffle(game.level.words.filter(w=>w!==word)).slice(0,2);
  const pack=shuffle([word,...others]);
  const label=word[mode];
  const clue=mode==='zh'?'<small>'+word.py+'</small>'+label:label;
  lanes.inert=cards.inert=true;
  dinoLane.hidden=dinoCards.hidden=false;
  board.classList.add('dinoTime');
  dinoLane.innerHTML='<div class="dinoSign">'+medal(species)+'<span>'+game.streak+' 连中！</span><strong>'+species.name+'</strong></div>'+
    '<div class="guard">'+art('cat')+'</div>'+
    '<button id="runner" aria-label="'+species.name+'，听读 '+label+'">'+
      '<span class="dinoTag'+(label.length>7?' long':'')+'">'+icon('audio')+'<b lang="'+mode+'">'+clue+'</b></span>'+
      DinoArt.runner(species.id)+'<i class="soundWaves"></i><i class="dust"></i></button>';
  drawCards(dinoCards,pack,true,answerDino);
  run.card=dinoCards.children[pack.indexOf(word)];
  run.runner=$('#runner');
  run.runner.onclick=()=>{
    run.deferRoar();
    speak(word,true);
  };
  sayTip(instruction(),0);
  roar(species,run.runner);
}
function hintDino(){
  const {card,word}=game.run;
  card.classList.add('glow');
  game.run.deferRoar();
  speak(word);
  sayTip('找一找「'+word[state.mode]+'」');
}
function answerDino(word,button){
  const g=game, run=g?.run;
  if(!run || g.state!=='playing' || button.disabled) return;
  const result=run.answer(word);
  if(result==='retry'){
    play([330,275]);shake(button);
    if(g.age===0 || run.misses>=2) hintDino();
    else sayTip('再看看恐龙头顶的字卡吧！');
  }else if(result==='win'){
    const {species}=run;
    awardMedal(species.id);
    g.medals.push(species);
    saveProgress();
    checkCard(button);
    for(const card of dinoCards.children) card.disabled=true;
    speak(word);play([523,784,1047,1319],.1);
    dinoLane.innerHTML='<div class="medalPrize" role="status">'+medal(species)+'<strong>获得'+species.name+'勋章！</strong></div>';
    sayTip('答对啦！ '+word.zh+' · '+word.en,0);
  }
}
function clearDino(){
  board.classList.remove('dinoTime');
  lanes.inert=cards.inert=false;
  dinoLane.hidden=dinoCards.hidden=true;
  dinoLane.replaceChildren();dinoCards.replaceChildren();
}
function tickDino(run,dt){
  const event=run.advance(dt);
  if(event==='running') enterDino(run);
  if(run.active || event==='missed') run.runner.style.setProperty('--pos',run.progress.toFixed(5));
  if(event==='roar') roar(run.species,run.runner);
  if(event==='waiting'){
    run.runner.classList.add('waiting');
    hintDino();
    sayTip('恐龙在等你，慢慢找！',0);
  }
  if(event==='missed'){
    silence();
    run.runner.disabled=true;
    run.runner.classList.add('missed');
    for(const card of dinoCards.children) card.disabled=true;
    sayTip('恐龙跑走啦，下次再试！',0);
  }
  if(event==='done'){
    game.run=null;
    clearDino();
    sayTip(instruction(),0);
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
  if(game.age>0)harvest(t);
  game.done++;hud();
}
function breach(t){
  if(game.age===0){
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
function tickTargets(g,dt){
  for(const t of g.targets){
    if(t.hit){
      if(t.fly>0){
        t.fly-=dt;
        const p=1-Math.max(t.fly,0)/.34;
        t.projectile.style.setProperty('--p',p);
        t.projectile.style.setProperty('--lift',(-Math.sin(Math.PI*p)*.9)+'em');
        if(t.fly<=0)hit(t);
      }else if(t.burst>0 && (t.burst-=dt)<=0) t.foe.hidden=true;
    } else if(!g.run && g.frozen<=0 && !t.waited){
      const outcome=Garden.advance(t,g.plants[t.row],dt);
      position(t);
      if(outcome==='bounce'){
        t.lane.classList.add('bounced');
        play([392,659,988],.065,.05);sayTip('弹弹桃把对手弹回去啦！');
      }
      if(outcome==='breach')breach(t);
      if(g.state!=='playing') return;
    }
  }
}
function tick(time){
  const g=game;
  if(!g || g.state!=='playing') return;
  const elapsed=Math.max(0,(time-lastTime)/1000);lastTime=time;
  if(rest.play(elapsed*1000)) return;
  const dt=Math.min(.1,elapsed);
  const run=g.run;
  if(!run){g.elapsed+=elapsed;g.frozen-=dt;}
  if(g.feedback>0 && (g.feedback-=dt)<=0) tip.textContent=instruction();
  if(!run || run.phase==='ready') tickTargets(g,dt);
  if(g.state!=='playing') return;
  if(run) tickDino(run,dt);
  // The bonus celebration replaces the usual delay between cleared waves.
  if(!g.run && g.nextWave>0 && (run || (g.nextWave-=dt)<=0)) {
    if(!g.queue.length){finish(true);return;}
    deal();
  }
  frame=requestAnimationFrame(tick);
}
function celebrate(stars){
  if(!state.sound) return;
  const notes=[523,659,784].slice(0,stars);
  play(notes,.24,.075);
  // One bell per earned star, followed by a short, rising fanfare.
  const phrase=[784,988,1175,1568];
  const delay=stars*240;
  praiseTimer=setTimeout(()=>{
    play(phrase,.095,.047);
    play([392,494,587,784],.095,.032);
    praiseTimer=setTimeout(()=>speak({zh:'真棒！获得了'+['','一','两','三'][stars]+'颗星！'},false,'zh'),470);
  },delay);
}
function finish(won){
  if(game.state!=='playing') return;
  rest.play(0,true);
  game.state='finished';board.classList.add('paused');
  silence();
  if(won){
    game.reward=award(game);
    saveProgress();
    celebrate(game.reward.stars);
  }
  showResult();
}
// Rendering again after visiting the leaderboard must never grant another reward.
function showResult(){
  const {level,index,done,reward,hearts,errors}=game;
  const last=index===course().length-1;
  const full=reward && course().every((_,i)=>best(i)>0);
  const next=last?nextIndex():index+1;
  let summary;
  if(reward){
    const rank=ranking().indexOf(reward)+1;
    const praise=full?'全部通关啦！':reward.stars===3?'太棒了，全对！':'守住果园啦！';
    const badge=(text,on)=>'<span class="'+(on?'lit':'')+'">'+icon('star')+text+'</span>';
    summary='<div class="awardSky">'+starRow(reward.stars)+'</div>'+
      header(praise+'获得 '+reward.stars+' 颗星')+
      '<div class="bonuses">'+badge('通关',true)+badge(hearts===3?'爱心全满':'剩 '+hearts+' 颗心',hearts===3)+
      badge(errors?'点错 '+errors+' 次':'零失误',errors===0)+'</div>'+
      '<p class="resultStats">'+players[state.player]+'累计 '+state.totals[state.player]+' 颗星 · 本关 '+duration(reward)+'</p>'+
      '<button id="seeRanks">'+icon('cup')+(rank?'本机第 '+rank+' 名 · ':'')+'查看排行榜</button>'+
      (canSave?'':'<p class="subhead">浏览器未能保存，成绩仅本次有效。</p>')+
      '<details class="review"><summary>复习本关的 '+done+' 个字词</summary>'+wordButtons(level.words)+'</details>';
  }else{
    summary=art('cat')+header('再来挑战吧！')+
      '<p class="subhead">已击退 '+done+' 只小僵尸，先练练这些字词吧！</p>'+wordButtons(level.words);
  }
  if(game.medals.length){
    summary+='<button id="roundMedals" aria-haspopup="dialog">本关获得'+
      game.medals.map(d=>'<span>'+medal(d)+d.name+'</span>').join('')+'<b class="handHint" aria-hidden="true">'+icon('hand')+'</b></button>';
  }
  openPanel('result',summary+
    '<div class="buttons">'+action('backMenu','回首页')+action('again','再玩一次',!reward || (full && last))+
    (reward && !(full && last)?action('continue',last?'挑战第 '+(next+1)+' 关':'下一关',true):'')+'</div>');
  wireWords(level.words);
  if(game.medals.length) $('#roundMedals').onclick=showMedals;
  if(reward) $('#seeRanks').onclick=()=>{silence();stopNotes();click();showRanking();};
  $('#backMenu').onclick=()=>{home();click();};
  $('#again').onclick=()=>start(index);
  if($('#continue')) $('#continue').onclick=()=>start(next);
}
syncMenu();
const rest=createRestScreen({
  soundEnabled:()=>state.sound,
  onLock(){
    silence();stopNotes();
    $('#toast').hidden=true;
    if(game?.state!=='playing') return;
    game.state='resting';
    cancelAnimationFrame(frame);
    board.classList.add('paused');
  },
  onRelease(manual){
    if(game?.state!=='resting') return;
    // Nobody may be at the screen when the timer expires.
    if(manual && !document.hidden) resume();
    else showPause();
  }
});
})();
