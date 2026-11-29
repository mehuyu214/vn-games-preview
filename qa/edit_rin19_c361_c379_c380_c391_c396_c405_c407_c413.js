// W2 凛の19字行先頭8件（c361・c379・c380・c391・c396・c405・c407・c413）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin19_c361_c379_c380_c391_c396_c405_c407_c413.js、台詞＝name ありのみ）：
// - 凛の台詞の最長は19字（15件：c361・c379・c380・c391・c396・c405・c407・c413・c415・c417・c423・c450・c452・c467・c482）。
//   桜の台詞最長は18字、美咲12字、優奈12字、セレナの最長は19字（65件）。
//   c361 は悠太、元の jump=c97。「砂糖入りで、倒れる前に」（11字）で分割。
//   c379 は真壁、元の jump=c201。「……いい研究室だ」（8字）で分割。
//   c380 は悠太、元の jump=c204。「全工程、私が記録しましたから、」（15字）で分割。
//   c391 は悠太、元の jump=c14。「こんな姿、今まで一度も」（11字）で分割。
//   c396 は凛、元の jump=c68。「その通りですね、」（8字）で分割。face=serious・char=true を後半へ継承。
//   c405 は悠太、元の jump=c132。「凛さん仕様の濃さで淹れました」（14字）で分割。
//   c407 は凛、元の jump=c136。「今日も乗らないけどね」（10字）で分割。face=serious・char=true を後半へ継承。
//   c413 は凛、元の jump=c174。「ご質問はありますか」（9字）で分割。face=serious・char=true を後半へ継承。
// 方式は qa/edit_rin19_c303_c306_c309_c315_c323_c326_c327_c356.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c638〜c645（凛）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin19_c361_c379_c380_c391_c396_c405_c407_c413.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c361', 'c638', 11, '砂糖入りで、倒れる前に', '飲んでください。'],
  ['rin', 'c379', 'c639', 8, '……いい研究室だ', '、本当に、羨ましいよ。'],
  ['rin', 'c380', 'c640', 15, '全工程、私が記録しましたから、', '正確に。'],
  ['rin', 'c391', 'c641', 11, 'こんな姿、今まで一度も', '見たことがない）'],
  ['rin', 'c396', 'c642', 8, 'その通りですね、', '本当に、その通りです。'],
  ['rin', 'c405', 'c643', 14, '凛さん仕様の濃さで淹れました', '、どうぞ。'],
  ['rin', 'c407', 'c644', 10, '今日も乗らないけどね', '、私は、最初から。'],
  ['rin', 'c413', 'c645', 9, 'ご質問はありますか', '、どうぞ、遠慮なく。'],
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
console.log('OK: split c361->c638, c379->c639, c380->c640, c391->c641, c396->c642, c405->c643, c407->c644, c413->c645');
