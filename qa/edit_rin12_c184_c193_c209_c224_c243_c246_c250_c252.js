// W2 凛の12字行（c184・c193・c209・c224・c243・c246・c250・c252）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。凛12字は61件、桜は最長11字、美咲は最長11字、
//   優奈100件、セレナは最長11字。15字超は全作品で0件。
//   c184 は小野寺（face/char なし）、元の後続は jump=c417。
//   c193 は悠太（face/char なし）、元の後続は jump=c496。
//   c209 は凛（face=smile・char=true）、元の後続は jump=c301。
//   c224 は凛（face=surprise・char=true）、元の後続は jump=c423。
//   c243 は凛（face=pleasure・char=true・r18=true）、元の後続は jump=c627。
//   c246 は悠太（face/char なし）、元の後続は jump=c628。
//   c250 は悠太（r18=true）、元の後続は jump=c474。
//   c252 は悠太（face/char なし）、元の後続は jump=c521。
// 方式は qa/edit_rin12_c135_c142_c144_c155_c161_c162_c173_c178.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（c184:6「先輩はずっと」／c193:7「（やっぱりだ。」／
// c209:6「最終電車まで」／c224:6「本当ですか。」／c243:6「してないわ。」／
// c246:6「凛さん、声は」／c250:6「凛、ゆっくり」／c252:8「凛。愛してます。」）。
// 新規ノード c934〜c941（凛、既存の c 番号の最大値は 933）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin12_c184_c193_c209_c224_c243_c246_c250_c252.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c184', 'c934', 6, '先輩はずっと', '庇ってくれて'],
  ['rin', 'c193', 'c935', 7, '（やっぱりだ。', '最初から、'],
  ['rin', 'c209', 'c936', 6, '最終電車まで', 'あと58分。'],
  ['rin', 'c224', 'c937', 6, '本当ですか。', '……守れた。'],
  ['rin', 'c243', 'c938', 6, 'してないわ。', '……もっと、'],
  ['rin', 'c246', 'c939', 6, '凛さん、声は', '我慢しなくて'],
  ['rin', 'c250', 'c940', 6, '凛、ゆっくり', 'でいいです。'],
  ['rin', 'c252', 'c941', 8, '凛。愛してます。', 'ずっと、'],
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
console.log('OK: split c184/c193/c209/c224/c243/c246/c250/c252 -> c934..c941');
