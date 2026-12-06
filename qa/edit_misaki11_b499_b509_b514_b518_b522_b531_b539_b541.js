// W2 美咲の11字行（b499・b509・b514・b518・b522・b531・b539・b541）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。桜は最長10字（53件）、美咲は最長11字（60件）、
//   凛は最長11字（93件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   12字超は全作品で0件。
//   b499 は美咲（face=sad）、元の後続は jump=b248。
//   b509 は美咲（face=sad）、元の後続は jump=b92。
//   b514 は美咲（face=serious）、元の後続は jump=b827。
//   b518 は悠太（face/char なし）、元の後続は jump=b789。
//   b522 は悠太（face/char なし）、元の後続は jump=b829。
//   b531 は美咲（face=serious・char=true）、元の後続は jump=b159。
//   b539 は美咲（face=smile・char=true）、元の後続は jump=b681。
//   b541 は悠太（face/char なし）、元の後続は jump=b909。
// 方式は qa/edit_misaki11_b445_b446_b450_b451_b460_b477_b481_b496.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// b499:7「今日は、まだ、」／b509:5「顔が違う。」／b514:5「わたしは、」／b518:6「約束します、」／
// b522:8「『店に置いとけ』」／b531:4「今さら、」／b539:7「廃棄のお弁当、」／b541:5「目が完全に」。
// 新規ノード b1290〜b1297（美咲、既存の b 番号の最大値は 1289）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki11_b499_b509_b514_b518_b522_b531_b539_b541.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b499', 'b1290', 7, '今日は、まだ、', 'その……'],
  ['misaki', 'b509', 'b1291', 5, '顔が違う。', '声も、背丈も'],
  ['misaki', 'b514', 'b1292', 5, 'わたしは、', '父のことを、'],
  ['misaki', 'b518', 'b1293', 6, '約束します、', '美咲さん。'],
  ['misaki', 'b522', 'b1294', 8, '『店に置いとけ』', 'って、'],
  ['misaki', 'b531', 'b1295', 4, '今さら、', '変えられません'],
  ['misaki', 'b539', 'b1296', 7, '廃棄のお弁当、', '出たよ。'],
  ['misaki', 'b541', 'b1297', 5, '目が完全に', '笑ってますよ'],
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
console.log('OK: split b499/b509/b514/b518/b522/b531/b539/b541 -> b1290..b1297');
