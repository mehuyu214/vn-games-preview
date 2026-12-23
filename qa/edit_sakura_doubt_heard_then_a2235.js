// W2 質的改善：桜編 a856 doubt 回収 then 経路（doubt=1、a857-a863）の
// 「あの時、嘘を聞いてくれたね。逃げずに、向き合ってくれた。だから今、
// こうして話せてるの」への履行欠落解消。嘘を聞いて向き合ったことを
// 今話せてることの資格の証明にも、話せてることを話せない日を後退と
// する完了宣言にもせず、話せる日も話せない日も彼女の言葉のままである
// 選び直し a2235-a2253 を then 経路だけに挿入し、a861 へ接続。
// 診断（2026-12-24 00:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 全作品の回収分岐を再照合し、a856 doubt 回収 then 経路を確認した。
// then 経路ではさくらが「あの時、嘘を聞いてくれたね。逃げずに、
// 向き合ってくれた。だから今、こうして話せてるの」（a857-a863）と
// 言い切ったまま合流 a1737 へ直行し、回収台詞への受け取りが現在場面に
// 無かった。「聞いてくれた。だから話せてる」という因果が、聞いた側の
// 向き合えた証明や、今話せてることが話せない日を後退として閉じる
// 完了宣言になる帰属が、その場で言い直されていなかった。
// 既存の選び直しとの切り分け：合流後の a1737 以降が今話せてることを
// 本当のことを言える鍵にしない軸であるのに対し、ここでは回収台詞の
// 中身そのもの——あの日の「嘘を聞いて、向き合ってくれた」と今の
// 「だから話せてる」の因果を、聞いた証明と話せる資格にしないこと——
// という過去の行為と今話せてることの帰属の軸が別であることを
// 現行テキストで確認して対象にした（「話せる日も」「話せない日も」
// 「私の言葉だよ」「話せる資格」「聞いた証明」は桜編に未使用）。
// 対応：a860 の jump を a861 から新規場面へ付け替え、then 経路だけに
// 挿入した（a856 の branch 自体は不変。else 経路は従来どおり a870 から
// a1737 へ合流）。
// 新規場面では悠太が「嘘を聞いたのは俺ですけど」と受け取り直し、
// さくらが「聞いてくれたから話せてるの？」と小さく衝突する。悠太は
// 向き合えたと思えば楽だと認め、さくらの「あの日と今は違うよ。
// 話せる日も話せない日も私の言葉だよ」へ「聞いたことは話せる資格に
// しません」と選び直す。さくらは「じゃあ、話せる日も話せない日も
// 私の言葉でいいの」と受ける。地の文で聞いたことを向き合えた証明にも
// 今話せてることを完了宣言にもしないための手として a861「だから今、」
// へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に a860 へ到達する
// 状態が doubt=1 のみ・a1737 へ到達する状態が doubt 0/1 であること、
// 変更後に新規場面へ到達する状態が doubt=1 のみ・a1737 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a2235', '', '「あの時、嘘を聞いてくれたね。逃げずに、向き合ってくれた」——さくらはそう言った。でも嘘を聞いたことと、今話せてることは、同じではないはずだった。', 'a2236'],
  ['a2236', '悠太', '嘘を聞いたのは', 'a2237'],
  ['a2237', '悠太', '俺ですけど', 'a2238'],
  ['a2238', 'さくら', '聞いてくれたから', 'a2239', { face: 'sad', char: true }],
  ['a2239', 'さくら', '話せてるの？', 'a2240', { face: 'sad', char: true }],
  ['a2240', '悠太', '向き合えたと', 'a2241'],
  ['a2241', '悠太', '思えば楽です', 'a2242'],
  ['a2242', 'さくら', 'あの日と今は', 'a2243', { face: 'serious', char: true }],
  ['a2243', 'さくら', '違うよ。話せる', 'a2244', { face: 'serious', char: true }],
  ['a2244', 'さくら', '日も話せない', 'a2245', { face: 'serious', char: true }],
  ['a2245', 'さくら', '日も私の言葉だよ', 'a2246', { face: 'serious', char: true }],
  ['a2246', '悠太', '聞いたことは', 'a2247'],
  ['a2247', '悠太', '話せる資格に', 'a2248'],
  ['a2248', '悠太', 'しません', 'a2249'],
  ['a2249', 'さくら', 'じゃあ、話せる', 'a2250', { face: 'smile', char: true }],
  ['a2250', 'さくら', '日も話せない', 'a2251', { face: 'smile', char: true }],
  ['a2251', 'さくら', '日も私の言葉', 'a2252', { face: 'smile', char: true }],
  ['a2252', 'さくら', 'でいいの', 'a2253', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'a856');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'doubt', min: 1, then: 'a857', else: 'a864' })) {
  throw new Error(`a856 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'a860');
if (!tail || tail.name !== 'さくら' || tail.text !== '向き合ってくれた' || tail.jump !== 'a861') {
  throw new Error(`a860 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('a861').join(',') !== 'a860') {
  throw new Error(`a861 predecessors mismatch: ${JSON.stringify(predsOf('a861'))}`);
}
if (predsOf('a1737').slice().sort().join(',') !== 'a863,a870') {
  throw new Error(`a1737 predecessors mismatch: ${JSON.stringify(predsOf('a1737'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= 2235) throw new Error(`unexpected id >= a2235: ${n.id}`);
}
const checks = [
  ['a858', '聞いてくれたね'],
  ['a861', 'だから今、'],
  ['a863', '話せてるの'],
  ['a1737', '話せてるから、本当のことも言える'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['話せる日も', '話せない日も', '私の言葉だよ', '話せる資格', '聞いた証明']) {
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
  const hits = { a2235: new Set(), a860: new Set(), a1737: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`doubt=${f.doubt || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.a860.size === 0 || ![...before.hits.a860].every(s => s === 'doubt=1')) {
  throw new Error(`a860 states before mismatch: ${[...before.hits.a860]}`);
}
for (const s of ['doubt=0', 'doubt=1']) {
  if (!before.hits.a1737.has(s)) throw new Error(`a1737 states before mismatch: ${[...before.hits.a1737]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a860').jump = 'a2235';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'a2253', name: '', text: '嘘を聞いて向き合ったことを、「だから今、こうして話せてるの」で向き合えた証明にしたことにも、話せない日を話せてることへの後退にしたことにもせず、彼女が自分の言葉で「話せる日も話せない日も私の言葉でいいの」と言えるあの日が今の審査にされず、話せない日が欠如の請求にもされず、話せる日も話せない日も彼女の言葉のままであるよう、あの日の行為を今話せてることの保証にも、今話せてることを聞いた証明にもしないための手だった。さくらは写真に手を添えたまま、改めてこちらを見た。', jump: 'a861' });

const after = explore();
if (![...after.hits.a2235].every(s => s === 'doubt=1') || after.hits.a2235.size === 0) {
  throw new Error(`a2235 states mismatch: ${[...after.hits.a2235]}`);
}
for (const s of ['doubt=0', 'doubt=1']) {
  if (!after.hits.a1737.has(s)) throw new Error(`a1737 merge mismatch: ${[...after.hits.a1737]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('a861').join(',') !== 'a2253') {
  throw new Error(`a861 predecessors after edit mismatch: ${JSON.stringify(predsOf('a861'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a2235-a2253 (${SCENE.length + 1} nodes), a860->a2235, merge a861; ends=${[...after.endsReached].join(',')}`);
