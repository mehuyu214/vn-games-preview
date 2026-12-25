// W2 質的改善：美咲編 b1647-b1655 回収 else 経路（s1/s2/s3 すべて0）の
// 「あの時は、何も踏み出せなかった。私も、言葉が出なかった。
// 次は、言いたいな」への履行欠落解消。
// 「次は言いたい」を今夜言わせる約束にすることも、言えなかった日の
// 取り返しにすることもせず、出なかった言葉も言いたい今も彼女である
// ままの選び直し b2742 以降をこの経路だけに挿入し、b258 へ接続。
// 診断（2026-12-25 17:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選んだ。前ランで
// b1639 then 経路（足りなかったまま、ありがとうのまま）を対応済みで、
// else 経路が残っていた。現行テキストで b1655「言いたいな。」から
// 合流点 b258「悠太くん。廃棄、出たよ。供養しよう、二人で」へ直行し、
// 「次は、言いたいな」自体への現在場面の受け取りが無いことを確認した。
// ここでは言えなかった現在——「次は言いたい」は今夜言わせる約束では
// なく、言えなかった日の取り返しでもなく、出なかった言葉も言いたい
// 今も彼女である——という出なかった言葉と言いたい今の帰属の軸が
// then 経路（足りなさとありがとう）と別であることを確認して対象にした
// （「言えなかったまま」「言いたいまま」「取り返し」「出なかった言葉」
// は美咲編に未使用）。
// 対応：b1655 の jump を b258 から新規場面へ付け替え、この経路だけに
// 挿入した（b1636/b1637/b1638 の branch 自体は不変。then 経路は
// b2741 から従来どおり b258 へ合流）。
// 新規場面では悠太が「その言葉を今夜、聞かせてほしいです」と
// 受け取り直し、美咲が「次は言いたいを今夜言わせる約束にしないで」と
// 小さく衝突する。悠太は言えなかった日を今夜で取り返したかった逃げを
// 認め、美咲の「出なかった言葉も、言いたい今も私だよ」へ
// 「次は言いたいを今夜言わせる約束にしません。言いたいままに
// しておきます」と選び直す。美咲は「じゃあ、言えなかったまま、
// 言いたいままだね」と受ける。地の文で言えなかったことを今夜言わせる
// 約束にも言えなかった日の取り返しにもせず b258 へ接続した。
// 「供養しよう、二人で」は言えなかったまま・言いたいままの二人で
// 供養する今夜として地続きになった。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1655 へ到達する状態が s1/s2/s3
// すべて0のみ・b258 へ到達する状態が両型であること、変更後に
// 新規場面へ到達する状態が同条件のみ・b258 へ両経路が到達すること・
// 両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「あの時は、何も踏み出せなかった。私も、言葉が出なかった。次は、言いたいな」——美咲さんはそう言った。でも「次は」は、今夜言わせる約束ではなかった。'],
  ['悠太', 'その言葉を'],
  ['悠太', '今夜、聞かせて'],
  ['悠太', 'ほしいです'],
  ['美咲', '次は言いたいを', 'sad'],
  ['美咲', '今夜言わせる', 'sad'],
  ['美咲', '約束にしないで', 'sad'],
  ['悠太', '言えなかった日を'],
  ['悠太', '今夜で取り返し'],
  ['悠太', 'たかっただけ'],
  ['悠太', 'かもしれません'],
  ['美咲', '出なかった言葉も', 'serious'],
  ['美咲', '言いたい今も', 'serious'],
  ['美咲', '私だよ', 'serious'],
  ['悠太', '次は言いたいを'],
  ['悠太', '今夜言わせる'],
  ['悠太', '約束にしません'],
  ['悠太', '言いたいままに'],
  ['悠太', 'しておきます'],
];
const TAIL = [
  ['美咲', 'じゃあ、言えな', 'serious'],
  ['美咲', 'かったまま、', 'serious'],
  ['美咲', '言いたい', 'serious'],
  ['美咲', 'ままだね', 'serious'],
];
const START = 2742;

const branches = [
  ['b1636', { flag: 's1', min: 1, then: 'b1639', else: 'b1637' }],
  ['b1637', { flag: 's2', min: 1, then: 'b1639', else: 'b1638' }],
  ['b1638', { flag: 's3', min: 1, then: 'b1639', else: 'b1647' }],
];
for (const [id, br] of branches) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || JSON.stringify(n.branch) !== JSON.stringify(br)) {
    throw new Error(`${id} branch mismatch: ${JSON.stringify(n)}`);
  }
}
const tail = g.scenes.find(x => x.id === 'b1655');
if (!tail || tail.name !== '美咲' || tail.text !== '言いたいな。' || tail.jump !== 'b258') {
  throw new Error(`b1655 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('b258').slice().sort();
if (predsBefore.join(',') !== 'b1655,b2741') {
  throw new Error(`b258 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
const checks = [
  ['b1649', '踏み出せ'],
  ['b1653', '出なかった。'],
  ['b258', '悠太くん。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['言えなかったまま', '言いたいまま', '取り返し', '出なかった言葉']) {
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
  const hits = { ['b' + START]: new Set(), b1655: new Set(), b258: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`s1=${f.s1 || 0},s2=${f.s2 || 0},s3=${f.s3 || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const anyS = s => s.split(',').some(p => +p.split('=')[1] >= 1);
const before = explore();
if (before.hits.b1655.size === 0 || ![...before.hits.b1655].every(s => !anyS(s))) {
  throw new Error(`b1655 states before mismatch: ${[...before.hits.b1655]}`);
}
if (![...before.hits.b258].some(anyS) || ![...before.hits.b258].some(s => !anyS(s))) {
  throw new Error(`b258 states before mismatch: ${[...before.hits.b258]}`);
}

g.scenes.find(x => x.id === 'b1655').jump = 'b' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの時何も踏み出せず言葉も出なかったことを、「次は、言いたいな」で今夜言わせる約束にも、言えなかった日の取り返しにも、出なかった言葉を言いたい今で帳消しにする材料にもせず、彼女が自分の言葉で「じゃあ、言えなかったまま、言いたいままだね」と言えるよう、出なかった言葉は出なかったまま、言いたいは言いたいのままにするための手だった。美咲さんは小さく笑って、店の奥へ目を向けた。', jump: 'b258' });
const after = explore();
const startHits = after.hits['b' + START];
if (startHits.size === 0 || ![...startHits].every(s => !anyS(s))) {
  throw new Error(`b${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.b258].some(anyS) || ![...after.hits.b258].some(s => !anyS(s))) {
  throw new Error(`b258 merge mismatch: ${[...after.hits.b258]}`);
}
if ([...after.endsReached].sort().join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('b258').slice().sort();
const expected = predsBefore.filter(id => id !== 'b1655').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`b258 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${ALL.length + 1} nodes), b1655->b${START}, merge b258; ends=${[...after.endsReached].join(',')}`);
