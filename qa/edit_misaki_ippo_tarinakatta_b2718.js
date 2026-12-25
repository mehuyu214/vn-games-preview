// W2 質的改善：美咲編 b1639-b1646 回収（s1/s2/s3 のいずれか>=1）の
// 「あの時、一歩だけ、踏み出してくれたね。あと一歩が、足りなかったんだね。
// それでも、ありがとう」への履行欠落解消。
// 足りなかった一歩を今夜埋める約束にすることも、ありがとうを足りなさの
// 清算にすることもせず、足りなかった日もありがとうの今日も彼女である
// ままの選び直し b2718 以降をこの経路だけに挿入し、b258 へ接続。
// 診断（2026-12-25 16:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選んだ。全作品の回収分岐を
// 再照合し（分岐の then／else 経路から合流点までの到達と選び直しの地の文
// 「ための手」の有無を全件計測）、b1639 経路が回収台詞から合流点 b258
// 「悠太くん。廃棄、出たよ。供養しよう、二人で」へ直行し、
// 「あと一歩が足りなかった」「それでも、ありがとう」自体への現在場面の
// 受け取りが無いことを現行テキストで確認した。凛 c1321 join は合流直後の
// c1531 以降が「二人で進むって言ったのに」の衝突を既に担い、セレナ e905
// honest は then が e1035 then のほどけた軸・else が守られた軸と重なるため
// 避けた。ここでは足りなかった現在——足りなかった一歩は今夜埋める約束では
// なく、ありがとうは足りなさの清算でもなく、足りなかった日もありがとうの
// 今日も彼女である——という足りなさとありがとうの帰属の軸が別であることを
// 確認して対象にした（「足りなかったまま」「足りなさ」「埋める約束」
// 「ありがとうのまま」は美咲編に未使用）。
// 対応：b1646 の jump を b258 から新規場面へ付け替え、この経路だけに
// 挿入した（b1636/b1637/b1638 の branch 自体は不変。else 経路は b1655 から
// 従来どおり b258 へ合流）。
// 新規場面では悠太が「足りなかった分は今夜、埋めますと言いたいです」と
// 受け取り直し、美咲が「あと一歩を、今夜埋める約束にしないで」と小さく
// 衝突する。悠太はありがとうで足りなさを終わらせたかった逃げを認め、
// 美咲の「足りなかった日も、ありがとうの今日も私だよ」へ
// 「足りなかった一歩を今夜埋める約束にしません。ありがとうはそのままに
// します」と選び直す。美咲は「じゃあ、足りなかったまま、ありがとうの
// ままだね」と受ける。地の文で足りなかったことを今夜埋める約束にも
// ありがとうを足りなさの清算にもせず b258 へ接続した。
// 「供養しよう、二人で」は足りなかったまま・ありがとうのままの二人で
// 供養する今夜として地続きになった。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1646 へ到達する状態が s1/s2/s3 の
// いずれか>=1 のみ・b258 へ到達する状態が両型であること、変更後に
// 新規場面へ到達する状態が同条件のみ・b258 へ両経路が到達すること・
// 両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「あの時、一歩だけ、踏み出してくれたね。あと一歩が、足りなかったんだね。それでも、ありがとう」——美咲さんはそう言った。でも「ありがとう」は、足りなかった一歩を埋めたことではなかった。'],
  ['悠太', '足りなかった分は'],
  ['悠太', '今夜、埋めますと'],
  ['悠太', '言いたいです'],
  ['美咲', 'あと一歩を、今夜', 'sad'],
  ['美咲', '埋める約束に', 'sad'],
  ['美咲', 'しないで', 'sad'],
  ['悠太', 'ありがとうで'],
  ['悠太', '足りなさを'],
  ['悠太', '終わらせたかった'],
  ['悠太', 'だけかもしれません'],
  ['美咲', '足りなかった日も', 'serious'],
  ['美咲', 'ありがとうの', 'serious'],
  ['美咲', '今日も私だよ', 'serious'],
  ['悠太', '足りなかった一歩を'],
  ['悠太', '今夜埋める約束に'],
  ['悠太', 'しません'],
  ['悠太', 'ありがとうは'],
  ['悠太', 'そのままにします'],
];
const TAIL = [
  ['美咲', 'じゃあ、足りな', 'serious'],
  ['美咲', 'かったまま、', 'serious'],
  ['美咲', 'ありがとうの', 'serious'],
  ['美咲', 'ままだね', 'serious'],
];
const START = 2718;

const branches = [
  ['b1636', { flag: 's1', min: 1, then: 'b1639', else: 'b1637' }],
  ['b1637', { flag: 's2', min: 1, then: 'b1639', else: 'b1638' }],
  ['b1638', { flag: 's3', min: 1, then: 'b1639', else: 'b1647' }],
];
for (const [id, br] of branches) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || JSON.stringify(n.branch) !== JSON.stringify(br)) {
    throw new Error(`${id} branch mismatch: ${JSON.stringify(n)}`);
  }
}
const tail = g.scenes.find(x => x.id === 'b1646');
if (!tail || tail.name !== '美咲' || tail.text !== 'ありがとう。' || tail.jump !== 'b258') {
  throw new Error(`b1646 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('b258').slice().sort();
if (predsBefore.join(',') !== 'b1646,b1655') {
  throw new Error(`b258 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
const checks = [
  ['b1642', 'あと一歩が、'],
  ['b1643', '足りなかった'],
  ['b258', '悠太くん。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['足りなかったまま', '足りなさ', '埋める約束', 'ありがとうのまま']) {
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
  const hits = { ['b' + START]: new Set(), b1646: new Set(), b258: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`s1=${f.s1 || 0},s2=${f.s2 || 0},s3=${f.s3 || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const anyS = s => s.split(',').some(p => +p.split('=')[1] >= 1);
const before = explore();
if (before.hits.b1646.size === 0 || ![...before.hits.b1646].every(anyS)) {
  throw new Error(`b1646 states before mismatch: ${[...before.hits.b1646]}`);
}
if (![...before.hits.b258].some(anyS) || ![...before.hits.b258].some(s => !anyS(s))) {
  throw new Error(`b258 states before mismatch: ${[...before.hits.b258]}`);
}

g.scenes.find(x => x.id === 'b1646').jump = 'b' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの時一歩だけ踏み出してあと一歩が足りなかったことを、「それでも、ありがとう」で今夜埋める約束にも、ありがとうを足りなさの清算にも、足りなかった日をありがとうの今日で帳消しにする材料にもせず、彼女が自分の言葉で「じゃあ、足りなかったまま、ありがとうのままだね」と言えるよう、足りなかった一歩は足りなかったまま、ありがとうはありがとうのままにするための手だった。美咲さんは小さく笑って、店の奥へ目を向けた。', jump: 'b258' });
const after = explore();
const startHits = after.hits['b' + START];
if (startHits.size === 0 || ![...startHits].every(anyS)) {
  throw new Error(`b${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.b258].some(anyS) || ![...after.hits.b258].some(s => !anyS(s))) {
  throw new Error(`b258 merge mismatch: ${[...after.hits.b258]}`);
}
if ([...after.endsReached].sort().join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('b258').slice().sort();
const expected = predsBefore.filter(id => id !== 'b1646').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`b258 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${ALL.length + 1} nodes), b1646->b${START}, merge b258; ends=${[...after.endsReached].join(',')}`);
