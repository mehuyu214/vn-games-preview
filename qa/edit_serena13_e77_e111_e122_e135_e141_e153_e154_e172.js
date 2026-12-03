// W2 セレナの13字行次の8件（e77・e111・e122・e135・e141・e153・e154・e172）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena13.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は13字（28件）。
//   桜の最長は12字、凛の最長は12字、美咲12字、優奈12字。15字超は全作品で0件。
//   e77 はセレナ（face=smile・char=true）、元の後続は jump=e355。
//   e111 はセレナ（face=shy・char=true）、元の後続は jump=e289。
//   e122 は悠太（face/char なし）、元の後続は jump=e363。
//   e135 はセレナ（face=angry・char=true）、元の後続は jump=e476。
//   e141 はベルタ（face/char なし）、元の後続は jump=e368。
//   e153 はセレナ（face=sad・char=true）、元の後続は jump=e372。
//   e154 はアラン（face/char なし）、元の後続は jump=e429。
//   e172 はセレナ（face=sad・char=true）、元の後続は jump=e338。
// 方式は qa/edit_serena13_e04_e18_e28_e41_e42_e55_e67_e68.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（e77:6「バラは、嘘を」／e111:5「わたくしの」／
// e122:7「それは、立場上」／e135:7「ベルタ、給仕に」／e141:6「判定、だいぶ」／
// e153:7「……そうですわ」／e154:7「つまらん。目が」／e172:6「先生、怒って」）。
// 新規ノード e597〜e604（セレナ、既存の e 番号の最大値は 596）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena13_e77_e111_e122_e135_e141_e153_e154_e172.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e77', 'e597', 6, 'バラは、嘘を', 'つきませんわ。'],
  ['serena', 'e111', 'e598', 5, 'わたくしの', '婚約者のふりを、'],
  ['serena', 'e122', 'e599', 7, 'それは、立場上', 'できません。'],
  ['serena', 'e135', 'e600', 7, 'ベルタ、給仕に', '集中なさい。'],
  ['serena', 'e141', 'e601', 6, '判定、だいぶ', '婚約者らしくな'],
  ['serena', 'e153', 'e602', 7, '……そうですわ', 'よね、演技。'],
  ['serena', 'e154', 'e603', 7, 'つまらん。目が', '泳いでるぞ、'],
  ['serena', 'e172', 'e604', 6, '先生、怒って', 'おりますの？　'],
];

for (const [gid, id, newId, cut, first, second] of SPLITS) {
  const g = GAMES.find(x => x.id === gid);
  const idx = g.scenes.findIndex(n => n.id === id);
  if (idx < 0) throw new Error(`not found: ${id}`);
  const node = g.scenes[idx];
  if (node.text.slice(0, cut) !== first || node.text.slice(cut) !== second) throw new Error(`text mismatch: ${id}`);
  if (node.choices || node.branch) throw new Error(`not a plain node: ${id}`);
  if (g.scenes.some(n => n.id === newId)) throw new Error(`id collision: ${newId}`);
  const origJump = node.jump || null;
  const origEnd = !!node.end;
  const succ = origJump ? g.scenes.find(n => n.id === origJump) : g.scenes[idx + 1];
  if (!origEnd && !succ) throw new Error(`no successor: ${id}`);
  node.text = first;
  node.jump = newId;
  if (origEnd) delete node.end;
  const secondNode = { id: newId, name: node.name, text: second };
  if (node.face) secondNode.face = node.face;
  if (node.char) secondNode.char = node.char;
  if (node.r18) secondNode.r18 = node.r18;
  if (origEnd) secondNode.end = true;
  else secondNode.jump = succ.id;
  g.scenes.push(secondNode);
  console.log(`${id} -> ${newId} -> ${origEnd ? '(end)' : succ.id} (${[...first].length}+${[...second].length} chars)`);
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: split e77/e111/e122/e135/e141/e153/e154/e172 -> e597..e604');
