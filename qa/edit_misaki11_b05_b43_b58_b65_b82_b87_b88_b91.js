// W2 美咲の11字行（b05・b43・b58・b65・b82・b87・b88・b91）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。桜は最長10字（53件）、美咲は最長11字（116件）、
//   凛は最長11字（93件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   12字超は全作品で0件。
//   b05 は悠太（face/char なし）、元の後続は jump=b592。
//   b43 は悠太（face/char なし）、元の後続は jump=b310。
//   b58 は美咲（face=sad）、元の後続は jump=b555。
//   b65 は悠太（face/char なし）、元の後続は jump=b597。
//   b82 は悠太（face/char なし）、元の後続は jump=b482。
//   b87 は美咲（face=sad）、元の後続は jump=b574。
//   b88 は悠太（face/char なし）、元の後続は jump=b630。
//   b91 は美咲（face=sad）、元の後続は jump=b708。
// 方式は qa/edit_sakura11_a404_a422_a432_a443_a505.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// b05:5「（供養って」／b43:5「美咲さんは」／b58:5「……はい。」／b65:5「内緒って、」／
// b82:4「そこへ、」／b87:5「お礼も言え」／b88:6「傘はこの店に」／b91:5「でも先週の」。
// 新規ノード b1234〜b1241（美咲、既存の b 番号の最大値は 1233）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki11_b05_b43_b58_b65_b82_b87_b88_b91.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b05', 'b1234', 5, '（供養って', '言いながら、'],
  ['misaki', 'b43', 'b1235', 5, '美咲さんは', '五年目です。'],
  ['misaki', 'b58', 'b1236', 5, '……はい。', '預かります。'],
  ['misaki', 'b65', 'b1237', 5, '内緒って、', '何をですか。'],
  ['misaki', 'b82', 'b1238', 4, 'そこへ、', 'あの人が来た。'],
  ['misaki', 'b87', 'b1239', 5, 'お礼も言え', 'なかったの。'],
  ['misaki', 'b88', 'b1240', 6, '傘はこの店に', '預けて……'],
  ['misaki', 'b91', 'b1241', 5, 'でも先週の', '相沢さんは、'],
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
console.log('OK: split b05/b43/b58/b65/b82/b87/b88/b91 -> b1234..b1241');
