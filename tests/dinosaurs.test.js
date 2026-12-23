'use strict';

const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

const context=vm.createContext({sample:0});
for(const file of ['progress.js','dinosaurs.js']){
  vm.runInContext(fs.readFileSync(path.join(__dirname,'../dist',file),'utf8'),context,{filename:file});
}
const DinoRun=vm.runInContext('Math.random=()=>sample; DinoRun',context);
const words=[{zh:'猫',py:'māo',en:'cat'},{zh:'狗',py:'gǒu',en:'dog'},{zh:'鸟',py:'niǎo',en:'bird'}];

test('每连对 3 题触发一次，可抽到五种恐龙和本关的每个词',()=>{
  for(const streak of [0,1,2,4,5,7,8]) assert.equal(DinoRun.forStreak(streak,1,words),null);
  for(const streak of [3,6]){
    const names=new Set(), picked=new Set();
    for(const sample of [0,.25,.5,.75,.999]){
      context.sample=sample;
      const run=DinoRun.forStreak(streak,1,words);
      names.add(run.species.name);
      picked.add(run.word);
    }
    assert.deepEqual(names,new Set(['霸王龙','棘龙','迅猛龙','三角龙','肿头龙']));
    assert.deepEqual(picked,new Set(words));
  }
});

test('恐龙从右向左跑，途中多次咆哮，跑过防线后不能再领奖',()=>{
  for(const age of [1,2]){
    const run=DinoRun.forStreak(3,age,words);
    assert.equal(run.advance(1),'running');
    assert.equal(run.progress,1);
    let roars=0;
    for(let i=0;i<200;i++){
      const previous=run.progress;
      const event=run.advance(.1);
      assert.ok(run.progress<previous);
      if(event==='roar') roars++;
      if(event==='missed') break;
    }
    assert.ok(roars>=2);
    assert.equal(run.progress,0);
    assert.equal(run.answer(run.word),undefined);
    assert.equal(run.advance(2),'done');
    assert.equal(run.answer(run.word),undefined);
  }
});

test('登场前不能抢答，选错可以重试，选对只发一次获奖事件',()=>{
  const run=DinoRun.forStreak(6,1,words);
  assert.equal(run.answer(run.word),undefined);
  assert.equal(run.advance(1),'running');
  assert.equal(run.answer(words.find(w=>w!==run.word)),'retry');
  assert.equal(run.answer(run.word),'win');
  assert.equal(run.answer(run.word),undefined);
  assert.equal(run.advance(2),'done');
  assert.equal(run.answer(run.word),undefined);
});

test('启蒙模式的恐龙停在防线等待，仍可配对领奖',()=>{
  const run=DinoRun.forStreak(3,0,words);
  assert.equal(run.advance(1),'running');
  assert.equal(run.advance(20),'waiting');
  assert.equal(run.progress,0);
  assert.equal(run.advance(30),undefined);
  assert.equal(run.answer(run.word),'win');
});
