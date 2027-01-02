// W2 質的改善：優奈編 d102 区間（長地の文なし29ノード）の履行欠落解消。
// 榊が去った後、優奈は榊梓が祖母で憧れの人だったこと、手紙の字が祖母の字で
// 「間違いありません」と言い切り、直後は翌日の館長室の地の文（d107）へ
// 直行していた。そのままでは「憧れ」と「確信」は、祖母の字だと断定し続け
// なければならない根拠か、身内だからと手紙を私物化する理由にしかならない。
// 憧れを断定の根拠にも、身内であることを私物化の理由にもせず、確信は
// 確信のまま置く選び直し d3790 以降を d1314 の直後に挿入し、d107 へ接続する。
// 診断（2027-01-02 12:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選択。長地の文（地の文
// 40字以上）なし区間を経路ベースで再走査し、末尾・直後に挿入済み選び直し
// がある処理済み区間と告白・手紙開封・ED直前・H等の山場区間を除いた
// 29ノードの優奈編 d102 区間を現行テキストで確認した。区間直前の d100/d101
// は館長と書庫の地の文、区間直後の d107 以降は館長室の地の文であるのに対し、
// ここでは「憧れの人でした」「間違いありません」の受け取り方——断定の根拠に
// するのか、身内だからと私物化するのか——という軸が別であることを確認した
// （新規フレーズ「確信は確信」「憧れを根拠」「身内だから」「私物」は優奈編に
// 未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に d1314 到達状態と d107 到達状態が
// 同集合であること、変更後に新規場面到達状態が d1314 と同集合で
// d107 到達状態が不変であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const LINES = [
  ['', '「あの字は、祖母の字です」——優奈さんは言い切った。憧れの人だった祖母の字を、間違いないと言えるのは孫だからだ。だが身内であることは、手紙を自分のものにする理由にはならないはずだった。'],
  ['悠太', '優奈さん、'],
  ['悠太', '間違いない、'],
  ['悠太', 'ですね'],
  ['優奈', '……疑ってるの？'],
  ['悠太', 'いいえ。でも'],
  ['悠太', '憧れを根拠に'],
  ['悠太', 'したくなくて'],
  ['優奈', '身内だから、'],
  ['優奈', '私のもの？'],
  ['悠太', 'それも違います'],
  ['優奈', '確信は確信の'],
  ['優奈', 'ままでいいのね'],
  ['悠太', 'はい。確かめる'],
  ['悠太', 'のは、これから'],
  ['優奈', '……うん'],
  ['優奈', 'それでいいわ'],
];
const START = 3790;

const anchor = g.scenes.find(x => x.id === 'd1314');
if (!anchor || anchor.name !== '優奈' || anchor.text !== '祖母の字です' || anchor.jump !== 'd107') {
  throw new Error(`d1314 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['d1350', '憧れの人でした'],
  ['d453', '間違いありません'],
  ['d107', '館長室'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= d${START}: ${n.id}`);
}
for (const ph of ['確信は確信', '憧れを根拠', '身内だから', '私物']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
function explore() {
  const byId = {};
  g.scenes.forEach((n, i) => { byId[n.id] = { n, i }; });
  function nxts(n, flags) {
    if (n.end) return [];
    const f2 = n.set ? { ...flags, ...n.set } : flags;
    if (n.choice) return n.choice.map(c => [c.jump, { ...f2, ...(c.set || {}) }]);
    if (n.branch) return [[(f2[n.branch.flag] || 0) >= n.branch.min ? n.branch.then : n.branch.else, f2]];
    if (n.jump) return [[n.jump, f2]];
    const i = byId[n.id].i;
    return g.scenes[i + 1] ? [[g.scenes[i + 1].id, f2]] : [];
  }
  const seen = new Set();
  const q = [[g.scenes[0].id, {}]];
  const hits = { ['d' + START]: new Set(), d1314: new Set(), d107: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(JSON.stringify(f));
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
const sameSet = (a, b) => a.size === b.size && [...a].every(x => b.has(x));
if (before.hits.d1314.size === 0 || !sameSet(before.hits.d1314, before.hits.d107)) {
  throw new Error(`d1314/d107 states before mismatch: ${[...before.hits.d1314]} vs ${[...before.hits.d107]}`);
}

anchor.jump = 'd' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'd' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'd' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'd' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '憧れを断定の根拠にも、身内であることを私物化の理由にもせず、確信は確信のまま置く言い直しだった。優奈さんは本をそっと閉じ、書庫の明かりを落とした。', jump: 'd107' });
const after = explore();
if (!sameSet(after.hits['d' + START], before.hits.d1314)) {
  throw new Error(`d${START} states mismatch: ${[...after.hits['d' + START]]}`);
}
if (!sameSet(after.hits.d107, before.hits.d107)) {
  throw new Error(`d107 merge mismatch: ${[...after.hits.d107]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d${START}-${CLOSE} (${LINES.length + 1} nodes), d1314->d${START}, merge d107; states=${before.hits.d1314.size}; ends=${ends.join(',')}`);
