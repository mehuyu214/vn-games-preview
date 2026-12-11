// W2 質的改善：桜編の選択肢フラグ press に後段の回収を与える
// 診断（前ラン）：桜は press/saw/todo/film、凛は guard/close/open が
// set されるだけで branch から一度も参照されていなかった（doubt は前ランで回収済み）。
// 対応：a115「中止の理由を追及する／代わりに店で小展示を提案」（press）の回収を、
// doubt 回収の合流点（a863/a870）とクライマックスの trust 選択 a197 の間に挿入する。
// branch ノード a871 を置き、press>=1 なら「あの時、中止の理由を追ってくれたね」、
// else なら「あの時、小さな展示を提案してくれたね」と、どちらの選択も
// 彼女が今本当のことを言える理由として回収してから a197 へ合流する。
// 共通ルートのため GOOD/NORMAL 両方に効く。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_sakura_press_callback_a871.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'sakura');

// [id, name, text, jump]
const THEN = [
  ['a872', 'さくら', 'あの時、中止の理由', 'a873'],
  ['a873', 'さくら', '追ってくれたね', 'a874'],
  ['a874', 'さくら', '平らな声の嘘を', 'a875'],
  ['a875', 'さくら', '見逃さなかった', 'a876'],
  ['a876', 'さくら', 'だから今は、', 'a877'],
  ['a877', 'さくら', '本当のことを', 'a878'],
  ['a878', 'さくら', '言えるの', 'a197'],
];
const ELSE = [
  ['a879', 'さくら', 'あの時、小さな展示', 'a880'],
  ['a880', 'さくら', '提案してくれたね', 'a881'],
  ['a881', 'さくら', '中止の代わりに', 'a882'],
  ['a882', 'さくら', '居場所くれたね', 'a883'],
  ['a883', 'さくら', 'だから今は、', 'a884'],
  ['a884', 'さくら', '本当のことを', 'a885'],
  ['a885', 'さくら', '言えるの', 'a197'],
];

for (const anchorId of ['a863', 'a870']) {
  const anchor = g.scenes.find(n => n.id === anchorId);
  if (!anchor) throw new Error(`anchor not found: ${anchorId}`);
  if (anchor.jump !== 'a197') throw new Error(`${anchorId}.jump mismatch: ${anchor.jump}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'a871')) throw new Error('id collision: a871');

for (const anchorId of ['a863', 'a870']) {
  g.scenes.find(n => n.id === anchorId).jump = 'a871';
}
g.scenes.push({ id: 'a871', branch: { flag: 'press', min: 1, then: 'a872', else: 'a879' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: a863/a870 -> a871(branch press) -> a872..a878 / a879..a885 -> a197 (15 new nodes)');
