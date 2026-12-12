// W2 質的改善：桜編 NORMAL ルートに todo の回収分岐 a973 を与える
// 診断（2026-12-13 03:46 ラン）：前ラン候補「全作品の未回収フラグ再診断」
// を実施。全5作品の全フラグ（桜 doubt/press/saw/todo/trust/film、美咲
// s1/ask/s2/seek/s3、凛 record/join/guard/close/open/stand、優奈
// courage/handed/together/ledger/invite/plan、セレナ
// love/honest/accept/serious/truth/confess/promise）に台詞回収分岐が
// 付いており、未回収フラグはゼロだった。一方、副次フラグ（判定に使わ
// れない選択）の回収は判定前の共通ルートで1回だけ（前向きな「だから
// 決められる」型）で、GOOD/NORMAL どちらのエンディングでも二度と回収
// されない。桜編の todo（a174「藤堂を追って真意を聞く（todo:1）／
// さくらの側に残る（todo:0）」）は回収 a916 が判定前（a206→a916→a931→
// a207）で「決められる。ありがとう」と前向きに回収するのみ。NORMAL
// ルートでは藤堂が最終盤に登場し「分からないままが、穏当なのです。
// 知らない幸せもありますから」（a288-a588）と語り、地の文 a289 の直後
// に doubt 回収 a942 が続く。todo=1（藤堂を追い「あんたの家の恥って、
// 何だ」と真意を聞いた型）は藤堂の「知らない幸せ」と直接対比でき、
// todo=0（側に残り「隣が、俺の場所だ」と言った型）はその言葉が今も
// 胸に残る回想として、どちらも NORMAL の「言えなかった」へ接続できる。
// 対応：a289 の jump を branch a973（todo>=1）へ付け替え、藤堂の言葉と
// 地の文の直後・doubt 回収 a942 の直前に todo 回収を挿入する。
// todo>=1 なら「藤堂さんを、追ってくれたよね。真意を聞いて、戻ってきて
// くれた。知らない幸せより、知る勇気をくれた。それでも、私は
// 言えなかった。」、else なら「あの日、側に残ってくれたよね。隣が俺の
// 場所、そう言ってくれた。あの言葉は、今も胸に残ってる。だからこそ、
// 言えなかった。」とさくら自身の言葉で回収して a942 へ合流。判定条件・
// 既存セーブ互換は不変（todo は a197 と独立で NORMAL でも 0/1 両到達）。
// 台詞ノードは9字以内（検証付き）。全員成人・合意ありは維持。R18なし。
// 既存ノードID不変。
// 使い方: node qa/edit_sakura_normal_todo_callback_a973.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'sakura');

const THEN = [
  ['a974', 'さくら', '藤堂さんを、', 'a975'],
  ['a975', 'さくら', '追ってくれたよね。', 'a976'],
  ['a976', 'さくら', '真意を聞いて、', 'a977'],
  ['a977', 'さくら', '戻ってきてくれた。', 'a978'],
  ['a978', 'さくら', '知らない幸せより、', 'a979'],
  ['a979', 'さくら', '知る勇気をくれた。', 'a980'],
  ['a980', 'さくら', 'それでも、私は', 'a981'],
  ['a981', 'さくら', '言えなかった。', 'a942'],
];
const ELSE = [
  ['a982', 'さくら', 'あの日、側に', 'a983'],
  ['a983', 'さくら', '残ってくれたよね。', 'a984'],
  ['a984', 'さくら', '隣が俺の場所、', 'a985'],
  ['a985', 'さくら', 'そう言ってくれた。', 'a986'],
  ['a986', 'さくら', 'あの言葉は、今も', 'a987'],
  ['a987', 'さくら', '胸に残ってる。', 'a988'],
  ['a988', 'さくら', 'だからこそ、', 'a989'],
  ['a989', 'さくら', '言えなかった。', 'a942'],
];

const gate = g.scenes.find(x => x.id === 'a207');
if (!gate || !gate.branch || gate.branch.flag !== 'trust' || gate.branch.min !== 2 ||
    gate.branch.then !== 'a208' || gate.branch.else !== 'a277') {
  throw new Error(`a207 branch mismatch: ${JSON.stringify(gate)}`);
}
const anchor = g.scenes.find(x => x.id === 'a289');
if (!anchor || anchor.jump !== 'a942' || anchor.name !== '') {
  throw new Error(`a289 mismatch: ${JSON.stringify(anchor)}`);
}
const doubtCb = g.scenes.find(x => x.id === 'a942');
if (!doubtCb || !doubtCb.branch || doubtCb.branch.flag !== 'doubt' || doubtCb.branch.min !== 1 ||
    doubtCb.branch.then !== 'a943' || doubtCb.branch.else !== 'a951') {
  throw new Error(`a942 branch mismatch: ${JSON.stringify(doubtCb)}`);
}
const todoCb = g.scenes.find(x => x.id === 'a916');
if (!todoCb || !todoCb.branch || todoCb.branch.flag !== 'todo' || todoCb.branch.min !== 1 ||
    todoCb.branch.then !== 'a917' || todoCb.branch.else !== 'a924') {
  throw new Error(`a916 branch mismatch: ${JSON.stringify(todoCb)}`);
}
// todo の型前提を検証（a174 は両選択とも todo を明示代入、a197 と独立）
const a174 = g.scenes.find(x => x.id === 'a174');
if (!a174 || a174.choice[0].set.todo !== 1 || a174.choice[1].set.todo !== 0) {
  throw new Error(`a174 set mismatch: ${JSON.stringify(a174 && a174.choice)}`);
}
const a197 = g.scenes.find(x => x.id === 'a197');
if (!a197 || a197.choice[0].set.trust !== 3 || a197.choice[1].set.trust !== 1 ||
    a197.choice[0].set.todo !== undefined || a197.choice[1].set.todo !== undefined) {
  throw new Error(`a197 set mismatch: ${JSON.stringify(a197 && a197.choice)}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'a973')) throw new Error('id collision: a973');

g.scenes.find(x => x.id === 'a289').jump = 'a973';
g.scenes.push({ id: 'a973', branch: { flag: 'todo', min: 1, then: 'a974', else: 'a982' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: a289 -> a973(branch todo>=1) -> a974..a981 / a982..a989 -> a942 (17 new nodes)');
