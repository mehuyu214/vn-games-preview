// W2 質的改善：凛編の選択肢フラグ close に後段の回収を与える
// 診断（2026-12-11 13:46 ラン）：桜 saw/todo/film、凛 close/open が
// set されるだけで branch から一度も参照されていなかった
// （桜 doubt/press・凛 guard は前ランまでで回収済み）。
// 対応：c126「肩を貸して、仮眠させる／熱いコーヒーを淹れて起こす」
// （close）の回収を、発表成功後「今夜、私から言いたいことがあるの」
// （c226-c787）と GOOD/NORMAL 分岐 c228 の間に挿入する。
// branch ノード c1276 を置き、close>=1 なら「あの夜、肩を貸してくれた」
// 「人に頼れたのは初めてだった」、else なら「あの夜、熱いコーヒーを
// 淹れてくれた」「起きていられた、あなたのおかげ」と、どちらの選択も
// 「だから今夜、話したいの」理由として回収してから c228 へ合流する。
// 共通ルートのため GOOD/NORMAL 両方に効く。guard 回収（c1261）とは
// 場面を分けて連続回収を避ける。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_rin_close_callback_c1276.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'rin');

// [id, name, text, jump]
const THEN = [
  ['c1277', '凛', 'あの夜、肩を', 'c1278'],
  ['c1278', '凛', '貸してくれた', 'c1279'],
  ['c1279', '凛', '三十分、眠れた', 'c1280'],
  ['c1280', '凛', '人に頼れたのは', 'c1281'],
  ['c1281', '凛', '初めてだった', 'c1282'],
  ['c1282', '凛', 'だから今夜、', 'c1283'],
  ['c1283', '凛', '話したいの', 'c228'],
];
const ELSE = [
  ['c1284', '凛', 'あの夜、熱い', 'c1285'],
  ['c1285', '凛', 'コーヒーを', 'c1286'],
  ['c1286', '凛', '淹れてくれた', 'c1287'],
  ['c1287', '凛', '起きていられた', 'c1288'],
  ['c1288', '凛', 'あなたのおかげ', 'c1289'],
  ['c1289', '凛', 'だから今夜、', 'c1290'],
  ['c1290', '凛', '話したいの', 'c228'],
];

const anchor = g.scenes.find(n => n.id === 'c787');
if (!anchor) throw new Error('anchor not found: c787');
if (anchor.jump !== 'c228') throw new Error(`c787.jump mismatch: ${anchor.jump}`);
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'c1276')) throw new Error('id collision: c1276');

anchor.jump = 'c1276';
g.scenes.push({ id: 'c1276', branch: { flag: 'close', min: 1, then: 'c1277', else: 'c1284' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: c787 -> c1276(branch close) -> c1277..c1283 / c1284..c1290 -> c228 (15 new nodes)');
