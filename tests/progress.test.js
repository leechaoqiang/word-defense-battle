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
const {tracks, GardenProgress} = vm.runInContext('({tracks: lessons.tracks, GardenProgress})', context);
const create = (raw = null) => GardenProgress.create(raw, tracks);
const reload = progress => create(JSON.parse(JSON.stringify(progress.state)));
const win = {index: 0, errors: 0, hearts: 3, elapsed: 12.38};

test('新玩家从上海一年级上册开始，每次通关累计奖励，每关保留最高星', () => {
  const p = create();
  assert.equal(p.state.track, 3);
  assert.equal(p.state.player, 0);
  assert.equal(p.best(0), 0);
  assert.equal(p.ranking().length, 0);
  for (const [hearts, errors, stars] of [[2, 1, 1], [3, 0, 3], [2, 0, 2], [3, 1, 2]]) {
    const entry = p.award({...win, hearts, errors});
    assert.equal(entry.stars, stars);
    assert.equal(entry.tenths, 124);
  }
  assert.equal(p.best(0), 3);
  assert.deepEqual([...p.state.totals], [8, 0, 0, 0, 0, 0]);
  assert.equal(reload(p).state.totals[0], 8);
  assert.equal(p.ranking().length, 4);
});

test('旧版最佳星数转给第一位玩家，重复载入不会再次累计或虚构排名', () => {
  const p = create({
    age: 1, mode: 'en', sound: false,
    records: {'en-1-0': 2, 'zh-0-5': 3}
  });
  assert.equal(p.state.sound, false);
  assert.equal(p.state.mode, 'en');
  assert.equal(p.state.track, 1);
  assert.equal(p.best(0), 2);
  Object.assign(p.state, {mode: 'zh', track: 0});
  assert.equal(p.best(5), 3);
  const saved = reload(p);
  assert.deepEqual([...saved.state.totals], [5, 0, 0, 0, 0, 0]);
  assert.equal(saved.ranking().length, 0);
});

test('旧存档从零枚勋章开始，同一玩家跨课程和学科收集，切换玩家独立保存', () => {
  const p = create({records: {'zh-3-0': 3}});
  const empty = {rex: 0, spino: 0, raptor: 0, trike: 0, pachy: 0};
  for (const collection of p.state.medals) assert.deepEqual({...collection}, empty);
  for (const {id} of GardenProgress.dinosaurs) assert.equal(p.awardMedal(id), 1);
  Object.assign(p.state, {mode: 'en', track: 12});
  assert.equal(p.awardMedal('rex'), 2);
  p.state.player = 5;
  assert.equal(p.awardMedal('rex'), 1);
  const saved = reload(p);
  assert.deepEqual({...saved.state.medals[0]}, {rex: 2, spino: 1, raptor: 1, trike: 1, pachy: 1});
  assert.deepEqual({...saved.state.medals[5]}, {...empty, rex: 1});
  assert.equal(saved.awardMedal('rex'), 2);
  assert.deepEqual([...saved.state.totals], [3, 0, 0, 0, 0, 0]);
  assert.equal(saved.ranking().length, 0);
});

test('无效恐龙、损坏的勋章计数不会发奖或覆盖有效收藏', () => {
  const p = create({medals: [
    {rex: 4, spino: -2, raptor: 0.8, trike: '2', pachy: Number.MAX_SAFE_INTEGER + 1, other: 1},
    null
  ]});
  for (const id of ['other', '__proto__', 'constructor', ['rex'], null]) assert.equal(p.awardMedal(id), 0);
  assert.deepEqual({...p.state.medals[0]}, {rex: 4, spino: 0, raptor: 0, trike: 0, pachy: 0});
  assert.equal(p.state.medals[1].rex, 0);
});

test('只有一年级的旧存档升级后，玩家、学期、累计星数及两册排名保留', () => {
  const p = reload(create({
    mode: 'en', track: 4, player: 2, sound: false,
    records: {'2-en-3-9': 3, '2-en-4-9': 2, '0-zh-3-0': 1},
    totals: [1, 0, 8, 0, 0, 0],
    scores: [
      {mode: 'en', track: 3, player: 2, index: 9, stars: 3, tenths: 185},
      {mode: 'en', track: 4, player: 2, index: 9, stars: 2, tenths: 160}
    ]
  }));
  assert.equal(tracks[p.state.track].title, '上海一年级下册');
  assert.equal(p.state.player, 2);
  assert.equal(p.best(9), 2);
  assert.equal(p.best(9, 3), 3);
  assert.equal(p.best(9, 5), 0);
  assert.deepEqual([...p.state.totals], [1, 0, 8, 0, 0, 0]);
  assert.deepEqual(Array.from(p.ranking(), r => r.track), [3, 4]);
  assert.deepEqual(Array.from(p.ranking(true), r => r.tenths), [160]);
  p.state.track = 3;
  assert.deepEqual(Array.from(p.ranking(true), r => r.tenths), [185]);
});

