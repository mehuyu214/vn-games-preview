// W2 質的改善：桜編 a973 todo then 経路（todo>=1）の
// 「藤堂さんを追ってくれたよね。真意を聞いて、戻ってきてくれた。
// 知らない幸せより、知る勇気をくれた。それでも、私は言えなかった」への
// 履行欠落解消。知る勇気をもらったことを、言えなかったことの裏切りにも
// 勇気が足りなかった証明にもせず、勇気は勇気のまま、言えなかったは
// 言えなかったまま聞く選び直し a2732 以降をこの経路だけに挿入し、
// a1658 へ接続。
// 診断（2026-12-26 08:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選択。全作品の回収分岐を
// 再照合し（分岐の then／else 経路から合流点までの到達と選び直しの地の文
// 「ための手」の有無を全件計測）、a973 then 経路が回収台詞 a974-a981 から
// 合流点 a1658 へ直行し、「知る勇気をくれた。それでも言えなかった」自体への
// 現在場面の受け取りが無いことを現行テキストで確認した。
// 分岐直前の a1621-a1657 は知る勇気を追った手柄・成果にしない軸、
// 合流直後の a1658 以降は言えなかったを俺のせいにも許しで消すことにも
// しない軸で、ここでは知ったのに言えなかったことが勇気への裏切りに
// なるのか——勇気は勇気のまま、言えなかったは言えなかったまま——という
// 軸が別であることを確認して対象にした（「勇気は勇気」「裏切り」
// 「知ったのに」「言えなかったまま」「勇気のまま」「くれた勇気」は
// 桜編に未使用）。
// 対応：a981 の jump を a1658 から新規場面へ付け替え、この経路だけに
// 挿入した（a973 の branch 自体は不変。else 経路は a989 から従来どおり
// 合流）。新規場面では悠太が「知る勇気をくれたのに言えなかったんですね」と
// 受け取り直し、さくらが「知ったのに言えなかったら、勇気への裏切りなの？」と
// 小さく衝突する。悠太は知れば言えるはずだと思いたかった逃げを認め、
// さくらの「くれた勇気は勇気のまま。言えなかったも言えなかったままなの」へ
// 「勇気は勇気のままにします。言えなかったもそのまま聞きます」と選び直す。
// さくらは「じゃあ、勇気は勇気のまま、言えなかった私で聞いてね」と受ける。
// 地の文で知る勇気をくれたことを言えなかったことの裏切りにも勇気が
// 足りなかった証明にもせず a1658 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に a981 へ到達する状態が todo>=1 のみ・
// a1658 へ到達する状態が両型であること、変更後に新規場面へ到達する状態が
// 同条件のみ・a1658 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const LINES = [
  ['', '「藤堂さんを追って真意を聞いて戻ってきてくれた。知らない幸せより、知る勇気をくれた。それでも、私は言えなかった」——さくらはそう言った。でも知る勇気をもらったことは、言えなかったことを勇気への裏切りにすることでも、勇気が足りなかった証明でもなかった。'],
  ['悠太', '知る勇気を'],['悠太', 'くれたのに'],['悠太', '言えなかった'],['悠太', 'んですね'],
  ['さくら', '知ったのに', 'sad'],['さくら', '言えなかったら', 'sad'],['さくら', '勇気への', 'sad'],['さくら', '裏切りなの？', 'sad'],
  ['悠太', '知れば言える'],['悠太', 'はずだと'],['悠太', '思いたかった'],['悠太', 'んです'],
  ['さくら', 'くれた勇気は', 'serious'],['さくら', '勇気のまま。', 'serious'],['さくら', '言えなかったも', 'serious'],['さくら', '言えなかった', 'serious'],['さくら', 'ままなの', 'serious'],
  ['悠太', '勇気は勇気の'],['悠太', 'ままにします。'],['悠太', '言えなかったも'],['悠太', 'そのまま'],['悠太', '聞きます'],
];
const TAIL = [
  ['さくら', 'じゃあ、勇気は', 'smile'],['さくら', '勇気のまま、', 'smile'],['さくら', '言えなかった', 'smile'],['さくら', '私で聞いてね', 'smile'],
];
const START = 2732;

const brNode = g.scenes.find(x => x.id === 'a973');
if (!brNode || brNode.branch.flag !== 'todo' || brNode.branch.min !== 1 ||
    brNode.branch.then !== 'a974' || brNode.branch.else !== 'a982') {
  throw new Error(`a973 branch mismatch: ${JSON.stringify(brNode)}`);
}
const tail = g.scenes.find(x => x.id === 'a981');
if (!tail || tail.name !== 'さくら' || tail.text !== '言えなかった。' || tail.jump !== 'a1658') {
  throw new Error(`a981 mismatch: ${JSON.stringify(tail)}`);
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
if (predsBefore.join(',') !== 'a981,a989') {
  throw new Error(`a1658 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= a${START}: ${n.id}`);
}
const checks = [
  ['a974', '藤堂さんを'],['a979', '知る勇気をくれた'],['a981', '言えなかった'],['a1658', '言えなかった'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['勇気は勇気', '裏切り', '知ったのに', '言えなかったまま', '勇気のまま', 'くれた勇気']) {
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
  const hits = { ['a' + START]: new Set(), a981: new Set(), a1658: new Set() };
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
if (before.hits.a981.size === 0 || ![...before.hits.a981].every(s => sought(s))) {
  throw new Error(`a981 states before mismatch: ${[...before.hits.a981]}`);
}
if (![...before.hits.a1658].some(sought) || ![...before.hits.a1658].some(s => !sought(s))) {
  throw new Error(`a1658 states before mismatch: ${[...before.hits.a1658]}`);
}

g.scenes.find(x => x.id === 'a981').jump = 'a' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'a' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'a' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'a' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: '藤堂さんを追って知る勇気をくれたことを、言えなかったことの裏切りにも勇気が足りなかった証明にもせず、彼女が自分の言葉で「じゃあ、勇気は勇気のまま、言えなかった私で聞いてね」と言えるよう、勇気は勇気のまま、言えなかったは言えなかったまま聞くための手だった。さくらはカメラを下げたまま、まっすぐ俺を見た。', jump: 'a1658' });
const after = explore();
const startHits = after.hits['a' + START];
if (startHits.size === 0 || ![...startHits].every(s => sought(s))) {
  throw new Error(`a${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.a1658].some(sought) || ![...after.hits.a1658].some(s => !sought(s))) {
  throw new Error(`a1658 merge mismatch: ${[...after.hits.a1658]}`);
}
if ([...after.endsReached].sort().join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('a1658').slice().sort();
const expected = predsBefore.filter(id => id !== 'a981').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`a1658 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a${START}-${CLOSE} (${ALL.length + 1} nodes), a981->a${START}, merge a1658; ends=${[...after.endsReached].join(',')}`);
