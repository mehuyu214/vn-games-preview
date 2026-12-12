// W2 質的改善：桜編 NORMAL ルートに press の回収分岐 a990 を与える
// 診断（2026-12-13 04:46 ラン）：前ラン候補「副次フラグのエンディング
// 回収を他作品へ：桜 press/saw/film、美咲 ask/seek、凛 guard/close/
// open、優奈 handed/together/ledger/invite/plan、セレナ honest/accept/
// serious/truth/confess/promise のうち、エンディング場面と接続できる
// ものから」に対応。桜編 press（a115「中止の理由を追及する
// （press:1）／代わりに店で小展示を提案（press:0）」）の回収 a871 は
// 判定前（a871→a197）で「本当のことを言えるの」と前向きに回収する
// のみで、エンディングでは二度と回収されない。NORMAL ルートでは個展
// が無事に開かれ（a282）、さくらは「嬉しいよ」（a284/a636）と平らな
// 声で答える。press=0（店で小展示を提案した型）は今日の個展の起点と
// して直接接続でき、press=1（中止の理由を追い平らな声を見逃さな
// かった型）は個展が開けても本当のことを言えない今の平らな声と対比
// できる。対応：悠太の独白 a440 の jump を branch a990（press>=1）へ
// 付け替え、個展の場面・藤堂登場 a286 の直前に press 回収を挿入する。
// press>=1 なら「中止の理由、追ってくれたね。平らな声を、見逃さな
// かった。個展は、開けたよ。でも本当のことは、まだ言えないの。
// ごめんね、悠太。」、else なら「小さな展示を、提案してくれたね。
// 店の壁から、今日の個展だよ。居場所を、くれたのに。本当のことは、
// まだ言えないの。」とさくら自身の言葉で回収して a286 へ合流。
// 判定条件・既存セーブ互換は不変（press は a197 と独立で NORMAL でも
// 0/1 両到達）。台詞ノードは9字以内（検証付き）。全員成人・合意あり
// は維持。R18なし。既存ノードID不変。
// 使い方: node qa/edit_sakura_normal_press_callback_a990.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'sakura');

const THEN = [
  ['a991', 'さくら', '中止の理由、', 'a992'],
  ['a992', 'さくら', '追ってくれたね。', 'a993'],
  ['a993', 'さくら', '平らな声を、', 'a994'],
  ['a994', 'さくら', '見逃さなかった。', 'a995'],
  ['a995', 'さくら', '個展は、開けたよ。', 'a996'],
  ['a996', 'さくら', 'でも本当のことは、', 'a997'],
  ['a997', 'さくら', 'まだ言えないの。', 'a998'],
  ['a998', 'さくら', 'ごめんね、悠太。', 'a286'],
];
const ELSE = [
  ['a999', 'さくら', '小さな展示を、', 'a1000'],
  ['a1000', 'さくら', '提案してくれたね。', 'a1001'],
  ['a1001', 'さくら', '店の壁から、', 'a1002'],
  ['a1002', 'さくら', '今日の個展だよ。', 'a1003'],
  ['a1003', 'さくら', '居場所を、', 'a1004'],
  ['a1004', 'さくら', 'くれたのに。', 'a1005'],
  ['a1005', 'さくら', '本当のことは、', 'a1006'],
  ['a1006', 'さくら', 'まだ言えないの。', 'a286'],
];

const gate = g.scenes.find(x => x.id === 'a207');
if (!gate || !gate.branch || gate.branch.flag !== 'trust' || gate.branch.min !== 2 ||
    gate.branch.then !== 'a208' || gate.branch.else !== 'a277') {
  throw new Error(`a207 branch mismatch: ${JSON.stringify(gate)}`);
}
const anchor = g.scenes.find(x => x.id === 'a440');
if (!anchor || anchor.jump !== 'a286' || anchor.name !== '悠太') {
  throw new Error(`a440 mismatch: ${JSON.stringify(anchor)}`);
}
const pressCb = g.scenes.find(x => x.id === 'a871');
if (!pressCb || !pressCb.branch || pressCb.branch.flag !== 'press' || pressCb.branch.min !== 1 ||
    pressCb.branch.then !== 'a872' || pressCb.branch.else !== 'a879') {
  throw new Error(`a871 branch mismatch: ${JSON.stringify(pressCb)}`);
}
// press の型前提を検証（a115 は両選択とも press を明示代入、a197 と独立）
const a115 = g.scenes.find(x => x.id === 'a115');
if (!a115 || a115.choice[0].set.press !== 1 || a115.choice[1].set.press !== 0) {
  throw new Error(`a115 set mismatch: ${JSON.stringify(a115 && a115.choice)}`);
}
const a197 = g.scenes.find(x => x.id === 'a197');
if (!a197 || a197.choice[0].set.trust !== 3 || a197.choice[1].set.trust !== 1 ||
    a197.choice[0].set.press !== undefined || a197.choice[1].set.press !== undefined) {
  throw new Error(`a197 set mismatch: ${JSON.stringify(a197 && a197.choice)}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'a990')) throw new Error('id collision: a990');

g.scenes.find(x => x.id === 'a440').jump = 'a990';
g.scenes.push({ id: 'a990', branch: { flag: 'press', min: 1, then: 'a991', else: 'a999' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: a440 -> a990(branch press>=1) -> a991..a998 / a999..a1006 -> a286 (17 new nodes)');
