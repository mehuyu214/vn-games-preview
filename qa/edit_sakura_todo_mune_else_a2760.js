// W2 質的改善：桜編 a973 todo else 経路（todo=0）の
// 「あの日、側に残ってくれたよね。隣が俺の場所、そう言ってくれた。
// あの言葉は、今も胸に残ってる。だからこそ、言えなかった」への
// 履行欠落解消。言葉が胸に残っていることを、言えなかったことの
// 言葉への背きにも言葉の重さの証明にもせず、残ったまま、
// 言えなかったまま聞く選び直し a2760 以降をこの経路だけに挿入し、
// a1658 へ接続。
// 診断（2026-12-26 09:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選択。前ランの次回候補
// a973 else 経路を照合し、回収台詞 a982-a989 から合流点 a1658 へ直行し、
// 「あの言葉は、今も胸に残ってる。だからこそ、言えなかった」自体への
// 現在場面の受け取りが無いことを現行テキストで確認した。
// 分岐直前の a1621-a1657 は知る勇気を追った手柄・成果にしない軸、
// then 経路の a2732-a2759 は勇気は勇気のまま・言えなかったままの軸、
// 合流直後の a1658 以降は言えなかったを俺のせいにも許しで消すことにも
// しない軸、a916 else 経路の a2706-a2731 は隣の所有の軸で、ここでは
// 胸に残っていることの帰属——残っていることは言えなかったことの
// 言葉への背きでも言葉の重さの証明でもなく、残ったまま言えなかった
// のも彼女である——という軸が別であることを確認して対象にした
// （「胸に残ったまま」「残ったまま」「重さの証明」「言葉に背」
// 「残ってるのに」は桜編に未使用）。
// 対応：a989 の jump を a1658 から新規場面へ付け替え、この経路だけに
// 挿入した（a973 の branch 自体は不変。then 経路は a2759 から従来どおり
// 合流）。新規場面では悠太が「胸に残ってるのに言えなかったんですね」と
// 受け取り直し、さくらが「残ってるのに言えなかったら、言葉に背いたの？」と
// 小さく衝突する。悠太は残っていれば言えるはずだと思いたかった逃げを認め、
// さくらの「残った言葉は胸に残ったまま。言えなかったもそのままなの」へ
// 「残ったままにします。言えなかったもそのまま聞きます」と選び直す。
// さくらは「じゃあ、胸に残ったまま、言えなかった私で聞いてね」と受ける。
// 地の文で言葉が胸に残っていることを言えなかったことの言葉への背きにも
// 言葉の重さの証明にもせず a1658 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に a989 へ到達する状態が todo=0 のみ・
// a1658 へ到達する状態が両型であること、変更後に新規場面へ到達する状態が
// 同条件のみ・a1658 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const LINES = [
  ['', '「あの日、側に残ってくれたよね。隣が俺の場所、そう言ってくれた。あの言葉は、今も胸に残ってる。だからこそ、言えなかった」——さくらはそう言った。でも言葉が胸に残っていることは、言えなかったことを言葉への背きにすることでも、言葉の重さの証明でもなかった。'],
  ['悠太', '胸に残ってる'],['悠太', 'のに言えな'],['悠太', 'かったんですね'],
  ['さくら', '残ってるのに', 'sad'],['さくら', '言えなかったら', 'sad'],['さくら', '言葉に', 'sad'],['さくら', '背いたの？', 'sad'],
  ['悠太', '残っていれば'],['悠太', '言えるはずと'],['悠太', '思いたかった'],['悠太', 'んです'],
  ['さくら', '残った言葉は', 'serious'],['さくら', '胸に残った', 'serious'],['さくら', 'まま。言えな', 'serious'],['さくら', 'かったも', 'serious'],['さくら', 'そのままなの', 'serious'],
  ['悠太', '残ったままに'],['悠太', 'します。言え'],['悠太', 'なかったも'],['悠太', 'そのまま'],['悠太', '聞きます'],
];
const TAIL = [
  ['さくら', 'じゃあ、胸に', 'smile'],['さくら', '残ったまま、', 'smile'],['さくら', '言えなかった', 'smile'],['さくら', '私で聞いてね', 'smile'],
];
const START = 2760;

const brNode = g.scenes.find(x => x.id === 'a973');
if (!brNode || brNode.branch.flag !== 'todo' || brNode.branch.min !== 1 ||
    brNode.branch.then !== 'a974' || brNode.branch.else !== 'a982') {
  throw new Error(`a973 branch mismatch: ${JSON.stringify(brNode)}`);
}
const tail = g.scenes.find(x => x.id === 'a989');
if (!tail || tail.name !== 'さくら' || tail.text !== '言えなかった。' || tail.jump !== 'a1658') {
  throw new Error(`a989 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('a1658').slice().sort();
if (predsBefore.join(',') !== 'a2759,a989') {
  throw new Error(`a1658 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= a${START}: ${n.id}`);
}
const checks = [
  ['a982', 'あの日、側に'],['a987', '胸に残ってる'],['a989', '言えなかった'],['a1658', '言えなかった'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['胸に残ったまま', '残ったまま', '重さの証明', '言葉に背', '残ってるのに']) {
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
  const hits = { ['a' + START]: new Set(), a989: new Set(), a1658: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`todo=${f.todo || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const sought = s => +s.split('=')[1] >= 1;
const before = explore();
if (before.hits.a989.size === 0 || ![...before.hits.a989].every(s => !sought(s))) {
  throw new Error(`a989 states before mismatch: ${[...before.hits.a989]}`);
}
if (![...before.hits.a1658].some(sought) || ![...before.hits.a1658].some(s => !sought(s))) {
  throw new Error(`a1658 states before mismatch: ${[...before.hits.a1658]}`);
}

g.scenes.find(x => x.id === 'a989').jump = 'a' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'a' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'a' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'a' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '側に残って隣が俺の場所だと言った言葉が胸に残っていることを、言えなかったことの言葉への背きにも言葉の重さの証明にもせず、彼女が自分の言葉で「じゃあ、胸に残ったまま、言えなかった私で聞いてね」と言えるよう、残ったまま、言えなかったは言えなかったまま聞くための手だった。さくらはカメラを下げたまま、まっすぐ俺を見た。', jump: 'a1658' });
const after = explore();
const startHits = after.hits['a' + START];
if (startHits.size === 0 || ![...startHits].every(s => !sought(s))) {
  throw new Error(`a${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.a1658].some(sought) || ![...after.hits.a1658].some(s => !sought(s))) {
  throw new Error(`a1658 merge mismatch: ${[...after.hits.a1658]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('a1658').slice().sort();
const expected = predsBefore.filter(id => id !== 'a989').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`a1658 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a${START}-${CLOSE} (${ALL.length + 1} nodes), a989->a${START}, merge a1658; ends=${[...after.endsReached].join(',')}`);
