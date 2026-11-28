// W2 セレナの20字行8件（e94・e95・e104・e107・e117・e118・e122・e123）の分割（文面不変・分割のみ）
// 実測（qa/measure_serena20_e94_e95_e104_e107_e117_e118_e122_e123.js、台詞＝name ありのみ）：
// - セレナの台詞の最長は20字（39件：e94・e95・e104・e107・e117・e118・e122・e123・e127・e130・e137・e141・e142・e151・e152・e153・e159・e169・e179・e183・e185・e187・e190・e205・e206・e220・e221・e222・e227・e240・e243・e248・e249・e255・e257・e261・e263・e272・e282）。
//   桜の台詞最長は19字、美咲12字、優奈12字、凛の最長は19字。
//   e94 はセレナ、後続 e95。「あら、失言ですわね。」（10字）で分割。face=laugh・char=true を後半へ継承。
//   e95 はセレナ、後続 e96。「喉から足が出るほど、」（10字）で分割。face=confused・char=true を後半へ継承。
//   e104 はアラン、後続 e105。「候補筆頭、と言ってほしいな。」（14字）で分割。
//   e107 はセレナ、後続 e108。「先生、少しお話が。」（9字）で分割。face=serious・char=true を後半へ継承。
//   e117 はセレナ、後続 e118。「本当ですの！？　」（8字）で分割。face=surprise・char=true を後半へ継承。
//   e118 は悠太、後続 e119。「生徒のピンチですから。」（11字）で分割。
//   e122 は悠太、後続 e123。「それは、立場上できません。」（13字）で分割。
//   e123 はセレナ、後続 e124。「……そうですわよね。」（10字）で分割。face=sad・char=true を後半へ継承。
// 方式は qa/edit_serena20_e05_e07_e18_e28_e49_e55_e77_e88.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード e357〜e364（セレナ）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_serena20_e94_e95_e104_e107_e117_e118_e122_e123.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['serena', 'e94', 'e357', 10, 'あら、失言ですわね。', 'ふふ、ごめんなさい。'],
  ['serena', 'e95', 'e358', 10, '喉から足が出るほど、', '緊張しておりますの。'],
  ['serena', 'e104', 'e359', 14, '候補筆頭、と言ってほしいな。', 'ね、セレナ。'],
  ['serena', 'e107', 'e360', 9, '先生、少しお話が。', '庭まで来てくださいな。'],
  ['serena', 'e117', 'e361', 8, '本当ですの！？　', 'ありがとうございますわ！'],
  ['serena', 'e118', 'e362', 11, '生徒のピンチですから。', '見捨てられません。'],
  ['serena', 'e122', 'e363', 13, 'それは、立場上できません。', '教師ですから。'],
  ['serena', 'e123', 'e364', 10, '……そうですわよね。', '無理なお願いでした。'],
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
console.log('OK: split e94->e357, e95->e358, e104->e359, e107->e360, e117->e361, e118->e362, e122->e363, e123->e364');
