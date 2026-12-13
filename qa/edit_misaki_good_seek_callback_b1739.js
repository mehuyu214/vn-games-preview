// W2 質的改善：美咲編 GOOD ルートに seek のエンディング回収分岐 b1739 を与える
// 診断（2026-12-14 08:46 ラン）：前ラン候補「GOOD エンディング回収の
// 残り：美咲 seek、セレナ honest/accept/serious/truth/confess のうち、
// エンディング場面と接続できるものから」に対応。本ランは美咲 seek を
// 実装する（ask は前ラン b1720 で完了、s1/s2/s3 は GOOD 回収 b1656 済み。
// これで美咲編の副次フラグは全て GOOD エンディング回収を持つ）。
// 美咲編 seek（b155「店長に、相沢の連絡先を聞く（seek:1）／店長を
// 信じて、雨を待つ（seek:0）」。seek=1 では店長は連絡先を知らず
// 「本当に待つしかない」となり、seek=0 では美咲は「待ちます。五年間、
// そうしてきたんです。今さら変えられません」と言い、店長は「それが、
// あんたの強さだよ」と応える）の回収は判定前 b1575（「聞こうとした
// けど待つしかなかったから、今ここで会えたんだね／雨を待つって決めた。
// その答えが、今、ここにいる」と相沢との再会の場面）と NORMAL b1703
// （「待って、会えたのに。言葉は、出なかった／待つ強さは、あったのに。
// 言葉は、出なかった」）のみで、GOOD エンディングでは二度と回収され
// なかった。GOOD ルートの数週間後、二人で店を計画する場面では美咲は
// 「今度は私が誰かを待つ番だね」「そうだね、二人で待って、迎えよう」
// （b1524-b1528）と、待つことが「迎えること」へ反転する。seek=1
// （探そうとしたが待つしかなかった型）は「その時間が、今につながった」、
// seek=0（信じて待った型）は「待つ強さが、今につながった」として、
// どちらも NORMAL 回収の「出なかった」を反転する形で、直後の悠太の
// 「帰る場所を、一緒に作りましょう」（b1529）へ直接接続できる。
// 対応：美咲の「待って、迎えよう」b1528 の直後・悠太の「帰る場所を、」
// b1529 の直前に seek 回収を挿入する。seek>=1 なら「あの時、連絡先を
// 聞こうとしたの。探そうとしたけど、待つしかなかった。その時間が、
// 今につながった。」、else なら「あの時、雨を待つって決めた。店長を
// 信じて、五年を信じて。待つ強さが、今につながった。」と美咲自身の
// 言葉で回収して b1529 へ合流する。判定前の seek 回収 b1575（相沢と
// 会えた場面）・NORMAL の seek 回収 b1703（「出なかった」の場面）とは
// 場面・時制を分けた（こちらは GOOD の数週間後、店を二人で計画する
// 場面、待つ時間が今につながったという前向きな回収）。
// 両分岐とも GOOD ルートで到達可能（seek の設定箇所は b155 のみ、
// 判定は s1/s2/s3 のうち2つ以上で GOOD（b213-b217）であり seek と
// 独立。end ノードで止めるフラグ付き状態探索で b1528 への seek=0/1
// 両到達と全到達状態が b218（GOOD）通過済みであることを検証）。
// 判定条件・既存セーブ互換は不変。台詞ノードは9字以内（検証付き）。
// 全員成人・合意ありは維持。R18の新規追加なし。既存ノードID不変。
// 使い方: node qa/edit_misaki_good_seek_callback_b1739.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'misaki');

const THEN = [
  ['b1740', '美咲', 'あの時、連絡先を', 'b1741'],
  ['b1741', '美咲', '聞こうとしたの。', 'b1742'],
  ['b1742', '美咲', '探そうとしたけど、', 'b1743'],
  ['b1743', '美咲', '待つしかなかった。', 'b1744'],
  ['b1744', '美咲', 'その時間が、', 'b1745'],
  ['b1745', '美咲', '今につながった。', 'b1529'],
];
const ELSE = [
  ['b1746', '美咲', 'あの時、雨を', 'b1747'],
  ['b1747', '美咲', '待つって決めた。', 'b1748'],
  ['b1748', '美咲', '店長を信じて、', 'b1749'],
  ['b1749', '美咲', '五年を信じて。', 'b1750'],
  ['b1750', '美咲', '待つ強さが、', 'b1751'],
  ['b1751', '美咲', '今につながった。', 'b1529'],
];

