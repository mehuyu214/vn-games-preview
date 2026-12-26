// W2 質的改善：美咲編 b1656 s1 else 経路（s1=0、選択肢 b35
// 「レジを守って、客の相手をする」）の回収台詞
// 「あの日は、レジを守った。台帳と傘が、背中を押した。だから、言えた」
// への履行欠落解消。レジを守ったことを言えたことの代わりにも、
// 台帳と傘が背中を押したことを彼女に言わせたことにもせず、
// 背中を押されたまま言えた彼女を聞く選び直し b2931 以降を
// この経路だけに挿入し、b243 へ接続。
// 診断（2026-12-26 10:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選択。全作品の回収分岐を
// 再照合した結果、単独分岐の経路はすべて選び直し場面を持つ一方、
// 多段判定 b1656-b1658 の回収4型（b1659／b1667／b1673／b1679）は
// いずれも回収台詞から合流点 b243 の告白へ直行し、現在場面の受け取りが
// 無いことを現行テキストで確認した。今回は s1=0 型（b1679-b1683）を対象にした。
// 分岐直前の b1944-b1971 は五年を手柄にしない・言えたのは私という軸、
// 合流直後の b243 以降は悠太の告白で、ここでは守った場所の帰属——
// レジを守ったことは言えたことの代わりでも、台帳と傘に言わせたことでもなく、
// 背中を押されたまま言ったのは彼女である——という軸が別であることを
// 確認して対象にした（「守った場所」「背中を押されたまま」「押されたまま」
// 「言ったのは私」「言えた私で」は美咲編に未使用）。
// 対応：b1683 の jump を b243 から新規場面へ付け替え、この経路だけに
// 挿入した（b1656-b1658 の branch 自体は不変。他の回収3型は従来どおり
// b243 へ合流）。新規場面では悠太が「レジを守ったから言えたんですね」と
// 受け取り直し、美咲が「守った場所が私の代わりに言ったの？」と小さく
// 衝突する。悠太は守ったことが言えた理由になってほしいと思った逃げを認め、
// 美咲の「台帳も傘も背中を押しただけ。言ったのは私だよ」へ
// 「押されたままにします。守った場所もそのまま聞きます」と選び直す。
// 美咲は「じゃあ、背中を押されたまま、言えた私で聞いてね」と受ける。
// 地の文でレジを守ったことを言えたことの代わりにも台帳と傘に言わせた
// ことにもせず b243 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1683 へ到達する状態が s1=0 のみ・
// b243 へ到達する状態が s1 両型であること、変更後に新規場面へ到達する
// 状態が同条件のみ・b243 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「あの日は、レジを守った。台帳と傘が、背中を押した。だから、言えた」——美咲さんはそう言った。でもレジを守ったことは、言えたことの代わりでも、台帳と傘に言わせたことでもなかった。'],
  ['悠太', 'レジを守った'], ['悠太', 'から言えたん'], ['悠太', 'ですね'],
  ['美咲', '守った場所が', 'sad'], ['美咲', '私の代わりに', 'sad'], ['美咲', '言ったの？', 'sad'],
  ['悠太', '守ったことが'], ['悠太', '言えた理由に'], ['悠太', 'なってほしいと'], ['悠太', '思いました'],
  ['美咲', '台帳も傘も', 'serious'], ['美咲', '背中を押した', 'serious'], ['美咲', 'だけ。言った', 'serious'], ['美咲', 'のは私だよ', 'serious'],
  ['悠太', '押されたままに'], ['悠太', 'します。守った'], ['悠太', '場所もそのまま'], ['悠太', '聞きます'],
];
const TAIL = [
  ['美咲', 'じゃあ、背中を', 'smile'], ['美咲', '押されたまま、', 'smile'], ['美咲', '言えた私で', 'smile'], ['美咲', '聞いてね', 'smile'],
];
const START = 2931;

const brNode = g.scenes.find(x => x.id === 'b1656');
if (!brNode || brNode.branch.flag !== 's1' || brNode.branch.min !== 1 ||
    brNode.branch.then !== 'b1657' || brNode.branch.else !== 'b1679') {
  throw new Error(`b1656 branch mismatch: ${JSON.stringify(brNode)}`);
}
const tail = g.scenes.find(x => x.id === 'b1683');
if (!tail || tail.name !== '美咲' || tail.text !== 'だから、言えた。' || tail.jump !== 'b243') {
  throw new Error(`b1683 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('b243').slice().sort();
if (predsBefore.join(',') !== 'b1666,b1672,b1678,b1683') {
  throw new Error(`b243 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
const checks = [
  ['b1679', 'あの日は'], ['b1680', 'レジを守った'], ['b1682', '背中を押した'], ['b243', '美咲さん'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['守った場所', '背中を押されたまま', '押されたまま', '言ったのは私', '言えた私で']) {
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
  const hits = { ['b' + START]: new Set(), b1683: new Set(), b243: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`s1=${f.s1 || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const sought = s => +s.split('=')[1] >= 1;
const before = explore();
if (before.hits.b1683.size === 0 || ![...before.hits.b1683].every(s => !sought(s))) {
  throw new Error(`b1683 states before mismatch: ${[...before.hits.b1683]}`);
}
if (![...before.hits.b243].some(sought) || ![...before.hits.b243].some(s => !sought(s))) {
  throw new Error(`b243 states before mismatch: ${[...before.hits.b243]}`);
}

g.scenes.find(x => x.id === 'b1683').jump = 'b' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの日レジを守ったことを、言えたことの代わりにも、台帳と傘が背中を押したことを彼女に言わせたことにもせず、彼女が自分の言葉で「じゃあ、背中を押されたまま、言えた私で聞いてね」と言えるよう、守った場所は守った場所のまま、押された背中は押されたまま聞くための手だった。美咲さんは笑ったまま、まっすぐ俺を見た。', jump: 'b243' });
const after = explore();
const startHits = after.hits['b' + START];
if (startHits.size === 0 || ![...startHits].every(s => !sought(s))) {
  throw new Error(`b${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.b243].some(sought) || ![...after.hits.b243].some(s => !sought(s))) {
  throw new Error(`b243 merge mismatch: ${[...after.hits.b243]}`);
}
if ([...after.endsReached].sort().join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('b243').slice().sort();
const expected = predsBefore.filter(id => id !== 'b1683').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`b243 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${ALL.length + 1} nodes), b1683->b${START}, merge b243; ends=${[...after.endsReached].join(',')}`);
