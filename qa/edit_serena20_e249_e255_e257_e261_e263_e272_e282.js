// W2 セレナの20字行残り7件（e249・e255・e257・e261・e263・e272・e282）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena20_e249_e255_e257_e261_e263_e272_e282.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は20字（7件：e249・e255・e257・e261・e263・e272・e282）。
//   桜の台詞最長は19字、美咲12字、優奈12字、凛の最長は19字。これで全作品の台詞最長は19字以下になる。
//   e249 はセレナ、後続 e250。「運命、って言葉は嫌いですわ。」（14字）で分割。face=smile・char=true を後半へ継承。
//   e255 はセレナ、後続 e256。「今夜は、先生じゃなくて、」（12字）で分割。face=love・char=true を後半へ継承。
//   e257 はセレナ、後続 e258。「判定は済みましたわ。」（10字）で分割。face=pleasure・char=true を後半へ継承。
//   e261 はセレナ、後続 e262。「わたしも……ああっ、」（10字）で分割。face=ecstasy・char=true を後半へ継承。
//   e263 はセレナ、後続 e264。「おはよう、ですわ。」（9字）で分割。face=sleepy・char=true を後半へ継承。
//   e272 はグレゴリー、後続 e273。「保留は、不合格と同義です。」（13字）で分割。
//   e282 は悠太、後続 e283。「ベルタさん、お世話になりました。」（16字）で分割。
// 方式は qa/edit_serena20_e206_e220_e221_e222_e227_e240_e243_e248.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e389〜e395（セレナ）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena20_e249_e255_e257_e261_e263_e272_e282.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e249', 'e389', 14, '運命、って言葉は嫌いですわ。', '安っぽくて。'],
  ['serena', 'e255', 'e390', 12, '今夜は、先生じゃなくて、', '悠太、と呼ぶわ。'],
  ['serena', 'e257', 'e391', 10, '判定は済みましたわ。', '合格の、ご褒美です。'],
  ['serena', 'e261', 'e392', 10, 'わたしも……ああっ、', '悠太……大好き……！'],
  ['serena', 'e263', 'e393', 9, 'おはよう、ですわ。', '……ふふ、照れますわ。'],
  ['serena', 'e272', 'e394', 13, '保留は、不合格と同義です。', '遺言の定めで。'],
  ['serena', 'e282', 'e395', 16, 'ベルタさん、お世話になりました。', '判定も。'],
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
console.log('OK: split e249->e389, e255->e390, e257->e391, e261->e392, e263->e393, e272->e394, e282->e395');
