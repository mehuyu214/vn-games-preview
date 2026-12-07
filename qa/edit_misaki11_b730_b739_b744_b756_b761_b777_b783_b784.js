// W2 美咲の11字行（b730・b739・b744・b756・b761・b777・b783・b784）の分割（文面不変・分割のみ）
// 実測（qa/measure_misaki11.js、台詞＝name ありのみ）：
// - 全作品の台詞の最長は11字。桜は最長10字（53件）、美咲は最長11字（36件）、
//   凛は最長11字（93件）、優奈は最長10字（112件）、セレナは最長10字（81件）。
//   12字超は全作品で0件。
//   b730 は美咲（face=smile・char=true）、元の後続は jump=b259。
//   b739 は美咲（face=shy）、元の後続は jump=b463。
//   b744 は美咲（face=sad・char=true）、元の後続は jump=b65。
//   b756 は相沢（face/char なし）、元の後続は jump=b296。
//   b761 は藤井（face/char なし）、元の後続は jump=b599。
//   b777 は美咲（face=smile・char=true）、元の後続は jump=b18。
//   b783 は美咲（face=surprise）、元の後続は jump=b136。
//   b784 は相沢（face/char なし）、元の後続は jump=b213。
// 方式は qa/edit_misaki11_b634_b649_b678_b680_b700_b707_b717_b720.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 切り位置は measure の文字インデックス表示から転記（目視の数え間違い防止）。
// b730:6「今日は唐揚げ」／b739:5「悠太くん、」／b744:5「店長にも、」／b756:3「少し、」／
// b761:5「窓の外を見」／b777:5「それとも、」／b783:5「冗談じゃ、」／b784:6「来てくれて、」。
// 新規ノード b1314〜b1321（美咲、既存の b 番号の最大値は 1313）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_misaki11_b730_b739_b744_b756_b761_b777_b783_b784.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['misaki', 'b730', 'b1314', 6, '今日は唐揚げ', 'が余ってる'],
  ['misaki', 'b739', 'b1315', 5, '悠太くん、', '隣で見てて。'],
  ['misaki', 'b744', 'b1316', 5, '店長にも、', '藤井さんにも'],
  ['misaki', 'b756', 'b1317', 3, '少し、', 'よろしいですか。'],
  ['misaki', 'b761', 'b1318', 5, '窓の外を見', 'て言ったの。'],
  ['misaki', 'b777', 'b1319', 5, 'それとも、', '何かお探しで'],
  ['misaki', 'b783', 'b1320', 5, '冗談じゃ、', 'ないですよね'],
  ['misaki', 'b784', 'b1321', 6, '来てくれて、', 'ありがとう'],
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
console.log('OK: split b730/b739/b744/b756/b761/b777/b783/b784 -> b1314..b1321');
