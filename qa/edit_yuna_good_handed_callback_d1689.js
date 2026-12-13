// W2 質的改善：優奈編 GOOD ルートに handed の回収分岐 d1689 を与える
// 診断（2026-12-14 01:46 ラン）：前ラン候補「GOOD エンディング回収の
// 残り：桜 doubt/press/saw/todo、美咲 ask/seek、優奈 handed/ledger/
// invite、セレナ honest/accept/serious/truth/confess/promise のうち、
// エンディング場面と接続できるものから」に対応。本ランは優奈 handed
// を実装する。優奈編 handed（d29「『分かりました』と本を渡す
// （courage:1, handed:1）／『理由だけ教えて』と食い下がる
// （handed:0）」。目録に無い本と封のされた手紙を、取り乱す優奈へ
// 渡すかどうか最初の選択）の回収は判定前 d1525（「あの信頼が／あの
// 真っ直ぐさが、わたしをここまで連れてきたの」）と NORMAL d1628
// （「本を渡してくれたのに／食い下がってくれたのに、私の言葉はまだ
// 渡せないの」）のみで、GOOD エンディングでは二度と回収されない。
// GOOD 終盤、翌年の春、優奈は娘の栞へ百年ものの絵本を読み聞かせ、
// 「ママが子供の頃に読んだ、大切な本なの。おばあちゃんが、読んで
// くれた本。」（d268-d904）と本を受け渡す系譜を語る。handed=1
// （理由も聞かずに本を渡した信頼の型）は「あの信頼が栞へ渡せる」、
// handed=0（理由だけ教えてと食い下がった真っ直ぐさの型）は「あの
// 真っ直ぐさが栞へ渡せる」として、どちらもこの「本を次の世代へ
// 渡す」場面と直後の「悠太さん、閉館ですよ」（d575-d1414、家族の
// 例外へつながる）へ直接接続できる。対応：優奈の「読んでくれた
// 本。」d904 の直後・「悠太さん、」d575 の直前に handed 回収を
// 挿入する。handed>=1 なら「最初の日、本を渡してくれた。理由も
// 聞かずに。あの信頼が、栞へ渡せるの。」、else なら「最初の日、
// 理由を聞いてくれた。真っ直ぐに。あの真っ直ぐさが、栞へ渡せる
// の。」と優奈自身の言葉で回収して d575 へ合流する。判定前の
// handed 回収 d1525・NORMAL の handed 回収 d1628 とは場面・時制を
// 分けた（こちらは GOOD の翌年の春、絵本を娘へ読み聞かせる場面、
// 信頼／真っ直ぐさが次世代へ渡せるという前向きな回収）。両分岐
// とも GOOD ルートで到達可能（handed の設定箇所は d29 のみ、
// courage は d60/d158/d203 の代入で 3 に到達し handed と独立。
// フラグ付き状態探索で d904 への handed=0/1 両到達と courage>=3 を
// 検証）。判定条件・既存セーブ互換は不変。台詞ノードは9字以内
// （検証付き）。全員成人・合意ありは維持。R18なし。既存ノードID
// 不変。
// 使い方: node qa/edit_yuna_good_handed_callback_d1689.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'yuna');

const THEN = [
  ['d1690', '優奈', '最初の日、', 'd1691'],
  ['d1691', '優奈', '本を渡して', 'd1692'],
  ['d1692', '優奈', 'くれた。', 'd1693'],
  ['d1693', '優奈', '理由も聞かずに', 'd1694'],
  ['d1694', '優奈', 'あの信頼が、', 'd1695'],
  ['d1695', '優奈', '栞へ渡せるの。', 'd575'],
];
const ELSE = [
  ['d1696', '優奈', '最初の日、', 'd1697'],
  ['d1697', '優奈', '理由を聞いて', 'd1698'],
  ['d1698', '優奈', 'くれた。', 'd1699'],
  ['d1699', '優奈', '真っ直ぐに。', 'd1700'],
  ['d1700', '優奈', 'あの真っ直ぐさが、', 'd1701'],
  ['d1701', '優奈', '栞へ渡せるの。', 'd575'],
];

