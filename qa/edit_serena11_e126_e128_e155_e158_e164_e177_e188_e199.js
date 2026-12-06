// W2 セレナの11字行（e126・e128・e155・e158・e164・e177・e188・e199）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。セレナ11字は44件、桜は最長11字（53件）、
//   美咲は最長11字（116件）、凛は最長11字（93件）、優奈は最長10字（112件）。
//   12字超は全作品で0件。
//   e126 は悠太（face/char なし）、元の後続は jump=e422。
//   e128 は悠太（face/char なし）、元の後続は jump=e423。
//   e155 はベルタ（face/char なし）、元の後続は jump=e514。
//   e158 はグレゴリー（face/char なし）、元の後続は jump=e295。
//   e164 はセレナ（face=laugh・char=true）、元の後続は jump=e431。
//   e177 はベルタ（face/char なし）、元の後続は jump=e518。
//   e188 はセレナ（face=serious・char=true）、元の後続は jump=e436。
//   e199 はセレナ（face=smile・char=true）、元の後続は jump=e342。
// 方式は qa/edit_serena11_e53_e70_e73_e88_e106_e114_e118_e125.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// e126:6「……一回だけ」／e128:5「（結局やる」／e155:6「判定、今のは」／e158:6「これが遺言の」／
// e164:5「猫の足も、」／e177:6「判定、先生は」／e188:4「アラン、」／e199:7「あなたを合格に」。
// 新規ノード e677〜e684（セレナ、既存の e 番号の最大値は 676）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena11_e126_e128_e155_e158_e164_e177_e188_e199.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e126', 'e677', 6, '……一回だけ', '、ですよ。'],
  ['serena', 'e128', 'e678', 5, '（結局やる', 'のか、俺は。'],
  ['serena', 'e155', 'e679', 6, '判定、今のは', '逃げです。'],
  ['serena', 'e158', 'e680', 6, 'これが遺言の', '条件です。'],
  ['serena', 'e164', 'e681', 5, '猫の足も、', '喉から足も、'],
  ['serena', 'e177', 'e682', 6, '判定、先生は', '合格圏内。'],
  ['serena', 'e188', 'e683', 4, 'アラン、', 'わたくしは……'],
  ['serena', 'e199', 'e684', 7, 'あなたを合格に', 'したら、'],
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
console.log('OK: split e126/e128/e155/e158/e164/e177/e188/e199 -> e677..e684');
