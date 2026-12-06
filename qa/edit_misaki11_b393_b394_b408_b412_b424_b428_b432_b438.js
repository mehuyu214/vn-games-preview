// W2 美咲の11字行（b393・b394・b408・b412・b424・b428・b432・b438）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。桜は最長10字（53件）、美咲は最長11字（76件）、
//   凛は最長11字（93件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   12字超は全作品で0件。
//   b393 は美咲（face=serious）、元の後続は jump=b749。
//   b394 は悠太（face/char なし）、元の後続は jump=b30。
//   b408 は藤井（face/char なし）、元の後続は jump=b108。
//   b412 は美咲（face=smile）、元の後続は jump=b1001。
//   b424 は美咲（face=sad）、元の後続は jump=b188。
//   b428 は美咲（face=sad）、元の後続は jump=b201。
//   b432 は相沢（face/char なし）、元の後続は jump=b820。
//   b438 は悠太（face/char なし）、元の後続は jump=b260。
// 方式は qa/edit_misaki11_b360_b362_b363_b369_b371_b377_b381_b383.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// b393:6「お願い、すぐ」／b394:8「路駐、バレますよ」／b408:5「落とし物は」／b412:5「……そんな」／
// b424:5「……父と、」／b428:5「本番に弱い」／b432:6「ありがとう、」／b438:5「……いつも」。
// 新規ノード b1274〜b1281（美咲、既存の b 番号の最大値は 1273）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki11_b393_b394_b408_b412_b424_b428_b432_b438.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b393', 'b1274', 6, 'お願い、すぐ', '戻るから。'],
  ['misaki', 'b394', 'b1275', 8, '路駐、バレますよ', '本当に'],
  ['misaki', 'b408', 'b1276', 5, '落とし物は', '届けるのが筋'],
  ['misaki', 'b412', 'b1277', 5, '……そんな', '気がするの、'],
  ['misaki', 'b424', 'b1278', 5, '……父と、', '最後にいた人'],
  ['misaki', 'b428', 'b1279', 5, '本番に弱い', 'んです、実は'],
  ['misaki', 'b432', 'b1280', 6, 'ありがとう、', '美咲さん。'],
  ['misaki', 'b438', 'b1281', 5, '……いつも', '通り、ですね'],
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
console.log('OK: split b393/b394/b408/b412/b424/b428/b432/b438 -> b1274..b1281');
