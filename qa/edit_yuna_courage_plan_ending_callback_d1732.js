// W2 質的改善：優奈編の判定フラグ courage／plan にエンディング回収
// d1732-d1750 を与える
// 診断（2026-12-14 15:46 ランの監査＋本ランの再監査）：優奈の副次フラグ
// （handed/together/ledger/invite）は GOOD／NORMAL 両エンディング回収を
// 持つが、判定フラグ courage は NORMAL 回収 d1598 のみで GOOD 回収がなく、
// plan は判定前回収 d1572 のみで両エンディング回収がない。
// 優奈の判定ゲートは d235（courage>=3 で d236=GOOD、他は d271=NORMAL）。
// courage=3 を代入するのは d203「明日、園田さんに渡そう」（courage:3,
// plan:0）のみで、plan の設定箇所も d203 のみ（明日渡そう=plan:0／
// まず作戦を練ろう=plan:1）。よって GOOD 到達時は courage=3・plan=0 のみ、
// NORMAL 到達時は plan=1・courage<=2 のみ（状態探索で検証）ため、
// 分岐は作らず決断の事実を線形に回収する。
// 対応1（GOOD courage）：告白の場面、優奈の「わたしの勇気を、」d332
// から「受け止めてくれる。」d1224 の直後・「閉館ですよ、」d538 の直前に
// 「何度も、背中を押してくれた。最後の一歩が、今日届いたの。私の言葉、
// 届けられたの。」を挿入する。判定前の courage 回収 d1586-d1591
// （「私の言葉も、今日、届けたいの」という未来形）を完了形で閉じ、
// NORMAL の courage 回収 d1599-d1604（「最後の一歩が、今日は届かなかった
// の」）の反転として対にする。
// 対応2（GOOD plan）：翌年の春、handed 回収の両合流点 d1695／d1701
// （「栞へ渡せるの。」）の直後・「悠太さん、閉館ですよ」d575 の直前に
// 「あの日、明日渡そうと決めたの。その明日が、今の春になったの。」を
// 挿入する。判定前の plan 回収 d1579-d1584（「明日渡そうと言ってくれた
// から、今日ここに立ててるの。もう、逃げない」）を受け、その明日が
// 家族の春につながった形でエンド文 d270（「勇気を出して届けた告白」）
// へ接続する。
// 対応3（NORMAL plan）：handed 回収の両合流点 d1634／d1640
// （「まだ渡せないの。」）の直後・悠太の内心 d279（「言いかけた何かを、
// 彼女はそっと閉じた」）の直前に「あの日、作戦を練ったの。祖母の言葉
// は、届いたの。私の言葉は、作戦の外なの。」を挿入する。判定前の plan
// 回収 d1573-d1578（「作戦を練ろうと言ってくれたから、落ち着いて渡せる
// の。自然に、いつもの席で」）と判定前 courage 回収の else 側
// d1592-d1597（「私の言葉は、まだ準備が要るの」）を受け、作戦で届いた
// 祖母の言葉と作戦の外にある自分の言葉の対比でエンド文 d282
// （「言えなかった言葉は、きっとまだ修理の途中」）へ接続する。
// 判定条件・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。R18なし。
// 使い方: node qa/edit_yuna_courage_plan_ending_callback_d1732.js
const fs = require('fs');
const GAMES = eval(fs.readFileSync('data.js', 'utf8').replace(/^const GAMES = /, '').replace(/;\s*$/, ''));
const g = GAMES.find(x => x.id === 'yuna');

const GOOD_COURAGE = [
  ['d1732', '優奈', '何度も、', 'd1733'],
  ['d1733', '優奈', '背中を', 'd1734'],
  ['d1734', '優奈', '押してくれた。', 'd1735'],
  ['d1735', '優奈', '最後の一歩が、', 'd1736'],
  ['d1736', '優奈', '今日届いたの。', 'd1737'],
  ['d1737', '優奈', '私の言葉、', 'd1738'],
  ['d1738', '優奈', '届けられたの。', 'd538'],
];
const GOOD_PLAN = [
  ['d1739', '優奈', 'あの日、', 'd1740'],
  ['d1740', '優奈', '明日渡そうと', 'd1741'],
  ['d1741', '優奈', '決めたの。', 'd1742'],
  ['d1742', '優奈', 'その明日が、', 'd1743'],
  ['d1743', '優奈', '今の春に', 'd1744'],
  ['d1744', '優奈', 'なったの。', 'd575'],
];
const NORMAL_PLAN = [
  ['d1745', '優奈', 'あの日、', 'd1746'],
  ['d1746', '優奈', '作戦を練ったの。', 'd1747'],
  ['d1747', '優奈', '祖母の言葉は、', 'd1748'],
  ['d1748', '優奈', '届いたの。', 'd1749'],
  ['d1749', '優奈', '私の言葉は、', 'd1750'],
  ['d1750', '優奈', '作戦の外なの。', 'd279'],
];

