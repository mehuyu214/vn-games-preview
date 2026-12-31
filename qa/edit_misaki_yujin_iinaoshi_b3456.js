// W2 質的改善：美咲編 b48 区間（長地の文なし61ノード）の履行欠落解消。
// 相沢さんは「私は、あの男の……友人です。知人、と言うべきか。
// ……本人では、ありません」と言い直すが、そのまま悠太の内心へ進む。
// 友人と言ったことを言い過ぎとして取り消せば、彼の五年は知人の
// 距離に閉じられる。知人と言い直したことを距離を置いた冷たさと
// 決めつければ、言い直し自体が裁かれる。どちらにもせず、言い直しは
// 相沢さんのまま受け取る選び直し b3456 以降を b1211 の直後に挿入し、
// b53 へ接続する。
// 診断（2026-12-31 18:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、最長の美咲編 b48 区間（61ノード、
// b3181／b2462 の長地の文から b59 の長地の文まで）を現行テキストで
// 確認した。区間直前の b3181 は推測を答えにしない軸、区間末尾の
// b59 以降は知らないふりと約束を半分もらわない軸（b3202）、
// 「預かります。約束しますから」は b3202 以降で既に扱われているため
// 避けたのに対し、ここでは友人から知人への言い直しの受け取り方
// ——言い過ぎの取り消しとして裁くのか、距離の冷たさと決めつけるのか
// ——という軸が別であることを確認した（新規フレーズ「言い直しは」
// 「嘘じゃ」「言い直したのも」「そのままです」は美咲編に未使用である
// ことを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1211・b53 へ到達する状態集合が
// 一致すること、変更後に新規場面・b53 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「友人です。知人、と言うべきか。……本人では、ありません」——相沢さんは言い直した。友人と言ったことを言い過ぎとして取り消せば、彼の五年は知人の距離に閉じられる。知人と言い直したことを距離を置いた冷たさと決めつければ、言い直し自体が裁かれる。美咲さんが、言った。'],
  ['美咲', '友人、と'],
  ['美咲', '言ったのは'],
  ['美咲', '嘘じゃ'],
  ['美咲', 'ないですよね'],
  ['相沢', '嘘じゃ'],
  ['相沢', 'ありません'],
  ['悠太', '知人、と'],
  ['悠太', '言い直したのも'],
  ['悠太', 'そのままです'],
  ['美咲', '言い直しは'],
  ['美咲', '相沢さんの'],
  ['美咲', 'ままで'],
  ['相沢', '……ありがとう'],
];
const START = 3456;

const anchor = g.scenes.find(x => x.id === 'b1211');
if (!anchor || anchor.name !== '相沢' || anchor.text !== 'ありません' || anchor.jump !== 'b53') {
  throw new Error(`b1211 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['b1036', '友人です'],
  ['b294', '知人、と'],
  ['b53', 'あの男'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
for (const ph of ['言い直しは', '嘘じゃ', '言い直したのも', 'そのままです']) {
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
  const hits = { ['b' + START]: new Set(), b1211: new Set(), b53: new Set() };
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
if (!sameSet(before.hits.b1211, before.hits.b53) || before.hits.b1211.size === 0) {
  throw new Error(`b1211/b53 states before mismatch: ${[...before.hits.b1211]} vs ${[...before.hits.b53]}`);
}

anchor.jump = 'b' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '友人と言ったことを言い過ぎとして取り消すことにも、知人と言い直したことを距離を置いた冷たさと決めつけることにもせず、言い直しは相沢さんのまま受け取るための一息だった。美咲さんは、相沢さんを見た。', jump: 'b53' });
const after = explore();
if (!sameSet(after.hits['b' + START], before.hits.b1211)) {
  throw new Error(`b${START} states mismatch: ${[...after.hits['b' + START]]}`);
}
if (!sameSet(after.hits.b53, before.hits.b53)) {
  throw new Error(`b53 merge mismatch: ${[...after.hits.b53]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${LINES.length + 1} nodes), b1211->b${START}, merge b53; states=${before.hits.b1211.size} ${[...before.hits.b1211].join(' ')}; ends=${ends.join(',')}`);
