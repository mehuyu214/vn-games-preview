// W2 質的改善：セレナ編 e1020 love else 経路の回収台詞
// 「先生の言葉は、届きませんでしたわ。それでも、一年、
// ありがとうございました」への履行欠落解消。ありがとうを
// 届かなかった分の埋め合わせにも、届かなかったことを
// ありがとうで閉じる区切りにもせず、届かなかったまま、
// ありがとうはありがとうのまま受け取る選び直し e2959 以降を
// この経路だけに挿入し、共通場面 e276 へ接続。
// 診断（2026-12-29 03:46 ラン）：残る未完了は A3b（Android
// SDK待ち。本ランでも adb／java／ANDROID_HOME なしのため
// 実施不可）と W2 のみで、U 項目はすべて完了済みのため W2
// を選択。前ラン候補のセレナ編 e1020 love else 経路
// e1028-e1034 は回収台詞7ノードのみで共通場面 e276 へ直行
// していた。分岐直前の e1534-e1565 は途中を合格・未完成に
// せず一年の合否にもしない軸、then 経路 e2930-e2958 は
// 最後の言葉を宿題にも聞く権利にもしない軸、共通場面 e276
// 以降は「楽しかった」で今夜を閉じる場面であるのに対し、
// ここでは「それでも、一年、ありがとうございました」の
// 扱い——ありがとうが届かなかった分の埋め合わせや今夜を
// 閉じる区切りになるのではない——という軸が別であることを
// 現行テキストで確認した（新規フレーズ「埋め合わせ」
// 「ありがとうのまま」「届かなかったまま」はセレナ編に
// 未使用）。
// 対応：e1034 の jump を e276 から新規場面へ付け替え、この
// 経路だけに挿入した（e1020 の branch 自体は不変。then 経路
// は e2958 から従来どおり e276 へ合流）。新規場面では悠太が
// 「届かなかったのにありがとう、ですか」と受け取り、セレナが
// 「ありがとうは、埋め合わせじゃありませんわ」と小さく
// 衝突する。悠太は届かなかった分をありがとうで埋めて
// もらえたら今夜を閉じられると思っていたと認め、セレナの
// 「届かなかったのは、届かなかったままですわ」「ありがとう
// は、私の言葉ですわ」へ「届かなかったをありがとうで
// 閉じません」「ありがとうはありがとうのまま受けます」と
// 選び直し、セレナは「それで、結構ですわ」と受ける。地の文
// でありがとうを埋め合わせにも区切りにもせず e276 へ
// 接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e1034 へ到達する状態が
// love<1 のみ・e276 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・e276 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「先生の言葉は、届きませんでしたわ。それでも、一年、ありがとうございました」——セレナはそう言った。届かなかった、と、ありがとうが、同じ息の中に並んでいた。'],
  ['悠太', '届かなかったのに'], ['悠太', 'ありがとう、ですか'],
  ['セレナ', 'ありがとうは、', 'sad'], ['セレナ', '埋め合わせじゃ', 'sad'],
  ['セレナ', 'ありませんわ', 'sad'],
  ['悠太', '届かなかった分を'], ['悠太', 'ありがとうで'],
  ['悠太', '埋めてもらえたらと'], ['悠太', '思っていました'],
  ['悠太', 'それで今夜を'], ['悠太', '閉じられると'],
  ['セレナ', '届かなかったのは、', 'sad'], ['セレナ', '届かなかったまま', 'sad'],
  ['セレナ', 'ですわ', 'sad'],
  ['セレナ', 'ありがとうは、', 'sad'], ['セレナ', '私の言葉ですわ', 'sad'],
  ['悠太', '届かなかったを'], ['悠太', 'ありがとうで'],
  ['悠太', '閉じません'],
  ['悠太', 'ありがとうは'], ['悠太', 'ありがとうのまま'],
  ['悠太', '受けます'],
];
const TAIL = [
  ['セレナ', 'それで、', 'smile'], ['セレナ', '結構ですわ', 'smile'],
  ['悠太', 'はい。届かなかった'], ['悠太', 'まま、向き合います'],
];
const START = 2959;

const br = g.scenes.find(x => x.id === 'e1020');
if (!br || !br.branch || br.branch.flag !== 'love' || br.branch.min !== 1 ||
    br.branch.then !== 'e1021' || br.branch.else !== 'e1028') {
  throw new Error(`e1020 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'e1034');
if (!tail || tail.name !== 'セレナ' || tail.text !== 'ございました。' || tail.jump !== 'e276') {
  throw new Error(`e1034 mismatch: ${JSON.stringify(tail)}`);
}
function predsOf(target) {
  const r = [];
  g.scenes.forEach((n, i) => {
    if (n.jump === target) r.push(n.id);
    if (n.choice) n.choice.forEach(c => { if (c.jump === target) r.push(n.id); });
    if (n.branch && (n.branch.then === target || n.branch.else === target)) r.push(n.id);
    if (!n.jump && !n.choice && !n.branch && !n.end &&
        g.scenes[i + 1] && g.scenes[i + 1].id === target) r.push(n.id);
  });
  return r;
}
const predsBefore = predsOf('e276').slice().sort();
if (predsBefore.join(',') !== 'e1034,e2958') {
  throw new Error(`e276 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
const checks = [
  ['e1565', '途中を未完成にしない'],
  ['e2958', '宿題にせず'],
  ['e276', '先生の授業、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['埋め合わせ', 'ありがとうのまま', '届かなかったまま']) {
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
  const hits = { ['e' + START]: new Set(), e1034: new Set(), e276: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`love=${f.love || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isElse = s => parseInt(s.split('=')[1], 10) < 1;
const before = explore();
if (before.hits.e1034.size === 0 || ![...before.hits.e1034].every(isElse)) {
  throw new Error(`e1034 states before mismatch: ${[...before.hits.e1034]}`);
}
if (![...before.hits.e276].some(s => !isElse(s)) || ![...before.hits.e276].some(isElse)) {
  throw new Error(`e276 states before mismatch: ${[...before.hits.e276]}`);
}

g.scenes.find(x => x.id === 'e1034').jump = 'e' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '言葉が届かなかったことも、彼女が自分の言葉で「それでも、一年、ありがとうございました」と言えることも、「届かなかったのにありがとう、ですか」とありがとうを届かなかった分の埋め合わせとして受けもせず、届かなかったことをありがとうで閉じる区切りにしもせず、彼女が自分の言葉で「届かなかったのは、届かなかったままですわ」「ありがとうは、私の言葉ですわ」と言えるよう、届かなかったをありがとうで閉じず、ありがとうはありがとうのまま受けるための手だった。セレナは小さく息を吐き、まっすぐ俺を見た。', jump: 'e276' });
const after = explore();
const startHits = after.hits['e' + START];
if (startHits.size === 0 || ![...startHits].every(isElse)) {
  throw new Error(`e${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.e276].some(s => !isElse(s)) || ![...after.hits.e276].some(isElse)) {
  throw new Error(`e276 merge mismatch: ${[...after.hits.e276]}`);
}
if ([...after.endsReached].sort().join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('e276').slice().sort();
const expected = predsBefore.filter(id => id !== 'e1034').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`e276 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${ALL.length + 1} nodes), e1034->e${START}, merge e276; e1034 states=${[...before.hits.e1034].join(' ')}; ends=${[...after.endsReached].join(',')}`);