// 判定ゲート d235（courage>=3 で d236、他は d271）
const gate = g.scenes.find(x => x.id === 'd235');
if (!gate || !gate.branch || gate.branch.flag !== 'courage' || gate.branch.min !== 3 ||
    gate.branch.then !== 'd236' || gate.branch.else !== 'd271') {
  throw new Error(`d235 branch mismatch: ${JSON.stringify(gate)}`);
}
// GOOD courage 挿入点 d1224（優奈「受け止めてくれる。」、jump で d538 へ）と
// 前提の d332（「わたしの勇気を、」）／合流点 d538（「閉館ですよ、」）
const a1 = g.scenes.find(x => x.id === 'd1224');
if (!a1 || a1.jump !== 'd538' || a1.name !== '優奈' || a1.text !== '受け止めてくれる。') {
  throw new Error(`d1224 mismatch: ${JSON.stringify(a1)}`);
}
const a1p = g.scenes.find(x => x.id === 'd332');
if (!a1p || a1p.name !== '優奈' || a1p.text !== 'わたしの勇気を、' || a1p.jump !== 'd737') {
  throw new Error(`d332 mismatch: ${JSON.stringify(a1p)}`);
}
const m1 = g.scenes.find(x => x.id === 'd538');
if (!m1 || m1.name !== '優奈' || m1.text !== '閉館ですよ、') {
  throw new Error(`d538 mismatch: ${JSON.stringify(m1)}`);
}
// GOOD plan 挿入点 d1695／d1701（handed 回収の両合流点、jump で d575 へ）と
// 合流点 d575（「悠太さん、」）／GOOD handed 回収 d1689
for (const id of ['d1695', 'd1701']) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || n.jump !== 'd575' || n.name !== '優奈' || n.text !== '栞へ渡せるの。') {
    throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
  }
}
const m2 = g.scenes.find(x => x.id === 'd575');
if (!m2 || m2.name !== '優奈' || m2.text !== '悠太さん、') {
  throw new Error(`d575 mismatch: ${JSON.stringify(m2)}`);
}
const gh = g.scenes.find(x => x.id === 'd1689');
if (!gh || !gh.branch || gh.branch.flag !== 'handed' || gh.branch.min !== 1 ||
    gh.branch.then !== 'd1690' || gh.branch.else !== 'd1696') {
  throw new Error(`d1689 branch mismatch: ${JSON.stringify(gh)}`);
}
// NORMAL plan 挿入点 d1634／d1640（handed 回収の両合流点、jump で d279 へ）と
// 合流点 d279（悠太「（言いかけた」）／NORMAL handed 回収 d1628
for (const id of ['d1634', 'd1640']) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || n.jump !== 'd279' || n.name !== '優奈' || n.text !== 'まだ渡せないの。') {
    throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
  }
}
const m3 = g.scenes.find(x => x.id === 'd279');
if (!m3 || m3.name !== '悠太' || m3.text !== '（言いかけた') {
  throw new Error(`d279 mismatch: ${JSON.stringify(m3)}`);
}
const nh = g.scenes.find(x => x.id === 'd1628');
if (!nh || !nh.branch || nh.branch.flag !== 'handed' || nh.branch.min !== 1 ||
    nh.branch.then !== 'd1629' || nh.branch.else !== 'd1635') {
  throw new Error(`d1628 branch mismatch: ${JSON.stringify(nh)}`);
}
// 判定前の plan 回収 d1572・courage 回収 d1585、NORMAL の courage 回収 d1598
// （場面・時制を分ける／反転の対の前提）
const p1 = g.scenes.find(x => x.id === 'd1572');
if (!p1 || !p1.branch || p1.branch.flag !== 'plan' || p1.branch.min !== 1 ||
    p1.branch.then !== 'd1573' || p1.branch.else !== 'd1579') {
  throw new Error(`d1572 branch mismatch: ${JSON.stringify(p1)}`);
}
const p2 = g.scenes.find(x => x.id === 'd1585');
if (!p2 || !p2.branch || p2.branch.flag !== 'courage' || p2.branch.min !== 3 ||
    p2.branch.then !== 'd1586' || p2.branch.else !== 'd1592') {
  throw new Error(`d1585 branch mismatch: ${JSON.stringify(p2)}`);
}
const p3 = g.scenes.find(x => x.id === 'd1598');
if (!p3 || !p3.branch || p3.branch.flag !== 'courage' || p3.branch.min !== 2 ||
    p3.branch.then !== 'd1599' || p3.branch.else !== 'd1607') {
  throw new Error(`d1598 branch mismatch: ${JSON.stringify(p3)}`);
}
// courage／plan の型前提を検証（courage=3 と plan の設定箇所は d203 のみ）
const d203 = g.scenes.find(x => x.id === 'd203');
if (!d203 || d203.choice[0].set.courage !== 3 || d203.choice[0].set.plan !== 0 ||
    d203.choice[1].set.plan !== 1 || 'courage' in d203.choice[1].set) {
  throw new Error(`d203 set mismatch: ${JSON.stringify(d203 && d203.choice)}`);
}
const courageSetters = { d29: 1, d60: 2, d158: 2, d203: 3 };
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'plan' in c.set && n.id !== 'd203') throw new Error(`unexpected plan setter: ${n.id}`);
    if (c.set && 'courage' in c.set) {
      if (!(n.id in courageSetters)) throw new Error(`unexpected courage setter: ${n.id}`);
      if (c.set.courage !== courageSetters[n.id]) throw new Error(`courage value mismatch: ${n.id}`);
    }
  }
}
// フラグ付き状態探索（end ノードで停止）：GOOD 側アンカー d1224／d1695／
// d1701 への全到達状態が GOOD（d236 通過済み・d271 未通過・courage=3・
// plan=0）のみ、NORMAL 側アンカー d1634／d1640 への全到達状態が NORMAL
// （d271 通過済み・d236 未通過・plan=1・courage<=2）のみであること
// （線形回収の前提）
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
const q = [[g.scenes[0].id, {}, false, false]];
const anchorHits = { d1224: 0, d1695: 0, d1701: 0, d1634: 0, d1640: 0 };
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'd236';
  const isNormal = normal || id === 'd271';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'd1224' || id === 'd1695' || id === 'd1701') {
    anchorHits[id]++;
    if (!isGood || isNormal) throw new Error(`${id} reached off GOOD route: ${JSON.stringify(f)}`);
    if ((f.courage || 0) !== 3) throw new Error(`${id} reached with courage!=3: ${JSON.stringify(f)}`);
    if ((f.plan || 0) !== 0) throw new Error(`${id} reached with plan!=0: ${JSON.stringify(f)}`);
  }
  if (id === 'd1634' || id === 'd1640') {
    anchorHits[id]++;
    if (!isNormal || isGood) throw new Error(`${id} reached off NORMAL route: ${JSON.stringify(f)}`);
    if ((f.plan || 0) !== 1) throw new Error(`${id} reached with plan!=1: ${JSON.stringify(f)}`);
    if ((f.courage || 0) > 2) throw new Error(`${id} reached with courage>2: ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
for (const [id, hits] of Object.entries(anchorHits)) {
  if (!hits) throw new Error(`anchor reachability: ${id}=0`);
}
for (const [id, name, text] of [...GOOD_COURAGE, ...GOOD_PLAN, ...NORMAL_PLAN]) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'd1224').jump = 'd1732';
g.scenes.find(x => x.id === 'd1695').jump = 'd1739';
g.scenes.find(x => x.id === 'd1701').jump = 'd1739';
g.scenes.find(x => x.id === 'd1634').jump = 'd1745';
g.scenes.find(x => x.id === 'd1640').jump = 'd1745';
for (const [id, name, text, jump] of [...GOOD_COURAGE, ...GOOD_PLAN, ...NORMAL_PLAN]) {
  g.scenes.push({ id, name, text, jump });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: d1224 -> d1732..d1738 -> d538 / d1695,d1701 -> d1739..d1744 -> d575 / d1634,d1640 -> d1745..d1750 -> d279 (19 new nodes, anchors ${JSON.stringify(anchorHits)})`);
