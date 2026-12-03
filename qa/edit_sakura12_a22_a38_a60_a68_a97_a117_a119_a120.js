// W2 桜の12字行先頭8件（a22・a38・a60・a68・a97・a117・a119・a120）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。桜12字は38件、美咲104件、凛85件、優奈100件、セレナ36件。
//   15字超は全作品で0件。
//   a22 は店主（face/char なし）、元の後続は a23。
//   a38 は藤堂（face/char なし）、元の後続は a39。
//   a60 はさくら（face=laugh・char=true）、元の後続は a61。
//   a68 はさくら（face=smile・char=true）、元の後続は a69。
//   a97 はミキ（face/char なし）、元の後続は jump=a503。
//   a117 は悠太（face/char なし）、元の後続は a118。
//   a119 は悠太（face/char なし）、元の後続は a120。
//   a120 はさくら（face=surprise・char=true）、元の後続は a121。
// 方式は qa/edit_serena13_e401_e411_e412_e443.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（a22:8「豆を二倍入れた。」／a38:5「先代の頃の」／
// a60:6「うん。公園の」／a68:7「それ、結婚式の」／a97:8「ほら、シャッター」／
// a117:7「謝るな。理由、」／a119:6「藤堂の件と、」／a120:7「っ……なんで、」）。
// 新規ノード a650〜a657（桜、既存の a 番号の最大値は 649）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura12_a22_a38_a60_a68_a97_a117_a119_a120.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a22', 'a650', 8, '豆を二倍入れた。', '自信作だ'],
  ['sakura', 'a38', 'a651', 5, '先代の頃の', 'ものも、ですか'],
  ['sakura', 'a60', 'a652', 6, 'うん。公園の', 'ギャラリーで'],
  ['sakura', 'a68', 'a653', 7, 'それ、結婚式の', '前撮りだよ'],
  ['sakura', 'a97', 'a654', 8, 'ほら、シャッター', '切るよ。'],
  ['sakura', 'a117', 'a655', 7, '謝るな。理由、', '教えてくれ'],
  ['sakura', 'a119', 'a656', 6, '藤堂の件と、', '関係あるのか'],
  ['sakura', 'a120', 'a657', 7, 'っ……なんで、', 'そう思うの'],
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
console.log('OK: split a22/a38/a60/a68/a97/a117/a119/a120 -> a650..a657');
