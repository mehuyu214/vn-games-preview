// W2 美咲の12字行先頭8件（b663・b670・b672・b676・b681・b683・b684・b694）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。美咲12字は32件、桜は最長11字、凛85件、優奈100件、
//   セレナは最長11字。15字超は全作品で0件。
//   b663 は悠太（face/char なし）、元の後続は jump=b416。
//   b670 は美咲（face=sad・char=true）、元の後続は jump=b375。
//   b672 は美咲（face=serious・char=true）、元の後続は jump=b349。
//   b676 は美咲（face=surprise・char なし）、元の後続は jump=b529。
//   b681 は美咲（face=smile・char=true）、元の後続は jump=b03。
//   b683 は悠太（face/char なし）、元の後続は jump=b300。
//   b684 は美咲（face=surprise・char なし）、元の後続は jump=b334。
//   b694 は悠太（face/char なし）、元の後続は jump=b469。
// 方式は qa/edit_misaki12_b620_b623_b625_b626_b640_b648_b660_b661.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（b663:5「店長が言い」／b670:6「開けてみよう」／
// b672:6「そのままが、」／b676:6「エアメール、」／b681:6「今日は唐揚げ」／
// b683:5「雨の日だけ」／b684:5「今、どこに」／b694:4「……俺で」）。
// 新規ノード b1202〜b1209（美咲、既存の b 番号の最大値は 1201）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki12_b663_b670_b672_b676_b681_b683_b684_b694.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b663', 'b1202', 5, '店長が言い', '続けてたのは、'],
  ['misaki', 'b670', 'b1203', 6, '開けてみよう', '、この傘を。'],
  ['misaki', 'b672', 'b1204', 6, 'そのままが、', '誠実だよね。'],
  ['misaki', 'b676', 'b1205', 6, 'エアメール、', '届いてるよ。'],
  ['misaki', 'b681', 'b1206', 6, '今日は唐揚げ', 'が余ってるの'],
  ['misaki', 'b683', 'b1207', 5, '雨の日だけ', '出勤する先輩。'],
  ['misaki', 'b684', 'b1208', 5, '今、どこに', 'いるんですか。'],
  ['misaki', 'b694', 'b1209', 4, '……俺で', '、いいんですね。'],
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
console.log('OK: split b663/b670/b672/b676/b681/b683/b684/b694 -> b1202..b1209');
