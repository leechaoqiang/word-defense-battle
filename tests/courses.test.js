'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const read = file => fs.readFileSync(path.join(__dirname, '../dist', file), 'utf8');
const context = vm.createContext({});
for (const [, file] of read('index.html').matchAll(/<script defer src="\.\/(.+?)"><\/script>/g)) {
  if (file === 'game.js') break;
  vm.runInContext(read(file), context, {filename: file});
}
const {tracks, Garden} = vm.runInContext('({tracks: lessons.tracks, Garden})', context);

test('原有三个年龄段仍各有六关', () => {
  for (const track of tracks.slice(0, 3)) {
    assert.equal(track.zh.length, 6);
    assert.equal(track.en.length, 6);
  }
});

// Each semester has a known topic and example for each subject. Checking only
// the lengths would not catch an upper and lower volume swapped by mistake.
const semesters = [
  ['一年级上册', 10, ['初识汉字', '天', 'tiān'], ['问声好', 'morning', '早晨']],
  ['一年级下册', 10, ['月夜思乡', '故乡', 'gù xiāng'], ['交通安全', 'red light', '红灯']],
  ['二年级上册', 10, ['自然奥秘', '蝌蚪', 'kē dǒu'], ['运动会', 'ping-pong', '乒乓球']],
  ['二年级下册', 10, ['中华节俗', '龙舟', 'lóng zhōu'], ['种子发芽', 'seed', '种子']],
  ['三年级上册', 10, ['金色秋天', '霜叶', 'shuāng yè'], ['中国节日', 'mooncake', '月饼']],
  ['三年级下册', 12, ['科学发现', '花钟', 'huā zhōng'], ['四季户外', 'fly a kite', '放风筝']],
  ['四年级上册', 10, ['神话天地', '开天辟地', 'kāi tiān pì dì'], ['水乡之旅', 'bridge', '桥梁']],
  ['四年级下册', 12, ['科技之窗', '琥珀', 'hǔ pò'], ['丑小鸭', 'swan', '天鹅']],
  ['五年级上册', 10, ['说明事物', '太阳系', 'tài yáng xì'], ['发明工坊', 'compass', '指南针']],
  ['五年级下册', 12, ['思维火花', '自相矛盾', 'zì xiāng máo dùn'], ['巨人花园', 'giant', '巨人']]
];

test('保留一年级 288 题，二至五年级新增 1200 题', () => {
  assert.equal(tracks.length, 3 + semesters.length);
  const count = group => group.flatMap(t => [...t.zh, ...t.en]).flatMap(l => l.words).length;
  assert.equal(count(tracks.slice(3, 5)), 288);
  assert.equal(count(tracks.slice(5)), 1200);
});

for (const [i, [title, enCount, chinese, english]] of semesters.entries()) {
  test(title + '的学期、主题、词卡和挑战线索正确', () => {
    const track = tracks[i + 3];
    assert.equal(track.title, '上海' + title);
    assert.equal(track.grade, Math.floor(i / 2) + 1);
    assert.equal(track.term, i % 2);
    for (const [mode, clue, count, example] of [['zh', 'py', 8, chinese], ['en', 'zh', enCount, english]]) {
      const levels = track[mode];
      assert.equal(levels.length, count);
      assert.equal(new Set(levels.map(level => level.name.trim())).size, count);
      const [topic, answer, hint] = example;
      const sample = levels.find(level => level.name === topic);
      assert.ok(sample?.words.some(w => w[mode] === answer && w[clue] === hint), topic + ' · ' + answer);
      for (const {name, words} of levels) {
        assert.ok(name.trim());
        assert.equal(words.length, 8, name);
        for (const field of new Set(['zh', 'en', clue])) {
          const values = words.map(w => w[field].trim().toLowerCase());
          assert.equal(new Set(values).size, 8, name + ' 重复字段 ' + field);
        }
        assert.equal(Garden.challenge(words, mode), clue, name);
        for (const {zh, py, en} of words) {
          assert.match(zh, /^\p{Script=Han}+$/u);
          assert.match(en, /^[a-z]+(?:[ -][a-z]+)*$/i);
          const syllables = py.split(' ');
          assert.equal(syllables.length, zh.length, zh);
          for (const syllable of syllables) {
            assert.match(syllable, /^[a-züāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]+$/iu, zh);
          }
        }
      }
    }
  });
}