// 判定ゲート b213-b217（s1/s2/s3 のうち2つ以上で GOOD b218、他は NORMAL b245）
const gateExpect = {
  b213: { flag: 's1', min: 1, then: 'b214', else: 'b216' },
  b214: { flag: 's2', min: 1, then: 'b218', else: 'b215' },
  b215: { flag: 's3', min: 1, then: 'b218', else: 'b245' },
  b216: { flag: 's2', min: 1, then: 'b217', else: 'b245' },
  b217: { flag: 's3', min: 1, then: 'b218', else: 'b245' },
};
for (const [id, exp] of Object.entries(gateExpect)) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !n.branch || n.branch.flag !== exp.flag || n.branch.min !== exp.min ||
      n.branch.then !== exp.then || n.branch.else !== exp.else) {
    throw new Error(`${id} branch mismatch: ${JSON.stringify(n)}`);
  }
}
// 挿入点 b1528（美咲「待って、迎えよう」、jump で b1529 へ）
const anchor = g.scenes.find(x => x.id === 'b1528');
if (!anchor || anchor.jump !== 'b1529' || anchor.name !== '美咲' ||
    anchor.text !== '待って、迎えよう') {
  throw new Error(`b1528 mismatch: ${JSON.stringify(anchor)}`);
}
// 前任 b1527（美咲「そうだね、二人で」→ b1528）
const pred = g.scenes.find(x => x.id === 'b1527');
if (!pred || pred.jump !== 'b1528' || pred.name !== '美咲' || pred.text !== 'そうだね、二人で') {
  throw new Error(`b1527 mismatch: ${JSON.stringify(pred)}`);
}
// 合流点 b1529（悠太「帰る場所を、」→ b1530）
const merge = g.scenes.find(x => x.id === 'b1529');
if (!merge || merge.jump !== 'b1530' || merge.name !== '悠太' || merge.text !== '帰る場所を、') {
  throw new Error(`b1529 mismatch: ${JSON.stringify(merge)}`);
}
// 判定前の seek 回収 b1575 と NORMAL の seek 回収 b1703（場面を分ける前提）
const preCb = g.scenes.find(x => x.id === 'b1575');
if (!preCb || !preCb.branch || preCb.branch.flag !== 'seek' || preCb.branch.min !== 1 ||
    preCb.branch.then !== 'b1576' || preCb.branch.else !== 'b1582') {
  throw new Error(`b1575 branch mismatch: ${JSON.stringify(preCb)}`);
}
const normalCb = g.scenes.find(x => x.id === 'b1703');
if (!normalCb || !normalCb.branch || normalCb.branch.flag !== 'seek' || normalCb.branch.min !== 1 ||
    normalCb.branch.then !== 'b1704' || normalCb.branch.else !== 'b1712') {
  throw new Error(`b1703 branch mismatch: ${JSON.stringify(normalCb)}`);
}
// seek の型前提を検証（b155 は両選択とも seek を明示代入、設定箇所は b155 のみ）
const b155 = g.scenes.find(x => x.id === 'b155');
if (!b155 || b155.choice[0].set.seek !== 1 || b155.choice[1].set.seek !== 0) {
  throw new Error(`b155 set mismatch: ${JSON.stringify(b155 && b155.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'seek' in c.set && n.id !== 'b155') throw new Error(`unexpected seek setter: ${n.id}`);
  }
}
// フラグ付き状態探索（end ノードで停止）：挿入点 b1528 に seek=0/1 の
// 両状態で到達でき、全到達状態が GOOD（b218 通過済み）であること
const byId = {};
g.scenes.forEach((n, i) => { byId[n.id] = { n, i }; });
function nxts(n, flags) {
  if (n.end) return [];
  if (n.choice) return n.choice.map(c => [c.jump, { ...flags, ...(c.set || {}) }]);
  if (n.branch) return [[(flags[n.branch.flag] || 0) >= n.branch.min ? n.branch.then : n.branch.else, flags]];
  if (n.jump) return [[n.jump, flags]];
  const i = byId[n.id].i;
  return g.scenes[i + 1] ? [[g.scenes[i + 1].id, flags]] : [];
}
const seen = new Set();
const q = [[g.scenes[0].id, {}, false]];
const seekAtAnchor = new Set();
let anchorStates = 0;
while (q.length) {
  const [id, f, good] = q.shift();
  const isGood = good || id === 'b218';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'b1528') {
    anchorStates++;
    seekAtAnchor.add(f.seek || 0);
    if (!isGood) {
      throw new Error(`b1528 reached off GOOD route: ${JSON.stringify(f)}`);
    }
    const sCount = (f.s1 || 0) + (f.s2 || 0) + (f.s3 || 0);
    if (sCount < 2) {
      throw new Error(`b1528 reached without GOOD s-count: ${JSON.stringify(f)}`);
    }
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood]);
}
if (!anchorStates || !seekAtAnchor.has(0) || !seekAtAnchor.has(1)) {
  throw new Error(`seek reachability at b1528: states=${anchorStates} values=${[...seekAtAnchor]}`);
}
for (const [id, name, text] of [...THEN, ...ELSE]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}
if (g.scenes.some(n => n.id === 'b1739')) throw new Error('id collision: b1739');

g.scenes.find(x => x.id === 'b1528').jump = 'b1739';
g.scenes.push({ id: 'b1739', branch: { flag: 'seek', min: 1, then: 'b1740', else: 'b1746' } });
for (const [id, name, text, jump] of [...THEN, ...ELSE]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log('OK: b1528 -> b1739(branch seek>=1) -> b1740..b1745 / b1746..b1751 -> b1529 (13 new nodes)');
