// W2 質的改善：桜編 a871 press 回収 then 経路（press=1、a872-a878）の
// 「あの時、中止の理由追ってくれたね。平らな声の嘘を、見逃さなかった。
// だから今は、本当のことを言えるの」への履行欠落解消。理由を追って嘘を
// 見逃さなかったことを見抜いた証明にも、今言えることを言えない日を後退
// とする完了宣言にもせず、言える日も言えない日も彼女の声のままである
// 選び直し a2273-a2291 を then 経路だけに挿入し、a876 へ接続。
// 診断（2026-12-24 03:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ラン次回候補の a871 press 回収を確認した。回収直前の共通場面
// a1737-a1773 は「話せてる」を言わせる理由／鍵にしない選び直しだが、
// then 経路ではさくらが「あの時、中止の理由追ってくれたね。平らな声の
// 嘘を、見逃さなかった。だから今は、本当のことを言えるの」（a872-a878）
// と言い切ったまま合流 a1252 へ直行し、回収台詞への受け取りが現在場面に
// 無かった。「追って見逃さなかった。だから言える」という因果が、追った側の
// 見抜いた証明や、今言えることが言えない日を後退として閉じる完了宣言に
// なる帰属が、その場で言い直されていなかった。
// 既存の選び直しとの切り分け：共通場面 a1737-a1773 が話せてることを
// 言わせる理由・鍵にしない軸、doubt 回収両経路（a2235-a2253／a2254-a2272）
// が聞いた／待ったことを話せる資格・分かった証明にしない軸であるのに対し、
// ここでは回収台詞の中身そのもの——あの日の「中止の理由を追って、平らな声の
// 嘘を見逃さなかった」と今の「だから今は、本当のことを言えるの」の因果を、
// 見抜いた証明と言える資格にしないこと——という過去の追及と今言えることの
// 帰属の軸が別であることを現行テキストで確認して対象にした（「追ったことは」
// 「見抜いた証明」「言える日も」「言えない日も」「私の声で」は桜編に未使用）。
// 対応：a875 の jump を a876 から新規場面へ付け替え、then 経路だけに
// 挿入した（a871 の branch 自体は不変。else 経路は従来どおり a879-a885 から
// a1252 へ合流）。
// 新規場面では悠太が「追ったのは俺ですけど」と受け取り直し、さくらが
// 「追ってくれたから言えるの？」と小さく衝突する。悠太は見抜いたと思えば
// 楽だと認め、さくらの「あの日と今は違うよ。言える日も言えない日も私の
// 声だよ」へ「追ったことは見抜いた証明にしません」と選び直す。さくらは
// 「じゃあ、言える日も言えない日も私の声でいいの」と受ける。地の文で
// 追ったことを見抜いた証明にも今言えることを完了宣言にもしないための手
// として a876「だから今は、」へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に a875 へ到達する
// 状態が press=1 のみ・a1252 へ到達する状態が press 0/1 であること、
// 変更後に新規場面へ到達する状態が press=1 のみ・a1252 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a2273', '', '「あの時、中止の理由追ってくれたね。平らな声の嘘を、見逃さなかった」——さくらはそう言った。でも理由を追ったことと、今本当のことを言えることは、同じではないはずだった。', 'a2274'],
  ['a2274', '悠太', '追ったのは', 'a2275'],
  ['a2275', '悠太', '俺ですけど', 'a2276'],
  ['a2276', 'さくら', '追ってくれたから', 'a2277', { face: 'sad', char: true }],
  ['a2277', 'さくら', '言えるの？', 'a2278', { face: 'sad', char: true }],
  ['a2278', '悠太', '見抜いたと', 'a2279'],
  ['a2279', '悠太', '思えば楽です', 'a2280'],
  ['a2280', 'さくら', 'あの日と今は', 'a2281', { face: 'serious', char: true }],
  ['a2281', 'さくら', '違うよ。言える', 'a2282', { face: 'serious', char: true }],
  ['a2282', 'さくら', '日も言えない', 'a2283', { face: 'serious', char: true }],
  ['a2283', 'さくら', '日も私の声だよ', 'a2284', { face: 'serious', char: true }],
  ['a2284', '悠太', '追ったことは', 'a2285'],
  ['a2285', '悠太', '見抜いた証明に', 'a2286'],
  ['a2286', '悠太', 'しません', 'a2287'],
  ['a2287', 'さくら', 'じゃあ、言える', 'a2288', { face: 'smile', char: true }],
  ['a2288', 'さくら', '日も言えない', 'a2289', { face: 'smile', char: true }],
  ['a2289', 'さくら', '日も私の声で', 'a2290', { face: 'smile', char: true }],
  ['a2290', 'さくら', 'いいの', 'a2291', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'a871');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'press', min: 1, then: 'a872', else: 'a879' })) {
  throw new Error(`a871 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'a875');
if (!tail || tail.name !== 'さくら' || tail.text !== '見逃さなかった' || tail.jump !== 'a876') {
  throw new Error(`a875 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('a876').join(',') !== 'a875') {
  throw new Error(`a876 predecessors mismatch: ${JSON.stringify(predsOf('a876'))}`);
}
if (predsOf('a1252').slice().sort().join(',') !== 'a878,a885') {
  throw new Error(`a1252 predecessors mismatch: ${JSON.stringify(predsOf('a1252'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= 2273) throw new Error(`unexpected id >= a2273: ${n.id}`);
}
const checks = [
  ['a873', '追ってくれたね'],
  ['a876', 'だから今は、'],
  ['a878', '言えるの'],
  ['a1252', '缶は二人の間にあった'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['追ったことは', '見抜いた証明', '言える日も', '言えない日も', '私の声で']) {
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
  const hits = { a2273: new Set(), a875: new Set(), a1252: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`press=${f.press || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (before.hits.a875.size === 0 || ![...before.hits.a875].every(s => s === 'press=1')) {
  throw new Error(`a875 states before mismatch: ${[...before.hits.a875]}`);
}
for (const s of ['press=0', 'press=1']) {
  if (!before.hits.a1252.has(s)) throw new Error(`a1252 states before mismatch: ${[...before.hits.a1252]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a875').jump = 'a2273';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'a2291', name: '', text: '中止の理由を追って平らな声の嘘を見逃さなかったことを、「だから今は、本当のことを言えるの」で見抜いた証明にしたことにも、言えない日を言えることへの後退にしたことにもせず、彼女が自分の言葉で「言える日も言えない日も私の声でいいの」と言えるあの日の追及が今の審査にされず、言えない日が欠如の請求にもされず、言える日も言えない日も彼女の声のままであるよう、あの日の追い方を今言えることの保証にも、今言えることを見抜いた証明にもしないための手だった。さくらは写真に手を添えたまま、改めてこちらを見た。', jump: 'a876' });

const after = explore();
if (![...after.hits.a2273].every(s => s === 'press=1') || after.hits.a2273.size === 0) {
  throw new Error(`a2273 states mismatch: ${[...after.hits.a2273]}`);
}
for (const s of ['press=0', 'press=1']) {
  if (!after.hits.a1252.has(s)) throw new Error(`a1252 merge mismatch: ${[...after.hits.a1252]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('a876').join(',') !== 'a2291') {
  throw new Error(`a876 predecessors after edit mismatch: ${JSON.stringify(predsOf('a876'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a2273-a2291 (${SCENE.length + 1} nodes), a875->a2273, merge a876; ends=${[...after.endsReached].join(',')}`);
