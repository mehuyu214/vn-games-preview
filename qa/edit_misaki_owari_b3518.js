// W2 質的改善：美咲編 b228 区間（長地の文なし48ノード）の履行欠落解消。
// 相沢さんは新しい傘を渡しながら「待つのは、もう終わりでしょう」と
// 言い、そのまま「誰かと一緒に歩くための傘です」へ進む。終わりを
// 宣言すれば、待ってきた日々の終わりは相沢さんが決めたことになる。
// かといって待つ日々を続けなければならないわけでもない。どちらにも
// せず、終わりは美咲さんのまま、待つ日があっても傘は傘のままにする
// 選び直し b3518 以降を b1000 の直後に挿入し、b235 へ接続する。
// 診断（2027-01-01 13:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、処理済み区間（美咲編 b213・b227・
// b283、凛編 c33・c71、優奈編 d71 等）を除く最長48ノードの美咲編
// b228 区間を現行テキストで確認した。区間直前の b3471 以降は返して
// くれたことを閉じた答えにしない軸、区間末尾の b3352 以降は大事に
// することを一生の誓いや返せない借りにしない軸であるのに対し、
// ここでは「待つのは、もう終わりでしょう」の受け取り方——終わりを
// 相沢さんが宣言して決めるのか、待つ日々を続けなければならないのか
// ——という軸が別であることを確認した（新規フレーズ「終わりは私」
// 「待つ日が」「傘は傘」「決めることじゃ」は美咲編に未使用である
// ことを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1000・b235 へ到達する状態集合が
// 一致すること、変更後に新規場面・b235 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「待つのは、もう終わりでしょう」——相沢さんはそう言った。終わりを宣言すれば、待ってきた日々の終わりは相沢さんが決めたことになる。かといって、待つ日々を続けなければならないわけでもない。美咲さんは、小さく言った。'],
  ['美咲', '終わりは私が、'],
  ['美咲', '決めるの'],
  ['相沢', '……そうでした'],
  ['相沢', '決めることじゃ'],
  ['相沢', 'ありませんね'],
  ['美咲', '待つ日が、'],
  ['美咲', 'あっても'],
  ['相沢', '傘は傘です'],
  ['美咲', 'ええ'],
];
const START = 3518;

const anchor = g.scenes.find(x => x.id === 'b1000');
if (!anchor || anchor.name !== '相沢' || anchor.text !== 'もう終わりでしょう' || anchor.jump !== 'b235') {
  throw new Error(`b1000 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['b355', '待つのは'],
  ['b235', '誰かと一緒に'],
  ['b3352', '一生、大事にします'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
for (const ph of ['終わりは私', '待つ日が', '傘は傘', '決めることじゃ']) {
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
  const hits = { ['b' + START]: new Set(), b1000: new Set(), b235: new Set() };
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
if (!sameSet(before.hits.b1000, before.hits.b235) || before.hits.b1000.size === 0) {
  throw new Error(`b1000/b235 states before mismatch: ${[...before.hits.b1000]} vs ${[...before.hits.b235]}`);
}

anchor.jump = 'b' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '終わりを相沢さんが宣言して決めることにも、待つ日々を続けなければならないことにもせず、終わりは美咲さんのまま、待つ日があっても傘は傘のままにするための言い直しだった。相沢さんは、続けた。', jump: 'b235' });
const after = explore();
if (!sameSet(after.hits['b' + START], before.hits.b1000)) {
  throw new Error(`b${START} states mismatch: ${[...after.hits['b' + START]]}`);
}
if (!sameSet(after.hits.b235, before.hits.b235)) {
  throw new Error(`b235 merge mismatch: ${[...after.hits.b235]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${LINES.length + 1} nodes), b1000->b${START}, merge b235; states=${before.hits.b1000.size}; ends=${ends.join(',')}`);
