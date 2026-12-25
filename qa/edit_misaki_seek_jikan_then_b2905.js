// W2 質的改善：美咲編 b1739 seek then 経路（seek=1、GOOD側）の
// 「あの時、連絡先を聞こうとしたの。探そうとしたけど、待つしか
// なかった。その時間が、今につながった」への履行欠落解消。
// 今につながったことで、その時間を「必要だった時間」へ書き換えたり、
// 待つしかなかった時間を綺麗にして済ませたりせず、しかなかった
// 時間はしかなかったまま、その意味は彼女が決める選び直し
// b2905 以降をこの経路だけに挿入し、b1529 へ接続。
// 診断（2026-12-26 05:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選択。前ランの次回候補
// 美咲 b1739 then 経路を照合し、回収台詞 b1740-b1745 から合流点 b1529
// （悠太「帰る場所を、一緒に作りましょう」）へ直行し、「その時間が、
// 今につながった」自体への現在場面の受け取りが無いことを現行テキストで
// 確認した。分岐直前の b2085-b2111 は五年を今につながる正解にしない軸、
// b1575 then 経路の b2766-b2793 は聞こうとして待つしかなかったことを
// 会えた理由・成果にしない軸、b1739 else 経路の b2876-b2904 は
// つながった先の決定権の軸で、ここではその時間の意味の所有——
// つながったことは、しかなかった時間を必要だった時間へ書き換える
// ことではなく、意味を決めるのは彼女——という軸が別であることを
// 確認して対象にした（「必要だった」「しかなかったまま」
// 「しかなかった時間」「その時間の意味」は美咲編に未使用）。
// 対応：b1745 の jump を b1529 から新規場面へ付け替え、この経路だけに
// 挿入した（b1739 の branch 自体は不変。else 経路は b2904 から
// 従来どおり合流）。新規場面では悠太が「その時間も必要だったと
// 言いたいです」と受け取り直し、美咲が「必要だったかは私が決めるよ」
// と小さく衝突する。悠太は必要だったと言えればしかなかった時間を
// 綺麗にできる逃げを認め、美咲の「探そうとしたのも私。待つしか
// なかったのも私。その時間の意味も私だよ」へ「しかなかったままに
// します。意味は、美咲さんが決めてください」と選び直す。美咲は
// 「じゃあ、その時間は時間のまま、今につながったね」と受ける。
// 地の文でその時間を必要だった時間へ書き換えにも綺麗にして済ませる
// 材料にもせず b1529 へ接続した。合流直後の悠太の「帰る場所を、
// 一緒に作りましょう」は、時間の意味を彼女に返した上での提案として
// 地続きになった。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1745 へ到達する状態が seek>=1 のみ・
// b1529 へ到達する状態が両型であること、変更後に新規場面へ到達する状態が
// 同条件のみ・b1529 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「あの時、連絡先を聞こうとしたの。探そうとしたけど、待つしかなかった。その時間が、今につながった」——美咲さんはそう言った。でも今につながったことは、その時間が「必要だった時間」だったという意味ではなかった。'],
  ['悠太', 'その時間も'],['悠太', '必要だったと'],['悠太', '言いたいです'],
  ['美咲', '必要だったかは', 'sad'],['美咲', '私が決めるよ', 'sad'],
  ['悠太', '必要だったと'],['悠太', '言えれば、'],['悠太', 'しかなかった'],['悠太', '時間を綺麗に'],['悠太', 'できますから'],
  ['美咲', '探そうとしたのも', 'serious'],['美咲', '私。待つしか', 'serious'],['美咲', 'なかったのも私', 'serious'],['美咲', 'その時間の', 'serious'],['美咲', '意味も私だよ', 'serious'],
  ['悠太', 'しかなかった'],['悠太', 'ままにします'],['悠太', '意味は、'],['悠太', '美咲さんが'],['悠太', '決めてください'],
];
const TAIL = [
  ['美咲', 'じゃあ、その', 'smile'],['美咲', '時間は時間の', 'smile'],['美咲', 'まま、今に', 'smile'],['美咲', 'つながったね', 'smile'],
];
const START = 2905;

const brNode = g.scenes.find(x => x.id === 'b1739');
if (!brNode || brNode.branch.flag !== 'seek' || brNode.branch.min !== 1 ||
    brNode.branch.then !== 'b1740' || brNode.branch.else !== 'b1746') {
  throw new Error(`b1739 branch mismatch: ${JSON.stringify(brNode)}`);
}
const tail = g.scenes.find(x => x.id === 'b1745');
if (!tail || tail.name !== '美咲' || tail.text !== '今につながった。' || tail.jump !== 'b1529') {
  throw new Error(`b1745 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('b1529').slice().sort();
if (predsBefore.join(',') !== 'b1745,b2904') {
  throw new Error(`b1529 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
const checks = [
  ['b1740', '連絡先を'],['b1742', '探そうとしたけど'],['b1744', 'その時間が'],['b1529', '帰る場所を'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['必要だった', 'しかなかったまま', 'しかなかった時間', 'その時間の意味']) {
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
  const hits = { ['b' + START]: new Set(), b1745: new Set(), b1529: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`seek=${f.seek || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const sought = s => +s.split('=')[1] >= 1;
const before = explore();
if (before.hits.b1745.size === 0 || ![...before.hits.b1745].every(sought)) {
  throw new Error(`b1745 states before mismatch: ${[...before.hits.b1745]}`);
}
if (![...before.hits.b1529].some(sought) || ![...before.hits.b1529].some(s => !sought(s))) {
  throw new Error(`b1529 states before mismatch: ${[...before.hits.b1529]}`);
}

g.scenes.find(x => x.id === 'b1745').jump = 'b' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの時連絡先を聞こうとして探そうとしたけど待つしかなかったその時間が今につながったことを、その時間を必要だった時間へ書き換えることにも、しかなかった時間を綺麗にして済ませる材料にもせず、彼女が自分の言葉で「じゃあ、その時間は時間のまま、今につながったね」と言えるよう、探そうとしたことも待つしかなかったことも彼女のまま、その時間の意味は彼女が決めるための手だった。美咲さんは少し笑って、計画書へ手を伸ばした。', jump: 'b1529' });
const after = explore();
const startHits = after.hits['b' + START];
if (startHits.size === 0 || ![...startHits].every(sought)) {
  throw new Error(`b${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.b1529].some(sought) || ![...after.hits.b1529].some(s => !sought(s))) {
  throw new Error(`b1529 merge mismatch: ${[...after.hits.b1529]}`);
}
if ([...after.endsReached].sort().join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('b1529').slice().sort();
const expected = predsBefore.filter(id => id !== 'b1745').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`b1529 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${ALL.length + 1} nodes), b1745->b${START}, merge b1529; ends=${[...after.endsReached].join(',')}`);
