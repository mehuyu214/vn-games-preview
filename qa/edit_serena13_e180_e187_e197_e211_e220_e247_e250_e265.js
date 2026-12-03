// W2 セレナの13字行次の8件（e180・e187・e197・e211・e220・e247・e250・e265）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena13.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は13字（20件）。
//   桜の最長は12字、凛の最長は12字、美咲12字、優奈12字。15字超は全作品で0件。
//   e180 はセレナ（face=sad・char=true）、元の後続は jump=e435。
//   e187 はアラン（face/char なし）、元の後続は jump=e378。
//   e197 はセレナ（face=smile・char=true）、元の後続は jump=e437。
//   e211 は悠太（face/char なし）、元の後続は jump=e440。
//   e220 は悠太（face/char なし）、元の後続は jump=e382。
//   e247 はセレナ（face=sad・char=true）、元の後続は jump=e528。
//   e250 はセレナ（face=love・char=true）、元の後続は jump=e450。
//   e265 は悠太（face/char なし）、元の後続は jump=e502。
// 方式は qa/edit_serena13_e77_e111_e122_e135_e141_e153_e154_e172.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（e180:6「先生らしい、」／e187:6「僕はセレナの」／
// e197:4「怖いの。」／e211:7「……寒くなって」／e220:6「セレナさん、」／
// e247:6「先生、泣いて」／e250:6「でも、これは」／e265:7「（判定、今日も」）。
// 新規ノード e605〜e612（セレナ、既存の e 番号の最大値は 604）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena13_e180_e187_e197_e211_e220_e247_e250_e265.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e180', 'e605', 6, '先生らしい、', '答えですわね。'],
  ['serena', 'e187', 'e606', 6, '僕はセレナの', '幸せに本気だ。'],
  ['serena', 'e197', 'e607', 4, '怖いの。', '判定する側なのに、'],
  ['serena', 'e211', 'e608', 7, '……寒くなって', 'きましたね、'],
  ['serena', 'e220', 'e609', 6, 'セレナさん、', 'こんな時間に。'],
  ['serena', 'e247', 'e610', 6, '先生、泣いて', 'おりますの？　'],
  ['serena', 'e250', 'e611', 6, 'でも、これは', '運命ですわね。'],
  ['serena', 'e265', 'e612', 7, '（判定、今日も', '通常運転だ。'],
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
console.log('OK: split e180/e187/e197/e211/e220/e247/e250/e265 -> e605..e612');
