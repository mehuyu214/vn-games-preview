// W2 凛の10字行先頭8件（c334・c336・c337・c339・c340・c344・c346・c349）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。凛は最長10字（76件）、桜は最長9字（0件）、
//   美咲は最長9字（0件）、優奈は最長9字（0件）、
//   セレナは最長10字（81件）。11字超は全作品で0件。
//   c334 は凛（face=serious・char=true を後半へ継承）、元の後続は jump=c583。
//   c336 は凛（face=angry・char=true を後半へ継承）、元の後続は jump=c545。
//   c337 は悠太（face/char なし）、元の後続は jump=c662。
//   c339 は凛（face=sad・char=true を後半へ継承）、元の後続は jump=c584。
//   c340 は悠太（face/char なし）、元の後続は jump=c730。
//   c344 は凛（face=serious・char=true を後半へ継承）、元の後続は jump=c585。
//   c346 は悠太（face/char なし）、元の後続は jump=c826。
//   c349 は凛（face=serious・char=true を後半へ継承）、元の後続は jump=c561。
// 方式は qa/edit_rin10_c300_c304_c307_c311_c313_c314_c323_c328.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// c334:6「提出は訂正版」／c336:3「今は、」／c337:4「凛さんは」／c339:7「研究室は続く。」／
// c340:4「凛さん、」／c344:5「n数と同じ」／c346:5「聞き間違い」／c349:7「椅子に座って、」。
// 新規ノード c1134〜c1141（凛、既存の c 番号の最大値は 1133）。
// ノードID不変（既存IDの変更なし）。全員成人・合意ありは維持。
// 使い方: node qa/edit_rin10_c334_c336_c337_c339_c340_c344_c346_c349.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c334', 'c1134', 6, '提出は訂正版', 'でいく、'],
  ['rin', 'c336', 'c1135', 3, '今は、', 'その時じゃ——'],
  ['rin', 'c337', 'c1136', 4, '凛さんは', '大丈夫です、'],
  ['rin', 'c339', 'c1137', 7, '研究室は続く。', 'それで'],
  ['rin', 'c340', 'c1138', 4, '凛さん、', '俺のことは、'],
  ['rin', 'c344', 'c1139', 5, 'n数と同じ', 'だけ、静か'],
  ['rin', 'c346', 'c1140', 5, '聞き間違い', 'ですよね、'],
  ['rin', 'c349', 'c1141', 7, '椅子に座って、', '悠太。'],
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
console.log('OK: split c334/c336/c337/c339/c340/c344/c346/c349 -> c1134..c1141');
