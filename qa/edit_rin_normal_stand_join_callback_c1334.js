// W2 質的改善：凛編 NORMAL ルートに stand/join 型区別の回収分岐 c1334 を与える
// 診断（2026-12-13 00:46 ラン）：前ラン候補「凛 NORMAL の stand/join 型」。
// 凛編の判定 c228（stand>=1）→ c229（join>=1）で両方成立した時のみ
// GOOD（c230）になる。NORMAL 到達は3型に分かれる：
// (a) stand=1/join=0＝発表では隣に立ったが、あの夜は帰った型、
// (b) stand=0/join=1＝あの夜は手伝ったが、発表では一歩下がった型、
// (c) stand=0/join=0＝どちらも踏み込まなかった型。
// 判定直前の stand 回収 c1306・join 回収 c1321 は「二人で進む」と
// 前向きに回収するため、NORMAL 側では場面を分ける。NORMAL 冒頭の
// 地の文 c271 の直後・凛の「悠太、報告がある。」c272 の直前に、
// stand→join の順に判定する連鎖 branch c1334-c1335 を挿入する。
// NORMAL ルート内では stand=1 なら join=0 が確定する（両方1なら
// GOOD になるため）。各型を凛自身の言葉で「その距離が、今も
// 残ってるの」と回収して c272 へ合流する。全分岐とも NORMAL
// ルートで到達可能。判定条件・既存セーブ互換は不変（flags 未設定は
// engine が 0 として扱う）。台詞ノードは9字以内（検証付き）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_rin_normal_stand_join_callback_c1334.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'rin');

const A = [ // stand=1 / join=0
  ['c1336', '凛', 'あの日、隣に', 'c1337'],
  ['c1337', '凛', '立ってくれた。', 'c1338'],
  ['c1338', '凛', 'でもあの夜は、', 'c1339'],
  ['c1339', '凛', '帰ったのよね。', 'c1340'],
  ['c1340', '凛', 'その距離が、', 'c1341'],
  ['c1341', '凛', '今も残ってるの。', 'c272'],
];
const B = [ // stand=0 / join=1
  ['c1342', '凛', 'あの夜、手伝って', 'c1343'],
  ['c1343', '凛', 'くれたのよね。', 'c1344'],
  ['c1344', '凛', 'でも発表では、', 'c1345'],
  ['c1345', '凛', '一歩下がった。', 'c1346'],
  ['c1346', '凛', 'その距離が、', 'c1347'],
  ['c1347', '凛', '今も残ってるの。', 'c272'],
];
const C = [ // stand=0 / join=0
  ['c1348', '凛', 'あの夜も、', 'c1349'],
  ['c1349', '凛', '発表も、', 'c1350'],
  ['c1350', '凛', '二人の距離は、', 'c1351'],
  ['c1351', '凛', '縮まらなかった。', 'c1352'],
  ['c1352', '凛', 'それが、', 'c1353'],
  ['c1353', '凛', '今の答えなの。', 'c272'],
];

// 判定構造（stand と join の両方で GOOD）を検証
const gates = {
  c228: { flag: 'stand', min: 1, then: 'c229', else: 'c270' },
  c229: { flag: 'join', min: 1, then: 'c230', else: 'c270' },
};
for (const [id, want] of Object.entries(gates)) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || JSON.stringify(n.branch) !== JSON.stringify(want)) {
    throw new Error(`${id} branch mismatch: ${JSON.stringify(n && n.branch)}`);
  }
}
const anchor = g.scenes.find(x => x.id === 'c271');
if (!anchor || anchor.jump !== undefined) throw new Error(`c271 mismatch: ${JSON.stringify(anchor)}`);
const idx271 = g.scenes.findIndex(x => x.id === 'c271');
if (!g.scenes[idx271 + 1] || g.scenes[idx271 + 1].id !== 'c272') {
  throw new Error(`c271 next mismatch: ${g.scenes[idx271 + 1] && g.scenes[idx271 + 1].id}`);
}
const report = g.scenes.find(x => x.id === 'c272');
if (!report || report.name !== '凛') throw new Error(`c272 mismatch: ${JSON.stringify(report)}`);
// stand/join の型前提を検証（各選択とも肯定=1／否定=0 を明示代入）
for (const [id, flag] of [['c197', 'stand'], ['c49', 'join']]) {
  const c = g.scenes.find(x => x.id === id);
  if (!c || c.choice[0].set[flag] !== 1 || c.choice[1].set[flag] !== 0) {
    throw new Error(`${id} set mismatch: ${JSON.stringify(c && c.choice)}`);
  }
}
for (const [id, name, text] of [...A, ...B, ...C]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
for (const id of ['c1334', 'c1335']) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
}

anchor.jump = 'c1334';
g.scenes.push({ id: 'c1334', branch: { flag: 'stand', min: 1, then: 'c1336', else: 'c1335' } });
g.scenes.push({ id: 'c1335', branch: { flag: 'join', min: 1, then: 'c1342', else: 'c1348' } });
for (const [id, name, text, jump] of [...A, ...B, ...C]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: c271 -> c1334(stand)/c1335(join) -> c1336..c1341 / c1342..c1347 / c1348..c1353 -> c272 (20 new nodes)');
