// W2 質的改善：桜編 a901 film 回収 else 経路（film<1、a909-a915）の
// 「フィルム、ここで守っていこう。金庫の鍵は二人で持とう。
// おじいちゃんもきっと喜ぶ。だから言える」への履行欠落解消。
// ここで守ることを正しい守り方の証明にも、おじいちゃんが喜ぶことを
// 言える資格の証明にもせず、開けられない日も守ることは彼女のまま
// である選び直し a2399-a2416 を else 経路だけに挿入し、a915 へ接続。
// 診断（2026-12-24 13:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ランで then 経路 a2381-a2398 を挿入済み。本ランはその対の else 経路。
// 合流後 a1774-a1808 が「言える」を聞いた日・待った日の証拠にも
// 先回りの答えの返事にもしない軸、フィルム保持場面 a2000-a2027 が
// 二人で持てば重くなくなる言い方・置き去りの拒否を担うが、
// else 経路の「おじいちゃんもきっと喜ぶ」自体への受け取りは
// 現在場面に無かった。ここで守ることが正しい守り方の証明になり、
// おじいちゃんが喜ぶことが言える資格になり、開けられない日が
// 守ることへの反証になる帰属が、その場で言い直されていなかった。
// 既存の選び直しとの切り分け：a1774 以降が「言える」の証拠化の拒否、
// a2000 以降が重さの言い換え・置き去りの拒否であるのに対し、ここでは
// 開けられない日の所有——開けられない日があっても守ることは
// 彼女のままで言えること——という軸が別であることを現行テキストで
// 確認して対象にした（「守る日も」「開けられない日」「守ることは」
// 「正しい守り方」「守り方だと」「重い日も」は桜編に未使用）。
// 対応：a914 の jump を a915 から新規場面へ付け替え、else 経路だけに
// 挿入した（a901 の branch 自体は不変。then 経路は a2381-a2398 経由で
// 従来どおり a908 から a1774 へ合流）。
// 新規場面では悠太が「正しい守り方だと決めたいです」と受け取り直し、
// さくらが「おじいちゃんは喜ぶよ」と小さく衝突する。悠太は
// 喜ぶことが味方だとほしい気持ちを認め、さくらの
// 「開けられない日があっても守るの」へ「開けられない日を消す
// 守り方ではありません」と選び直す。さくらは「じゃあ、重い日も
// 守ることは私でいいの」と受ける。
// 地の文でここで守ることを正しい守り方の証明にもおじいちゃんが
// 喜ぶことを言える資格の証明にもせず今言えることをその支払いの
// 証明にもしないための手として a915「だから言える」へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に a914 へ到達する
// 状態が film<1 のみ・a1774 へ到達する状態が film 両型であること、
// 変更後に新規場面へ到達する状態が film<1 のみ・a1774 へ両経路が
// 到達すること・両ED（a297／a527）到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a2399', '', '「フィルム、ここで守っていこう。金庫の鍵は二人で持とう。おじいちゃんもきっと喜ぶ」——さくらはそう言った。でもここで守ることが正しい守り方であることと、開けられない日が無いことは、同じではなかった。', 'a2400'],
  ['a2400', '悠太', '正しい守り方だと', 'a2401'],
  ['a2401', '悠太', '決めたいです', 'a2402'],
  ['a2402', 'さくら', 'おじいちゃんは', 'a2403', { face: 'sad', char: true }],
  ['a2403', 'さくら', '喜ぶよ', 'a2404', { face: 'sad', char: true }],
  ['a2404', '悠太', '喜ぶことが', 'a2405'],
  ['a2405', '悠太', '味方だと', 'a2406'],
  ['a2406', '悠太', 'ほしいです', 'a2407'],
  ['a2407', 'さくら', '開けられない日が', 'a2408', { face: 'serious', char: true }],
  ['a2408', 'さくら', 'あっても守るの', 'a2409', { face: 'serious', char: true }],
  ['a2409', '悠太', '開けられない日を', 'a2410'],
  ['a2410', '悠太', '消す守り方では', 'a2411'],
  ['a2411', '悠太', 'ありません', 'a2412'],
  ['a2412', 'さくら', 'じゃあ、', 'a2413', { face: 'smile', char: true }],
  ['a2413', 'さくら', '重い日も', 'a2414', { face: 'smile', char: true }],
  ['a2414', 'さくら', '守ることは', 'a2415', { face: 'smile', char: true }],
  ['a2415', 'さくら', '私でいいの', 'a2416', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'a901');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'film', min: 1, then: 'a902', else: 'a909' })) {
  throw new Error(`a901 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'a914');
if (!tail || tail.name !== 'さくら' || tail.text !== 'きっと喜ぶ' || tail.jump !== 'a915') {
  throw new Error(`a914 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('a915').join(',') !== 'a914') {
  throw new Error(`a915 predecessors mismatch: ${JSON.stringify(predsOf('a915'))}`);
}
if (predsOf('a1774').slice().sort().join(',') !== 'a908,a915') {
  throw new Error(`a1774 predecessors mismatch: ${JSON.stringify(predsOf('a1774'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= 2399) throw new Error(`unexpected id >= a2399: ${n.id}`);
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
for (const ph of ['守る日も', '開けられない日', '守ることは', '正しい守り方', '守り方だと', '重い日も']) {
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
  const hits = { a2399: new Set(), a914: new Set(), a1774: new Set() };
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
if (before.hits.a914.size === 0 || ![...before.hits.a914].every(s => +s.split('=')[1] < 1)) {
  throw new Error(`a914 states before mismatch: ${[...before.hits.a914]}`);
}
if (![...before.hits.a1774].some(s => +s.split('=')[1] >= 1) ||
    ![...before.hits.a1774].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`a1774 states before mismatch: ${[...before.hits.a1774]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a914').jump = 'a2399';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'a2416', name: '', text: 'おじいちゃんもきっと喜ぶと言ったことを、「だから言える」で喜ぶことが言える資格の証明にせず、正しい守り方だと決めたい気持ちを彼女の開けられない日で帳消しにもせず、彼女が自分の言葉で「重い日も守ることは私でいいの」と言える守ることが彼女のままであるよう、ここで守ることを正しい守り方の証明にも、今言えることを開けられない日を消した支払いの証明にもしないための手だった。さくらはあの夏の写真へ、もう一度目を戻した。', jump: 'a915' });
const after = explore();
if (![...after.hits.a2399].every(s => +s.split('=')[1] < 1) || after.hits.a2399.size === 0) {
  throw new Error(`a2399 states mismatch: ${[...after.hits.a2399]}`);
}
if (![...after.hits.a1774].some(s => +s.split('=')[1] >= 1) ||
    ![...after.hits.a1774].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`a1774 merge mismatch: ${[...after.hits.a1774]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('a915').join(',') !== 'a2416') {
  throw new Error(`a915 predecessors after edit mismatch: ${JSON.stringify(predsOf('a915'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a2399-a2416 (${SCENE.length + 1} nodes), a914->a2399, merge a915; ends=${[...after.endsReached].join(',')}`);
