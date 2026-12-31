// W2 質的改善：優奈編 d150 区間（長地の文なし63ノード）の履行欠落解消。
// 白鳥館長は「届ける許可は、館長が出します。あとは貴方次第」と
// 許可の判子を押すが、悠太の内心の受け取りだけで次へ進む。
// 許可を届けなければならない命令として受け取れば、彼女の明日は
// 判子に決められる。かといって許可がなければ届けてはいけない
// 条件にすれば、判子のない日は届ける資格まで消える。どちらにも
// せず、許可は許可のまま、届けるかどうかは彼女のままにする
// 選び直し d3704 以降を d683 の直後に挿入し、d157 へ接続する。
// 診断（2026-12-31 22:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、最長の優奈編 d150 区間（63ノード、
// d3526 の長地の文から d1928 の長地の文まで）を現行テキストで確認した。
// 区間直前の d3526 は直す手を言い訳の全否定にも嘘の証明にもしない軸、
// 区間末尾の d1928 以降は明日届ける／榊を誘うことを彼女の明日を決める
// こと・盾を置くことにしない軸であるのに対し、ここでは許可の判子の
// 受け取り方——命令にするのか、届ける条件にするのか——という軸が
// 別であることを確認した（新規フレーズ「命令じゃ」「許可のまま」
// 「届けるかは」「許可、ですか」は優奈編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に d683・d157 へ到達する状態集合が
// 一致すること、変更後に新規場面・d157 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const LINES = [
  ['', '「届ける許可は、館長が出します。あとは貴方次第」——許可の判子を、届けなければならない命令として受け取れば、彼女の明日は判子に決められる。かといって許可がなければ届けてはいけない条件にすれば、判子のない日は届ける資格まで消える。優奈さんは、小さく聞いた。'],
  ['優奈', '許可、ですか'],
  ['優奈', '届けなければ'],
  ['優奈', 'いけませんか'],
  ['白鳥', '命令じゃ'],
  ['白鳥', 'ありませんよ'],
  ['悠太', '許可のまま、'],
  ['悠太', 'です'],
  ['優奈', '届けるかは'],
  ['優奈', 'わたしが'],
  ['優奈', '決めます'],
  ['白鳥', 'ええ'],
];
const START = 3704;

const anchor = g.scenes.find(x => x.id === 'd683');
if (!anchor || anchor.name !== '白鳥' || anchor.text !== 'あとは貴方次第' || anchor.jump !== 'd157') {
  throw new Error(`d683 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['d350', '届ける許可は'],
  ['d956', '館長が出します'],
  ['d157', '許可の判子'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= d${START}: ${n.id}`);
}
for (const ph of ['命令じゃ', '許可のまま', '届けるかは', '許可、ですか']) {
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
  const hits = { ['d' + START]: new Set(), d683: new Set(), d157: new Set() };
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
if (!sameSet(before.hits.d683, before.hits.d157) || before.hits.d683.size === 0) {
  throw new Error(`d683/d157 states before mismatch: ${[...before.hits.d683]} vs ${[...before.hits.d157]}`);
}

anchor.jump = 'd' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'd' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'd' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'd' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '許可の判子を届けなければならない命令にも、許可がなければ届けてはいけない条件にもせず、許可は許可のまま、届けるかどうかは彼女のままにするための一息だった。白鳥館長は、お茶を注いだ。', jump: 'd157' });
const after = explore();
if (!sameSet(after.hits['d' + START], before.hits.d683)) {
  throw new Error(`d${START} states mismatch: ${[...after.hits['d' + START]]}`);
}
if (!sameSet(after.hits.d157, before.hits.d157)) {
  throw new Error(`d157 merge mismatch: ${[...after.hits.d157]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d${START}-${CLOSE} (${LINES.length + 1} nodes), d683->d${START}, merge d157; states=${before.hits.d683.size} ${[...before.hits.d683].join(' ')}; ends=${ends.join(',')}`);
