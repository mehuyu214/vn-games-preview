// W2 優奈の10字行（d04・d13・d27・d34・d44・d54・d64・d114）の分割（文面不変・分割のみ）
// 実測（qa/measure_yuna10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。桜は最長10字（53件）、美咲は最長10字（133件）、
//   凛は最長10字（122件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   11字超は全作品で0件。これで優奈の10字行は104件になる。
//   d04 は悠太（face/char なし）、元の後続は jump=d543。
//   d13 は悠太（face/char なし）、元の後続は jump=d594。
//   d27 は悠太（face/char なし）、元の後続は jump=d577。
//   d34 は悠太（face/char なし）、元の後続は jump=d806。
//   d44 は優奈（face=serious・char=true）、元の後続は jump=d934。
//   d54 は優奈（face=sad・char=true）、元の後続は jump=d1002。
//   d64 は優奈（face=sad・char=true）、元の後続は jump=d651。
//   d114 は悠太（face/char なし）、元の後続は jump=d1006。
// 方式は qa/edit_rin11_c681_c704_c724_c727_c728.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// d04:4「おはよう」／d13:5「優奈さん、」／d27:4「規則の話」／d34:4「言えない」／
// d44:5「わたしは、」／d54:4「手紙は、」／d64:4「任せる、」／d114:5「館長だった」。
// 新規ノード d1363〜d1370（優奈、既存の d 番号の最大値は 1362）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_yuna10_d04_d13_d27_d34_d44_d54_d64_d114.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['yuna', 'd04', 'd1363', 4, 'おはよう', 'ございます。'],
  ['yuna', 'd13', 'd1364', 5, '優奈さん、', 'この本……'],
  ['yuna', 'd27', 'd1365', 4, '規則の話', 'じゃなくて、'],
  ['yuna', 'd34', 'd1366', 4, '言えない', '理由がある、'],
  ['yuna', 'd44', 'd1367', 5, 'わたしは、', '規則を守る'],
  ['yuna', 'd54', 'd1368', 4, '手紙は、', '届かなかった'],
  ['yuna', 'd64', 'd1369', 4, '任せる、', 'だなんて……'],
  ['yuna', 'd114', 'd1370', 5, '館長だった', 'んですか、'],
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
console.log('OK: split d04/d13/d27/d34/d44/d54/d64/d114 -> d1363..d1370');
