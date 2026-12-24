// W2 質的改善：桜編 a901 film 回収 then 経路（film>=1、a902-a908）の
// 「フィルム、返してよかったね。藤堂さんの家で大事にされる。
// おじいちゃんもきっと喜ぶ。だから言える」への履行欠落解消。
// 返したことを正解だった証明にも、おじいちゃんが喜ぶことを
// 言える資格の証明にもせず、寂しい日も返したことは彼女のまま
// である選び直し a2381-a2398 を then 経路だけに挿入し、a908 へ接続。
// 診断（2026-12-24 11:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 全作品の回収分岐を再照合し、合流前に分岐固有の受け取り場面が
// 無い回収（分岐固有ノードに挿入場面なし）を列挙したところ、
// 桜 a901 film／a916 todo／a942 doubt／a959 doubt／a973 todo、
// セレナ e905 honest／e918 accept／e936 serious／e951 truth／
// e982 promise 等が残っていた。本ランは桜 a901 film then 経路。
// 合流後 a1774-a1808 が「言える」を聞いた日・待った日の証拠にも
// 先回りの答えの返事にもしない軸、フィルム選択場面 a1999 が
// 返すことを軽くすること・終わらせることにしない軸を担うが、
// then 経路の「おじいちゃんもきっと喜ぶ」自体への受け取りは
// 現在場面に無かった。返したことが正解だった証明になり、
// おじいちゃんが喜ぶことが言える資格になり、寂しさが返したことへの
// 反証になる帰属が、その場で言い直されていなかった。
// 既存の選び直しとの切り分け：a1774 以降が「言える」の証拠化の拒否、
// a1999 が返すことの軽量化・終了化の拒否であるのに対し、ここでは
// 寂しさそのものの所有——寂しさは消えなくてよく、寂しい日も
// 返したことは彼女のままで言えること——という軸が別であることを
// 現行テキストで確認して対象にした（「寂しくても」「寂しさを消す」
// 「寂しい日も」「返したことは」「味方だと」「正解だった」は桜編に未使用）。
// 対応：a907 の jump を a908 から新規場面へ付け替え、then 経路だけに
// 挿入した（a901 の branch 自体は不変。else 経路は従来どおり
// a909-a915 から a1774 へ合流）。
// 新規場面では悠太が「正解だったと決めたいです」と受け取り直し、
// さくらが「おじいちゃんは喜ぶよ」と小さく衝突する。悠太は
// 喜ぶことが味方だとほしい気持ちを認め、さくらの
// 「寂しくても返してよかったの」へ「寂しさを消す返し方では
// ありません」と選び直す。さくらは「じゃあ、寂しい日も
// 返したことは私でいいの」と受ける。
// 地の文で返したことを正解だった証明にもおじいちゃんが喜ぶことを
// 言える資格の証明にもせず今言えることをその支払いの証明にも
// しないための手として a908「だから言える」へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に a907 へ到達する
// 状態が film>=1 のみ・a1774 へ到達する状態が film 両型であること、
// 変更後に新規場面へ到達する状態が film>=1 のみ・a1774 へ両経路が
// 到達すること・両ED（a297／a527）到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a2381', '', '「フィルム、返してよかったね。藤堂さんの家で大事にされる。おじいちゃんもきっと喜ぶ」——さくらはそう言った。でも返したことが正解だったことと、寂しくないことは、同じではなかった。', 'a2382'],
  ['a2382', '悠太', '正解だったと', 'a2383'],
  ['a2383', '悠太', '決めたいです', 'a2384'],
  ['a2384', 'さくら', 'おじいちゃんは', 'a2385', { face: 'sad', char: true }],
  ['a2385', 'さくら', '喜ぶよ', 'a2386', { face: 'sad', char: true }],
  ['a2386', '悠太', '喜ぶことが', 'a2387'],
  ['a2387', '悠太', '味方だと', 'a2388'],
  ['a2388', '悠太', 'ほしいです', 'a2389'],
  ['a2389', 'さくら', '寂しくても', 'a2390', { face: 'serious', char: true }],
  ['a2390', 'さくら', '返してよかったの', 'a2391', { face: 'serious', char: true }],
  ['a2391', '悠太', '寂しさを消す', 'a2392'],
  ['a2392', '悠太', '返し方では', 'a2393'],
  ['a2393', '悠太', 'ありません', 'a2394'],
  ['a2394', 'さくら', 'じゃあ、', 'a2395', { face: 'smile', char: true }],
  ['a2395', 'さくら', '寂しい日も', 'a2396', { face: 'smile', char: true }],
  ['a2396', 'さくら', '返したことは', 'a2397', { face: 'smile', char: true }],
  ['a2397', 'さくら', '私でいいの', 'a2398', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'a901');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'film', min: 1, then: 'a902', else: 'a909' })) {
  throw new Error(`a901 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'a907');
if (!tail || tail.name !== 'さくら' || tail.text !== 'きっと喜ぶ' || tail.jump !== 'a908') {
  throw new Error(`a907 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('a908').join(',') !== 'a907') {
  throw new Error(`a908 predecessors mismatch: ${JSON.stringify(predsOf('a908'))}`);
}
if (predsOf('a1774').slice().sort().join(',') !== 'a908,a915') {
  throw new Error(`a1774 predecessors mismatch: ${JSON.stringify(predsOf('a1774'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= 2381) throw new Error(`unexpected id >= a2381: ${n.id}`);
}
const checks = [
  ['a902', 'フィルム、返して'],
  ['a905', '大事にされる'],
  ['a908', 'だから言える'],
  ['a909', 'フィルム、ここで'],
  ['a915', 'だから言える'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['寂しくても', '寂しさを消す', '寂しい日も', '返したことは', '味方だと', '正解だった']) {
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
  const hits = { a2381: new Set(), a907: new Set(), a1774: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`film=${f.film || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.a907.size === 0 || ![...before.hits.a907].every(s => +s.split('=')[1] >= 1)) {
  throw new Error(`a907 states before mismatch: ${[...before.hits.a907]}`);
}
if (![...before.hits.a1774].some(s => +s.split('=')[1] >= 1) ||
    ![...before.hits.a1774].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`a1774 states before mismatch: ${[...before.hits.a1774]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a907').jump = 'a2381';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'a2398', name: '', text: 'おじいちゃんもきっと喜ぶと言ったことを、「だから言える」で喜ぶことが言える資格の証明にせず、正解だったと決めたい気持ちを彼女の寂しさで帳消しにもせず、彼女が自分の言葉で「寂しい日も返したことは私でいいの」と言える返したことが彼女のままであるよう、返したことを正解だった証明にも、今言えることを寂しさを消した支払いの証明にもしないための手だった。さくらはあの夏の写真へ、もう一度目を戻した。', jump: 'a908' });
const after = explore();
if (![...after.hits.a2381].every(s => +s.split('=')[1] >= 1) || after.hits.a2381.size === 0) {
  throw new Error(`a2381 states mismatch: ${[...after.hits.a2381]}`);
}
if (![...after.hits.a1774].some(s => +s.split('=')[1] >= 1) ||
    ![...after.hits.a1774].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`a1774 merge mismatch: ${[...after.hits.a1774]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('a908').join(',') !== 'a2398') {
  throw new Error(`a908 predecessors after edit mismatch: ${JSON.stringify(predsOf('a908'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a2381-a2398 (${SCENE.length + 1} nodes), a907->a2381, merge a908; ends=${[...after.endsReached].join(',')}`);
