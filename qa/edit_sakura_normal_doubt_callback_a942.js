// W2 質的改善：桜編 NORMAL ルートに doubt の型区別回収分岐 a942 を与える
// 診断（2026-12-12 21:46 ラン）：前ラン候補「NORMAL 側の型区別を他作品へ」。
// 桜編の判定 a207 は trust>=2 で GOOD。trust は a197 の二択で 3／1 の
// どちらかしか取らないため、NORMAL 側（trust==1）には判定フラグ自体の
// 型の区別がない。代わりに冒頭の選択 a49「今の嘘、どういうことか聞く
// （doubt:1）／今は聞かず、様子を見る（doubt:0）」が NORMAL 到達の
// 経路を二分する。doubt=1 は最初から嘘へ踏み込んだのに最後は開けずに
// 渡した「踏み込んだ型」、doubt=0 は最初から聞かずに見守り続け、
// さくらも言えないまま渡した「見守り型」である。既存の doubt 回収
// a856 は判定前の共通ルートで「だから今、こうして話せてるの」と
// 前向きに回収するため、NORMAL 側では場面を分ける。藤堂との会話後の
// 地の文 a289 の直後・さくらの「来年も桜、撮ろうね」a290 の直前に
// branch a942（doubt>=1）を挿入し、踏み込んだ型には「あの時、嘘を
// 聞いてくれた。向き合ってくれたのに、最後は、渡しちゃったね。
// それでも、ありがとう。」、見守り型には「あの時、聞かずに待って
// くれた。ずっと隣で、見守ってくれたのに、私、言えなかった。
// ……ごめんね、悠太。」とさくら自身の言葉で型を回収して a290 へ
// 合流する。判定直前の trust 回収 a931 とは場面を分けた。
// 両分岐とも NORMAL ルートで到達可能（doubt は a197 の選択と独立）。
// trust の判定条件・既存セーブ互換は不変。台詞ノードは9字以内
// （検証付き）。全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_sakura_normal_doubt_callback_a942.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'sakura');

const THEN = [
  ['a943', 'さくら', 'あの時、嘘を', 'a944'],
  ['a944', 'さくら', '聞いてくれた。', 'a945'],
  ['a945', 'さくら', '向き合って', 'a946'],
  ['a946', 'さくら', 'くれたのに、', 'a947'],
  ['a947', 'さくら', '最後は、', 'a948'],
  ['a948', 'さくら', '渡しちゃったね。', 'a949'],
  ['a949', 'さくら', 'それでも、', 'a950'],
  ['a950', 'さくら', 'ありがとう。', 'a290'],
];
const ELSE = [
  ['a951', 'さくら', 'あの時、聞かずに', 'a952'],
  ['a952', 'さくら', '待ってくれた。', 'a953'],
  ['a953', 'さくら', 'ずっと隣で、', 'a954'],
  ['a954', 'さくら', '見守って', 'a955'],
  ['a955', 'さくら', 'くれたのに、', 'a956'],
  ['a956', 'さくら', '私、言えなかった。', 'a957'],
  ['a957', 'さくら', '……ごめんね、', 'a958'],
  ['a958', 'さくら', '悠太。', 'a290'],
];

const gate = g.scenes.find(x => x.id === 'a207');
if (!gate || !gate.branch || gate.branch.flag !== 'trust' || gate.branch.min !== 2 ||
    gate.branch.then !== 'a208' || gate.branch.else !== 'a277') {
  throw new Error(`a207 branch mismatch: ${JSON.stringify(gate)}`);
}
const anchor = g.scenes.find(x => x.id === 'a289');
if (!anchor || anchor.jump !== undefined) throw new Error(`a289 mismatch: ${JSON.stringify(anchor)}`);
const idx289 = g.scenes.findIndex(x => x.id === 'a289');
if (!g.scenes[idx289 + 1] || g.scenes[idx289 + 1].id !== 'a290') {
  throw new Error(`a289 next mismatch: ${g.scenes[idx289 + 1] && g.scenes[idx289 + 1].id}`);
}
const farewell = g.scenes.find(x => x.id === 'a290');
if (!farewell || farewell.name !== 'さくら') throw new Error(`a290 mismatch: ${JSON.stringify(farewell)}`);
// doubt の型前提を検証（a49 は両選択とも doubt を明示代入、a197 と独立）
const a49 = g.scenes.find(x => x.id === 'a49');
if (!a49 || a49.choice[0].set.doubt !== 1 || a49.choice[1].set.doubt !== 0) {
  throw new Error(`a49 set mismatch: ${JSON.stringify(a49 && a49.choice)}`);
}
const a197 = g.scenes.find(x => x.id === 'a197');
if (!a197 || a197.choice[0].set.trust !== 3 || a197.choice[1].set.trust !== 1 ||
    a197.choice[0].set.doubt !== undefined || a197.choice[1].set.doubt !== undefined) {
  throw new Error(`a197 set mismatch: ${JSON.stringify(a197 && a197.choice)}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'a942')) throw new Error('id collision: a942');

anchor.jump = 'a942';
g.scenes.push({ id: 'a942', branch: { flag: 'doubt', min: 1, then: 'a943', else: 'a951' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: a289 -> a942(branch doubt>=1) -> a943..a950 / a951..a958 -> a290 (17 new nodes)');
