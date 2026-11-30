// W2 凛の17字行（c253・c275・c296・c297・c324・c330・c338・c347）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin17.js 再利用、台詞＝name ありのみ）：
// - 凛の台詞の最長は17字（21件：c253・c275・c296・c297・c324・c330・c338・c347・c358・c363・c388・c400・c401・c420・c424・c431・c446・c459・c460・c461・c496）。
//   桜16字、美咲12字、優奈12字、セレナの最長は17字（27件）。
//   c253 は凛（face=ecstasy・char・r18）、元の後続は jump=c505。c275 は悠太、元の後続は jump=c340。
//   c296 は悠太、元の後続は jump=c93。c297 は小野寺、元の後続は jump=c102。
//   c324 は凛（face=smile・char）、元の後続は jump=c46。c330 は真壁、元の後続は jump=c85。
//   c338 は凛（face=serious・char）、元の後続は jump=c536。c347 は凛（face=sad・char）、元の後続は jump=c22。
// 方式は qa/edit_rin17_c150_c189_c192_c194_c221_c237_c241_c249.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c693〜c700（凛）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin17_c253_c275_c296_c297_c324_c330_c338_c347.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c253', 'c693', 9, 'わたしも。……ああ', 'っ、悠太、悠太ぁ'],
  ['rin', 'c275', 'c694', 8, '俺は。……俺は、', 'どうなるんですか、'],
  ['rin', 'c296', 'c695', 8, 'その照合、全研究', '室一斉なんですか。'],
  ['rin', 'c297', 'c696', 9, '行きます……お先に', '失礼します……。'],
  ['rin', 'c324', 'c697', 8, '最終電車まであと', '12分よ、急いで。'],
  ['rin', 'c330', 'c698', 8, '生データの提出も', '求められるらしい。'],
  ['rin', 'c338', 'c699', 9, '来春から、他大学の', 'ポストに行くわ、'],
  ['rin', 'c347', 'c700', 9, '本当に助かったわ、', '心から感謝する。'],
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
console.log('OK: split c253/c275/c296/c297/c324/c330/c338/c347 -> c693..c700');
