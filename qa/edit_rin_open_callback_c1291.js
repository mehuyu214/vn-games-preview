// W2 質的改善：凛編の選択肢フラグ open に後段の回収を与える
// 診断（2026-12-11 13:46 ラン）：桜 saw/todo/film、凛 open が
// set されるだけで branch から一度も参照されていなかった
// （桜 doubt/press・凛 guard/close は前ランまでで回収済み）。
// 対応：c160「真壁に、こちらから先に開示する／開示せず、発表の場で
// 正面から出す」（open）の回収を、訂正版の送信完了「ここまで来た」
// （c1025）と発表前日リハーサル（c171）の間に挿入する。
// branch ノード c1291 を置き、open>=1 なら「真壁先生に先に開示したこと、
// 正直、怖かった」「でも、逃げなかった」、else なら「真壁先生にはまだ
// 言ってない」「発表の場で、正面から出す」「それが私の決めた戦い方よ」と、
// どちらの選択も発表への覚悟として回収してから c171 へ合流する。
// 共通ルートのため GOOD/NORMAL 両方に効く。guard/close 回収とは
// 場面を分けて連続回収を避ける。
// 台詞ノードは既存の分割方針と同じく9字以内（スクリプトで検証）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_rin_open_callback_c1291.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'rin');

// [id, name, text, jump]
const THEN = [
  ['c1292', '凛', '真壁先生に先に', 'c1293'],
  ['c1293', '凛', '開示したこと、', 'c1294'],
  ['c1294', '凛', '正直、怖かった', 'c1295'],
  ['c1295', '凛', 'でも、逃げなかった', 'c1296'],
  ['c1296', '凛', 'その分、発表は', 'c1297'],
  ['c1297', '凛', '正面から行ける', 'c1298'],
  ['c1298', '凛', 'ありがとう、悠太', 'c171'],
];
const ELSE = [
  ['c1299', '凛', '真壁先生には', 'c1300'],
  ['c1300', '凛', 'まだ言ってない', 'c1301'],
  ['c1301', '凛', '発表の場で、', 'c1302'],
  ['c1302', '凛', '正面から出す', 'c1303'],
  ['c1303', '凛', 'それが私の', 'c1304'],
  ['c1304', '凛', '決めた戦い方よ', 'c1305'],
  ['c1305', '凛', '付き合って、悠太', 'c171'],
];

const anchor = g.scenes.find(n => n.id === 'c1025');
if (!anchor) throw new Error('anchor not found: c1025');
if (anchor.jump !== 'c171') throw new Error(`c1025.jump mismatch: ${anchor.jump}`);
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'c1291')) throw new Error('id collision: c1291');

anchor.jump = 'c1291';
g.scenes.push({ id: 'c1291', branch: { flag: 'open', min: 1, then: 'c1292', else: 'c1299' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: c1025 -> c1291(branch open) -> c1292..c1298 / c1299..c1305 -> c171 (15 new nodes)');
