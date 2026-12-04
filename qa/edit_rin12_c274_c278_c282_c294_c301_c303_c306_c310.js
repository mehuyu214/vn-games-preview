// W2 凛の12字行（c274・c278・c282・c294・c301・c303・c306・c310）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。凛12字は53件、桜は最長11字、美咲は最長11字、
//   優奈100件、セレナは最長11字。15字超は全作品で0件。
//   c274 は凛（face=sad・char=true）、元の後続は jump=c339。
//   c278 は凛（face=shy・char=true）、元の後続は jump=c384。
//   c282 は小野寺（face/char なし）、元の後続は jump=c385。
//   c294 は小野寺（face/char なし）、元の後続は jump=c74。
//   c301 は凛（face=smile・char=true）、元の後続は jump=c543。
//   c303 は凛（face=serious・char=true）、元の後続は jump=c630。
//   c306 は小野寺（face/char なし）、元の後続は jump=c631。
//   c310 は小野寺（face/char なし）、元の後続は jump=c661。
// 方式は qa/edit_rin12_c184_c193_c209_c224_c243_c246_c250_c252.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（c274:6「責任の取り方」／c278:7「あの夜のことは」／
// c282:4「私、私、」／c294:6「眠れなくて、」／c301:5「今日こそ、」／
// c303:5「残りは図3」／c306:7「きっと気のせい」／c310:7「手伝いますぅ、」）。
// 新規ノード c942〜c949（凛、既存の c 番号の最大値は 941）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin12_c274_c278_c282_c294_c301_c303_c306_c310.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c274', 'c942', 6, '責任の取り方', 'も込みでね。'],
  ['rin', 'c278', 'c943', 7, 'あの夜のことは', '忘れない。'],
  ['rin', 'c282', 'c944', 4, '私、私、', '頑張りますから。'],
  ['rin', 'c294', 'c945', 6, '眠れなくて、', 'ずっと……。'],
  ['rin', 'c301', 'c946', 5, '今日こそ、', '二人で乗るわよ'],
  ['rin', 'c303', 'c947', 5, '残りは図3', 'だけのはずよ、'],
  ['rin', 'c306', 'c948', 7, 'きっと気のせい', 'ですよね、'],
  ['rin', 'c310', 'c949', 7, '手伝いますぅ、', '本当です、'],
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
console.log('OK: split c274/c278/c282/c294/c301/c303/c306/c310 -> c942..c949');
