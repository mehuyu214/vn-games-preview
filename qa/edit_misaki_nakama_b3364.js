// W2 質的改善：美咲編 b73 区間（長地の文なし82ノード）の履行欠落解消。
// 悠太は廃棄を食べることを「俺も共犯にする気ですね」と言い、美咲は
// 「うん。供養仲間」と受けるが、その受け取りが無かった。共犯として
// 悪いことを分け合うことにも、仲間と言われたことを二人だけの秘密に
// することにもせず、温かいうちに食べる選び直し b3364 以降を b75 の
// 直後に挿入し、b571 へ接続する。
// 診断（2026-12-31 01:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、最長の美咲編 b73 区間（82ノード）
// を現行テキストで確認した。区間末尾の b3320 以降は言えなかったお礼を
// 借りにしない軸、b3276 以降は期待したことを馬鹿にしない軸であるのに
// 対し、ここでは「共犯／供養仲間」という呼び方の帰属——一緒に食べる
// ことが悪いことの分け合いなのか、彼女の供養が二人だけの秘密になる
// のか——という軸が別であることを確認した（新規フレーズ「共犯じゃ」
// 「仲間でいい」「悪いこと」「二人だけの秘密」は美咲編に未使用である
// ことを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b75・b571 へ到達する状態集合が
// 一致すること、変更後に新規場面・b571 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「うん。供養仲間」——美咲さんは笑った。共犯と言えば、食べることは二人だけの悪いことになる。仲間と言われて浮かれれば、彼女の供養を俺との秘密にすることになる。どちらも、温かいうちに食べる理由ではない。俺は、弁当を見た。'],
  ['美咲', '共犯じゃ'],
  ['美咲', 'ないよ'],
  ['悠太', '仲間で、'],
  ['悠太', 'いいですか'],
  ['美咲', 'うん、'],
  ['美咲', '仲間だよ'],
  ['悠太', '悪いことに'],
  ['悠太', 'はしません'],
  ['美咲', 'それで、'],
  ['美咲', 'いいよ'],
];
const START = 3364;

const anchor = g.scenes.find(x => x.id === 'b75');
if (!anchor || anchor.name !== '美咲' || !(anchor.text || '').includes('供養仲間') || anchor.jump !== 'b571') {
  throw new Error(`b75 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['b629', '共犯にする'],
  ['b571', '食べるのが一番の'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
for (const ph of ['共犯じゃ', '仲間でいい', '悪いこと', '二人だけの秘密']) {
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
  const hits = { ['b' + START]: new Set(), b75: new Set(), b571: new Set() };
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
if (!sameSet(before.hits.b75, before.hits.b571) || before.hits.b75.size === 0) {
  throw new Error(`b75/b571 states before mismatch: ${[...before.hits.b75]} vs ${[...before.hits.b571]}`);
}

anchor.jump = 'b' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '共犯として悪いことを分け合うことにも、仲間と言われたことを二人だけの秘密にすることにもせず、温かいうちに食べるための頷きだった。美咲さんは、弁当を差し出した。', jump: 'b571' });
const after = explore();
if (!sameSet(after.hits['b' + START], before.hits.b75)) {
  throw new Error(`b${START} states mismatch: ${[...after.hits['b' + START]]}`);
}
if (!sameSet(after.hits.b571, before.hits.b571)) {
  throw new Error(`b571 merge mismatch: ${[...after.hits.b571]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${LINES.length + 1} nodes), b75->b${START}, merge b571; states=${before.hits.b75.size} ${[...before.hits.b75].join(' ')}; ends=${ends.join(',')}`);
