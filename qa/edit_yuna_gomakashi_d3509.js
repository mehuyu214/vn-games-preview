// W2 質的改善：優奈編 d138 区間（閉館後の書庫で祖母の真実を
// 語る140ノードの区間）の履行欠落解消。
// 優奈の「祖母と、同じ。気持ちを、言葉の代わりに本へ閉じ込めて
// しまう。言えない気持ちを、直すことで誤魔化してしまう」という
// 自己告白に対し、悠太は内心で「修理は彼女の言い訳でもあった」
// と受け取るだけで、彼女本人へ何も返さないまま白鳥館長のお茶で
// 中断されていた。直す手を「言い訳じゃない」と全否定して慰める
// ことで彼女の告白を無かったことにも、告白を直してきた日々まで
// 嘘だったことの証明にもせず、誤魔化した日も直す手も彼女のまま
// である選び直し d3509 以降を d1206 の直後に挿入し、d150 へ接続。
// 診断（2026-12-30 00:46 ラン）：残る未完了は A3b（Android
// SDK待ち）と W2 のみで、U 項目はすべて完了済みのため W2 を選択。
// 前ラン次回候補の優奈編 d138 区間を現行テキストで確認した。
// 区間末尾の d1928-d1962 は明日届ける／榊さんを誘う軸であるのに
// 対し、ここでは自己告白の帰属——直す手が言い訳だった日と、
// 直す手そのものの真偽を誰がどう持つか——という軸が別である
// （新規フレーズは優奈編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に d1206・d150 へ到達する状態
// 集合が一致すること、変更後に新規場面・d150 へ到達する状態
// 集合が同集合であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const LINES = [
  ['', '「誤魔化してしまう」——優奈さんは、直したばかりの背表紙から目を逸らさなかった。俺は「言い訳なんかじゃありません」と言いかけて、止めた。慰める言葉で、彼女の告白を消してはいけなかった。'],
  ['優奈', '言い訳だった日も', 'sad'],
  ['優奈', 'あります', 'sad'],
  ['優奈', '直している間は、', 'sad'],
  ['優奈', '決めなくて', 'sad'],
  ['優奈', '済みましたから', 'sad'],
  ['悠太', '優奈さん、'],
  ['悠太', '直す手まで'],
  ['悠太', '嘘にしません'],
  ['悠太', '誤魔化した日も、'],
  ['悠太', '直してきた日も'],
  ['悠太', '優奈さんです'],
  ['優奈', '……うん', 'sad'],
  ['優奈', '直す手は、', 'sad'],
  ['優奈', 'わたしのもの', 'sad'],
  ['優奈', '誤魔化した日も', 'sad'],
  ['優奈', 'わたしです', 'sad'],
];
const START = 3509;

const n1206 = g.scenes.find(x => x.id === 'd1206');
if (!n1206 || n1206.name !== '優奈' || !(n1206.text || '').includes('しまうところが') || n1206.jump !== 'd150') {
  throw new Error(`d1206 mismatch: ${JSON.stringify(n1206)}`);
}
const checks = [
  ['d149', '……わたしも、'],
  ['d1012', '、直すことで'],
  ['d150', '（修理は、'],
  ['d151', 'あら、二人とも。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= d${START}: ${n.id}`);
}
for (const ph of ['言い訳だった', '直す手まで', '誤魔化した日', 'わたしのもの', '慰める言葉']) {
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
  const hits = { ['d' + START]: new Set(), d1206: new Set(), d150: new Set() };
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
if (!sameSet(before.hits.d1206, before.hits.d150) || before.hits.d1206.size === 0) {
  throw new Error(`d1206/d150 states before mismatch: ${[...before.hits.d1206]} vs ${[...before.hits.d150]}`);
}

n1206.jump = 'd' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'd' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'd' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'd' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '直す手を「言い訳じゃない」と全否定して彼女の告白を消すものにも、告白を直してきた日々まで嘘だったことの証明にもせず、誤魔化した日も直す手も彼女のままであるための手だった。書庫の外で、お茶の支度が始まっていた。', jump: 'd150' });
const after = explore();
if (!sameSet(after.hits['d' + START], before.hits.d1206)) {
  throw new Error(`d${START} states mismatch: ${[...after.hits['d' + START]]}`);
}
if (!sameSet(after.hits.d150, before.hits.d150)) {
  throw new Error(`d150 merge mismatch: ${[...after.hits.d150]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d${START}-${CLOSE} (${LINES.length + 1} nodes), d1206->d${START}, merge d150; states=${before.hits.d1206.size} ${[...before.hits.d1206].join(' ')}; ends=${ends.join(',')}`);
