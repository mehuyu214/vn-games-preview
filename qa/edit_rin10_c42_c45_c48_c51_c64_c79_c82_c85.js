// W2 凛の10字行先頭8件（c42・c45・c48・c51・c64・c79・c82・c85）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。凛は最長10字（116件）、桜は最長9字（88件）、
//   美咲は最長9字（0件→10字行は前ランで0件化済み）、優奈は最長9字（148件）、
//   セレナは最長10字（81件）。11字超は全作品で0件。
//   c42 は悠太（face/char なし）、元の後続は jump=c680。
//   c45 は凛（face=smile・char=true を後半へ継承）、元の後続は jump=c714。
//   c48 は悠太（face/char なし）、元の後続は jump=c353。
//   c51 は凛（face=surprise・char=true を後半へ継承）、元の後続は jump=c354。
//   c64 は凛（face=smile・char=true を後半へ継承）、元の後続は jump=c355。
//   c79 は小野寺（face/char なし）、元の後続は jump=c329。
//   c82 は真壁（face/char なし）、元の後続は jump=c357。
//   c85 は小野寺（face/char なし）、元の後続は jump=c621。
// 方式は qa/edit_misaki10_b1053_b1055_rin10_c12_c14_c27_c29_c31_c36.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// c42:6「（守るために」／c45:4「小野寺、」／c48:4「正確すぎ」／c51:3「悠太、」／
// c64:3「教授、」／c79:5「せ、先輩！」／c82:6「失礼するよ。」／c85:6「な、生データ」。
// 新規ノード c1094〜c1101（凛、既存の c 番号の最大値は 1093）。
// ノードID不変（既存IDの変更なし）。全員成人・合意ありは維持。
// 使い方: node qa/edit_rin10_c42_c45_c48_c51_c64_c79_c82_c85.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c42', 'c1094', 6, '（守るために', '嘘をつく'],
  ['rin', 'c45', 'c1095', 4, '小野寺、', 'あなたはもう'],
  ['rin', 'c48', 'c1096', 4, '正確すぎ', 'ますよ。……'],
  ['rin', 'c51', 'c1097', 3, '悠太、', 'これは共犯よ。'],
  ['rin', 'c64', 'c1098', 3, '教授、', 'お帰りなさい。'],
  ['rin', 'c79', 'c1099', 5, 'せ、先輩！', '　お弁当、'],
  ['rin', 'c82', 'c1100', 6, '失礼するよ。', '高峰研、'],
  ['rin', 'c85', 'c1101', 6, 'な、生データ', '……提、'],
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
console.log('OK: split c42/c45/c48/c51/c64/c79/c82/c85 -> c1094..c1101');
