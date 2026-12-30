// W2 質的改善：美咲編 b131 区間（長地の文なし91ノード）の履行欠落解消。
// 美咲は閉店告知に「本当に、ですか。冗談じゃ、ないですよね」と
// 店長へ聞くが、その問いの受け取りが無かった。店長の代わりに
// 答えて問いを閉じることにも、笑って流して閉店を軽い話にする
// ことにもせず、聞く声は彼女のままにする選び直し b3333 以降を
// b1320 の直後に挿入し、b136 へ接続する。
// 診断（2026-12-30 21:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文なし区間を
// 経路ベースで再走査し、最長の美咲編 b131 区間（91ノード、
// b130 の長地の文から b1019 まで）を現行テキストで確認した。
// 区間末尾の b3244-b3262 は店長の五年の沈黙の帰属の軸、後段
// b2031-b2057 は店長の「なんとかなる」を保証にしない軸であるのに
// 対し、ここでは閉店告知への問い——誰が答えるのか、笑って流して
// 軽くしてよいのか——という軸が別であることを確認した（新規
// フレーズ「笑って流」「軽い話」「聞く声」「代わりに答え」
// 「問いを閉じ」は美咲編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1320・b136 へ到達する状態集合が
// 一致すること、変更後に新規場面・b136 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「冗談じゃ、ないですよね」——美咲さんは店長を見ていた。俺が代わりに答えれば、彼女の問いを閉じてしまう。笑って流せば、閉店は軽い話になる。どちらも、彼女の聞く声ではない。俺は、口を閉じた。'],
  ['悠太', '俺は、'],
  ['悠太', '答えません'],
  ['美咲', '店長に、'],
  ['美咲', '聞いてるの'],
  ['悠太', 'はい。そのまま、'],
  ['悠太', '聞きます'],
  ['美咲', '……うん'],
];
const START = 3333;

const anchor = g.scenes.find(x => x.id === 'b1320');
if (!anchor || anchor.name !== '美咲' || !(anchor.text || '').includes('ないですよね') || anchor.jump !== 'b136') {
  throw new Error(`b1320 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['b783', '冗談じゃ、'],
  ['b414', '本当に、ですか。'],
  ['b136', 'オーナー'],
  ['b1363', 'の都合でね。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
for (const ph of ['笑って流', '軽い話', '聞く声', '代わりに答え', '問いを閉じ', '答えません']) {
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
  const hits = { ['b' + START]: new Set(), b1320: new Set(), b136: new Set() };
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
if (!sameSet(before.hits.b1320, before.hits.b136) || before.hits.b1320.size === 0) {
  throw new Error(`b1320/b136 states before mismatch: ${[...before.hits.b1320]} vs ${[...before.hits.b136]}`);
}

anchor.jump = 'b' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '店長の代わりに答えて問いを閉じることにも、笑って流して閉店を軽い話にすることにもせず、聞く声は彼女のままにするための沈黙だった。店長は、封筒を持ち直した。', jump: 'b136' });
const after = explore();
if (!sameSet(after.hits['b' + START], before.hits.b1320)) {
  throw new Error(`b${START} states mismatch: ${[...after.hits['b' + START]]}`);
}
if (!sameSet(after.hits.b136, before.hits.b136)) {
  throw new Error(`b136 merge mismatch: ${[...after.hits.b136]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${LINES.length + 1} nodes), b1320->b${START}, merge b136; states=${before.hits.b1320.size} ${[...before.hits.b1320].join(' ')}; ends=${ends.join(',')}`);
