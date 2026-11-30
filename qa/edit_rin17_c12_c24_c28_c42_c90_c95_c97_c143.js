// W2 凛の17字行（c12・c24・c28・c42・c90・c95・c97・c143）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin17.js 新規、台詞＝name ありのみ）：
// - 凛の台詞の最長は17字（37件：c12・c24・c28・c42・c90・c95・c97・c143・c150・c189・c192・c194・c221・c237・c241・c249・c253・c275・c296・c297・c324・c330・c338・c347・c358・c363・c388・c400・c401・c420・c424・c431・c446・c459・c460・c461・c496）。
//   桜16字、美咲12字、優奈12字、セレナの最長は17字（27件）。
//   c12 は凛（face=surprise・char）、元の後続は jump=c345。c24 は悠太、元の後続は jump=c437。
//   c28 は悠太、元の後続は jump=c510。c42 は悠太、元の後続は jump=c440。
//   c90 は凛（face=serious・char）、元の後続は jump=c295。c95 は真壁、元の後続は jump=c331。
//   c97 は凛（face=shy・char）、元の後続は jump=c397。c143 は悠太、元の後続は jump=c515。
// 方式は qa/edit_rin18_c429_c432_c436_c444_c448_c456_c474_c484.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c677〜c684（凛）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin17_c12_c24_c28_c42_c90_c95_c97_c143.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c12', 'c677', 10, '見せて。……本当ね、', '全部ずれてる。'],
  ['rin', 'c24', 'c678', 8, '消す前に、理由を', '聞かせてください。'],
  ['rin', 'c28', 'c679', 9, '怒るなら、理由ごと', '怒ってください。'],
  ['rin', 'c42', 'c680', 10, '（守るために嘘をつく', '人だったのか、'],
  ['rin', 'c90', 'c681', 6, '知らないわ。', '知っていても同じこと。'],
  ['rin', 'c95', 'c682', 8, '凛さんをよろしく', '頼むよ、助手くん。'],
  ['rin', 'c97', 'c683', 11, '余計な世話。……でも、', 'ありがとう、'],
  ['rin', 'c143', 'c684', 8, '訂正理由の文書、', '凛さんの名前だけで'],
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
console.log('OK: split c12/c24/c28/c42/c90/c95/c97/c143 -> c677..c684');
