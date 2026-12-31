// W2 質的改善：凛編 c173 区間（長地の文なし60ノード）の履行欠落解消。
// 訂正後の発表を終えた凛へ、真壁は「見事だね。数値が生きてる。
// 文句のつけようがない発表だったよ」と言うが、そのまま小野寺の
// 「すごい……」へ進む。褒められたことを訂正した数値が正しい証明に
// すればミスは無かったことになり、ミスがあったことを隠す盾にすれば
// 発表そのものが嘘になる。どちらにもせず、発表は発表のまま受け取る
// 選び直し c3495 以降を c711 の直後に挿入し、c175 へ接続する。
// 診断（2026-12-31 10:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、最長級の凛編 c173 区間（60ノード、
// c172 の長地の文から c3474 の長地の文まで）を現行テキストで確認した。
// 区間末尾の c3474 以降は庇うことを黙らせることにも言ったまま聞く
// ことを突き放すことにもしない軸であるのに対し、ここでは真壁の賛辞の
// 受け取り方——正しさの証明か、ミスを隠す盾か——という軸が別である
// ことを確認した（新規フレーズ「文句のつけよう」「発表は発表」
// 「素直に受け取」「隠す盾」「礼だった」は凛編に未使用であることを
// 機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c711・c175 へ到達する状態集合が
// 一致すること、変更後に新規場面・c175 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「見事だね。数値が生きてる。文句のつけようがない発表だったよ」——真壁は、そう言った。褒められたことを、訂正した数値が正しい証明にすれば、ミスは無かったことになる。ミスがあったことを隠す盾にすれば、発表そのものが嘘になる。凛は、真壁を見たまま、静かに頭を下げた。'],
  ['凛', 'ありがとう'],
  ['凛', 'ございます'],
  ['真壁', '素直に'],
  ['真壁', '受け取るね'],
  ['凛', '発表は発表です'],
  ['真壁', 'ほう'],
  ['凛', '数値は数値、'],
  ['凛', 'ですから'],
];
const START = 3495;

const anchor = g.scenes.find(x => x.id === 'c711');
if (!anchor || anchor.name !== '真壁' || anchor.text !== '発表だったよ。' || anchor.jump !== 'c175') {
  throw new Error(`c711 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['c460', '文句の'],
  ['c175', 'せ、先輩、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
for (const ph of ['文句のつけよう', '発表は発表', '素直に受け取', '隠す盾', '礼だった', '数値は数値']) {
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
  const hits = { ['c' + START]: new Set(), c711: new Set(), c175: new Set() };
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
if (!sameSet(before.hits.c711, before.hits.c175) || before.hits.c711.size === 0) {
  throw new Error(`c711/c175 states before mismatch: ${[...before.hits.c711]} vs ${[...before.hits.c175]}`);
}

anchor.jump = 'c' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '褒められたことを正しさの証明にも、ミスを隠す盾にもせず、発表は発表のまま受け取るための礼だった。凛は、静かに頭を上げた。', jump: 'c175' });
const after = explore();
if (!sameSet(after.hits['c' + START], before.hits.c711)) {
  throw new Error(`c${START} states mismatch: ${[...after.hits['c' + START]]}`);
}
if (!sameSet(after.hits.c175, before.hits.c175)) {
  throw new Error(`c175 merge mismatch: ${[...after.hits.c175]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${LINES.length + 1} nodes), c711->c${START}, merge c175; states=${before.hits.c711.size} ${[...before.hits.c711].join(' ')}; ends=${ends.join(',')}`);
