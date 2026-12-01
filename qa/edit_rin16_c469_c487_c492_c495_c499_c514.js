// W2 凛の16字行残り6件（c469・c487・c492・c495・c499・c514）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin16.js、台詞＝name ありのみ）：
// - 凛の台詞の最長は16字（6件：c469・c487・c492・c495・c499・c514）。
//   桜15字、美咲12字、優奈12字、セレナの最長は16字（13件）。
//   c469 は凛、face=sad・char=true、元の後続は jump=c235。c487 は高峰、元の後続は jump=c64。
//   c492 は凛、face=serious・char=true、元の後続は jump=c150。c495 は悠太、元の後続は jump=c181。
//   c499 は悠太、元の後続は jump=c207。c514 は悠太、元の後続は jump=c108。
// 方式は qa/edit_rin16_c340_c376_c378_c383_c404_c408_c416_c458.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c738〜c743（凛）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin16_c469_c487_c492_c495_c499_c514.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c469', 'c738', 12, 'あなたは止めてくれたわ、', '悠太は。'],
  ['rin', 'c487', 'c739', 11, 'したみたいだね、はは、', '若いねえ。'],
  ['rin', 'c492', 'c740', 12, '訂正文書に添えましょう、', 'それを。'],
  ['rin', 'c495', 'c741', 11, '正確に突いてくる人だ、', 'この人は）'],
  ['rin', 'c499', 'c742', 13, 'なぜこんなに胸が痛いんだ、', '俺は）'],
  ['rin', 'c514', 'c743', 12, '確かな真実ってやつです、', '凛さん。'],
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
console.log('OK: split c469/c487/c492/c495/c499/c514 -> c738..c743');
