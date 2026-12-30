// W2 質的改善：美咲編 b95 区間（長地の文なし75ノード）の履行欠落解消。
// 藤井は傘を抱えて「ただいまー」と入ってきて、悠太は「おかえりじゃ
// ないです、ここは店ですよ。家と間違えてませんか」と正すが、その
// 受け取りが無かった。家と間違えたことを常連の馴れ馴れしさとして
// 咎めることにも、おかえりと返して店を店でなくすることにもせず、
// 店は店のまま客として迎える選び直し b3376 以降を b864 の直後に
// 挿入し、b97 へ接続する。
// 診断（2026-12-31 02:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、最長の美咲編 b95 区間（75ノード、
// b94 の長地の文から b1884 の長地の文まで）を現行テキストで確認した。
// 区間末尾の b1884 以降は藤井の「筋」と台帳をのぞく口実の軸、区間内の
// 「彼女によく似ている」は b3263 以降の父に似ている軸と重なるため避け、
// ここでは「ただいま／おかえり」という迎え方の帰属——店を家と間違えた
// ことを咎めるのか、店を店でなくして受けるのか——という軸が別である
// ことを確認した（新規フレーズ「馴れ馴れし」「客として」「店は店」
// 「迎える言葉」は美咲編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b864・b97 へ到達する状態集合が
// 一致すること、変更後に新規場面・b97 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「ただいまー」——藤井さんは傘を抱えて入ってきた。家と間違えたと咎めれば、常連の馴れ馴れしさを責めることになる。おかえりと返せば、店を店でなくすることになる。どちらも、迎える言葉ではなかった。俺は、美咲さんを見た。'],
  ['美咲', 'いらっしゃい'],
  ['美咲', '藤井さん'],
  ['藤井', 'あら、'],
  ['藤井', '店だった'],
  ['悠太', 'はい、店です'],
  ['藤井', 'じゃあ、'],
  ['藤井', '客として'],
  ['美咲', 'どうぞ、'],
  ['美咲', '席へ'],
];
const START = 3376;

const anchor = g.scenes.find(x => x.id === 'b864');
if (!anchor || anchor.name !== '悠太' || !(anchor.text || '').includes('家と間違えてません') || anchor.jump !== 'b97') {
  throw new Error(`b864 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['b95', 'ただいま'],
  ['b97', '先週の紳士'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
for (const ph of ['馴れ馴れし', '客として', '店は店', '迎える言葉']) {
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
  const hits = { ['b' + START]: new Set(), b864: new Set(), b97: new Set() };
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
if (!sameSet(before.hits.b864, before.hits.b97) || before.hits.b864.size === 0) {
  throw new Error(`b864/b97 states before mismatch: ${[...before.hits.b864]} vs ${[...before.hits.b97]}`);
}

anchor.jump = 'b' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '家と間違えたことを馴れ馴れしさとして咎めることにも、おかえりと返して店を店でなくすることにもせず、店は店のまま客として迎えるための頷きだった。藤井さんは、傘を立てた。', jump: 'b97' });
const after = explore();
if (!sameSet(after.hits['b' + START], before.hits.b864)) {
  throw new Error(`b${START} states mismatch: ${[...after.hits['b' + START]]}`);
}
if (!sameSet(after.hits.b97, before.hits.b97)) {
  throw new Error(`b97 merge mismatch: ${[...after.hits.b97]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${LINES.length + 1} nodes), b864->b${START}, merge b97; states=${before.hits.b864.size} ${[...before.hits.b864].join(' ')}; ends=${ends.join(',')}`);
