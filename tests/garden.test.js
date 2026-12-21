'use strict';

const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const Garden=vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../dist/garden.js'),'utf8')+'\nGarden');

test('每关 8 题，首波暖身，最后一波占满所有路线',()=>{
  for(const lanes of [1,2,3]){
    let remaining=8;
    const counts=[];
    while(remaining){
      const n=Garden.waveSize(remaining,lanes);
      assert.ok(n>=1 && n<=lanes && n<=remaining);
      counts.push(n);
      remaining-=n;
    }
    assert.equal(counts.length,Math.ceil(8/lanes));
    assert.equal(counts.at(-1),lanes);
  }
});

test('种植和换种分别扣费，阳光不足、错误路线或重复种植不扣费',()=>{
  const g={sun:2,plants:['','','']};
  assert.equal(Garden.plant(g,0,'lamp'),false);
  assert.equal(Garden.plant(g,-1,'ice'),false);
  assert.equal(Garden.plant(g,3,'ice'),false);
  assert.equal(Garden.plant(g,0,'ice'),true);
  assert.equal(g.sun,0);
  assert.equal(Garden.plant(g,1,'peach'),false);
  for(let n=1;n<=3;n++)g.sun+=Garden.harvest(n);
  assert.equal(g.sun,4);
  assert.equal(Garden.plant(g,0,'ice'),false);
  assert.equal(Garden.plant(g,0,'lamp'),true);
  assert.deepEqual(g.plants,['lamp','','']);
  assert.equal(g.sun,0);
});

test('冰铃花只影响所在路线，对手的前进距离减半',()=>{
  const t={speed:1,progress:1},other={...t};
  Garden.advance(t,'ice',.5);
  Garden.advance(other,'lamp',.5);
  assert.equal(t.progress,.75);
  assert.equal(other.progress,.5);
});

test('弹弹桃对同一波只生效一次，下一波重新触发',()=>{
  for(let wave=0;wave<2;wave++){
    const target={speed:1,progress:.6};
    assert.equal(Garden.advance(target,'peach',.1),'move');
    assert.equal(Garden.advance(target,'peach',.1),'bounce');
    assert.equal(target.progress,1);
    assert.equal(Garden.advance(target,'peach',.6),'move');
    assert.equal(Garden.advance(target,'peach',.5),'breach');
  }
});

test('遇到同音字或重复译义时不出歧义题',()=>{
  assert.equal(Garden.challenge([{py:'míng'},{py:'Míng'}],'zh'),'zh');
  assert.equal(Garden.challenge([{zh:'开始'},{zh:'开始'}],'en'),'en');
});
