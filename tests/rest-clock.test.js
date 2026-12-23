'use strict';

const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const source=fs.readFileSync(path.join(__dirname,'../dist/rest-clock.js'),'utf8');
const context=vm.createContext({sample:0});
const RestClock=vm.runInContext(source+'\nMath.random=()=>sample; RestClock',context);
const create=raw=>RestClock.create(raw,6);
const reload=clock=>create(JSON.parse(JSON.stringify(clock.state)));
const now=1700000000000, play=1200000, rest=180000;
const empty={activeMs:0,until:0,poem:0,code:''};

test('只累计实际游戏时长，跨关与重载后累计满 20 分钟才开始休息',()=>{
  const first=create();
  assert.equal(first.add(600000,now),false);
  const next=reload(first);
  const later=now+3600000;
  assert.equal(next.add(599999.5,later),false);
  assert.equal(next.remaining(later),0);
  assert.equal(next.add(.5,later),true);
  assert.equal(next.remaining(later),rest);
  assert.equal(next.state.activeMs,play);
  assert.equal(next.add(2000,later+2000),false);
  assert.equal(next.remaining(later+2000),rest-2000);
});

test('锁中重载保留同一首诗和口令，按截止时间自动重置，不把休息算成下一轮',()=>{
  context.sample=.99999;
  const clock=create();
  assert.equal(clock.add(play+500,now),true);
  assert.equal(clock.state.poem,5);
  assert.equal(clock.state.code,'9999');
  context.sample=0;
  const restored=reload(clock);
  assert.deepEqual(restored.state,clock.state);
  assert.equal(restored.remaining(now+rest-1),1);
  assert.equal(restored.remaining(now+rest),0);
  assert.deepEqual({...restored.state},empty);
  assert.equal(clock.add(rest,now+rest+1),false);
  assert.deepEqual({...clock.state},empty);
  assert.equal(clock.add(play,now+rest+play),true);
  assert.equal(clock.state.poem,0);
  assert.equal(clock.state.code,'0000');
});

test('大写数字逐位展示，含前导零的口令必须输入四位数字，只有本轮有效',()=>{
  assert.equal(RestClock.display('0123456789'),'零壹贰叁肆伍陆柒捌玖');
  context.sample=.01234;
  const clock=create();
  assert.equal(clock.unlock(''),false);
  clock.add(play,now);
  assert.equal(RestClock.display(clock.state.code),'零壹贰叁');
  for(const wrong of ['123','0124','０１２３','零壹贰叁','0123 ',123,['0123'],null]){
    assert.equal(clock.unlock(wrong),false);
    assert.equal(clock.remaining(now+1000),rest-1000);
  }
  assert.equal(clock.unlock('0123'),true);
  assert.deepEqual({...clock.state},empty);
  assert.equal(clock.unlock('0123'),false);
  assert.equal(clock.add(play-1,now+play),false);
});

test('非法时长不计入游戏，损坏的诗序号和口令不会取消或无限延长休息',()=>{
  for(const invalid of [-1,'1000',null,Infinity,NaN]){
    const clock=create({activeMs:invalid,until:invalid});
    assert.equal(clock.add(invalid,now),false);
    assert.deepEqual({...clock.state},empty);
  }
  const clock=create({until:now+rest*10,poem:7,code:1234});
  assert.equal(clock.remaining(now),rest);
  assert.ok(clock.state.poem>=0 && clock.state.poem<6);
  assert.match(clock.state.code,/^[0-9]{4}$/);
  assert.equal(clock.remaining(now+rest),0);
});
