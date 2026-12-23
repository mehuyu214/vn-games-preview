// W2 質的改善：美咲編 b1560 ask 回収 then 経路（ask=1、b1561-b1567）の
// 「あの雨の夜、傘のこと聞いてくれたよね。あの時、話せなくてごめんね。
// でも、聞いてくれたから、今言える」への履行欠落解消。話せなかった夜への
// 謝罪を、聞いた側が受け取って今夜を閉じる鍵にも貸しにもせず、今言えることを
// 謝罪の返済にもしない選び直し b2594-b2612 を then 経路だけに挿入し b1566 へ接続。
// 診断（2026-12-24 05:46 ラン）：残る未完了は A3b（Android SDK待ち）と W2
// のみ、U 項目は完了済み。全作品の回収分岐を再照合し、合流後に受け取り場面が
// 無い回収として b1560 を確認した。then 経路では美咲が回収台詞を言い切ったまま
// 相沢来店 b209 へ直行し、「話せなくてごめんね」への受け取りが無かった。
// 謝罪を受け取れば今夜は閉じ、聞いたことが貸しになり、今言えることが返済に
// なる帰属が、その場で言い直されていなかった。
// 切り分け：共通場面 b2113-b2142 が聞き方を今言える証明・手柄にしない軸で
// あるのに対し、ここでは謝罪そのものの帰属——話せなかった夜は謝っても消えず、
// ごめんねはごめんねのまま彼女の言葉であり、今言えることはその返済ではない
// こと——が別軸。（「謝らなくて」「謝るのも」「貸しに」「返済」「消えないの」
// 「ごめんねのまま」「話せなかった夜」は美咲編に未使用）
// 対応：b1565 の jump を b1566 から新規場面へ付け替え（b1560 branch 不変、
// else 経路は従来どおり b1568-b1574 経由で b209 へ）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞9字以内、ID不変、全員成人・合意あり。
// フラグ付き状態探索で変更前後 b1565/b209 の ask 状態と両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const SCENE = [
  ['b2594', '', '「あの雨の夜、傘のこと聞いてくれたよね。あの時、話せなくてごめんね」——美咲さんはそう言った。でも話せなかった夜と、今言えることは、謝罪でつながるものではないはずだった。', 'b2595'],
  ['b2595', '悠太', '謝らなくて', 'b2596'],
  ['b2596', '悠太', 'いいです', 'b2597'],
  ['b2597', '美咲', '謝るのも', 'b2598', { face: 'sad', char: true }],
  ['b2598', '美咲', '私の言葉だよ', 'b2599', { face: 'sad', char: true }],
  ['b2599', '悠太', '受け取れば', 'b2600'],
  ['b2600', '悠太', '今夜は閉じます', 'b2601'],
  ['b2601', '美咲', '話せなかった夜は', 'b2602', { face: 'serious', char: true }],
  ['b2602', '美咲', '謝っても', 'b2603', { face: 'serious', char: true }],
  ['b2603', '美咲', '消えないの', 'b2604', { face: 'serious', char: true }],
  ['b2604', '美咲', 'でも、言いたいの', 'b2605', { face: 'serious', char: true }],
  ['b2605', '悠太', '謝罪は、貸しに', 'b2606'],
  ['b2606', '悠太', 'しません', 'b2607'],
  ['b2607', '悠太', '今言えることも', 'b2608'],
  ['b2608', '悠太', '返済にしません', 'b2609'],
  ['b2609', '美咲', 'じゃあ、ごめんねは', 'b2610', { face: 'smile', char: true }],
  ['b2610', '美咲', 'ごめんねのまま', 'b2611', { face: 'smile', char: true }],
  ['b2611', '美咲', 'そのままでいいの', 'b2612', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'b1560');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'ask', min: 1, then: 'b1561', else: 'b1568' })) {
  throw new Error(`b1560 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'b1565');
if (!tail || tail.name !== '美咲' || tail.text !== 'ごめんね。' || tail.jump !== 'b1566') {
  throw new Error(`b1565 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('b1566').join(',') !== 'b1565') {
  throw new Error(`b1566 predecessors mismatch: ${JSON.stringify(predsOf('b1566'))}`);
}
if (predsOf('b209').slice().sort().join(',') !== 'b1567,b1574') {
  throw new Error(`b209 predecessors mismatch: ${JSON.stringify(predsOf('b209'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= 2594) throw new Error(`unexpected id >= b2594: ${n.id}`);
}
const checks = [
  ['b1562', '傘のこと聞いて'],
  ['b1566', 'でも、聞いてくれた'],
  ['b1567', 'から、今言える。'],
  ['b209', '午前2時'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['謝らなくて', '謝るのも', '貸しに', '返済', '消えないの', 'ごめんねのまま', '話せなかった夜']) {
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
  const hits = { b2594: new Set(), b1565: new Set(), b209: new Set() };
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
if (before.hits.b1565.size === 0 || ![...before.hits.b1565].every(s => s === 'ask=1')) {
  throw new Error(`b1565 states before mismatch: ${[...before.hits.b1565]}`);
}
for (const s of ['ask=0', 'ask=1']) {
  if (!before.hits.b209.has(s)) throw new Error(`b209 states before mismatch: ${[...before.hits.b209]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'b1565').jump = 'b2594';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'b2612', name: '', text: '傘のことを聞いたことを、「話せなくてごめんね」で謝罪を受け取って今夜を閉じる鍵にしたことにも、聞いたことが貸しになったことにもせず、彼女が自分の言葉で「ごめんねはごめんねのまま、そのままでいいの」と言える話せなかった夜が謝っても消えない夜のままであるよう、謝罪を貸しの請求にも、今言えることを返済の証明にもしないための手だった。美咲さんは傘に手を添えたまま、改めてこちらを見た。', jump: 'b1566' });

const after = explore();
if (![...after.hits.b2594].every(s => s === 'ask=1') || after.hits.b2594.size === 0) {
  throw new Error(`b2594 states mismatch: ${[...after.hits.b2594]}`);
}
for (const s of ['ask=0', 'ask=1']) {
  if (!after.hits.b209.has(s)) throw new Error(`b209 merge mismatch: ${[...after.hits.b209]}`);
}
if ([...after.endsReached].sort().join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('b1566').join(',') !== 'b2612') {
  throw new Error(`b1566 predecessors after edit mismatch: ${JSON.stringify(predsOf('b1566'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b2594-b2612 (${SCENE.length + 1} nodes), b1565->b2594, merge b1566; ends=${[...after.endsReached].join(',')}`);
