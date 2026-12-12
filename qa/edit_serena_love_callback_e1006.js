// W2 質的改善：セレナ編の判定フラグ love に判定日の回収分岐 e1006 を与える
// 診断（2026-12-12 18:46 ラン）：前ラン候補「セレナ love の同型対応」の診断。
// セレナ編の love は代入仕様で、e50:1／e115:2／e146:3／e173:4／e204:5／e226:6
// と各選択の肯定側が上書きし、否定側は値を変えない。判定 e235 は love>=4 で
// GOOD のため、GOOD 到達は (a) truth のみ肯定で love==4（告白も約束も
// 飲み込んだ型）と (b) confess または promise 肯定で love>=5（言葉で示した型）
// の2型に分かれる。各併設フラグ（honest/accept/serious/truth/confess/promise）
// には台詞回収分岐がある一方、この「積み重ねの型」の違いは判定日の場面へ
// 接続していなかった。判定直前は truth 回収 e951 が占有するため、判定直前に
// 重ねず、判定発表後・鍵の受け渡し直前（e500→e982 promise 回収→e240）に挿入。
// 対応：e500 の jump を branch e1006（love>=5）へ付け替える。
// love>=5 なら「先生の言葉は、一つ一つ、届いておりましたわ。その積み重ねが、
// 今日の判定を支えましたわ」、else（GOOD ルート内では love==4 のみ到達）なら
// 「最後の言葉は、飲み込まれました。それでも、あの日の本音が、今日の判定を
// 支えましたわ」と回収して e982 へ合流。両分岐とも GOOD ルートで到達可能で、
// love の判定条件・既存セーブ互換は不変。台詞ノードは9字以内（検証付き）。
// 全員成人・合意ありは維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_serena_love_callback_e1006.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'serena');

const THEN = [
  ['e1007', 'セレナ', '先生の言葉は、', 'e1008'],
  ['e1008', 'セレナ', '一つ一つ、', 'e1009'],
  ['e1009', 'セレナ', '届いて', 'e1010'],
  ['e1010', 'セレナ', 'おりましたわ。', 'e1011'],
  ['e1011', 'セレナ', 'その積み重ねが、', 'e1012'],
  ['e1012', 'セレナ', '今日の判定を', 'e1013'],
  ['e1013', 'セレナ', '支えましたわ。', 'e982'],
];
const ELSE = [
  ['e1014', 'セレナ', '最後の言葉は、', 'e1015'],
  ['e1015', 'セレナ', '飲み込まれました。', 'e1016'],
  ['e1016', 'セレナ', 'それでも、', 'e1017'],
  ['e1017', 'セレナ', 'あの日の本音が、', 'e1018'],
  ['e1018', 'セレナ', '今日の判定を', 'e1019'],
  ['e1019', 'セレナ', '支えましたわ。', 'e982'],
];

const gate = g.scenes.find(x => x.id === 'e235');
if (!gate || !gate.branch || gate.branch.flag !== 'love' || gate.branch.min !== 4 ||
    gate.branch.then !== 'e236' || gate.branch.else !== 'e270') {
  throw new Error(`e235 branch mismatch: ${JSON.stringify(gate)}`);
}
const anchor = g.scenes.find(x => x.id === 'e500');
if (!anchor || anchor.jump !== 'e982') throw new Error(`e500.jump mismatch: ${anchor && anchor.jump}`);
const promiseBranch = g.scenes.find(x => x.id === 'e982');
if (!promiseBranch || !promiseBranch.branch || promiseBranch.branch.flag !== 'promise') {
  throw new Error(`e982 mismatch: ${JSON.stringify(promiseBranch)}`);
}
// love>=5 到達性と love==4 の型の前提を検証（e173:4 / e204:5 / e226:6、否定側は love 不変）
for (const [cid, love] of [['e173', 4], ['e204', 5], ['e226', 6]]) {
  const c = g.scenes.find(x => x.id === cid);
  if (!c || !c.choice || c.choice[0].set.love !== love || c.choice[1].set.love !== undefined) {
    throw new Error(`${cid} set mismatch: ${JSON.stringify(c && c.choice)}`);
  }
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'e1006')) throw new Error('id collision: e1006');

anchor.jump = 'e1006';
g.scenes.push({ id: 'e1006', branch: { flag: 'love', min: 5, then: 'e1007', else: 'e1014' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: e500 -> e1006(branch love>=5) -> e1007..e1013 / e1014..e1019 -> e982 (14 new nodes)');
