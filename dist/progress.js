'use strict';
// A track is one age group or one semester. Store only the best five runs
// per subject/track: a lower run cannot enter the overall top five either.
const GardenProgress = (() => {
  const players = ['小橘猫','小白兔','小熊猫','小松鼠','小老虎','小海豚'];
  const dinosaurs = [
    {id:'rex',name:'霸王龙'}, {id:'spino',name:'棘龙'}, {id:'raptor',name:'迅猛龙'},
    {id:'trike',name:'三角龙'}, {id:'pachy',name:'肿头龙'}
  ];
  const compare = (a,b) => b.stars-a.stars || a.tenths-b.tenths;
  const valid = (n,max) => Number.isInteger(n) && n>=0 && n<max;
  const key = (player,mode,track,index) => [player,mode,track,index].join('-');
  function create(raw, tracks){
    const data = raw || {};
    const state = {
      mode: data.mode==='en'?'en':'zh',
      track: valid(data.track,tracks.length) ? data.track : valid(data.age,3) ? data.age : 3,
      player: valid(data.player,players.length) ? data.player : 0,
      sound: data.sound!==false, records:{}, totals:players.map(()=>0), scores:[],
      medals: players.map((_,p)=>Object.fromEntries(dinosaurs.map(({id})=>{
        const count=data.medals?.[p]?.[id];
        return [id,Number.isSafeInteger(count) && count>=0 ? count : 0];
      })))
    };
    // Old saves have no player prefix. Credit their best stars to the first player once.
    for(const [id,stars] of Object.entries(data.records || {})){
      const match = /^(?:(\d+)-)?(zh|en)-(\d+)-(\d+)$/.exec(id);
      if(!match || ![1,2,3].includes(stars)) continue;
      const [,p='0',mode,t,i]=match;
      if(valid(+p,players.length) && tracks[+t]?.[mode][+i]){
        state.records[key(+p,mode,+t,+i)]=stars;
        state.totals[+p]+=stars;
      }
    }
    state.totals.forEach((minimum,p)=>{
      const saved=data.totals?.[p];
      if(Number.isSafeInteger(saved) && saved>=minimum) state.totals[p]=saved;
    });
    function best(index,track=state.track){
      return state.records[key(state.player,state.mode,track,index)] || 0;
    }
    function insert(entry){
      state.scores.push(entry);
      state.scores.sort(compare);
      let count=0;
      state.scores=state.scores.filter(r=>r.track!==entry.track || r.mode!==entry.mode || ++count<=5);
    }
    if(Array.isArray(data.scores)){
      for(const run of data.scores){
        if(!run) continue;
        const {mode,track,player,index,stars,tenths}=run;
        if(!valid(player,players.length) || !valid(track,tracks.length) ||
           !['zh','en'].includes(mode) || !valid(index,tracks[track][mode].length) ||
           ![1,2,3].includes(stars) || !valid(tenths,Number.MAX_SAFE_INTEGER)) continue;
        insert({mode,track,player,index,stars,tenths});
      }
    }
    function ranking(currentOnly=false){
      return state.scores.filter(r=>!currentOnly || (r.track===state.track && r.mode===state.mode)).slice(0,5);
    }
    function award({index,errors,hearts,elapsed}){
      const {player,mode,track}=state;
      const stars=1+Number(hearts===3)+Number(errors===0);
      state.records[key(player,mode,track,index)]=Math.max(best(index),stars);
      state.totals[player]+=stars;
      const entry={index,track,player,mode,stars,tenths:Math.round(elapsed*10)};
      insert(entry);
      return entry;
    }
    function awardMedal(id){
      if(!dinosaurs.some(d=>d.id===id)) return 0;
      const collection=state.medals[state.player];
      if(collection[id]<Number.MAX_SAFE_INTEGER) collection[id]++;
      return collection[id];
    }
    return {state,best,ranking,award,awardMedal};
  }
  return {create,players,dinosaurs};
})();
