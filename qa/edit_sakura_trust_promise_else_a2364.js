// W2 質的改善：桜編 a931 trust 回収 else 経路（trust<2、a937-a941）の
// 「約束は約束だって言ってくれた。守るって、決めたんだよね。
// じゃあ、渡そう」への履行欠落解消。守ることを彼女を縛る証明にも
// 開けたい気持ちが消えた証明にもせず、開けたい日も約束は彼女のまま
// である選び直し a2364-a2380 を else 経路だけに挿入し、a941 へ接続。
// 診断（2026-12-24 10:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ラン次回候補の a931 trust 回収 else 経路を確認した。直前
// a1306-a1336 が決断を俺の言葉で決めず重さを一人に預けない軸、
// then 経路 a2347-a2363 が怖さの所有、合流後 a1814-a1844 が
// 開ける／渡すを信頼・約束の証拠にしない軸を担うが、else 経路の
// 「守るって、決めたんだよね」自体への受け取りは現在場面に無かった。
// 約束を守ることが彼女を縛る理由になり、今渡すことが開けたい気持ちを
// 消した支払いになる帰属が、その場で言い直されていなかった。
// 既存の選び直しとの切り分け：直前 a1306-a1336 が決断の帰属、
// then 経路 a2347-a2363 が怖さの所有、合流後 a1814-a1844 が証拠化の
// 拒否であるのに対し、ここでは約束そのものの所有——開けたい気持ちは
// 消えなくてよく、開けたい日も約束は彼女のままで渡せること——という
// 軸が別であることを現行テキストで確認して対象にした（「思われたい」
// 「開けたくても」「気持ちを消す」「開けたい日も」「約束は私で」
// 「守る俺に」は桜編に未使用）。
// 対応：a940 の jump を a941 から新規場面へ付け替え、else 経路だけに
// 挿入した（a931 の branch 自体は不変。then 経路は従来どおり
// a932-a936・a2347-a2363 から a1814 へ合流）。
// 新規場面では悠太が「守ったと思われたいです」と受け取り直し、
// さくらが「約束は、約束だよ」と小さく衝突する。悠太は守る俺に
// なりたい気持ちを認め、さくらの「開けたくても渡していいの」へ
// 「気持ちを消す約束ではありません」と選び直す。さくらは
// 「じゃあ、開けたい日も約束は私でいいの」と受ける。
// 地の文で守ることを彼女を縛る証明にも開けたい気持ちが消えた証明にも
// せず今渡すことをその支払いの証明にもしないための手として
// a941「じゃあ、渡そう」へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に a940 へ到達する
// 状態が trust<2 のみ・a1814 へ到達する状態が trust 両型であること、
// 変更後に新規場面へ到達する状態が trust<2 のみ・a1814 へ両経路が
// 到達すること・両ED（a297／a527）到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a2364', '', '「約束は約束だって言ってくれた。守るって、決めたんだよね」——さくらはそう言った。でも約束を守ることと、開けたい気持ちをなかったことにすることは、同じではなかった。', 'a2365'],
  ['a2365', '悠太', '守ったと', 'a2366'],
  ['a2366', '悠太', '思われたいです', 'a2367'],
  ['a2367', 'さくら', '約束は、', 'a2368', { face: 'sad', char: true }],
  ['a2368', 'さくら', '約束だよ', 'a2369', { face: 'sad', char: true }],
  ['a2369', '悠太', '守る俺に', 'a2370'],
  ['a2370', '悠太', 'なりたいです', 'a2371'],
  ['a2371', 'さくら', '開けたくても', 'a2372', { face: 'serious', char: true }],
  ['a2372', 'さくら', '渡していいの', 'a2373', { face: 'serious', char: true }],
  ['a2373', '悠太', '気持ちを消す', 'a2374'],
  ['a2374', '悠太', '約束では', 'a2375'],
  ['a2375', '悠太', 'ありません', 'a2376'],
  ['a2376', 'さくら', 'じゃあ、', 'a2377', { face: 'smile', char: true }],
  ['a2377', 'さくら', '開けたい日も', 'a2378', { face: 'smile', char: true }],
  ['a2378', 'さくら', '約束は私で', 'a2379', { face: 'smile', char: true }],
  ['a2379', 'さくら', 'いいの', 'a2380', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'a931');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'trust', min: 2, then: 'a932', else: 'a937' })) {
  throw new Error(`a931 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'a940');
if (!tail || tail.name !== 'さくら' || tail.text !== '決めたんだよね。' || tail.jump !== 'a941') {
  throw new Error(`a940 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('a941').join(',') !== 'a940') {
  throw new Error(`a941 predecessors mismatch: ${JSON.stringify(predsOf('a941'))}`);
}
if (predsOf('a1814').slice().sort().join(',') !== 'a936,a941') {
  throw new Error(`a1814 predecessors mismatch: ${JSON.stringify(predsOf('a1814'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= 2364) throw new Error(`unexpected id >= a2364: ${n.id}`);
}
const checks = [
  ['a937', '約束は約束だって'],
  ['a939', '守るって、'],
  ['a941', 'じゃあ、渡そう'],
  ['a932', '一緒に開けようって'],
  ['a936', 'じゃあ、開けよう'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['思われたい', '開けたくても', '気持ちを消す', '開けたい日も', '約束は私で', '守る俺に']) {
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
  const hits = { a2364: new Set(), a940: new Set(), a1814: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`trust=${f.trust || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.a940.size === 0 || ![...before.hits.a940].every(s => +s.split('=')[1] < 2)) {
  throw new Error(`a940 states before mismatch: ${[...before.hits.a940]}`);
}
if (![...before.hits.a1814].some(s => +s.split('=')[1] >= 2) ||
    ![...before.hits.a1814].some(s => +s.split('=')[1] < 2)) {
  throw new Error(`a1814 states before mismatch: ${[...before.hits.a1814]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a940').jump = 'a2364';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'a2380', name: '', text: '約束は約束だと言ったことを、「じゃあ、渡そう」で開けたい気持ちが消えた証明にせず、守ったと思われたい気持ちを彼女の開けたい気持ちで帳消しにもせず、彼女が自分の言葉で「開けたい日も約束は私でいいの」と言える約束が彼女のままであるよう、守ることを彼女を縛る証明にも、今渡すことを気持ちを消した支払いの証明にもしないための手だった。さくらは缶を胸の前で持ち直した。', jump: 'a941' });
const after = explore();
if (![...after.hits.a2364].every(s => +s.split('=')[1] < 2) || after.hits.a2364.size === 0) {
  throw new Error(`a2364 states mismatch: ${[...after.hits.a2364]}`);
}
if (![...after.hits.a1814].some(s => +s.split('=')[1] >= 2) ||
    ![...after.hits.a1814].some(s => +s.split('=')[1] < 2)) {
  throw new Error(`a1814 merge mismatch: ${[...after.hits.a1814]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('a941').join(',') !== 'a2380') {
  throw new Error(`a941 predecessors after edit mismatch: ${JSON.stringify(predsOf('a941'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a2364-a2380 (${SCENE.length + 1} nodes), a940->a2364, merge a941; ends=${[...after.endsReached].join(',')}`);
