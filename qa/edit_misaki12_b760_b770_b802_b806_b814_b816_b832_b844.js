// W2 美咲の12字行先頭8件（b760・b770・b802・b806・b814・b816・b832・b844）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki12.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は12字。美咲12字は16件、桜は最長11字、凛85件、優奈100件、
//   セレナは最長11字。15字超は全作品で0件。
//   b760 は悠太（face/char なし）、元の後続は jump=b536。
//   b770 は美咲（face=serious・char=true）、元の後続は jump=b465。
//   b802 は悠太（face/char なし）、元の後続は jump=b452。
//   b806 は悠太（face/char なし）、元の後続は jump=b638。
//   b814 は美咲（face=smile）、元の後続は jump=b591。
//   b816 は藤井（face/char なし）、元の後続は jump=b106。
//   b832 は悠太（face/char なし）、元の後続は jump=b473。
//   b844 は美咲（face=sad）、元の後続は jump=b344。
// 方式は qa/edit_misaki12_b695_b697_b705_b712_b732_b733_b746_b748.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は語の切れ目を選んだ（b760:6「話せる時で、」／b770:6「本当に、来て」／
// b802:7「持ち主来店まで」／b806:6「美咲の父親の」／b814:4「よっぽど」／
// b816:6「ホテルのメモ」／b832:6「海外の雨の街」／b844:6「ありがとう、」）。
// 新規ノード b1218〜b1225（美咲、既存の b 番号の最大値は 1217）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki12_b760_b770_b802_b806_b814_b816_b832_b844.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b760', 'b1218', 6, '話せる時で、', 'いいですよ。'],
  ['misaki', 'b770', 'b1219', 6, '本当に、来て', 'くれるかな。'],
  ['misaki', 'b802', 'b1220', 7, '持ち主来店まで', '永久保管。'],
  ['misaki', 'b806', 'b1221', 6, '美咲の父親の', 'ものだった、'],
  ['misaki', 'b814', 'b1222', 4, 'よっぽど', '罰当たりだもん。'],
  ['misaki', 'b816', 'b1223', 6, 'ホテルのメモ', '用紙に、住所'],
  ['misaki', 'b832', 'b1224', 6, '海外の雨の街', 'を歩いてる。'],
  ['misaki', 'b844', 'b1225', 6, 'ありがとう、', 'ございます。'],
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
console.log('OK: split b760/b770/b802/b806/b814/b816/b832/b844 -> b1218..b1225');
