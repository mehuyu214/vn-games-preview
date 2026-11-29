// W2 桜の19字行全6件（a114・a142・a159・a163・a180・a317）と凛の19字行先頭2件（c71・c85）の分割（文面不変・分割のみ）
// 実測（qa/measure_19_sakura_rin_serena.js、台詞＝name ありのみ）：
// - 桜の台詞の最長は19字（6件：a114・a142・a159・a163・a180・a317）。
//   美咲12字、優奈12字、凛の最長は19字（33件）、セレナの最長は19字（65件）。
//   これで桜の台詞最長は18字以下になる。
//   a114 は悠太、後続 a115。「（逃げないのは写真で、」（11字）で分割。
//   a142 は悠太、元の jump=a312。「（……今夜は、」（7字）で分割。
//   a159 は悠太、元の jump=a318。「（今のは平らじゃない。」（11字）で分割。
//   a163 はミキ、後続 a164。「あんた、また来たの。」（10字）で分割。
//   a180 は悠太、元の jump=a188。「（この人も、フィルムに」（11字）で分割。
//   a317 はさくら、元の jump=a304。「絶対に開けるな、」（8字）で分割。face=smile・char=true を後半へ継承。
//   c71 は小野寺、元の jump=c293。「悠太さん……私、」（8字）で分割。
//   c85 は小野寺、元の jump=c359。「な、生データ……提、」（10字）で分割。
// 方式は qa/edit_serena20_e249_e255_e257_e261_e263_e272_e282.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード a392〜a397（桜）・c620〜c621（凛）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_sakura19_a114_a142_a159_a163_a180_a317_rin19_c71_c85.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['sakura', 'a114', 'a392', 11, '（逃げないのは写真で、', 'お前は逃げてる）'],
  ['sakura', 'a142', 'a393', 7, '（……今夜は、', '知らないふりをしよう）。'],
  ['sakura', 'a159', 'a394', 11, '（今のは平らじゃない。', '柔らかい嘘だ）。'],
  ['sakura', 'a163', 'a395', 10, 'あんた、また来たの。', '……隣の人、会場の'],
  ['sakura', 'a180', 'a396', 11, '（この人も、フィルムに', '怯えてるだけか）'],
  ['sakura', 'a317', 'a397', 8, '絶対に開けるな、', 'って言ったフィルムを。'],
  ['rin', 'c71', 'c620', 8, '悠太さん……私、', 'やらかしてないですか、'],
  ['rin', 'c85', 'c621', 10, 'な、生データ……提、', '出……ですかぁ……'],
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
console.log('OK: split a114->a392, a142->a393, a159->a394, a163->a395, a180->a396, a317->a397, c71->c620, c85->c621');
