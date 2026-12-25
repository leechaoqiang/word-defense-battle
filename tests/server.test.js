'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const {startServer} = require('../server');

function request(port, pathname, method = 'GET') {
  return new Promise((resolve, reject) => {
    const request = http.request({host: '127.0.0.1', port, path: pathname, method}, response => {
      const chunks = [];
      response.on('data', chunk => chunks.push(chunk));
      response.on('end', () => resolve({
        statusCode: response.statusCode,
        headers: response.headers,
        body: Buffer.concat(chunks)
      }));
    });
    request.on('error', reject);
    request.end();
  });
}

test('本地 Web 服务提供游戏入口、脚本和音频，并拒绝越界路径', async t => {
  const {server, port} = await startServer({port: 0});
  t.after(() => new Promise(resolve => server.close(resolve)));

  const index = await request(port, '/');
  assert.equal(index.statusCode, 200);
  assert.match(index.headers['content-type'], /^text\/html/);
  assert.match(index.body.toString(), /字词保卫战/);

  const script = await request(port, '/game.js');
  assert.equal(script.statusCode, 200);
  assert.match(script.headers['content-type'], /^text\/javascript/);
  assert.match(script.body.toString(), /GardenProgress/);

  const audio = await request(port, '/audio/chun-xiao.mp3');
  assert.equal(audio.statusCode, 200);
  assert.equal(audio.headers['content-type'], 'audio/mpeg');
  assert.ok(audio.body.length > 0);

  const missing = await request(port, '/missing-file.js');
  assert.equal(missing.statusCode, 404);
  const traversal = await request(port, '/%2e%2e%2fREADME.md');
  assert.equal(traversal.statusCode, 403);
});

test('本地 Web 服务支持 HEAD 并限制写请求', async t => {
  const {server, port} = await startServer({port: 0});
  t.after(() => new Promise(resolve => server.close(resolve)));

  const head = await request(port, '/index.html', 'HEAD');
  assert.equal(head.statusCode, 200);
  assert.ok(Number(head.headers['content-length']) > 0);
  assert.equal(head.body.length, 0);

  const post = await request(port, '/', 'POST');
  assert.equal(post.statusCode, 405);
  assert.equal(post.headers.allow, 'GET, HEAD');
});
