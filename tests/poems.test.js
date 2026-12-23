'use strict';

const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

const dist=path.join(__dirname,'../dist');
const poems=vm.runInNewContext(fs.readFileSync(path.join(dist,'poems.js'),'utf8')+'\nrestPoems');

test('休息诗歌有不同的曲目，每首四句都能对应到本地音频',()=>{
  assert.ok(poems.length>=10);
  assert.equal(new Set(poems.map(p=>p.id)).size,poems.length);
  assert.equal(new Set(poems.map(p=>p.title)).size,poems.length);
  for(const {id,title,author,lines} of poems){
    assert.ok(title && author);
    assert.equal(lines.length,4,title);
    for(const line of lines) assert.match(line,/^\p{Script=Han}{5}[，。？！]$/u,title);
    const file=path.join(dist,'audio',id+'.mp3');
    const data=fs.readFileSync(file);
    assert.ok(data.length>0 && (data.toString('ascii',0,3)==='ID3' ||
      (data[0]===0xff && (data[1]&0xe0)===0xe0)),title+' 缺少 MP3 音频');
  }
});
