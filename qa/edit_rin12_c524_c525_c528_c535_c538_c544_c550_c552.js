// W2 凛の12字行（c524・c525・c528・c535・c538・c544・c550・c552）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。凛12字は21件、桜は最長11字、美咲は最長11字、
//   優奈100件、セレナは最長11字。15字超は全作品で0件。
//   c524 は悠太（face/char なし）、元の後続は jump=c119。
//   c525 は凛（face=smile・char=true）、元の後続は jump=c123。
//   c528 は小野寺（face/char なし）、元の後続は jump=c216。
//   c535 は悠太（face/char なし）、元の後続は jump=c18。
//   c538 は悠太（face/char なし）、元の後続は jump=c149。
//   c544 は小野寺（face/char なし）、元の後続は jump=c80。
//   c550 は凛（face=surprise・char=true）、元の後続は jump=c159。
//   c552 は凛（face=shy・char=true）、元の後続は jump=c233。
// 方式は qa/edit_rin12_c459_c461_c469_c471_c492_c505_c514_c522.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// c524:3「全部、」／c525:4「やっと、」／c528:4「倒れたり」／c535:4「絶対に、」／
// c538:8「特定できますよ、」／c544:4「どうぞ、」／c550:5「その言葉、」／c552:7「本当に違うの、」。
// 新規ノード c974〜c981（凛、既存の c 番号の最大値は 973）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin12_c524_c525_c528_c535_c538_c544_c550_c552.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c524', 'c974', 3, '全部、', '最初から最後まで。'],
  ['rin', 'c525', 'c975', 4, 'やっと、', 'ここまで来たの。'],
  ['rin', 'c528', 'c976', 4, '倒れたり', 'しませんか……。'],
  ['rin', 'c535', 'c977', 4, '絶対に、', 'ただ事じゃない）'],
  ['rin', 'c538', 'c978', 8, '特定できますよ、', 'これで。'],
  ['rin', 'c544', 'c979', 4, 'どうぞ、', '食べてください！'],
  ['rin', 'c550', 'c980', 5, 'その言葉、', '胸に刻みます。'],
  ['rin', 'c552', 'c981', 7, '本当に違うの、', '今日はね。'],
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
console.log('OK: split c524/c525/c528/c535/c538/c544/c550/c552 -> c974..c981');
