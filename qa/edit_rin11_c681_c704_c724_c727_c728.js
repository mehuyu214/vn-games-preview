// W2 凛の11字行（c681・c704・c724・c727・c728）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。桜は最長10字（53件）、美咲は最長10字（133件）、
//   凛は最長11字（5件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   12字超は全作品で0件。これで凛の11字行は0件になる。
//   c681 は凛（face=serious・char=true）、元の後続は jump=c295。
//   c704 は小野寺（face/char なし）、元の後続は jump=c112。
//   c724 は凛（face=love・char=true）、元の後続は jump=c430。
//   c727 は凛（face=cry・char=true）、元の後続は jump=c435。
//   c728 は悠太（face/char なし）、元の後続は jump=c530。
// 方式は qa/edit_rin11_c603_c605_c620_c623_c636_c639_c642_c663.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// c681:5「知っていて」／c704:4「ご無事を」／c724:6「これからも、」／
// c727:8「……ありがとう、」／c728:4「ちゃんと」。
// 新規ノード c1083〜c1087（凛、既存の c 番号の最大値は 1082）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin11_c681_c704_c724_c727_c728.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c681', 'c1083', 5, '知っていて', 'も同じこと。'],
  ['rin', 'c704', 'c1084', 4, 'ご無事を', '祈ってまして！'],
  ['rin', 'c724', 'c1085', 6, 'これからも、', '隣にいて。'],
  ['rin', 'c727', 'c1086', 8, '……ありがとう、', '悠太。'],
  ['rin', 'c728', 'c1087', 4, 'ちゃんと', '考えますから、'],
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
console.log('OK: split c681/c704/c724/c727/c728 -> c1083..c1087');
