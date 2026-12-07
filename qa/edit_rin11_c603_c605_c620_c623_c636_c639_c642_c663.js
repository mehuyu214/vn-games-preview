// W2 凛の11字行（c603・c605・c620・c623・c636・c639・c642・c663）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。桜は最長10字（53件）、美咲は最長10字（133件）、
//   凛は最長11字（13件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   12字超は全作品で0件。
//   c603 は小野寺（face/char なし）、元の後続は jump=c341。
//   c605 は真壁（face/char なし）、元の後続は jump=c87。
//   c620 は小野寺（face/char なし）、元の後続は jump=c293。
//   c623 は悠太（face/char なし）、元の後続は jump=c463。
//   c636 は悠太（face/char なし）、元の後続は jump=c77。
//   c639 は真壁（face/char なし）、元の後続は jump=c201。
//   c642 は凛（face=serious・char=true）、元の後続は jump=c68。
//   c663 は凛（face=shy・char=true）、元の後続は jump=c129。
// 方式は qa/edit_rin11_c585_c588_c590_c592_c593_c594_c595_c599.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// c603:5「行っちゃう」／c605:7「いるんだから、」／c620:5「やらかして」／c623:4「凛さん、」／
// c636:6「小野寺さん、」／c639:5「、本当に、」／c642:4「本当に、」／c663:7「どうするのよ、」。
// 新規ノード c1075〜c1082（凛、既存の c 番号の最大値は 1074）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin11_c603_c605_c620_c623_c636_c639_c642_c663.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c603', 'c1075', 5, '行っちゃう', 'んですかぁ、'],
  ['rin', 'c605', 'c1076', 7, 'いるんだから、', '安心だ。'],
  ['rin', 'c620', 'c1077', 5, 'やらかして', 'ないですか、'],
  ['rin', 'c623', 'c1078', 4, '凛さん、', 'これは勝ちだ、'],
  ['rin', 'c636', 'c1079', 6, '小野寺さん、', 'ほんとに。'],
  ['rin', 'c639', 'c1080', 5, '、本当に、', '羨ましいよ。'],
  ['rin', 'c642', 'c1081', 4, '本当に、', 'その通りです。'],
  ['rin', 'c663', 'c1082', 7, 'どうするのよ、', '私たち。'],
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
console.log('OK: split c603/c605/c620/c623/c636/c639/c642/c663 -> c1075..c1082');
