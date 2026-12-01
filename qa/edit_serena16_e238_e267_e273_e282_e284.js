// W2 セレナの16字行残り5件（e238・e267・e273・e282・e284）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena16.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は16字（5件：e238・e267・e273・e282・e284）。
//   桜15字、美咲12字、優奈12字、凛の最長は15字。
//   e238 はアラン、元の後続は jump=e346。e267 はセレナ、face=love・char=true、元の後続は jump=e347。
//   e273 はアラン、元の後続は e274（逐次）。e282 は悠太、元の後続は jump=e395。
//   e284 は悠太、元の後続は e285（逐次）。
// 方式は qa/edit_serena16_e15_e38_e42_e65_e127_e160_e205_e232.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e540〜e544（セレナ）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena16_e238_e267_e273_e282_e284.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e238', 'e540', 10, '妥当だ。おめでとう、', '婚約者くん。'],
  ['serena', 'e267', 'e541', 8, '先生、今度は本当', 'の先生ですわね。'],
  ['serena', 'e273', 'e542', 6, '……そうか。', '残念だな、二人とも。'],
  ['serena', 'e282', 'e543', 6, 'ベルタさん、', 'お世話になりました。'],
  ['serena', 'e284', 'e544', 5, 'セレナも。', '……お元気で。幸せに。'],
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
console.log('OK: split e238/e267/e273/e282/e284 -> e540..e544');
