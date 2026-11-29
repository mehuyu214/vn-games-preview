// W2 セレナの19字行次8件（e140・e154・e162・e164・e168・e170・e175・e180）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena19_e140_e154_e162_e164_e168_e170_e175_e180.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は19字（33件：e140・e154・e162・e164・e168・e170・e175・e180・e188・e197・e207・e210・e211・e212・e214・e217・e224・e228・e229・e234・e237・e245・e250・e253・e256・e259・e264・e269・e271・e274・e276・e278・e281）。
//   桜の台詞最長は18字、美咲12字、優奈12字、凛の最長は18字。
//   e140 は悠太、元の後続 e141。「（敵に気に入られて、」（10字）で分割。
//   e154 はアラン、元の後続 e155。「つまらん。目が泳いでるぞ、」（13字）で分割。
//   e162 は悠太、元の後続 e163。「日本語の間違いも、」（9字）で分割。
//   e164 はセレナ、元の後続 e165。「猫の足も、喉から足も、」（11字）で分割。face=laugh・char=true を後半へ継承。
//   e168 はグレゴリー、元の後続 e169。「満了日に、」（5字）で分割。
//   e170 はグレゴリー、元の後続 e171。「……法律用語で」（7字）で分割。
//   e175 はセレナ、元の後続 e176。「先生……。」（5字）で分割。face=surprise・char=true を後半へ継承。
//   e180 はセレナ、元の後続 e181。「先生らしい、答えですわね。」（13字）で分割。face=sad・char=true を後半へ継承。
// 方式は qa/edit_serena19_e105_e119_e126_e128_e131_e132_e134_e139.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e428〜e435（セレナ）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena19_e140_e154_e162_e164_e168_e170_e175_e180.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e140', 'e428', 10, '（敵に気に入られて、', 'どうするんだ俺は）'],
  ['serena', 'e154', 'e429', 13, 'つまらん。目が泳いでるぞ、', '婚約者くん。'],
  ['serena', 'e162', 'e430', 9, '日本語の間違いも、', '全部わざとだったと？'],
  ['serena', 'e164', 'e431', 11, '猫の足も、喉から足も、', '全部演技ですわ。'],
  ['serena', 'e168', 'e432', 5, '満了日に、', '彼女ご自身が判定なさいます。'],
  ['serena', 'e170', 'e433', 7, '……法律用語で', 'お願いしたいところです。'],
  ['serena', 'e175', 'e434', 5, '先生……。', 'そんな言い方、ずるいですわ。'],
  ['serena', 'e180', 'e435', 13, '先生らしい、答えですわね。', '立派ですわ。'],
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
console.log('OK: split e140->e428, e154->e429, e162->e430, e164->e431, e168->e432, e170->e433, e175->e434, e180->e435');
