// W2 凛の12字行（c135・c142・c144・c155・c161・c162・c173・c178）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。凛12字は69件、桜は最長11字、美咲は最長11字、
//   優奈100件、セレナは最長11字。15字超は全作品で0件。
//   c135 は凛（face=serious・char=true）、元の後続は jump=c407。
//   c142 は凛（face=serious・char=true）、元の後続は jump=c334。
//   c144 は凛（face=serious・char=true）、元の後続は jump=c368。
//   c155 は高峰（face/char なし）、元の後続は jump=c456。
//   c161 は悠太（face/char なし）、元の後続は jump=c371。
//   c162 は真壁（face/char なし）、元の後続は jump=c372。
//   c173 は凛（face=serious・char=true）、元の後続は jump=c413。
//   c178 は凛（face=serious・char=true）、元の後続は jump=c415。
// 方式は qa/edit_rin12_c59_c66_c67_c78_c100_c107_c119_c131.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（c135:6「最終電車まで」／c142:6「再実験は9割」／
// c144:6「責任者は私。」／c155:7「やあ、騒がしい」／c161:5「真壁先生、」／
// c162:6「助手くんから」／c173:7「以上が訂正後の」／c178:5「集計過程の」）。
// 新規ノード c926〜c933（凛、既存の c 番号の最大値は 925）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin12_c135_c142_c144_c155_c161_c162_c173_c178.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c135', 'c926', 6, '最終電車まで', 'あと26分。'],
  ['rin', 'c142', 'c927', 6, '再実験は9割', 'まで来たわ。'],
  ['rin', 'c144', 'c928', 6, '責任者は私。', '筋は通すわ。'],
  ['rin', 'c155', 'c929', 7, 'やあ、騒がしい', 'ね今日は。'],
  ['rin', 'c161', 'c930', 5, '真壁先生、', '話があります。'],
  ['rin', 'c162', 'c931', 6, '助手くんから', '先手とはね。'],
  ['rin', 'c173', 'c932', 7, '以上が訂正後の', '結果です。'],
  ['rin', 'c178', 'c933', 5, '集計過程の', '転記ミスです。'],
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
console.log('OK: split c135/c142/c144/c155/c161/c162/c173/c178 -> c926..c933');
