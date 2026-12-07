// W2 凛の11字行（c417・c423・c425・c429・c431・c434・c441・c444）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。桜は最長10字（53件）、美咲は最長10字（133件）、
//   凛は最長11字（61件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   12字超は全作品で0件。
//   c417 は小野寺（face/char なし）、元の後続は jump=c647。
//   c423 は凛（face=surprise・char=true）、元の後続は jump=c648。
//   c425 は凛（face=shy・char=true）、元の後続は jump=c552。
//   c429 は凛（face=shy・char=true・r18=true）、元の後続は jump=c669。
//   c431 は凛（face=smile・char=true）、元の後続は jump=c708。
//   c434 は悠太（face/char なし）、元の後続は jump=c589。
//   c441 は凛（face=sleepy・char=true）、元の後続は jump=c572。
//   c444 は悠太（face/char なし）、元の後続は jump=c672。
// 方式は qa/edit_rin11_c355_c361_c376_c385_c391_c411_c412_c414.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// c417:7「……すみません」／c423:6「全部、守れた」／c425:5「データの話」／c429:5「今夜は、女」／
// c431:7「もう数えなくて」／c434:4「誤差ゼロ」／c441:6「私の12分、」／c444:3「いつの」。
// 新規ノード c1027〜c1034（凛、既存の c 番号の最大値は 1026）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin11_c417_c423_c425_c429_c431_c434_c441_c444.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c417', 'c1027', 7, '……すみません', 'でした、'],
  ['rin', 'c423', 'c1028', 6, '全部、守れた', 'んですね、'],
  ['rin', 'c425', 'c1029', 5, 'データの話', 'じゃないの、'],
  ['rin', 'c429', 'c1030', 5, '今夜は、女', 'として見て、'],
  ['rin', 'c431', 'c1031', 7, 'もう数えなくて', 'いいか、'],
  ['rin', 'c434', 'c1032', 4, '誤差ゼロ', 'でいてください'],
  ['rin', 'c441', 'c1033', 6, '私の12分、', '正確だった'],
  ['rin', 'c444', 'c1034', 3, 'いつの', '書き込みなんだ、'],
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
console.log('OK: split c417/c423/c425/c429/c431/c434/c441/c444 -> c1027..c1034');
