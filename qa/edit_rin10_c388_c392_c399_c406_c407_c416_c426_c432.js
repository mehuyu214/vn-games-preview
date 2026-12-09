// W2 凛の10字行先頭8件（c388・c392・c399・c406・c407・c416・c426・c432）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin10.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は10字。凛は最長10字（60件）、桜は最長9字（0件）、
//   美咲は最長9字（0件）、優奈は最長9字（0件）、
//   セレナは最長10字（81件）。11字超は全作品で0件。
//   c388 は小野寺（face/char なし）、元の後続は jump=c703。
//   c392 は凛（face=sad・char=true を後半へ継承）、元の後続は jump=c588。
//   c399 は凛（face=surprise・char=true を後半へ継承）、元の後続は jump=c111。
//   c406 は凛（face=laugh・char=true を後半へ継承）、元の後続は jump=c133。
//   c407 は凛（face=serious・char=true を後半へ継承）、元の後続は jump=c644。
//   c416 は小野寺（face/char なし）、元の後続は jump=c736。
//   c426 は凛（face=surprise・char=true を後半へ継承）、元の後続は jump=c571。
//   c432 は悠太（face/char なし）、元の後続は jump=c670。
// 方式は qa/edit_rin10_c350_c352_c357_c368_c373_c381_c383_c384.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// c388:5「全部終わり」／c392:8「サンプルみたいに」／c399:3「確か、」／c406:4「合格よ、」／
// c407:7「今日も乗らない」／c416:6「　貼り間違え」／c426:5「誤差ゼロで」／c432:7「俺たちの家に、」。
// 新規ノード c1150〜c1157（凛、既存の c 番号の最大値は 1149）。
// ノードID不変（既存IDの変更なし）。全員成人・合意ありは維持。
// 使い方: node qa/edit_rin10_c388_c392_c399_c406_c407_c416_c426_c432.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c388', 'c1150', 5, '全部終わり', 'ましたぁ、'],
  ['rin', 'c392', 'c1151', 8, 'サンプルみたいに', '頑固'],
  ['rin', 'c399', 'c1152', 3, '確か、', '命令したのに。'],
  ['rin', 'c406', 'c1153', 4, '合格よ、', 'その濃さは。'],
  ['rin', 'c407', 'c1154', 7, '今日も乗らない', 'けどね'],
  ['rin', 'c416', 'c1155', 6, '　貼り間違え', 'たのは、'],
  ['rin', 'c426', 'c1156', 5, '誤差ゼロで', '言われたわ'],
  ['rin', 'c432', 'c1157', 7, '俺たちの家に、', '二人で'],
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
console.log('OK: split c388/c392/c399/c406/c407/c416/c426/c432 -> c1150..c1157');
