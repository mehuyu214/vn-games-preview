// W2 質的改善：美咲編 b1560 ask 回収 else 経路（ask=0、b1568-b1574）の
// 「あの雨の夜、何も聞かずにいてくれたね。沈黙を、守ってくれたから。
// だから今、自分の言葉で言える」への履行欠落解消。何も聞かなかったことを
// 沈黙を守った貸しにも、今自分の言葉で言えることをその返しにもせず、
// 沈黙は彼女のもののままである選び直し b2613-b2631 を else 経路だけに挿入し
// b1573 へ接続。
// 診断（2026-12-24 06:46 ラン）：残る未完了は A3b（Android SDK待ち）と W2
// のみ、U 項目は完了済み。前ラン次回候補の b1560 else 経路を確認した。
// else 経路では美咲が回収台詞を言い切ったまま相沢来店 b209 へ直行し、
// 「沈黙を、守ってくれたから」への受け取りが現在場面に無かった。
// 何も聞かなかったことが沈黙を守った功績・貸しになり、今言えることが
// その返しになる帰属が、その場で言い直されていなかった。
// 切り分け：then 経路 b2594-b2612 が謝罪の帰属、共通場面 b2113-b2142 が
// 聞き方を今言える証明・手柄にしない軸、b2489-b2514 が黙ることを一人に
// 背負わせること・見張りにしない軸であるのに対し、ここでは沈黙そのものの
// 所有——沈黙は彼女のもので、聞かなかった側の「守ったこと」にはならず、
// 今言えることはその返しではないこと——が別軸。（「守ったつもり」
// 「守ってくれたのに」「聞くのが怖くて」「黙った日も」「私の沈黙だよ」
// 「守ったことに」「自分の言葉も」「返しにしません」「私のままで」
// 「言える日も」「私の声で」は美咲編に未使用）
// 対応：b1572 の jump を b1573 から新規場面へ付け替え（b1560 branch 不変、
// then 経路は従来どおり b1561-b1567＋b2594-b2612 経由で b209 へ）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞9字以内、ID不変、全員成人・合意あり。
// フラグ付き状態探索で変更前後 b1572/b209 の ask 状態と両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const SCENE = [
  ['b2613', '', '「沈黙を、守ってくれたから」——美咲さんはそう言った。でも何も聞かなかった夜と、今自分の言葉で言えることは、守った貸しでつながるものではなかった。', 'b2614'],
  ['b2614', '悠太', '守ったつもりは', 'b2615'],
  ['b2615', '悠太', 'ありません', 'b2616'],
  ['b2616', '美咲', '守ってくれたのに', 'b2617', { face: 'sad', char: true }],
  ['b2617', '悠太', '聞くのが怖くて', 'b2618'],
  ['b2618', '悠太', '黙った日も', 'b2619'],
  ['b2619', '悠太', 'あります', 'b2620'],
  ['b2620', '美咲', '沈黙は', 'b2621', { face: 'serious', char: true }],
  ['b2621', '美咲', '私の沈黙だよ', 'b2622', { face: 'serious', char: true }],
  ['b2622', '悠太', '守ったことに', 'b2623'],
  ['b2623', '悠太', 'しません', 'b2624'],
  ['b2624', '悠太', '自分の言葉も', 'b2625'],
  ['b2625', '悠太', '返しにしません', 'b2626'],
  ['b2626', '美咲', 'じゃあ、沈黙は', 'b2627', { face: 'smile', char: true }],
  ['b2627', '美咲', '私のままで', 'b2628', { face: 'smile', char: true }],
  ['b2628', '美咲', '言える日も', 'b2629', { face: 'smile', char: true }],
  ['b2629', '美咲', '私の声で', 'b2630', { face: 'smile', char: true }],
  ['b2630', '美咲', 'いいの', 'b2631', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'b1560');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'ask', min: 1, then: 'b1561', else: 'b1568' })) {
  throw new Error(`b1560 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'b1572');
if (!tail || tail.name !== '美咲' || tail.text !== 'くれたから。' || tail.jump !== 'b1573') {
  throw new Error(`b1572 mismatch: ${JSON.stringify(tail)}`);
}
function predsOf(target) {
  const r = [];
  g.scenes.forEach((n, i) => {
    if (n.jump === target) r.push(n.id);
    if (n.choice) n.choice.forEach(c => { if (c.jump === target) r.push(n.id); });
    if (n.branch && (n.branch.then === target || n.branch.else === target)) r.push(n.id);
    if (!n.jump && !n.choice && !n.branch && !n.end &&
        g.scenes[i + 1] && g.scenes[i + 1].id === target) r.push(n.id);
  });
  return r;
}
if (predsOf('b1573').join(',') !== 'b1572') {
  throw new Error(`b1573 predecessors mismatch: ${JSON.stringify(predsOf('b1573'))}`);
}
if (predsOf('b209').slice().sort().join(',') !== 'b1567,b1574') {
  throw new Error(`b209 predecessors mismatch: ${JSON.stringify(predsOf('b209'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= 2613) throw new Error(`unexpected id >= b2613: ${n.id}`);
}
const checks = [
  ['b1569', '何も聞かずに'],
  ['b1571', '沈黙を、守って'],
  ['b1573', 'だから今、自分の'],
  ['b1574', '言葉で言える。'],
  ['b209', '午前2時'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['守ったつもり', '守ってくれたのに', '聞くのが怖くて', '黙った日も', '私の沈黙だよ', '守ったことに', '自分の言葉も', '返しにしません', '私のままで', '言える日も', '私の声で']) {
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
  const hits = { b2613: new Set(), b1572: new Set(), b209: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`ask=${f.ask || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.b1572.size === 0 || ![...before.hits.b1572].every(s => s === 'ask=0')) {
  throw new Error(`b1572 states before mismatch: ${[...before.hits.b1572]}`);
}
for (const s of ['ask=0', 'ask=1']) {
  if (!before.hits.b209.has(s)) throw new Error(`b209 states before mismatch: ${[...before.hits.b209]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'b1572').jump = 'b2613';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'b2631', name: '', text: '何も聞かなかったことを、「沈黙を、守ってくれたから」で沈黙を守った功績にも貸しにもせず、聞くのが怖くて黙った日もあったことを彼女の沈黙の所有を移す理由にもせず、彼女が自分の言葉で「沈黙は私のままで、言える日も私の声でいいの」と言える沈黙が彼女のもののままであるよう、聞かなかったことを守ったことの証明にも、今言えることをその返しの証明にもしないための手だった。美咲さんは傘に手を添えたまま、改めてこちらを見た。', jump: 'b1573' });

const after = explore();
if (![...after.hits.b2613].every(s => s === 'ask=0') || after.hits.b2613.size === 0) {
  throw new Error(`b2613 states mismatch: ${[...after.hits.b2613]}`);
}
for (const s of ['ask=0', 'ask=1']) {
  if (!after.hits.b209.has(s)) throw new Error(`b209 merge mismatch: ${[...after.hits.b209]}`);
}
if ([...after.endsReached].sort().join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('b1573').join(',') !== 'b2631') {
  throw new Error(`b1573 predecessors after edit mismatch: ${JSON.stringify(predsOf('b1573'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b2613-b2631 (${SCENE.length + 1} nodes), b1572->b2613, merge b1573; ends=${[...after.endsReached].join(',')}`);