// 判定ゲート d235（courage>=3 で GOOD d236、他は NORMAL d271）
const gate = g.scenes.find(x => x.id === 'd235');
if (!gate || !gate.branch || gate.branch.flag !== 'courage' || gate.branch.min !== 3 ||
    gate.branch.then !== 'd236' || gate.branch.else !== 'd271') {
  throw new Error(`d235 branch mismatch: ${JSON.stringify(gate)}`);
}
// 挿入点 d904（優奈「読んでくれた本。」、jump で d575 へ）
const anchor = g.scenes.find(x => x.id === 'd904');
if (!anchor || anchor.jump !== 'd575' || anchor.name !== '優奈' ||
    anchor.text !== '読んでくれた本。') {
  throw new Error(`d904 mismatch: ${JSON.stringify(anchor)}`);
}
// 前任 d349（優奈「おばあちゃんが、」→ d904）
const pred = g.scenes.find(x => x.id === 'd349');
if (!pred || pred.jump !== 'd904' || pred.name !== '優奈' || pred.text !== 'おばあちゃんが、') {
  throw new Error(`d349 mismatch: ${JSON.stringify(pred)}`);
}
// 合流点 d575（優奈「悠太さん、」→ d1414）
const merge = g.scenes.find(x => x.id === 'd575');
if (!merge || merge.jump !== 'd1414' || merge.name !== '優奈' || merge.text !== '悠太さん、') {
  throw new Error(`d575 mismatch: ${JSON.stringify(merge)}`);
}
// 判定前の handed 回収 d1525 と NORMAL の handed 回収 d1628（場面を分ける前提）
const preCb = g.scenes.find(x => x.id === 'd1525');
if (!preCb || !preCb.branch || preCb.branch.flag !== 'handed' || preCb.branch.min !== 1 ||
    preCb.branch.then !== 'd1526' || preCb.branch.else !== 'd1534') {
  throw new Error(`d1525 branch mismatch: ${JSON.stringify(preCb)}`);
}
const normalCb = g.scenes.find(x => x.id === 'd1628');
if (!normalCb || !normalCb.branch || normalCb.branch.flag !== 'handed' || normalCb.branch.min !== 1 ||
    normalCb.branch.then !== 'd1629' || normalCb.branch.else !== 'd1635') {
  throw new Error(`d1628 branch mismatch: ${JSON.stringify(normalCb)}`);
}
// handed の型前提を検証（d29 は両選択とも handed を明示代入、設定箇所は d29 のみ）
const d29 = g.scenes.find(x => x.id === 'd29');
if (!d29 || d29.choice[0].set.handed !== 1 || d29.choice[1].set.handed !== 0) {
  throw new Error(`d29 set mismatch: ${JSON.stringify(d29 && d29.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'handed' in c.set && n.id !== 'd29') throw new Error(`unexpected handed setter: ${n.id}`);
  }
}
// フラグ付き状態探索：挿入点 d904 に handed=0/1 の両状態で到達でき、
// 全到達状態が GOOD（courage>=3）であること
const byId = {};
g.scenes.forEach((n, i) => { byId[n.id] = { n, i }; });
function nxts(n, flags) {
  if (n.choice) return n.choice.map(c => [c.jump, { ...flags, ...(c.set || {}) }]);
  if (n.branch) return [[(flags[n.branch.flag] || 0) >= n.branch.min ? n.branch.then : n.branch.else, flags]];
  if (n.jump) return [[n.jump, flags]];
  const i = byId[n.id].i;
  return g.scenes[i + 1] ? [[g.scenes[i + 1].id, flags]] : [];
}
const seen = new Set();
const q = [[g.scenes[0].id, {}]];
const handedAtAnchor = new Set();
let anchorStates = 0;
while (q.length) {
  const [id, f] = q.shift();
  const key = id + '|' + JSON.stringify(f);
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'd904') {
    anchorStates++;
    handedAtAnchor.add(f.handed || 0);
    if ((f.courage || 0) < 3) {
      throw new Error(`d904 reached off GOOD route: ${JSON.stringify(f)}`);
    }
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
}
if (!anchorStates || !handedAtAnchor.has(0) || !handedAtAnchor.has(1)) {
  throw new Error(`handed reachability at d904: states=${anchorStates} values=${[...handedAtAnchor]}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'd1689')) throw new Error('id collision: d1689');

g.scenes.find(x => x.id === 'd904').jump = 'd1689';
g.scenes.push({ id: 'd1689', branch: { flag: 'handed', min: 1, then: 'd1690', else: 'd1696' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: d904 -> d1689(branch handed>=1) -> d1690..d1695 / d1696..d1701 -> d575 (13 new nodes)');
