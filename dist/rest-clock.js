'use strict';

const RestClock=(()=>{
  const PLAY_MS=20*60*1000, REST_MS=3*60*1000;
  const display=code=>code.replace(/[0-9]/g,digit=>'零壹贰叁肆伍陆柒捌玖'[digit]);
  const randomCode=()=>String(Math.floor(Math.random()*10000)).padStart(4,'0');

  function create(raw,poemCount){
    const count=Number.isSafeInteger(poemCount) && poemCount>0 ? poemCount : 1;
    const pickPoem=()=>Math.floor(Math.random()*count);
    const state={activeMs:0,until:0,poem:0,code:''};
    if(Number.isSafeInteger(raw?.until) && raw.until>0){
      state.activeMs=PLAY_MS;
      state.until=raw.until;
      state.poem=Number.isInteger(raw.poem) && raw.poem>=0 && raw.poem<count ? raw.poem : pickPoem();
      state.code=typeof raw.code==='string' && /^[0-9]{4}$/.test(raw.code) ? raw.code : randomCode();
    }else if(Number.isFinite(raw?.activeMs) && raw.activeMs>=0 && raw.activeMs<=PLAY_MS){
      state.activeMs=raw.activeMs;
    }
    function reset(){
      state.activeMs=0;
      state.until=0;
      state.poem=0;
      state.code='';
    }
    // Play uses active intervals. Rest uses wall time, including background tabs.
    function remaining(now){
      if(!state.until) return 0;
      if(state.until<=now) reset();
      else if(state.until>now+REST_MS) state.until=now+REST_MS;
      return Math.max(0,state.until-now);
    }
    function add(ms,now){
      if(state.until){
        remaining(now);
        return false;
      }
      if(!Number.isFinite(ms) || ms<=0) return false;
      state.activeMs=Math.min(PLAY_MS,state.activeMs+ms);
      if(state.activeMs<PLAY_MS) return false;
      state.until=now+REST_MS;
      state.poem=pickPoem();
      state.code=randomCode();
      return true;
    }
    function unlock(value){
      if(!state.until || value!==state.code) return false;
      reset();
      return true;
    }
    return {state,add,remaining,unlock};
  }
  return {create,display,PLAY_MS,REST_MS};
})();
