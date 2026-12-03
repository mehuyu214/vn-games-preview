// W2 桜の12字行先頭8件（a127・a151・a176・a181・a187・a193・a202・a219）の分割（文面不変・分割のみ）
// 実測（qa/measure_sakura12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。桜12字は30件、美咲104件、凛85件、優奈100件、セレナ36件。
//   15字超は全作品で0件。
//   a127 はミキ（face/char なし）、元の後続は a128。
//   a151 は悠太（face/char なし）、元の後続は a152。
//   a176 は悠太（face/char なし）、元の後続は a177。
//   a181 はさくら（face=sad・char=true）、元の後続は a182。
//   a187 は悠太（face/char なし）、元の後続は jump=a188。
//   a193 は悠太（face/char なし）、元の後続は jump=a363。
//   a202 は悠太（face/char なし）、元の後続は a203。
//   a219 はさくら（face=serious・char=true）、元の後続は a220。
// 方式は qa/edit_sakura12_a22_a38_a60_a68_a97_a117_a119_a120.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（a127:6「いいっしょ。」／a151:8「開けるな、って。」／
// a176:7「あんたの家の恥」／a181:6「行かなくて、」／a187:5「（三杯目。」／
// a193:7「（嘘の理由が、」／a202:7「藤堂に渡せば、」／a219:7「うん。……うん」）。
// 新規ノード a658〜a665（桜、既存の a 番号の最大値は 657）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura12_a127_a151_a176_a181_a187_a193_a202_a219.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a127', 'a658', 6, 'いいっしょ。', '客も呼べるし'],
  ['sakura', 'a151', 'a659', 8, '開けるな、って。', '現像もか'],
  ['sakura', 'a176', 'a660', 7, 'あんたの家の恥', 'って、何だ'],
  ['sakura', 'a181', 'a661', 6, '行かなくて、', 'よかったの？'],
  ['sakura', 'a187', 'a662', 5, '（三杯目。', 'もはや儀式だ）'],
  ['sakura', 'a193', 'a663', 7, '（嘘の理由が、', 'これか）。'],
  ['sakura', 'a202', 'a664', 7, '藤堂に渡せば、', '全部終わる'],
  ['sakura', 'a219', 'a665', 7, 'うん。……うん', '、見せよう'],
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
console.log('OK: split a127/a151/a176/a181/a187/a193/a202/a219 -> a658..a665');
