// W2 凛の17字行（c358・c363・c388・c400・c401・c420・c424・c431）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin17.js 再利用、台詞＝name ありのみ）：
// - 凛の台詞の最長は17字（13件：c358・c363・c388・c400・c401・c420・c424・c431・c446・c459・c460・c461・c496）。
//   桜16字、美咲12字、優奈12字、セレナの最長は17字（27件）。
//   c358 は凛（face=serious・char）、元の後続は jump=c84。c363 は小野寺、元の後続は jump=c546。
//   c388 は小野寺、元の後続は jump=c08。c400 は小野寺、元の後続は jump=c112。
//   c401 は凛（face=surprise・char）、元の後続は jump=c116。c420 は真壁、元の後続は jump=c221。
//   c424 は凛（face=shy・char）、元の後続は jump=c540。c431 は凛（face=smile・char）、元の後続は jump=c264。
// 方式は qa/edit_rin17_c253_c275_c296_c297_c324_c330_c338_c347.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c701〜c708（凛）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin17_c358_c363_c388_c400_c401_c420_c424_c431.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c358', 'c701', 8, 'うちの研究室に、', 'わざわざお越しで。'],
  ['rin', 'c363', 'c702', 8, '夜食のおにぎり、', '置いていきますね、'],
  ['rin', 'c388', 'c703', 10, '全部終わりましたぁ、', '見てください！'],
  ['rin', 'c400', 'c704', 6, 'じゃなくて、', 'ご無事を祈ってまして！'],
  ['rin', 'c401', 'c705', 7, '何しに来たの、', 'こんな時間に、一体。'],
  ['rin', 'c420', 'c706', 9, '……お見事だった、', '凛さん、心から。'],
  ['rin', 'c424', 'c707', 13, '今夜、私から言いたいことが', 'あるの、'],
  ['rin', 'c431', 'c708', 11, 'もう数えなくていいか、', '私たちには。'],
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
console.log('OK: split c358/c363/c388/c400/c401/c420/c424/c431 -> c701..c708');
