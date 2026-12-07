// W2 凛の11字行（c355・c361・c376・c385・c391・c411・c412・c414）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。桜は最長10字（53件）、美咲は最長10字（133件）、
//   凛は最長11字（69件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   12字超は全作品で0件。
//   c355 は凛（face=smile・char=true）、元の後続は jump=c564。
//   c361 は悠太（face/char なし）、元の後続は jump=c638。
//   c376 は高峰（face/char なし）、元の後続は jump=c731。
//   c385 は小野寺（face/char なし）、元の後続は jump=c617。
//   c391 は悠太（face/char なし）、元の後続は jump=c641。
//   c411 は凛（face=surprise・char=true）、元の後続は jump=c550。
//   c412 は凛（face=smile・char=true）、元の後続は jump=c171。
//   c414 は悠太（face/char なし）、元の後続は jump=c539。
// 方式は qa/edit_rin11_c288_c293_c305_c317_c319_c329_c342_c353.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// c355:5「発表資料は」／c361:6「砂糖入りで、」／c376:6「よく直した、」／c385:7「先輩の分まで、」／
// c391:5「こんな姿、」／c411:5「ありがとう」／c412:4「やっと、」／c414:9「このまま終われば、」。
// 新規ノード c1019〜c1026（凛、既存の c 番号の最大値は 1018）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin11_c355_c361_c376_c385_c391_c411_c412_c414.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c355', 'c1019', 5, '発表資料は', '順調に進んで'],
  ['rin', 'c361', 'c1020', 6, '砂糖入りで、', '倒れる前に'],
  ['rin', 'c376', 'c1021', 6, 'よく直した、', '立派だよ、'],
  ['rin', 'c385', 'c1022', 7, '先輩の分まで、', '絶対に、'],
  ['rin', 'c391', 'c1023', 5, 'こんな姿、', '今まで一度も'],
  ['rin', 'c411', 'c1024', 5, 'ありがとう', 'ございます、'],
  ['rin', 'c412', 'c1025', 4, 'やっと、', 'ここまで来た。'],
  ['rin', 'c414', 'c1026', 9, 'このまま終われば、', '全部'],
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
console.log('OK: split c355/c361/c376/c385/c391/c411/c412/c414 -> c1019..c1026');
