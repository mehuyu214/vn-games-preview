// W2 セレナの10字行先頭8件（e05・e07・e09・e12・e25・e47・e58・e62）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena10.js、台詞＝name ありのみ）：
// - セレナは最長10字（81件）。他作品は前ラン（06:46）時点の実測から変化なし
//   （桜・美咲・凛・優奈の台詞最長9字）。11字超は全作品で0件。
//   e05 は悠太（face/char なし）、元の後続は jump=e349。
//   e07 は悠太（face/char なし）、元の後続は jump=e350。
//   e09 はセレナ（face=smile・char=true を後半へ継承）、元の後続は jump=e312。
//   e12 は悠太（face/char なし）、元の後続は jump=e313。
//   e25 はセレナ（face=laugh・char=true を後半へ継承）、元の後続は jump=e318。
//   e47 はベルタ（face/char なし）、元の後続は jump=e403。
//   e58 は悠太（face/char なし）、元の後続は jump=e405。
//   e62 はベルタ（face/char なし）、元の後続は jump=e407。
// 方式は qa/edit_rin10_c705_c718_c729_c751.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// e05:5「（初対面で」／e07:6「（百枚！？　」／e09:7「まあ、ようこそ」／e12:5「いえ、それ」／
// e25:5「ふふ、そう」／e47:5「判定、見て」／e58:4「……何も」／e62:5「判定、今の」。
// 新規ノード e721〜e728（セレナ、既存の e 番号の最大値は 720）。
// ノードID不変（既存IDの変更なし）。全員成人・合意ありは維持。
// 使い方: node qa/edit_serena10_e05_e07_e09_e12_e25_e47_e58_e62.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e05', 'e721', 5, '（初対面で', '判定された'],
  ['serena', 'e07', 'e722', 6, '（百枚！？　', 'いったい'],
  ['serena', 'e09', 'e723', 7, 'まあ、ようこそ', 'いらっ'],
  ['serena', 'e12', 'e724', 5, 'いえ、それ', 'より日本語'],
  ['serena', 'e25', 'e725', 5, 'ふふ、そう', 'でしたわ。'],
  ['serena', 'e47', 'e726', 5, '判定、見て', '見ぬふりが'],
  ['serena', 'e58', 'e727', 4, '……何も', '見てません。'],
  ['serena', 'e62', 'e728', 5, '判定、今の', 'は嘘です。'],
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
console.log('OK: split e05/e07/e09/e12/e25/e47/e58/e62 -> e721..e728');
