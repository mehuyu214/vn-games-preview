// W2 桜の12字行先頭8件（a224・a239・a240・a247・a267・a271・a275・a295）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。桜12字は22件、美咲104件、凛85件、優奈100件、セレナ36件。
//   15字超は全作品で0件。
//   a224 はさくら（face=serious・char=true）、元の後続は a225。
//   a239 は悠太（face/char なし）、元の後続は a240。
//   a240 はさくら（face=smile・char=true）、元の後続は jump=a241。
//   a247 は悠太（face/char なし）、元の後続は jump=a382。
//   a267 は悠太（face/char なし）、元の後続は a268。
//   a271 はミキ（face/char なし）、元の後続は a272。
//   a275 は悠太（face/char なし）、元の後続は jump=a390。
//   a295 は悠太（face/char なし）、元の後続は a296。
// 方式は qa/edit_sakura12_a127_a151_a176_a181_a187_a193_a202_a219.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（a224:6「フィルムは、」／a239:5「守り番は、」／
// a240:8「うん。二人なら、」／a247:8「さくら。俺もだ。」／a267:7「え。……えっ、」／
// a271:6「店主、今のは」／a275:4「（ああ。」／a295:7「ああ。……いい」）。
// 新規ノード a666〜a673（桜、既存の a 番号の最大値は 665）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura12_a224_a239_a240_a247_a267_a271_a275_a295.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a224', 'a666', 6, 'フィルムは、', 'どうしますか'],
  ['sakura', 'a239', 'a667', 5, '守り番は、', '二人で交代だな'],
  ['sakura', 'a240', 'a668', 8, 'うん。二人なら、', '重くない'],
  ['sakura', 'a247', 'a669', 8, 'さくら。俺もだ。', '帰ってき'],
  ['sakura', 'a267', 'a670', 7, 'え。……えっ、', '本当か！？'],
  ['sakura', 'a271', 'a671', 6, '店主、今のは', '祝杯なの！？'],
  ['sakura', 'a275', 'a672', 4, '（ああ。', 'この先の人生も、'],
  ['sakura', 'a295', 'a673', 7, 'ああ。……いい', '友達、だな'],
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
console.log('OK: split a224/a239/a240/a247/a267/a271/a275/a295 -> a666..a673');
