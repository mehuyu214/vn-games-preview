// W2 質的改善：優奈編 d141 区間（長地の文なし63ノード）の履行欠落解消。
// 優奈は「全部、話します。悠太さんにだけ、全部。もう、隠すのは
// 終わりにします」と宣言し、悠太は「最後まで、ちゃんと聞きます。
// 途中で驚いても、逃げません」と受けるが、そのまま本の説明へ進む。
// 全部話す宣言が途中で止められない義務になれば、話すことは彼女の
// 手を離れる。かといって聞かなくていいと言えば、決めたこと自体が
// 軽くなる。どちらにもせず、止めるのも続けるのも彼女のまま聞く
// 選び直し d3675 以降を d1108 の直後に挿入し、d143 へ接続する。
// 診断（2026-12-31 19:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、最長の優奈編 d141 区間（63ノード、
// d140 の長地の文から d3594 の長地の文まで）を現行テキストで確認した。
// 区間末尾の d3594 以降は祖母の後悔を肩代わりにも関係ないことにも
// しない軸であるのに対し、ここでは全部話す宣言の受け取り方——
// 止められない義務として固定するのか、聞き出す権利として受け取るのか
// ——という軸が別であることを確認した（新規フレーズ「止めたく」
// 「権利じゃ」「続けるのも」「わたしのまま」「止めてください」は
// 優奈編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に d1108・d143 へ到達する状態集合が
// 一致すること、変更後に新規場面・d143 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const LINES = [
  ['', '「全部、話します。悠太さんにだけ、全部。もう、隠すのは終わりにします」——全部話すと決めたことが途中で止められない義務になれば、話すことは彼女の手を離れる。かといって聞かなくていいと言えば、決めたこと自体が軽くなる。優奈さんは、詩集に手を置いた。'],
  ['優奈', '全部、話すって'],
  ['優奈', '言いましたけど'],
  ['優奈', '途中で、'],
  ['優奈', '止めたく'],
  ['優奈', 'なったら'],
  ['悠太', '止めてください'],
  ['悠太', '全部、聞く'],
  ['悠太', '権利じゃ'],
  ['悠太', 'ありません'],
  ['優奈', 'じゃあ、'],
  ['優奈', '続けるのも'],
  ['優奈', 'わたしのまま'],
  ['悠太', 'はい'],
  ['優奈', '……話します'],
];
const START = 3675;

const anchor = g.scenes.find(x => x.id === 'd1108');
if (!anchor || anchor.name !== '悠太' || anchor.text !== '逃げません' || anchor.jump !== 'd143') {
  throw new Error(`d1108 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['d141', '全部、話します'],
  ['d1361', '終わりにします'],
  ['d143', 'この本は'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= d${START}: ${n.id}`);
}
for (const ph of ['止めたく', '権利じゃ', '続けるのも', 'わたしのまま', '止めてください']) {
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
  const hits = { ['d' + START]: new Set(), d1108: new Set(), d143: new Set() };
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
if (!sameSet(before.hits.d1108, before.hits.d143) || before.hits.d1108.size === 0) {
  throw new Error(`d1108/d143 states before mismatch: ${[...before.hits.d1108]} vs ${[...before.hits.d143]}`);
}

anchor.jump = 'd' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'd' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'd' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'd' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '全部話す宣言を途中で止められない義務にも、全部聞き出す権利にもせず、止めるのも続けるのも彼女のまま聞くための一息だった。優奈さんは、詩集を開いた。', jump: 'd143' });
const after = explore();
if (!sameSet(after.hits['d' + START], before.hits.d1108)) {
  throw new Error(`d${START} states mismatch: ${[...after.hits['d' + START]]}`);
}
if (!sameSet(after.hits.d143, before.hits.d143)) {
  throw new Error(`d143 merge mismatch: ${[...after.hits.d143]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d${START}-${CLOSE} (${LINES.length + 1} nodes), d1108->d${START}, merge d143; states=${before.hits.d1108.size} ${[...before.hits.d1108].join(' ')}; ends=${ends.join(',')}`);
