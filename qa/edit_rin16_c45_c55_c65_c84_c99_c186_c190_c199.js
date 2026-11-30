// W2 凛の16字行（c45・c55・c65・c84・c99・c186・c190・c199）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin16.js 新規、台詞＝name ありのみ）：
// - 凛の台詞の最長は16字（30件：c45・c55・c65・c84・c99・c186・c190・c199・c201・c257・c259・c284・c285・c290・c325・c331・c340・c376・c378・c383・c404・c408・c416・c458・c469・c487・c492・c495・c499・c514）。
//   桜15字、美咲12字、優奈12字、セレナの最長は16字（13件）。
//   c45 は凛、face=smile・char=true、元の後続は jump=c324。c55 は凛、face=serious・char=true、元の後続は jump=c442。
//   c65 は高峰、元の後続は jump=c488。c84 は真壁、元の後続は jump=c330。
//   c99 は小野寺、元の後続は jump=c310。c186 は凛、face=serious・char=true、元の後続は jump=c298。
//   c190 は高峰、元の後続は jump=c376。c199 は凛、face=surprise・char=true、元の後続は jump=c378。いずれも r18 なし。
// 方式は qa/edit_rin17_c446_c459_c460_c461_c496.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c714〜c721（凛）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin16_c45_c55_c65_c84_c99_c186_c190_c199.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c45', 'c714', 10, '小野寺、あなたはもう', '帰りなさい。'],
  ['rin', 'c55', 'c715', 4, '正解よ。', '近づかないのが一番安全。'],
  ['rin', 'c65', 'c716', 3, 'ほう。', '誤差ゼロで進んでいるのかい'],
  ['rin', 'c84', 'c717', 8, '学会の事前照合が', '始まるそうだよ。'],
  ['rin', 'c99', 'c718', 6, 'せ、先輩！　', '私も今夜は残ります、'],
  ['rin', 'c186', 'c719', 8, '真壁先生、教授。', 'これが全てです。'],
  ['rin', 'c190', 'c720', 10, '凛くん、小野寺くん。', 'よく言った。'],
  ['rin', 'c199', 'c721', 9, '悠太、あなたは関係', '……ないはず、'],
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
console.log('OK: split c45/c55/c65/c84/c99/c186/c190/c199 -> c714..c721');