test('三、四年级同名同关号分别记录，五年级下册最后一关可保存并参与总榜', () => {
  const p = create();
  p.state.mode = 'en';
  for (const track of [8, 10]) {
    assert.equal(tracks[track].en[1].name, '摸一摸');
    p.state.track = track;
    assert.equal(p.best(1), 0);
    p.award({...win, index: 1, hearts: 2, errors: track === 8 ? 1 : 0});
  }
  p.state.track = 12;
  p.award({...win, index: 11});
  const saved = reload(p);
  assert.equal(saved.state.track, 12);
  assert.equal(saved.best(11), 3);
  assert.equal(saved.best(1), 0);
  assert.equal(saved.best(1, 8), 1);
  assert.equal(saved.best(1, 10), 2);
  assert.deepEqual(Array.from(saved.ranking(), r => r.track), [12, 10, 8]);
  for (const [track, stars] of [[8, 1], [10, 2], [12, 3]]) {
    saved.state.track = track;
    assert.deepEqual(Array.from(saved.ranking(true), r => r.stars), [stars]);
  }
});

test('残缺的本地存档不会带入无效关卡、星数或玩家', () => {
  const p = create({
    mode: 'missing', track: 999, player: -1, totals: [-3],
    records: {'zh-3-0': 4, 'en-3-12': 3, 'zh-3-1': 2},
    scores: [null, {}, {track: 3, mode: 'zh', index: 0, player: 9, stars: 3, tenths: 50}]
  });
  assert.equal(p.state.player, 0);
  assert.equal(p.state.totals[0], 2);
  assert.equal(p.best(0), 0);
  assert.equal(p.best(1), 2);
  assert.equal(p.ranking().length, 0);
});

test('学科、上下册、玩家和关卡进度独立，存档往返保留设置和成绩', () => {
  const p = create();
  Object.assign(p.state, {mode: 'en', track: 4, player: 5, sound: false});
  const entry = p.award({...win, index: 9});
  assert.deepEqual({...entry}, {mode: 'en', track: 4, player: 5, index: 9, stars: 3, tenths: 124});
  p.award(win);
  const saved = reload(p);
  const {state} = saved;
  assert.deepEqual([state.mode, state.track, state.player, state.sound], ['en', 4, 5, false]);
  assert.equal(saved.best(9), 3);
  assert.equal(saved.best(1), 0);
  assert.deepEqual([...state.totals], [0, 0, 0, 0, 0, 6]);
  assert.deepEqual({...saved.ranking()[0]}, {...entry});
  for (const [mode, track, player] of [['zh', 4, 5], ['en', 3, 5], ['en', 4, 0]]) {
    Object.assign(state, {mode, track, player});
    assert.equal(saved.best(0), 0);
  }
});

test('Top 5 先比星数，再比用时，完全相同的成绩保留先后顺序', () => {
  const p = create();
  for (const [index, elapsed, errors] of [
    [0, 8, 1], [1, 30, 0], [2, 15, 0], [3, 12, 0], [4, 15, 0], [5, 7, 1], [6, 7, 1]
  ]) p.award({...win, index, elapsed, errors});
  for (const board of [p.ranking(), p.ranking(true), reload(p).ranking()]) {
    assert.deepEqual(Array.from(board, row => row.index), [3, 2, 4, 1, 5]);
  }
});

test('总榜满五条后，分榜仍保留当前学科、课程下所有玩家的最佳成绩', () => {
  const p = create();
  Object.assign(p.state, {mode: 'zh', track: 3});
  for (let player = 0; player < 6; player++) {
    p.state.player = player;
    p.award({...win, elapsed: 30 - player});
  }
  p.state.track = 4;
  p.award({...win, elapsed: 3});
  Object.assign(p.state, {mode: 'en', track: 3});
  for (let index = 0; index < 4; index++) p.award({...win, index, elapsed: 4 + index});
  const saved = reload(p);
  saved.state.mode = 'zh';
  assert.deepEqual(Array.from(saved.ranking(), row => row.tenths), [30, 40, 50, 60, 70]);
  assert.deepEqual(Array.from(saved.ranking(true), row => row.player), [5, 4, 3, 2, 1]);
});
