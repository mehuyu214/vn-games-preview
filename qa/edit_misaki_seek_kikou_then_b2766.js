// W2 質的改善：美咲編 b1575 seek then 経路（seek>=1）の
// 「あの時、連絡先を聞こうとしたけど店長も知らなくて待つしかなかった
// から、今ここで会えたんだね」への履行欠落解消。
// 聞こうとして知らなくて待つしかなかったことを、今ここで会えた理由にも
// 待った夜の成果にも、探そうとした者の手柄にもせず、知らなかったまま
// 待ったことと今ここで会えたことを分ける選び直し b2766 以降を
// この経路だけに挿入し、b2222 へ接続。
// 診断（2026-12-25 23:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選択。全作品の回収分岐を
// 再照合し（分岐の then／else 経路から合流点までの到達と選び直しの地の文
// 「ための手」の有無を全件計測）、b1575 then 経路が回収台詞 b1576-b1581 から
// 合流点 b2222 へ直行し、「聞こうとしたけど店長も知らなくて待つしか
// なかったから、今ここで会えたんだね」自体への現在場面の受け取りが無い
// ことを現行テキストで確認した。合流直後 b2222 以降はバックヤード／レジの
// 助けを「言える」の理由にしない軸で、ここでは連絡先の帰属——聞こうとして
// 知らなくて待つしかなかったことは会えた理由ではなく、会えたのは今ここで
// ある——という軸が別であることを確認して対象にした
// （「聞こうとしたまま」「知らなかったまま」「待つしかなかったまま」は
// 美咲編に未使用）。
// 対応：b1581 の jump を b2222 から新規場面へ付け替え、この経路だけに
// 挿入した（b1575 の branch 自体は不変。else 経路は b1587 から従来どおり合流）。
// 新規場面では悠太が「聞こうとして知らなくて待ったから会えたと言いたい
// です」と受け取り直し、美咲が「聞こうとしたを会えた理由にしないで」と
// 小さく衝突する。悠太は待つしかなかった夜を会えた成果にしたかった逃げを
// 認め、美咲の「知らなかったまま待ったの。会えたのは今ここだよ」へ
// 「聞こうとしたままにします。会えたのは今の二人です」と選び直す。
// 美咲は「じゃあ、聞こうとしたまま、今ここで会えたんだね」と受ける。
// 地の文で聞こうとしたことを理由にも成果にも手柄にもせず b2222 へ接続した。
// 合流直後の助けの軸は、聞こうとしたまま・会えたのは今ここのままの
// 続きとして地続きになった。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1581 へ到達する状態が seek>=1 のみ・
// b2222 へ到達する状態が両型であること、変更後に新規場面へ到達する状態が
// 同条件のみ・b2222 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「あの時、連絡先を聞こうとしたけど店長も知らなくて待つしかなかったから、今ここで会えたんだね」——美咲さんはそう言った。でも聞こうとして知らなくて待つしかなかったことが、今ここで会えた理由ではなかった。'],
  ['悠太', '聞こうとして'],
  ['悠太', '知らなくて'],
  ['悠太', '待ったから'],
  ['悠太', '会えたと'],
  ['悠太', '言いたいです'],
  ['美咲', '聞こうとしたを', 'sad'],
  ['美咲', '会えた理由に', 'sad'],
  ['美咲', 'しないで', 'sad'],
  ['悠太', '待つしか'],
  ['悠太', 'なかった夜を'],
  ['悠太', '会えた成果に'],
  ['悠太', 'したかった'],
  ['悠太', 'だけかも'],
  ['悠太', 'しれません'],
  ['美咲', '知らなかった', 'serious'],
  ['美咲', 'まま待ったの', 'serious'],
  ['美咲', '会えたのは', 'serious'],
  ['美咲', '今ここだよ', 'serious'],
  ['悠太', '聞こうとした'],
  ['悠太', 'ままにします'],
  ['悠太', '会えたのは'],
  ['悠太', '今の二人です'],
];
const TAIL = [
  ['美咲', 'じゃあ、聞こう', 'laugh'],
  ['美咲', 'としたまま、', 'laugh'],
  ['美咲', '今ここで', 'laugh'],
  ['美咲', '会えたんだね', 'laugh'],
];
const START = 2766;

const brNode = g.scenes.find(x => x.id === 'b1575');
if (!brNode || brNode.branch.flag !== 'seek' || brNode.branch.min !== 1 ||
    brNode.branch.then !== 'b1576' || brNode.branch.else !== 'b1582') {
  throw new Error(`b1575 branch mismatch: ${JSON.stringify(brNode)}`);
}
const tail = g.scenes.find(x => x.id === 'b1581');
if (!tail || tail.name !== '美咲' || tail.text !== '会えたんだね。' || tail.jump !== 'b2222') {
  throw new Error(`b1581 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('b2222').slice().sort();
if (predsBefore.join(',') !== 'b1581,b1587') {
  throw new Error(`b2222 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
const checks = [
  ['b1576', '連絡先を'],
  ['b1579', '待つしかなかった'],
  ['b2222', '相沢さんへ'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['聞こうとしたまま', '知らなかったまま', '待つしかなかったまま']) {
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
  const hits = { ['b' + START]: new Set(), b1581: new Set(), b2222: new Set() };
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
if (before.hits.b1581.size === 0 || ![...before.hits.b1581].every(sought)) {
  throw new Error(`b1581 states before mismatch: ${[...before.hits.b1581]}`);
}
if (![...before.hits.b2222].some(sought) || ![...before.hits.b2222].some(s => !sought(s))) {
  throw new Error(`b2222 states before mismatch: ${[...before.hits.b2222]}`);
}

g.scenes.find(x => x.id === 'b1581').jump = 'b' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの時、連絡先を聞こうとして店長も知らなくて待つしかなかったことを、今ここで会えた理由にも、待った夜の成果にも、探そうとした者の手柄にもせず、彼女が自分の言葉で「じゃあ、聞こうとしたまま、今ここで会えたんだね」と言えるよう、聞こうとしたことは聞こうとしたまま、会えたのは今ここにするための手だった。美咲さんは小さく笑って、相沢さんを見た。', jump: 'b2222' });
const after = explore();
const startHits = after.hits['b' + START];
if (startHits.size === 0 || ![...startHits].every(sought)) {
  throw new Error(`b${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.b2222].some(sought) || ![...after.hits.b2222].some(s => !sought(s))) {
  throw new Error(`b2222 merge mismatch: ${[...after.hits.b2222]}`);
}
if ([...after.endsReached].sort().join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('b2222').slice().sort();
const expected = predsBefore.filter(id => id !== 'b1581').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`b2222 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${ALL.length + 1} nodes), b1581->b${START}, merge b2222; ends=${[...after.endsReached].join(',')}`);
