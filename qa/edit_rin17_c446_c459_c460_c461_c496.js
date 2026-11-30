// W2 凛の17字行（c446・c459・c460・c461・c496）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin17.js 再利用、台詞＝name ありのみ）：
// - 凛の台詞の最長は17字（5件：c446・c459・c460・c461・c496）。
//   桜16字、美咲12字、優奈12字、セレナの最長は17字（27件）。
//   c446 は悠太、元の後続は jump=c90。c459 は悠太、元の後続は jump=c170。
//   c460 は真壁、元の後続は jump=c175。c461 は小野寺、元の後続は jump=c182。
//   c496 は悠太、元の後続は jump=c194。いずれも face・char・r18 なし。
// 方式は qa/edit_rin17_c358_c363_c388_c400_c401_c420_c424_c431.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c709〜c713（凛）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin17_c446_c459_c460_c461_c496.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c446', 'c709', 10, '知ってるんでしょう、', 'うちの事情を。'],
  ['rin', 'c459', 'c710', 12, '今日のカウントダウンは、', 'なるほど。'],
  ['rin', 'c460', 'c711', 10, '文句のつけようがない', '発表だったよ。'],
  ['rin', 'c461', 'c712', 12, '私の、私のミスなんです、', '本当です！'],
  ['rin', 'c496', 'c713', 10, '全部知っていたんだ、', '教授はずっと）'],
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
console.log('OK: split c446/c459/c460/c461/c496 -> c709..c713');
