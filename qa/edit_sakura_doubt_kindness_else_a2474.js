// W2 質的改善：桜編 a959 doubt 回収 else 経路（doubt<1、a966-a972）の
// 「聞かずに待たれた日、救われた。信じて、隣にいたね。その優しさが、
// 背中を押すの。だから言えるの。」への履行欠落解消。
// 優しさが背中を押すことを彼女が言えることの成果の証明にも、
// 背中を押されない日を言えない日の証明にもせず、押さない日も
// 私の言葉である選び直し a2474-a2492 を else 経路だけに挿入し、
// a246 へ接続。
// 診断（2026-12-24 18:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）と W2
// （質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を選んだ。
// 前ランの次回候補（桜 a959 doubt else／a973 todo、セレナ e966 confess／
// e1006 love／e1074 serious）を再照合した。
// a959 else 経路の「その優しさが、背中を押すの。だから言えるの」
// 自体への受け取りは現在場面に無く、合流後 a246 の告白場面へ
// 直行していた。直前の a1813 の地の文は言えることを目や優しさの
// 成果にしない枠組みを示すが、優しさが背中を押すことが言えることの
// 成果になる帰属は、会話の中でその場で言い直されていなかった。
// 既存の選び直しとの切り分け：a2417 以降が待ったことを謝る義務の
// 証明にしない軸、a2455 以降（then 経路）が目が揺れる日も私の言葉で
// ある軸であるのに対し、ここでは背中を押すことの所有——押す日も
// 押さない日も彼女の言葉のままで言えること——という軸が別である
// ことを現行テキストで確認して対象にした（「背中を押され」「押す日も」
// 「優しさで」「押されなくても」「私の背中」「背中を押すため」は
// 桜編に未使用）。
// 対応：a972 の jump を a246 から新規場面へ付け替え、else 経路だけに
// 挿入した（a959 の branch 自体は不変。then 経路は従来どおり
// a2473 から a246 へ合流）。
// 新規場面では悠太が「その優しさで背中を押したいです」と受け取り直し、
// さくらが「押されなきゃ言えないの？」と小さく衝突する。悠太は
// 押せば言えると思っていた気持ちを認め、さくらの「救われたのは
// 私の気持ち」「押す日も押さない日も私の言葉」へ「待ったのは背中を
// 押すためじゃありません」と選び直す。さくらは「じゃあ押さない日も
// 私の言葉でいいの」と受ける。地の文で優しさが背中を押すことを
// 言えることの成果の証明にも今言えることを待ったことの成果の
// 証明にもせず言葉が彼女のままであるよう a246「悠太。わたし、」へ
// 接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に a972 へ到達する
// 状態が doubt<1 のみ・a246 へ到達する状態が doubt 両型であること、
// 変更後に新規場面へ到達する状態が doubt<1 のみ・a246 へ両経路が
// 到達すること・両ED（a297／a527）到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const SCENE = [
  ['a2474', '', '「聞かずに待たれた日、救われた。信じて、隣にいたね。その優しさが、背中を押すの。だから言えるの」——さくらはそう言った。でも優しさが背中を押すことと、彼女が言えることが優しさの成果になることは、同じではなかった。', 'a2475'],
  ['a2475', '悠太', 'その優しさで', 'a2476'],
  ['a2476', '悠太', '背中を押したいです', 'a2477'],
  ['a2477', 'さくら', '押されなきゃ', 'a2478', { face: 'serious', char: true }],
  ['a2478', 'さくら', '言えないの？', 'a2479', { face: 'serious', char: true }],
  ['a2479', '悠太', '押せば言えると', 'a2480'],
  ['a2480', '悠太', '思ってました', 'a2481'],
  ['a2481', 'さくら', '救われたのは', 'a2482', { face: 'serious', char: true }],
  ['a2482', 'さくら', '私の気持ち', 'a2483', { face: 'serious', char: true }],
  ['a2483', 'さくら', '押す日も', 'a2484', { face: 'serious', char: true }],
  ['a2484', 'さくら', '押さない日も', 'a2485', { face: 'serious', char: true }],
  ['a2485', 'さくら', '私の言葉', 'a2486', { face: 'serious', char: true }],
  ['a2486', '悠太', '待ったのは', 'a2487'],
  ['a2487', '悠太', '背中を押すため', 'a2488'],
  ['a2488', '悠太', 'じゃありません', 'a2489'],
  ['a2489', 'さくら', 'じゃあ押さない日も', 'a2490', { face: 'smile', char: true }],
  ['a2490', 'さくら', '私の言葉で', 'a2491', { face: 'smile', char: true }],
  ['a2491', 'さくら', 'いいの', 'a2492', { face: 'smile', char: true }],
];

