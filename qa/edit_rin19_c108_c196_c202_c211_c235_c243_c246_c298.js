// W2 凛の19字行先頭8件（c108・c196・c202・c211・c235・c243・c246・c298）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin19_c108_c196_c202_c211_c235_c243_c246_c298.js、台詞＝name ありのみ）：
// - 凛の台詞の最長は19字（31件：c108・c196・c202・c211・c235・c243・c246・c298・c303・c306・c309・c315・c323・c326・c327・c356・c361・c379・c380・c391・c396・c405・c407・c413・c415・c417・c423・c450・c452・c467・c482）。
//   桜の台詞最長は18字、美咲12字、優奈12字、セレナの最長は19字（65件）。
//   c108 は凛、元の jump=c398。「……ふふ、言うようになった」（13字）で分割。face=laugh・char=true を後半へ継承。
//   c196 は悠太、元の jump=c463。「（負けじゃない。」（8字）で分割。
//   c202 は凛、元の jump=c498。「……ありがとう、悠太。」（11字）で分割。face=shy・char=true を後半へ継承。
//   c211 は凛、元の jump=c466。「分かってる。明日、」（9字）で分割。face=shy・char=true を後半へ継承。
//   c235 は悠太、元の jump=c470。「凛さん。俺は、凛さん」（10字）で分割。
//   c243 は凛、元の jump=c382。「してないわ。……もっと、」（12字）で分割。face=pleasure・char=true・r18 を後半へ継承。
//   c246 は悠太、元の jump=c472。「凛さん、声は我慢しなくて」（12字）で分割。
//   c298 は凛、元の jump=c187。「再実験の全記録を、」（9字）で分割。face=serious・char=true を後半へ継承。
// 方式は qa/edit_sakura19_a114_a142_a159_a163_a180_a317_rin19_c71_c85.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c622〜c629（凛）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin19_c108_c196_c202_c211_c235_c243_c246_c298.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c108', 'c622', 13, '……ふふ、言うようになった', 'わね、悠太。'],
  ['rin', 'c196', 'c623', 8, '（負けじゃない。', '凛さん、これは勝ちだ、'],
  ['rin', 'c202', 'c624', 11, '……ありがとう、悠太。', '隣にいてくれて、'],
  ['rin', 'c211', 'c625', 9, '分かってる。明日、', '終わったら話がある。'],
  ['rin', 'c235', 'c626', 10, '凛さん。俺は、凛さん', 'が好きだからです、'],
  ['rin', 'c243', 'c627', 12, 'してないわ。……もっと、', 'こっちに来て、'],
  ['rin', 'c246', 'c628', 12, '凛さん、声は我慢しなくて', 'いいんですよ、'],
  ['rin', 'c298', 'c629', 9, '再実験の全記録を、', 'どうぞ見てください。'],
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
console.log('OK: split c108->c622, c196->c623, c202->c624, c211->c625, c235->c626, c243->c627, c246->c628, c298->c629');
