// W2 桜の13字行残り8件（a342・a352・a360・a366・a370・a378・a403・a409）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura13_a11_a12_a25_a26_a33_a34_a41_a46.js、台詞＝name ありのみ）：
// - 桜の台詞の最長は13字（8件）。
//   凛の最長は13字、セレナの最長は13字、美咲12字、優奈12字。15字超は全作品で0件。
//   a342 は藤堂（face/char なし）、元の後続は jump=a36。
//   a352 はさくら（face=sad・char=true を後半へ継承）、元の後続は jump=a53。
//   a360 はミキ（face/char なし）、元の後続は jump=a284。
//   a366 はさくら（face=serious・char=true を後半へ継承）、元の後続は jump=a189。
//   a370 はさくら（face=laugh・char=true を後半へ継承）、元の後続は jump=a206。
//   a378 はさくら（face=confused・char=true を後半へ継承）、元の後続は jump=a139。
//   a403 は悠太（face/char なし）、元の後続は jump=a232。
//   a409 は藤堂（face/char なし）、元の後続は jump=a178。
// 方式は qa/edit_sakura13_a272_a281_a284_a292_a294_a305_a339_a340.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード a642〜a649（桜、既存の a 番号の最大値は 641）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura13_a342_a352_a360_a366_a370_a378_a403_a409.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a342', 'a642', 7, '金額は、言い値', 'で構いません'],
  ['sakura', 'a352', 'a643', 7, 'ごめん。今は、', 'まだ言えない'],
  ['sakura', 'a360', 'a644', 7, '遠く見てるよね', '。最近ずっと'],
  ['sakura', 'a366', 'a645', 7, '駅の日のこと。', 'ほんとのこと'],
  ['sakura', 'a370', 'a646', 9, 'わたしも、怖いけど', '。見たい'],
  ['sakura', 'a378', 'a647', 9, '……見ちゃったんだ', '。そっか'],
  ['sakura', 'a403', 'a648', 7, '被害が国際的に', 'なってきた）'],
  ['sakura', 'a409', 'a649', 5, '取り返しの', 'つかない写真だと'],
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
console.log('OK: split a342/a352/a360/a366/a370/a378/a403/a409 -> a642..a649');