const branchNode = g.scenes.find(x => x.id === 'a959');
if (!branchNode || JSON.stringify(branchNode.branch) !==
    JSON.stringify({ flag: 'doubt', min: 1, then: 'a960', else: 'a966' })) {
  throw new Error(`a959 branch mismatch: ${JSON.stringify(branchNode)}`);
}
const tail = g.scenes.find(x => x.id === 'a972');
if (!tail || tail.name !== 'さくら' || tail.text !== '言えるの。' || tail.jump !== 'a246') {
  throw new Error(`a972 mismatch: ${JSON.stringify(tail)}`);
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
if (predsOf('a246').slice().sort().join(',') !== 'a2473,a972') {
  throw new Error(`a246 predecessors mismatch: ${JSON.stringify(predsOf('a246'))}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= 2474) throw new Error(`unexpected id >= a2474: ${n.id}`);
}
const checks = [
  ['a967', '救われた'],
  ['a970', '優しさが、背中を'],
  ['a965', 'だから言えるの'],
  ['a246', '悠太。わたし、'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['背中を押され', '押す日も', '優しさで', '押されなくても', '私の背中', '背中を押すため']) {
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
  const hits = { a2474: new Set(), a972: new Set(), a246: new Set() };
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
if (before.hits.a972.size === 0 || ![...before.hits.a972].every(s => +s.split('=')[1] < 1)) {
  throw new Error(`a972 states before mismatch: ${[...before.hits.a972]}`);
}
if (![...before.hits.a246].some(s => +s.split('=')[1] >= 1) ||
    ![...before.hits.a246].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`a246 states before mismatch: ${[...before.hits.a246]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'a972').jump = 'a2474';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'a2492', name: '', text: '聞かずに待たれた日に救われたと言ったことを、「その優しさが、背中を押すの。だから言えるの」で優しさが背中を押すことが言えることの成果の証明にせず、その優しさで背中を押したい気持ちを彼女の言葉で帳消しにもせず、彼女が自分の言葉で「じゃあ押さない日も私の言葉でいいの」と言える言葉が彼女のままであるよう、優しさが背中を押すことを言えることの成果の証明にも、今言えることを待ったことの成果の証明にもしないための手だった。さくらはあの夏の写真の前で、小さく息を吐いた。', jump: 'a246' });
const after = explore();
if (![...after.hits.a2474].every(s => +s.split('=')[1] < 1) || after.hits.a2474.size === 0) {
  throw new Error(`a2474 states mismatch: ${[...after.hits.a2474]}`);
}
if (![...after.hits.a246].some(s => +s.split('=')[1] >= 1) ||
    ![...after.hits.a246].some(s => +s.split('=')[1] < 1)) {
  throw new Error(`a246 merge mismatch: ${[...after.hits.a246]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('a246').slice().sort().join(',') !== 'a2473,a2492') {
  throw new Error(`a246 predecessors after edit mismatch: ${JSON.stringify(predsOf('a246'))}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a2474-a2492 (${SCENE.length + 1} nodes), a972->a2474, merge a246; ends=${[...after.endsReached].join(',')}`);
