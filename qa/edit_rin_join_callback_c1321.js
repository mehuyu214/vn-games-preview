// W2 質的改善：凛編の選択 c49（join）に guard 選択直前の回収分岐 c1321 を与える
// 診断（2026-12-12 16:46 ラン）：前ラン候補の判定フラグ台詞回収の続き。
// 凛編では guard/close/open/stand に台詞回収分岐がある一方、選択 c49
// 「俺も、夜の再実験を手伝います（join:1）／今夜は帰ります。明日考えます
// （join:0）」の join はその夜の分岐 c102 と GOOD/NORMAL 判定 c229 に使われる
// のみで、手伝うと名乗り出た経験も、帰ると言いながら研究室へ戻って来た経験も、
// 翌日・真壁が去った後の「再実験を終わらせるだけよ、私たちは」の場面へ
// 台詞として接続していなかった。
// 対応：c659 の jump を branch c1321 へ付け替えて guard 選択 c91 の直前に
// 回収分岐を挿入。join>=1 なら「あの夜、手伝うと言ってくれた。一人で抱えずに
// 済んだの。だから今日も、二人で進むわ」、else なら「あの夜、帰ると言ったのに、
// 研究室へ戻って来てくれた。だから今日も、二人で進むわ」と回収して c91 へ合流。
// 判定前の共通ルートのため両分岐とも到達可能で、join の判定条件・既存セーブ
// 互換は不変。台詞ノードは9字以内（検証付き）。全員成人・合意ありは維持。
// R18なし。既存ノードID不変。
// 使い方: node qa/edit_rin_join_callback_c1321.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'rin');

const THEN = [
  ['c1322', '凛', 'あの夜、手伝うと', 'c1323'],
  ['c1323', '凛', '言ってくれた。', 'c1324'],
  ['c1324', '凛', '一人で抱えずに', 'c1325'],
  ['c1325', '凛', '済んだの。', 'c1326'],
  ['c1326', '凛', 'だから今日も、', 'c1327'],
  ['c1327', '凛', '二人で進むわ。', 'c91'],
];
const ELSE = [
  ['c1328', '凛', 'あの夜、帰ると', 'c1329'],
  ['c1329', '凛', '言ったのに、', 'c1330'],
  ['c1330', '凛', '研究室へ戻って', 'c1331'],
  ['c1331', '凛', '来てくれた。', 'c1332'],
  ['c1332', '凛', 'だから今日も、', 'c1333'],
  ['c1333', '凛', '二人で進むわ。', 'c91'],
];

const choice = g.scenes.find(x => x.id === 'c49');
if (!choice || !choice.choice) throw new Error('choice not found: c49');
if (JSON.stringify(choice.choice[0].set) !== '{"join":1}' ||
    JSON.stringify(choice.choice[1].set) !== '{"join":0}') {
  throw new Error(`c49 set mismatch: ${JSON.stringify(choice.choice)}`);
}
const gate = g.scenes.find(x => x.id === 'c229');
if (!gate || !gate.branch || gate.branch.flag !== 'join' || gate.branch.min !== 1) {
  throw new Error(`c229 branch mismatch: ${JSON.stringify(gate)}`);
}
const anchor = g.scenes.find(x => x.id === 'c659');
if (!anchor || anchor.jump !== 'c91') throw new Error(`c659.jump mismatch: ${anchor && anchor.jump}`);
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'c1321')) throw new Error('id collision: c1321');

anchor.jump = 'c1321';
g.scenes.push({ id: 'c1321', branch: { flag: 'join', min: 1, then: 'c1322', else: 'c1328' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: c659 -> c1321(branch join) -> c1322..c1327 / c1328..c1333 -> c91 (13 new nodes)');
