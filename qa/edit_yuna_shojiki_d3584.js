// W2 質的改善：優奈編 d167 区間（長地の文なし75ノード）の履行欠落解消。
// 優奈は修理を終えた本について「人と違って、正直ですから。
// 壊れたところが、そのまま見えます」と言うが、その受け取りが
// 無かった。本の正直さを、壊れたところを見せない人への責めに
// することにも、彼女に壊れたところを見せるよう求めることにも
// せず、見せないままは彼女のままにする選び直し d3584 以降を
// d905 の直後に挿入し、d168 へ接続する。
// 診断（2026-12-30 22:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、優奈編 d167-d943 区間（75ノード、
// d166 の長地の文から d2326 の長地の文まで）を現行テキストで確認した。
// 区間末尾の d2326 以降は栞を喜ぶ理由をあの日の証拠にしない軸、
// 区間後半 d171-d172 は修理という「待った」を今日で終わらせる軸で
// あるのに対し、ここでは本の正直さ——見せない人を責めるのか、
// 彼女にも見せるよう求めるのか——という軸が別であることを確認した
// （新規フレーズ「見せなくて」「見せません」「壊れたところを」
// 「正直さを」「本は、正直」は優奈編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に d905・d168 へ到達する状態集合が
// 一致すること、変更後に新規場面・d168 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const LINES = [
  ['', '「壊れたところが、そのまま見えます」——優奈さんは直した本を見ていた。本は正直だと言えば、壊れたところを見せない人は嘘をついていることになる。彼女にも、壊れたところを見せてくださいとは言えない。俺は、本から目を上げた。'],
  ['悠太', '本は、正直'],
  ['悠太', 'ですね'],
  ['優奈', '人は、'],
  ['優奈', '見せません'],
  ['悠太', '見せなくて'],
  ['悠太', 'いいんです'],
  ['優奈', '……そう、'],
  ['優奈', 'ですか'],
];
const START = 3584;

const anchor = g.scenes.find(x => x.id === 'd905');
if (!anchor || anchor.name !== '優奈' || !(anchor.text || '').includes('そのまま見えます') || anchor.jump !== 'd168') {
  throw new Error(`d905 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['d559', '人と違って、'],
  ['d1120', '正直ですから。'],
  ['d359', '壊れたところが、'],
  ['d168', '祖母は、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= d${START}: ${n.id}`);
}
for (const ph of ['見せなくて', '見せません', '壊れたところを', '正直さを', '本は、正直']) {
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
  const hits = { ['d' + START]: new Set(), d905: new Set(), d168: new Set() };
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
if (!sameSet(before.hits.d905, before.hits.d168) || before.hits.d905.size === 0) {
  throw new Error(`d905/d168 states before mismatch: ${[...before.hits.d905]} vs ${[...before.hits.d168]}`);
}

anchor.jump = 'd' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'd' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'd' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'd' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '本の正直さを、壊れたところを見せない人への責めにすることにも、彼女に壊れたところを見せるよう求めることにもせず、見せないままは彼女のままにするための頷きだった。優奈さんは、祖母の話を続けた。', jump: 'd168' });
const after = explore();
if (!sameSet(after.hits['d' + START], before.hits.d905)) {
  throw new Error(`d${START} states mismatch: ${[...after.hits['d' + START]]}`);
}
if (!sameSet(after.hits.d168, before.hits.d168)) {
  throw new Error(`d168 merge mismatch: ${[...after.hits.d168]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d${START}-${CLOSE} (${LINES.length + 1} nodes), d905->d${START}, merge d168; states=${before.hits.d905.size} ${[...before.hits.d905].join(' ')}; ends=${ends.join(',')}`);
