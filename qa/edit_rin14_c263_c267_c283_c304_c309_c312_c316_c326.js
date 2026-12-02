// W2 凛の14字行先頭8件（c263・c267・c283・c304・c309・c312・c316・c326）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin14.js、台詞＝name ありのみ）：
// - 凛の台詞の最長は14字（37件）。
//   桜の最長は13字、セレナの最長は14字（27件）、美咲12字、優奈12字。15字超は全作品で0件。
//   c263 は凛（face=smile・char=true を後半へ継承）、元の後続は jump=c431。
//   c267 は悠太（face/char なし）、元の後続は jump=c508。
//   c283 は高峰（face/char なし）、元の後続は jump=c386。
//   c304 は悠太（face/char なし）、元の後続は jump=c522。
//   c309 は真壁（face/char なし）、元の後続は jump=c632。
//   c312 は小野寺（face/char なし）、元の後続は jump=c176。
//   c316 は悠太（face/char なし）、元の後続は jump=c534。
//   c326 は凛（face=serious・char=true を後半へ継承）、元の後続は jump=c635。
// 方式は qa/edit_rin14_c170_c179_c220_c225_c227_c234_c247_c260.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c818〜c825（凛）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin14_c263_c267_c283_c304_c309_c312_c316_c326.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c263', 'c818', 8, '最終電車まであと', '……ううん、'],
  ['rin', 'c267', 'c819', 9, '聞かせてください。', '俺たちの、'],
  ['rin', 'c283', 'c820', 9, '凛くん、向こうでも', '焦るなよ。'],
  ['rin', 'c304', 'c821', 10, '本当に、いいんですか', 'これで、'],
  ['rin', 'c309', 'c822', 8, '……君、いい目を', 'しているね、'],
  ['rin', 'c312', 'c823', 7, '完璧です、感動', 'しました……。'],
  ['rin', 'c316', 'c824', 9, '凛さんがいなくなる', 'んですか、'],
  ['rin', 'c326', 'c825', 8, '明日の集合は8時', 'ちょうどよ、'],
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
console.log('OK: split c263/c267/c283/c304/c309/c312/c316/c326 -> c818..c825');
