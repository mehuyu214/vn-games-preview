// W2 セレナの14字行先頭8件（e21・e23・e24・e34・e44・e52・e83・e84）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena14.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は14字（27件：e21,e23,e24,e34,e44,e52,e83,e84,e85,e104,e120,e151,e169,e227,e240,e249,e322,e326,e337,e344,e384,e415,e417,e419,e426,e432,e434）。
//   桜の最長は13字、凛の最長は13字、美咲12字、優奈12字。15字超は全作品で0件。
//   e21 はセレナ（face=smile・char=true を後半へ継承）、元の後続は jump=e300。
//   e23 はセレナ（face=serious・char=true を後半へ継承）、元の後続は jump=e316。
//   e24 は悠太（face/char なし）、元の後続は jump=e317。
//   e34 は悠太（face/char なし）、元の後続は jump=e301。
//   e44 はセレナ（face=wink・char=true を後半へ継承）、元の後続は jump=e323。
//   e52 は悠太（face/char なし）、元の後続は jump=e305。
//   e83 はベルタ（face/char なし）、元の後続は jump=e413。
//   e84 はセレナ（face=shy・char=true を後半へ継承）、元の後続は jump=e307。
// 方式は qa/edit_rin14_c511_c513_c517_c527_c531.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e562〜e569（セレナ、既存の e 番号の最大値は 561）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena14_e21_e23_e24_e34_e44_e52_e83_e84.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e21', 'e562', 8, '先生、今日の課題', 'は何ですの？'],
  ['serena', 'e23', 'e563', 8, '猫の足も借りたい', '、ですわね。'],
  ['serena', 'e24', 'e564', 5, '手、です。', '足じゃありませんよ'],
  ['serena', 'e34', 'e565', 8, '（……今の朗読、', '完璧だった。'],
  ['serena', 'e44', 'e566', 8, 'では、秘密にして', 'くださいな。'],
  ['serena', 'e52', 'e567', 5, '生徒に嘘を', 'つかれたままでは、'],
  ['serena', 'e83', 'e568', 7, '判定、お二人の', '距離が近づいて'],
  ['serena', 'e84', 'e569', 8, 'ベルタ、そんなに', '近いですの？'],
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
console.log('OK: split e21/e23/e24/e34/e44/e52/e83/e84 -> e562..e569');
