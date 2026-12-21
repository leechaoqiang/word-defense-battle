'use strict';
// A slot belongs to a lane for the whole round. Each new wave brings fresh enemies.
const Garden = (() => {
  const seeds=[
    {id:'ice', name:'冰铃花', cost:2, effect:'让这一路的对手慢一半'},
    {id:'peach', name:'弹弹桃', cost:2, effect:'每波把靠近的对手弹回去一次'},
    {id:'lamp', name:'萤灯果', cost:4, effect:'每波自动照亮这一路的答案'}
  ];
  function plant(g,row,id){
    const seed=seeds.find(s=>s.id===id);
    if(!seed || g.sun<seed.cost || !Number.isInteger(row) || row<0 ||
       row>=g.plants.length || g.plants[row]===id) return false;
    g.sun-=seed.cost;
    g.plants[row]=id;
    return true;
  }
  function harvest(streak){
    return streak%3===0 ? 2 : 1;
  }
  function advance(target,plant,dt){
    const distance=target.speed*dt*(plant==='ice'?0.5:1);
    target.progress=Math.max(0,target.progress-distance);
    if(plant==='peach' && !target.bounced && target.progress<=.48){
      target.bounced=true;
      target.progress=1;
      return 'bounce';
    }
    return target.progress===0?'breach':'move';
  }
  // Leave the last wave at full strength, so every planted lane can defend it.
  function waveSize(remaining,lanes){
    return remaining%lanes || Math.min(remaining,lanes);
  }
  function challenge(words,mode){
    const field=mode==='zh'?'py':'zh';
    // A pronunciation shared by two answers would turn the round into a guess.
    return new Set(words.map(w=>w[field].toLowerCase())).size===words.length ? field : mode;
  }
  return {seeds,plant,harvest,advance,waveSize,challenge};
})();
