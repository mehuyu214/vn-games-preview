// W2 質的改善：美咲編 b227 区間（長地の文なし76ノード）の履行欠落解消。
// 美咲は相沢から新しい傘を受け取り「一生、大事にします」と言うが、
// その受け取りが無かった。大事にすることを一生の誓いや返せない
// 借りにすることにも、壊れたら気持ちまで終わる約束にすることにも
// せず、使う傘のまま大事にする選び直し b3352 以降を b787 の直後に
// 挿入し、b237 へ接続する。
// 診断（2026-12-31 00:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、美咲編 b227-b435 区間（76ノード）
// を現行テキストで確認した。区間直前の b3289-b3299 は謝罪と許すか
// どうかの軸、区間末尾の b3263 以降は父に似ていることの軸、
// b233-b235 は待つためでなく一緒に歩くための傘という軸であるのに対し、
// ここでは「一生、大事にします」という受け取り方——大事にすることが
// 誓いや借りになるのか——という軸が別であることを確認した
// （新規フレーズ「一生大事」「借りには」「壊れたら」「大事にしなきゃ」
// 「誓いには」は美咲編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b787・b237 へ到達する状態集合が
// 一致すること、変更後に新規場面・b237 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「一生、大事にします」——美咲さんは新しい傘を抱えた。大事にしなければと誓えば、傘は使うものではなく返せない借りになる。相沢さんへの返事を、俺が代わりに決めるわけにもいかない。俺は、彼女の横で黙った。'],
  ['美咲', '大事にしな'],
  ['美咲', 'きゃ、ですか'],
  ['悠太', '借りには'],
  ['悠太', 'しません'],
  ['美咲', '壊れたら、'],
  ['美咲', 'どうしよう'],
  ['悠太', '直すか、'],
  ['悠太', '買い替えます'],
  ['美咲', 'それでも、'],
  ['美咲', '大事です'],
];
const START = 3352;

const anchor = g.scenes.find(x => x.id === 'b787');
if (!anchor || anchor.name !== '美咲' || !(anchor.text || '').includes('一生、大事にします') || anchor.jump !== 'b237') {
  throw new Error(`b787 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['b236', 'ありがとう、'],
  ['b497', '大事に、'],
  ['b237', 'ほら、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
for (const ph of ['一生大事', '借りには', '壊れたら', '大事にしなきゃ', '誓いには']) {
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
  const hits = { ['b' + START]: new Set(), b787: new Set(), b237: new Set() };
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
if (!sameSet(before.hits.b787, before.hits.b237) || before.hits.b787.size === 0) {
  throw new Error(`b787/b237 states before mismatch: ${[...before.hits.b787]} vs ${[...before.hits.b237]}`);
}

anchor.jump = 'b' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '大事にすることを一生の誓いや返せない借りにすることにも、壊れたら気持ちまで終わる約束にすることにもせず、使う傘のまま大事にするための頷きだった。美咲さんは、傘を抱え直した。', jump: 'b237' });
const after = explore();
if (!sameSet(after.hits['b' + START], before.hits.b787)) {
  throw new Error(`b${START} states mismatch: ${[...after.hits['b' + START]]}`);
}
if (!sameSet(after.hits.b237, before.hits.b237)) {
  throw new Error(`b237 merge mismatch: ${[...after.hits.b237]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${LINES.length + 1} nodes), b787->b${START}, merge b237; states=${before.hits.b787.size} ${[...before.hits.b787].join(' ')}; ends=${ends.join(',')}`);
