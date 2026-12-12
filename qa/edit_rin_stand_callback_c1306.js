// W2 質的改善：凛編の選択 c197（stand）に判定直前の回収分岐 c1306 を与える
// 診断（2026-12-12 15:46 ラン）：前ラン候補の判定フラグ台詞回収の続き。
// 凛編では guard/close/open に台詞回収分岐がある一方、選択 c197「凛の隣に
// 立ち、一緒に頭を下げる（stand:1）／一歩下がり、データの説明に徹する
// （stand:0）」の stand は GOOD/NORMAL 判定 c228 に使われるのみで、隣に
// 立って一緒に頭を下げた経験も、一歩下がってデータを守った経験も、発表後の
// 「今夜、話したいの」の場面へ接続していなかった。
// 対応：close 回収（c1276、c1283/c1290 で合流）の直後・判定 c228 の直前に
// branch c1306 を挿入。stand>=1 なら「あの日、隣に立って、一緒に頭を下げて
// くれた。だから今夜も、隣で聞いてほしいの」、else なら「あの日、一歩
// 下がって、データを守ってくれた。でも今夜は、隣で聞いてほしいの」と
// 回収して c228 へ合流する。判定前の共通ルートのため両分岐とも到達可能で、
// stand の判定条件・既存セーブ互換は不変。台詞ノードは9字以内（検証付き）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_rin_stand_callback_c1306.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'rin');

const THEN = [
  ['c1307', '凛', 'あの日、隣に', 'c1308'],
  ['c1308', '凛', '立って、一緒に', 'c1309'],
  ['c1309', '凛', '頭を下げて', 'c1310'],
  ['c1310', '凛', 'くれた。', 'c1311'],
  ['c1311', '凛', 'だから今夜も、', 'c1312'],
  ['c1312', '凛', '隣で聞いて', 'c1313'],
  ['c1313', '凛', 'ほしいの。', 'c228'],
];
const ELSE = [
  ['c1314', '凛', 'あの日、一歩', 'c1315'],
  ['c1315', '凛', '下がって、', 'c1316'],
  ['c1316', '凛', 'データを守って', 'c1317'],
  ['c1317', '凛', 'くれた。', 'c1318'],
  ['c1318', '凛', 'でも今夜は、', 'c1319'],
  ['c1319', '凛', '隣で聞いて', 'c1320'],
  ['c1320', '凛', 'ほしいの。', 'c228'],
];

const choice = g.scenes.find(x => x.id === 'c197');
if (!choice || !choice.choice) throw new Error('choice not found: c197');
if (JSON.stringify(choice.choice[0].set) !== '{"stand":1}' ||
    JSON.stringify(choice.choice[1].set) !== '{"stand":0}') {
  throw new Error(`c197 set mismatch: ${JSON.stringify(choice.choice)}`);
}
const gate = g.scenes.find(x => x.id === 'c228');
if (!gate || !gate.branch || gate.branch.flag !== 'stand' || gate.branch.min !== 1) {
  throw new Error(`c228 branch mismatch: ${JSON.stringify(gate)}`);
}
const anchors = ['c1283', 'c1290'].map(id => g.scenes.find(x => x.id === id));
for (const a of anchors) {
  if (!a || a.jump !== 'c228') throw new Error(`${a && a.id}.jump mismatch: ${a && a.jump}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'c1306')) throw new Error('id collision: c1306');

for (const a of anchors) a.jump = 'c1306';
g.scenes.push({ id: 'c1306', branch: { flag: 'stand', min: 1, then: 'c1307', else: 'c1314' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: c1283/c1290 -> c1306(branch stand) -> c1307..c1313 / c1314..c1320 -> c228 (15 new nodes)');
