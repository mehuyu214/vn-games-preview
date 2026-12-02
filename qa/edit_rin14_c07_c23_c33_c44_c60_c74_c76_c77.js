// W2 凛の14字行先頭8件（c07・c23・c33・c44・c60・c74・c76・c77）の分割（文面不変・分割のみ）
// 実測（qa/measure_rin14.js、台詞＝name ありのみ）：
// - 凛の台詞の最長は14字（61件）。
//   桜の最長は13字、セレナの最長は14字（27件）、美咲12字、優奈12字。15字超は全作品で0件。
//   c07 は小野寺（face/char なし）、元の後続は jump=c388。
//   c23 は悠太（face/char なし）、元の後続は jump=c483。
//   c33 は悠太（face/char なし）、元の後続は jump=c511。
//   c44 は小野寺（face/char なし）、元の後続は jump=c323。
//   c60 は凛（face=serious・char=true を後半へ継承）、元の後続は jump=c326。
//   c74 は悠太（face/char なし）、元の後続は jump=c513。
//   c76 は悠太（face/char なし）、元の後続は jump=c327。
//   c77 は凛（face=serious・char=true を後半へ継承）、元の後続は jump=c307。
// 方式は qa/edit_rin15_c519_c521.js と同じ：前半ノードに jump、
// 後半ノード（scenes 配列末尾へ追加）に元の後続ノードへの jump を付ける。
// 分割位置は文字インデックスで指定し、原文を slice するため文面の転記ミスは起きない。
// 新規ノード c794〜c801（凛）。ノードID不変（既存IDの変更なし）。
// 全員成人・合意ありは維持。
// 使い方: node qa/edit_rin14_c07_c23_c33_c44_c60_c74_c76_c77.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));

// [作品ID, 対象ID, 新規ID, 分割インデックス, 前半, 後半]（前半・後半は注記用。実処理は slice）
const SPLITS = [
  ['rin', 'c07', 'c794', 6, 'せ、先輩！　', 'コピーのお仕事、'],
  ['rin', 'c23', 'c795', 9, '数値じゃないですよ', '、それは。'],
  ['rin', 'c33', 'c796', 6, '（この沈黙、', 'ただ事じゃない。'],
  ['rin', 'c44', 'c797', 6, 'あ、あの……', 'お茶を淹れました'],
  ['rin', 'c60', 'c798', 7, '悠太、帰るなら', '早くしなさい。'],
  ['rin', 'c74', 'c799', 7, '（鋭い。直感の', '精度だけは一流'],
  ['rin', 'c76', 'c800', 7, '凛さんは発表の', '仕上げですよ。'],
  ['rin', 'c77', 'c801', 8, '最終電車まであと', '9時間4分。'],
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
console.log('OK: split c07/c23/c33/c44/c60/c74/c76/c77 -> c794..c801');
