// W2 質的改善：優奈編 d168 区間（長地の文なし59ノード）の履行欠落解消。
// 優奈さんは祖母の本について「修理中という言葉は、とても便利でした」と
// 自分から認めるが、その受け取りがないまま「修理は、優奈さんの『待った』
// だったんですね」へ進む。便利だったことを渡さなかった日々への責めとして
// 受け取れば、彼女の告白は裁きになる。かといって便利だったから正しかった
// ことにすれば、彼女が今日で終えると決めた重さまで消える。どちらにもせず、
// 便利だった事実はそのままに今日で終える彼女の言葉を受け取る選び直し
// d3727 以降を d821 の直後に挿入し、d171 へ接続する。
// 診断（2027-01-01 00:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、最長の優奈編 d168 区間（59ノード、
// d3593 の長地の文から d2326 の長地の文まで）を現行テキストで確認した。
// 区間直前の d3593 は見せないままを彼女のままにする軸、区間末尾の
// d2326 以降は栞への喜びをあの日の証拠にしない軸であるのに対し、ここでは
// 「修理中という言葉は、とても便利でした」の受け取り方——責めにするのか、
// 正しかったことにするのか——という軸が別であることを確認した
// （新規フレーズ「便利だった」「責めません」「正しかった」
// 「便利だったまま」は優奈編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に d821・d171 へ到達する状態集合が
// 一致すること、変更後に新規場面・d171 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const LINES = [
  ['', '「修理中という言葉は、とても便利でした」——便利だったことを渡さなかった日々への責めとして受け取れば、彼女の告白は裁きになる。かといって便利だったから正しかったことにすれば、今日で終えると決めた重さまで消える。優奈さんは、本の背を見た。'],
  ['悠太', '便利だった'],
  ['悠太', 'ことは、'],
  ['悠太', '責めません'],
  ['優奈', '正しかった、'],
  ['優奈', 'わけでも'],
  ['優奈', 'ありません'],
  ['悠太', '便利だったまま'],
  ['悠太', '今日です、ね'],
  ['優奈', 'ええ'],
];
const START = 3727;

const anchor = g.scenes.find(x => x.id === 'd821');
if (!anchor || anchor.name !== '優奈' || anchor.text !== 'とても便利でした' || anchor.jump !== 'd171') {
  throw new Error(`d821 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['d343', '修理中'],
  ['d1392', 'という言葉は、'],
  ['d171', '修理は、優奈さんの'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= d${START}: ${n.id}`);
}
for (const ph of ['便利だった', '責めません', '正しかった', '便利だったまま']) {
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
  const hits = { ['d' + START]: new Set(), d821: new Set(), d171: new Set() };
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
if (!sameSet(before.hits.d821, before.hits.d171) || before.hits.d821.size === 0) {
  throw new Error(`d821/d171 states before mismatch: ${[...before.hits.d821]} vs ${[...before.hits.d171]}`);
}

anchor.jump = 'd' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'd' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'd' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'd' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '修理中という言葉の便利さを、渡さなかった日々への責めにも、便利だったから正しかったことにもせず、便利だった事実はそのままに、今日で終える彼女の言葉を受け取るための一息だった。悠太は、修理の時間を振り返った。', jump: 'd171' });
const after = explore();
if (!sameSet(after.hits['d' + START], before.hits.d821)) {
  throw new Error(`d${START} states mismatch: ${[...after.hits['d' + START]]}`);
}
if (!sameSet(after.hits.d171, before.hits.d171)) {
  throw new Error(`d171 merge mismatch: ${[...after.hits.d171]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d${START}-${CLOSE} (${LINES.length + 1} nodes), d821->d${START}, merge d171; states=${before.hits.d821.size} ${[...before.hits.d821].join(' ')}; ends=${ends.join(',')}`);
