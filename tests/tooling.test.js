'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const packageData = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const mainSource = fs.readFileSync(path.join(root, 'electron', 'main.js'), 'utf8');
const indexSource = fs.readFileSync(path.join(root, 'dist', 'index.html'), 'utf8');
const gameSource = fs.readFileSync(path.join(root, 'dist', 'game.js'), 'utf8');
const gameCss = fs.readFileSync(path.join(root, 'dist', 'game.css'), 'utf8');
const cursorSource = fs.readFileSync(path.join(root, 'dist', 'art', 'cursor-hand.svg'), 'utf8');

test('Electron 入口使用安全的本地 dist 页面和窗口隔离', () => {
  assert.equal(packageData.main, 'electron/main.js');
  assert.match(mainSource, /loadFile\(path\.join\(__dirname, '\.\.', 'dist', 'index\.html'\)\)/);
  assert.match(mainSource, /nodeIntegration:\s*false/);
  assert.match(mainSource, /contextIsolation:\s*true/);
  assert.match(mainSource, /sandbox:\s*true/);
});

test('打包配置包含桌面资源和 macOS/Windows 安装器', () => {
  const build = packageData.build;
  assert.equal(build.appId, 'com.worddefensebattle.game');
  assert.ok(build.files.includes('dist/**/*'));
  assert.ok(build.files.includes('electron/**/*'));
  assert.equal(build.directories.output, 'release');
  assert.equal(build.mac.target[0].target, 'dmg');
  assert.deepEqual(build.mac.target[0].arch, ['x64', 'arm64']);
  assert.equal(build.win.target[0].target, 'nsis');
  assert.deepEqual(build.win.target[0].arch, ['x64']);
  for (const script of ['web', 'electron', 'dist', 'dist:mac', 'dist:win', 'test']) {
    assert.equal(typeof packageData.scripts[script], 'string', `缺少 npm run ${script}`);
  }
});

test('打包配置使用项目图标资源', () => {
  assert.equal(buildIconPath('mac'), 'assets/icons/app.icns');
  assert.equal(buildIconPath('win'), 'assets/icons/app.ico');
  for (const icon of [buildIconPath('mac'), buildIconPath('win')]) {
    assert.ok(fs.statSync(path.join(root, icon)).size > 0, icon);
  }
  assert.ok(fs.statSync(path.join(root, 'assets/icons/icon-source.png')).size > 0);
});

test('可操作箭头使用 1 厘米金色手指提示', () => {
  assert.match(indexSource, /<symbol id="hand"/);
  assert.match(indexSource, /id="coursePicker"[\s\S]*class="handHint"/);
  assert.match(gameSource, /class="handHint"/);
  assert.match(gameCss, /\.handHint\{[^}]*width:1cm;height:1cm/);
});

test('鼠标悬停使用卡通金手指光标', () => {
  assert.match(cursorSource, /<linearGradient id="gold"/);
  assert.match(gameCss, /body\{[^}]*cursor:url\("\.\/art\/cursor-hand\.svg"\)/);
  assert.match(gameCss, /button\{[^}]*cursor:url\("\.\/art\/cursor-hand\.svg"\)/);
  assert.match(gameCss, /input,textarea\{cursor:text\}/);
});

function buildIconPath(platform) {
  return packageData.build[platform].icon;
}
