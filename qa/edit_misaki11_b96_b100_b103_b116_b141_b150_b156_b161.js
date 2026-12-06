// W2 美咲の11字行（b96・b100・b103・b116・b141・b150・b156・b161）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。桜は最長10字（53件）、美咲は最長11字（108件）、
//   凛は最長11字（93件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   12字超は全作品で0件。
//   b96 は悠太（face/char なし）、元の後続は jump=b883。
//   b100 は悠太（face/char なし）、元の後続は jump=b660。
//   b103 は藤井（face/char なし）、元の後続は jump=b661。
//   b116 は悠太（face/char なし）、元の後続は jump=b557。
//   b141 は店長（face/char なし）、元の後続は jump=b711。
//   b150 は悠太（face/char なし）、元の後続は jump=b663。
//   b156 は店長（face/char なし）、元の後続は jump=b929。
//   b161 は悠太（face/char なし）、元の後続は jump=b418。
// 方式は qa/edit_misaki11_b05_b43_b58_b65_b82_b87_b88_b91.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// b96:4「おかえり」／b100:3「なんて」／b103:6「さあ。そこは」／b116:3「台帳、」／
// b141:5「……ああ。」／b150:5「前の店主の」／b156:5「連絡先は、」／b161:5「藤井さん、」。
// 新規ノード b1242〜b1249（美咲、既存の b 番号の最大値は 1241）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki11_b96_b100_b103_b116_b141_b150_b156_b161.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b96', 'b1242', 4, 'おかえり', 'じゃないです、'],
  ['misaki', 'b100', 'b1243', 3, 'なんて', '言ったんですか。'],
  ['misaki', 'b103', 'b1244', 6, 'さあ。そこは', '寝たふりを'],
  ['misaki', 'b116', 'b1245', 3, '台帳、', '埃だらけですね。'],
  ['misaki', 'b141', 'b1246', 5, '……ああ。', '知ってるよ。'],
  ['misaki', 'b150', 'b1247', 5, '前の店主の', '……じゃあ、'],
  ['misaki', 'b156', 'b1248', 5, '連絡先は、', '知らないよ。'],
  ['misaki', 'b161', 'b1249', 5, '藤井さん、', 'いつの間に。'],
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
console.log('OK: split b96/b100/b103/b116/b141/b150/b156/b161 -> b1242..b1249');
