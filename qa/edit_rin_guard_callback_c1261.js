// W2 質的改善：凛編の選択肢フラグ guard に後段の回収を与える
// 診断（2026-12-11 13:46 ラン）：桜 saw/todo/film、凛 guard/close/open が
// set されるだけで branch から一度も参照されていなかった
// （桜 doubt/press は前々ラン・前ランで回収済み）。
// 対応：c91「廊下で真壁を追い、探りをかわす／研究室に残り、凛の作業を支える」
// （guard）の回収を、クライマックスの stand 選択 c197 の直前に挿入する。
// branch ノード c1261 を置き、guard>=1 なら「あの日、廊下で真壁先生を追った」、
// else なら「あの日、研究室に残ってくれた」と、どちらの選択も
// 「だから今も、隣にいてほしい」理由として回収してから c197 へ合流する。
// 共通ルートのため GOOD/NORMAL 両方に効く。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_rin_guard_callback_c1261.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'rin');

// [id, name, text, jump]
const THEN = [
  ['c1262', '凛', 'あの日、廊下で', 'c1263'],
  ['c1263', '凛', '真壁先生を追った', 'c1264'],
  ['c1264', '凛', '探りを、かわした', 'c1265'],
  ['c1265', '凛', '守る側に回った', 'c1266'],
  ['c1266', '凛', 'だから今も、', 'c1267'],
  ['c1267', '凛', '隣にいて', 'c1268'],
  ['c1268', '凛', 'ほしいの', 'c197'],
];
const ELSE = [
  ['c1269', '凛', 'あの日、研究室に', 'c1270'],
  ['c1270', '凛', '残ってくれた', 'c1271'],
  ['c1271', '凛', 'コーヒーの湯気', 'c1272'],
  ['c1272', '凛', '作業、支えてた', 'c1273'],
  ['c1273', '凛', 'だから今も、', 'c1274'],
  ['c1274', '凛', '隣にいて', 'c1275'],
  ['c1275', '凛', 'ほしいの', 'c197'],
];

const anchor = g.scenes.find(n => n.id === 'c1036');
if (!anchor) throw new Error('anchor not found: c1036');
if (anchor.jump !== 'c197') throw new Error(`c1036.jump mismatch: ${anchor.jump}`);
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'c1261')) throw new Error('id collision: c1261');

anchor.jump = 'c1261';
g.scenes.push({ id: 'c1261', branch: { flag: 'guard', min: 1, then: 'c1262', else: 'c1269' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: c1036 -> c1261(branch guard) -> c1262..c1268 / c1269..c1275 -> c197 (15 new nodes)');
