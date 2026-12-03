// W2 凛の13字行つづき8件（c437・c440・c462・c473・c488・c497・c499・c516）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin13.js、台詞＝name ありのみ）：
// - 凛の台詞の最長は13字（15件）。
//   桜の最長は12字、セレナの最長は13字、美咲12字、優奈12字。15字超は全作品で0件。
//   c437 は悠太（face/char なし）、元の後続は jump=c25。
//   c440 は悠太（face/char なし）、元の後続は jump=c43。
//   c462 は高峰（face/char なし）、元の後続は jump=c193。
//   c473 は凛（face=pleasure・char=true・r18=true）、元の後続は jump=c250。
//   c488 は高峰（face/char なし）、元の後続は jump=c66。
//   c497 は高峰（face/char なし）、元の後続は jump=c202。
//   c499 は悠太（face/char なし）、元の後続は jump=c742。
//   c516 は悠太（face/char なし）、元の後続は jump=c147。
// 方式は qa/edit_rin13_c364_c371_c377_c382_c393_c403_c418_c424.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c895〜c902（凛、既存の c 番号の最大値は 894）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin13_c437_c440_c462_c473_c488_c497_c499_c516.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c437', 'c895', 7, 'でないと、俺は', '消せません。'],
  ['rin', 'c440', 'c896', 6, 'この人は……', '知らなかった）'],
  ['rin', 'c462', 'c897', 7, 'はは、そうだろ', 'う、凛くん。'],
  ['rin', 'c473', 'c898', 7, 'だから、その、', '優しく……。'],
  ['rin', 'c488', 'c899', 8, '、凛くん、本当に', 'ゼロでね。'],
  ['rin', 'c497', 'c900', 7, '私は誇らしいよ', '、君たちが。'],
  ['rin', 'c499', 'c901', 7, 'なぜこんなに胸', 'が痛いんだ、'],
  ['rin', 'c516', 'c902', 9, '実は残してあります', '、全部。'],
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
console.log('OK: split c437/c440/c462/c473/c488/c497/c499/c516 -> c895..c902');
