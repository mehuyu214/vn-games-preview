// W2 凛の19字行先頭8件（c303・c306・c309・c315・c323・c326・c327・c356）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin19_c303_c306_c309_c315_c323_c326_c327_c356.js、台詞＝name ありのみ）：
// - 凛の台詞の最長は19字（23件：c303・c306・c309・c315・c323・c326・c327・c356・c361・c379・c380・c391・c396・c405・c407・c413・c415・c417・c423・c450・c452・c467・c482）。
//   桜の台詞最長は18字、美咲12字、優奈12字、セレナの最長は19字（65件）。
//   c303 は凛、元の jump=c05。「残りは図3だけのはずよ、」（12字）で分割。face=serious・char=true を後半へ継承。
//   c306 は小野寺、元の jump=c76。「きっと気のせいですよね、」（12字）で分割。
//   c309 は真壁、元の jump=c94。「……君、いい目をしているね、」（14字）で分割。
//   c315 は高峰、元の jump=c224。「私の研究も続くよ、」（9字）で分割。
//   c323 は小野寺、元の jump=c45。「、よかったらどうぞ、」（10字）で分割。
//   c326 は凛、元の jump=c61。「明日の集合は8時ちょうどよ、」（14字）で分割。face=serious・char=true を後半へ継承。
//   c327 は悠太、元の jump=c77。「心配しすぎです、」（8字）で分割。
//   c356 は悠太、元の jump=c73。「心当たりでもあるんですか、」（13字）で分割。
// 方式は qa/edit_rin19_c108_c196_c202_c211_c235_c243_c246_c298.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c630〜c637（凛）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin19_c303_c306_c309_c315_c323_c326_c327_c356.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c303', 'c630', 12, '残りは図3だけのはずよ、', '違わないわね。'],
  ['rin', 'c306', 'c631', 12, 'きっと気のせいですよね、', 'ね、悠太さん！'],
  ['rin', 'c309', 'c632', 14, '……君、いい目をしているね、', '助手くん。'],
  ['rin', 'c315', 'c633', 9, '私の研究も続くよ、', '凛くん、ありがとう。'],
  ['rin', 'c323', 'c634', 10, '、よかったらどうぞ、', '温かいうちに……。'],
  ['rin', 'c326', 'c635', 14, '明日の集合は8時ちょうどよ、', '遅れるな。'],
  ['rin', 'c327', 'c636', 8, '心配しすぎです、', '小野寺さん、ほんとに。'],
  ['rin', 'c356', 'c637', 13, '心当たりでもあるんですか、', '小野寺さん。'],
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
console.log('OK: split c303->c630, c306->c631, c309->c632, c315->c633, c323->c634, c326->c635, c327->c636, c356->c637');
