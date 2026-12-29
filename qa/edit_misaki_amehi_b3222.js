// W2 質的改善：美咲編 b116 区間（台帳発見から店長へ聞く決断
// まで、長地の文は b2463・b2488 の2件のみ）後半の履行欠落
// 解消。美咲の「雨の日に、直接顔を見て聞く。電話じゃ、
// 駄目なの」を、今夜電話して答えを急ぐことで俺の不安を
// 終わらせる手段にも、雨の日まで待つことを先延ばしや逃げに
// することにもせず、聞き方は彼女のまま雨の日に隣で聞く側で
// いる選び直し b3222 以降を b411 の直後に挿入し、b127 へ接続。
// 診断（2026-12-29 22:46 ラン）：残る未完了は A3b（Android
// SDK待ち）と W2 のみで、U 項目はすべて完了済みのため W2 を
// 選択。前ラン次回候補の美咲編 b116 区間を現行テキストで
// 確認した。区間前半の既存の選び直し b2463-b2488 は約束だけ／
// 仕事を口実に延ばす軸であるのに対し、後半の台帳発見から
// 「雨の日に聞く」決断までは長地の文がなく、電話で今夜答えを
// 取るか雨の日まで待つかという軸が未処理であることを確認した
// （新規フレーズ「答えを急」「先延ばし」「顔を見て聞く」
// 「電話はしません」は美咲編に未使用であることを機械確認。
// 後段 b2333-b2364 の連絡先を聞くか待つかの軸とは場面・対象が
// 別である）。
// 対応：b411 の jump を b127 から新規場面へ付け替えた。
// 美咲の「雨の日まで待つの、逃げじゃないよ」へ「今夜、電話は
// しません。答えを急ぐのは俺の不安です。先延ばしにもしません。
// 雨の日、隣にいます」と選び直す。地の文で答えを急ぐ手段にも
// 先延ばしにもせず b127 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b411・b127 へ到達する状態
// 集合が一致すること、変更後に新規場面・b127 へ到達する状態
// 集合が同集合であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「電話じゃ、駄目なの」——美咲さんは台帳から目を上げなかった。今、店長に電話すれば、今夜のうちに答えは聞ける。聞けば、俺の不安は終わる。でもそれは、彼女が顔を見て聞きたいと言った理由を、俺の不安を終わらせるために潰すことだった。'],
  ['悠太', '今夜、電話は'],
  ['悠太', 'しません'],
  ['美咲', '……いいの？'],
  ['悠太', '答えを急ぐのは'],
  ['悠太', '俺の不安です'],
  ['悠太', '美咲さんの'],
  ['悠太', '聞き方じゃ'],
  ['悠太', 'ないです'],
  ['美咲', '雨の日まで'],
  ['美咲', '待つの、'],
  ['美咲', '逃げじゃ'],
  ['美咲', 'ないよ'],
  ['悠太', '先延ばしにも'],
  ['悠太', 'しません'],
  ['悠太', '雨の日、'],
  ['悠太', '隣にいます'],
  ['悠太', '顔を見て聞くの、'],
  ['悠太', '一緒に'],
  ['美咲', '……うん'],
  ['美咲', '隣にいてね'],
];
const START = 3222;

const n411 = g.scenes.find(x => x.id === 'b411');
if (!n411 || n411.name !== '美咲' || !(n411.text || '').includes('電話じゃ、駄目なの') || n411.jump !== 'b127') {
  throw new Error(`b411 mismatch: ${JSON.stringify(n411)}`);
}
const checks = [
  ['b126', 'ううん'],
  ['b578', '顔を見て'],
  ['b127', 'なんで雨の日'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
for (const ph of ['答えを急', '先延ばし', '顔を見て聞く', '電話はしません']) {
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
  const hits = { ['b' + START]: new Set(), b411: new Set(), b127: new Set() };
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
if (!sameSet(before.hits.b411, before.hits.b127) || before.hits.b411.size === 0) {
  throw new Error(`b411/b127 states before mismatch: ${[...before.hits.b411]} vs ${[...before.hits.b127]}`);
}

n411.jump = 'b' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '美咲さんの「雨の日に、直接顔を見て聞く。電話じゃ、駄目なの」を、今夜電話して答えを急ぐことで俺の不安を終わらせる手段にも、雨の日まで待つことを先延ばしや逃げにすることにもせず、聞き方は彼女のまま、俺は雨の日に隣で聞く側でいるための手だった。台帳のページは、まだ開いたままだった。', jump: 'b127' });
const after = explore();
if (!sameSet(after.hits['b' + START], before.hits.b411)) {
  throw new Error(`b${START} states mismatch: ${[...after.hits['b' + START]]}`);
}
if (!sameSet(after.hits.b127, before.hits.b127)) {
  throw new Error(`b127 merge mismatch: ${[...after.hits.b127]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${LINES.length + 1} nodes), b411->b${START}, merge b127; states=${before.hits.b411.size} ${[...before.hits.b411].join(' ')}; ends=${ends.join(',')}`);
