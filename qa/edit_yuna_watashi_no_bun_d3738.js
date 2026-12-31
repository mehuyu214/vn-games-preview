// W2 質的改善：優奈編 d224 区間（長地の文なし57ノード）の履行欠落解消。
// 園田さんは手紙が届いた礼に「わしたちの分まで、ありがとう」と言うが、
// その受け取りがないまま白鳥館長のお茶へ進む。「わしたちの分まで」を
// 半世紀分の重さを彼女が背負う務めとして受け取れば、届けた今日は
// 次の約束になる。かといって重いからと断れば、園田さんの感謝まで
// 返してしまう。どちらにもせず、お礼は感謝のまま、彼女の分は
// 彼女の分のまま受け取る選び直し d3738 以降を d1043 の直後に挿入し、
// d228 へ接続する。
// 診断（2027-01-01 01:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、最長57ノードのうち未対応の優奈編
// d224 区間（d3583 の長地の文から d233 の長地の文まで）を現行テキストで
// 確認した。区間直前の d3583 は待った年月を憐れみにも美談にもしない軸、
// 区間末尾の d233 以降は届いた日の夕日と頁を閉じる軸であるのに対し、
// ここでは「わしたちの分まで、ありがとう」の受け取り方——半世紀分を
// 背負う務めにするのか、重いからと断るのか——という軸が別であることを
// 確認した（新規フレーズ「わたしの分」「あんたの分」「お礼は」
// 「感謝のまま」は優奈編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に d1043・d228 へ到達する状態集合が
// 一致すること、変更後に新規場面・d228 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'yuna');
if (!g) throw new Error('yuna not found');

const LINES = [
  ['', '「わしたちの分まで、ありがとう」——その言葉を、半世紀分の重さを彼女が背負う務めとして受け取れば、届けた今日は次の約束になる。かといって重いからと断れば、園田さんの感謝まで返してしまう。優奈さんは、小さく息を吐いた。'],
  ['優奈', 'わたしの分は、'],
  ['優奈', 'わたしの分です'],
  ['園田', 'あんたの分、か'],
  ['優奈', 'お礼は、そのまま'],
  ['優奈', '受け取ります'],
  ['園田', 'そうか、'],
  ['園田', 'ありがとうな'],
];
const START = 3738;

const anchor = g.scenes.find(x => x.id === 'd1043');
if (!anchor || anchor.name !== '園田' || anchor.text !== 'ありがとう' || anchor.jump !== 'd228') {
  throw new Error(`d1043 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['d489', 'わしたちの分まで、'],
  ['d228', '園田さん、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^d(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= d${START}: ${n.id}`);
}
for (const ph of ['わたしの分', 'あんたの分', 'お礼は', '感謝のまま']) {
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
  const hits = { ['d' + START]: new Set(), d1043: new Set(), d228: new Set() };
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
if (!sameSet(before.hits.d1043, before.hits.d228) || before.hits.d1043.size === 0) {
  throw new Error(`d1043/d228 states before mismatch: ${[...before.hits.d1043]} vs ${[...before.hits.d228]}`);
}

anchor.jump = 'd' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'd' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'd' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'd' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '「わしたちの分まで」という感謝を、半世紀分を背負う務めにも、重いからと断る理由にもせず、お礼は感謝のまま、彼女の分は彼女の分のまま受け取るための一息だった。白鳥館長が、お茶を差し出した。', jump: 'd228' });
const after = explore();
if (!sameSet(after.hits['d' + START], before.hits.d1043)) {
  throw new Error(`d${START} states mismatch: ${[...after.hits['d' + START]]}`);
}
if (!sameSet(after.hits.d228, before.hits.d228)) {
  throw new Error(`d228 merge mismatch: ${[...after.hits.d228]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'd270,d282') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted d${START}-${CLOSE} (${LINES.length + 1} nodes), d1043->d${START}, merge d228; states=${before.hits.d1043.size} ${[...before.hits.d1043].join(' ')}; ends=${ends.join(',')}`);
