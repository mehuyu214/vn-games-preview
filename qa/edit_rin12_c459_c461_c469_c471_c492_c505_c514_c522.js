// W2 凛の12字行（c459・c461・c469・c471・c492・c505・c514・c522）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。凛12字は29件、桜は最長11字、美咲は最長11字、
//   優奈100件、セレナは最長11字。15字超は全作品で0件。
//   c459 は悠太（face/char なし）、元の後続は jump=c710。
//   c461 は小野寺（face/char なし）、元の後続は jump=c712。
//   c469 は凛（face=sad・char=true）、元の後続は jump=c738。
//   c471 は悠太（face/char なし）、元の後続は jump=c619。
//   c492 は凛（face=serious・char=true）、元の後続は jump=c740。
//   c505 は凛（face=ecstasy・char=true・r18=true）、元の後続は jump=c254。
//   c514 は悠太（face/char なし）、元の後続は jump=c743。
//   c522 は悠太（face/char なし）、元の後続は jump=c21。
// 方式は qa/edit_rin12_c386_c395_c398_c409_c410_c454_c456_c458.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// c459:3「今日の」／c461:3「私の、」／c469:4「あなたは」／c471:8「痛くないですか、」／
// c492:5「訂正文書に」／c505:5「……好き、」／c514:5「確かな真実」／c522:4「凛さん、」。
// 新規ノード c966〜c973（凛、既存の c 番号の最大値は 965）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin12_c459_c461_c469_c471_c492_c505_c514_c522.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c459', 'c966', 3, '今日の', 'カウントダウンは、'],
  ['rin', 'c461', 'c967', 3, '私の、', '私のミスなんです、'],
  ['rin', 'c469', 'c968', 4, 'あなたは', '止めてくれたわ、'],
  ['rin', 'c471', 'c969', 8, '痛くないですか、', '凛さん、'],
  ['rin', 'c492', 'c970', 5, '訂正文書に', '添えましょう、'],
  ['rin', 'c505', 'c971', 5, '……好き、', '好きなの……！'],
  ['rin', 'c514', 'c972', 5, '確かな真実', 'ってやつです、'],
  ['rin', 'c522', 'c973', 4, '凛さん、', '後悔しませんか。'],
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
console.log('OK: split c459/c461/c469/c471/c492/c505/c514/c522 -> c966..c973');
