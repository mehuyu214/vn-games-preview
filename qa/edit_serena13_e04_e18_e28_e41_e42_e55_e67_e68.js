// W2 セレナの13字行先頭8件（e04・e18・e28・e41・e42・e55・e67・e68）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena13.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は13字（36件）。
//   桜の最長は12字、凛の最長は12字、美咲12字、優奈12字。15字超は全作品で0件。
//   e04 はベルタ（face/char なし）、元の後続は jump=e290。
//   e18 はセレナ（face=angry・char=true）、元の後続は jump=e351。
//   e28 は悠太（face/char なし）、元の後続は jump=e352。
//   e41 は悠太（face/char なし）、元の後続は jump=e304。
//   e42 はセレナ（face=smile・char=true）、元の後続は jump=e534。
//   e55 は悠太（face/char なし）、元の後続は jump=e354。
//   e67 はグレゴリー（face/char なし）、元の後続は jump=e294。
//   e68 はベルタ（face/char なし）、元の後続は jump=e465。
// 方式は qa/edit_rin13_c518_c526_c539_c545_c563_c716_c725.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e589〜e596（セレナ、既存の e 番号の最大値は 588）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena13_e04_e18_e28_e41_e42_e55_e67_e68.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e04', 'e589', 7, '判定、到着が三', '分遅れです。'],
  ['serena', 'e18', 'e590', 7, 'ベルタ、判定は', '結構ですわ。'],
  ['serena', 'e28', 'e591', 7, 'あ、ありがとう', 'ございます。'],
  ['serena', 'e41', 'e592', 7, '（敬語まで完璧', 'じゃないか。'],
  ['serena', 'e42', 'e593', 7, '……見てしまい', 'ましたわね、'],
  ['serena', 'e55', 'e594', 7, '言える日は、来', 'るんですか？'],
  ['serena', 'e67', 'e595', 7, '守秘義務がござ', 'いますので、'],
  ['serena', 'e68', 'e596', 7, '判定、この男は', '面白くない。'],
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
console.log('OK: split e04/e18/e28/e41/e42/e55/e67/e68 -> e589..e596');
