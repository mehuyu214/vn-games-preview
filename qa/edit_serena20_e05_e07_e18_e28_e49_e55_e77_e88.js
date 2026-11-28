// W2 セレナの20字行8件（e05・e07・e18・e28・e49・e55・e77・e88）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena20_e05_e07_e18_e28_e49_e55_e77_e88.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は20字（47件：e05・e07・e18・e28・e49・e55・e77・e88・e94・e95・e104・e107・e117・e118・e122・e123・e127・e130・e137・e141・e142・e151・e152・e153・e159・e169・e179・e183・e185・e187・e190・e205・e206・e220・e221・e222・e227・e240・e243・e248・e249・e255・e257・e261・e263・e272・e282）。
//   桜の台詞最長は19字、美咲12字、優奈12字、凛の最長は19字。
//   e05 は悠太、後続 e06。「（初対面で判定された」（10字）で分割。
//   e07 は悠太、後続 e08。「（百枚！？　いったい」（10字）で分割。
//   e18 はセレナ、後続 e19。「ベルタ、判定は結構ですわ。」（13字）で分割。face=angry・char=true を後半へ継承。
//   e28 は悠太、後続 e29。「あ、ありがとうございます。」（13字）で分割。
//   e49 はベルタ、後続 e50。「最初からです。」（7字）で分割。
//   e55 は悠太、後続 e56。「言える日は、来るんですか？」（13字）で分割。
//   e77 はセレナ、後続 e78。「バラは、嘘をつきませんわ。」（13字）で分割。face=smile・char=true を後半へ継承。
//   e88 はセレナ、後続 e89。「開ける資格のある人が、」（11字）で分割。face=smile・char=true を後半へ継承。
// 方式は qa/edit_rin20_c372_c384_c385_c433_c471.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e349〜e356（セレナ）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena20_e05_e07_e18_e28_e49_e55_e77_e88.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e05', 'e349', 10, '（初対面で判定された', '……しかも減点まで）'],
  ['serena', 'e07', 'e350', 10, '（百枚！？　いったい', '誰が撮ったんだ……）'],
  ['serena', 'e18', 'e351', 13, 'ベルタ、判定は結構ですわ。', 'お茶の用意を。'],
  ['serena', 'e28', 'e352', 13, 'あ、ありがとうございます。', 'いただきます。'],
  ['serena', 'e49', 'e353', 7, '最初からです。', 'お茶が冷めてしまいますよ。'],
  ['serena', 'e55', 'e354', 13, '言える日は、来るんですか？', '　セレナさん。'],
  ['serena', 'e77', 'e355', 13, 'バラは、嘘をつきませんわ。', '正直な花です。'],
  ['serena', 'e88', 'e356', 11, '開ける資格のある人が、', 'いつか開けますの。'],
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
console.log('OK: split e05->e349, e07->e350, e18->e351, e28->e352, e49->e353, e55->e354, e77->e355, e88->e356');
