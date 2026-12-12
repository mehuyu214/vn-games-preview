// W2 質的改善：セレナ編 NORMAL ルートに love の型区別回収分岐 e1020 を与える
// 診断（2026-12-12 19:46 ラン）：前ラン候補「NORMAL ルート側の型の区別」。
// セレナ編の love は代入仕様で、判定 e235 は love>=4 で GOOD。GOOD 側は
// 前ランで love>=5（言葉で示した型）と love==4（本音のみの型）を e1006 で
// 区別した一方、NORMAL 側（love<4）は型の区別がなかった。NORMAL 到達は
// (a) love 1-3＝序盤で肯定したが truth（e173）以降で止まった「近接型」と
// (b) love 未設定（0扱い）＝一度も肯定しなかった「ゼロ型」に分かれる。
// promise 回収 e999-e1005（悠太の自責）は両型共通のまま、直後のセレナの
// 別れの場面（e276「先生の授業、楽しかったですわ」）の前に branch e1020
// （love>=1）を挿入し、近接型には「先生の言葉は、届いておりました。
// 途中までは。最後の言葉が、聞きたかったですわ」、ゼロ型には「先生の
// 言葉は、届きませんでしたわ。それでも、一年、ありがとうございました」
// と、セレナ自身の言葉で型を回収して e276 へ合流する。
// 両分岐とも NORMAL ルートで到達可能（love 1-3 は序盤肯定→truth 以降否定、
// 0 は全否定）。love の判定条件・既存セーブ互換は不変（flags 未設定は
// engine が 0 として扱う）。台詞ノードは9字以内（検証付き）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_serena_normal_love_callback_e1020.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'serena');

const THEN = [
  ['e1021', 'セレナ', '先生の言葉は、', 'e1022'],
  ['e1022', 'セレナ', '届いて', 'e1023'],
  ['e1023', 'セレナ', 'おりました。', 'e1024'],
  ['e1024', 'セレナ', '途中までは。', 'e1025'],
  ['e1025', 'セレナ', '最後の言葉が、', 'e1026'],
  ['e1026', 'セレナ', '聞きたかった', 'e1027'],
  ['e1027', 'セレナ', 'ですわ。', 'e276'],
];
const ELSE = [
  ['e1028', 'セレナ', '先生の言葉は、', 'e1029'],
  ['e1029', 'セレナ', '届きません', 'e1030'],
  ['e1030', 'セレナ', 'でしたわ。', 'e1031'],
  ['e1031', 'セレナ', 'それでも、', 'e1032'],
  ['e1032', 'セレナ', '一年、', 'e1033'],
  ['e1033', 'セレナ', 'ありがとう', 'e1034'],
  ['e1034', 'セレナ', 'ございました。', 'e276'],
];

const gate = g.scenes.find(x => x.id === 'e235');
if (!gate || !gate.branch || gate.branch.flag !== 'love' || gate.branch.min !== 4 ||
    gate.branch.then !== 'e236' || gate.branch.else !== 'e270') {
  throw new Error(`e235 branch mismatch: ${JSON.stringify(gate)}`);
}
const anchor = g.scenes.find(x => x.id === 'e1005');
if (!anchor || anchor.jump !== 'e276') throw new Error(`e1005.jump mismatch: ${anchor && anchor.jump}`);
const farewell = g.scenes.find(x => x.id === 'e276');
if (!farewell || farewell.name !== 'セレナ') throw new Error(`e276 mismatch: ${JSON.stringify(farewell)}`);
// love 1-3（近接型）と 0（ゼロ型）の前提を検証（肯定側のみ love 代入、否定側は不変）
for (const [cid, love] of [['e50', 1], ['e115', 2], ['e146', 3], ['e173', 4]]) {
  const c = g.scenes.find(x => x.id === cid);
  if (!c || !c.choice || c.choice[0].set.love !== love || c.choice[1].set.love !== undefined) {
    throw new Error(`${cid} set mismatch: ${JSON.stringify(c && c.choice)}`);
  }
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'e1020')) throw new Error('id collision: e1020');

anchor.jump = 'e1020';
g.scenes.push({ id: 'e1020', branch: { flag: 'love', min: 1, then: 'e1021', else: 'e1028' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: e1005 -> e1020(branch love>=1) -> e1021..e1027 / e1028..e1034 -> e276 (15 new nodes)');
