// W2 凛の19字行残り7件（c415・c417・c423・c450・c452・c467・c482）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin19_c415_c417_c423_c450_c452_c467_c482.js、台詞＝name ありのみ）：
// - 凛の台詞の最長は19字（7件：c415・c417・c423・c450・c452・c467・c482）。
//   桜の台詞最長は18字、美咲12字、優奈12字、セレナの最長は19字（65件）。
//   c415 は凛、元の jump=c179。「責任は、すべて私にあります、」（14字）で分割。face=serious・char=true を後半へ継承。
//   c417 は小野寺、元の jump=c185。「……すみませんでした、」（11字）で分割。
//   c423 は凛、元の jump=c225。「全部、守れたんですね、」（11字）で分割。face=surprise・char=true を後半へ継承。
//   c450 は凛、元の jump=c131。「誤差なく起こしてね、」（10字）で分割。face=sleepy・char=true を後半へ継承。
//   c452 は凛、元の jump=c141。「あなたは今日、もう帰りなさい、」（15字）で分割。face=serious・char=true を後半へ継承。
//   c467 は凛、元の jump=c218。「教授、行ってきます、」（10字）で分割。face=smile・char=true を後半へ継承。
//   c482 は凛、元の jump=c15。「あのフォルダ、」（7字）で分割。face=serious・char=true を後半へ継承。
// 方式は qa/edit_rin19_c361_c379_c380_c391_c396_c405_c407_c413.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c646〜c652（凛）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin19_c415_c417_c423_c450_c452_c467_c482.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c415', 'c646', 14, '責任は、すべて私にあります、', '真壁先生。'],
  ['rin', 'c417', 'c647', 11, '……すみませんでした、', '皆さん、本当に！'],
  ['rin', 'c423', 'c648', 11, '全部、守れたんですね、', '私たち、やっと。'],
  ['rin', 'c450', 'c649', 10, '誤差なく起こしてね、', '悠太、頼んだわよ。'],
  ['rin', 'c452', 'c650', 15, 'あなたは今日、もう帰りなさい、', '命令よ。'],
  ['rin', 'c467', 'c651', 10, '教授、行ってきます、', '見ててくださいね。'],
  ['rin', 'c482', 'c652', 7, 'あのフォルダ、', '今すぐ消してちょうだい。'],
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
console.log('OK: split c415->c646, c417->c647, c423->c648, c450->c649, c452->c650, c467->c651, c482->c652');
