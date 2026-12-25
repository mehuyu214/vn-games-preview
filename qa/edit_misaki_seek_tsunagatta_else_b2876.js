// W2 質的改善：美咲編 b1739 seek else 経路（seek=0、GOOD側）の
// 「あの時、雨を待つって決めた。店長を信じて、五年を信じて。
// 待つ強さが、今につながった」への履行欠落解消。
// 今につながったことを、つながった先まで決まった線にも、
// 次を考えなくて済む理由にも、帰る場所を作ることを当然の
// 続きにもせず、つながったまま、ここから選ぶ選び直し
// b2876 以降をこの経路だけに挿入し、b1529 へ接続。
// 診断（2026-12-26 04:46 ラン）：残る未完了は A3b（Android SDK待ち）と
// W2 のみで、U 項目はすべて完了済みのため W2 を選択。前ランの次回候補
// 美咲 b1739 else 経路を照合し、回収台詞 b1746-b1751 から合流点 b1529
// （悠太「帰る場所を、一緒に作りましょう」）へ直行し、「待つ強さが、
// 今につながった」自体への現在場面の受け取りが無いことを現行テキストで
// 確認した。分岐直前の b2085-b2111 は五年を今につながる正解にしない軸、
// b1575 else 経路の b2794-b2820 は待った五年を正解・報われた証明にしない
// 軸、b1703 else 経路の b2848-b2875 は強さの帰属の軸で、ここでは
// つながりの先の決定権——つながったことは次まで決まったことではなく、
// 次はここから彼女が選ぶ——という軸が別であることを確認して対象にした
// （「つながったまま」「つながった先」「次まで決ま」は美咲編に未使用）。
// 対応：b1751 の jump を b1529 から新規場面へ付け替え、この経路だけに
// 挿入した（b1739 の branch 自体は不変。then 経路は b1745 から従来どおり
// 合流）。新規場面では悠太が「今につながった先もそのまま続くと言いたい
// です」と受け取り直し、美咲が「つながったからって、次まで決まってない
// よ」と小さく衝突する。悠太は線が続くと思えれば次を考えなくて済む気が
// した逃げを認め、美咲の「待ったのは私。信じたのも私。つながった今も
// 私の今だよ」へ「つながったままにします。次は、ここから一緒に選んで
// ください」と選び直す。美咲は「じゃあ、つながったまま、ここから選ぶ
// ね」と受ける。地の文でつながった先まで決まった線にも次を考えなくて
// 済む理由にも当然の続きにもせず b1529 へ接続した。合流直後の悠太の
// 「帰る場所を、一緒に作りましょう」は、当然の続きではなくここから選ぶ
// 提案として地続きになった。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1751 へ到達する状態が seek=0 のみ・
// b1529 へ到達する状態が両型であること、変更後に新規場面へ到達する状態が
// 同条件のみ・b1529 へ両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「あの時、雨を待つって決めた。店長を信じて、五年を信じて。待つ強さが、今につながった」——美咲さんはそう言った。でも今につながったことは、つながった先まで決まったということではなかった。'],
  ['悠太', '今につなが'],['悠太', 'った先も'],['悠太', 'そのまま'],['悠太', '続くと'],['悠太', '言いたいです'],
  ['美咲', 'つながった', 'sad'],['美咲', 'からって、', 'sad'],['美咲', '次まで', 'sad'],['美咲', '決まってないよ', 'sad'],
  ['悠太', '線が続くと'],['悠太', '思えれば'],['悠太', '次を考え'],['悠太', 'なくて済む'],['悠太', '気がしました'],
  ['美咲', '待ったのは私', 'serious'],['美咲', '信じたのも私', 'serious'],['美咲', 'つながった今も', 'serious'],['美咲', '私の今だよ', 'serious'],
  ['悠太', 'つながった'],['悠太', 'ままにします'],['悠太', '次は、ここ'],['悠太', 'から一緒に'],['悠太', '選んでください'],
];
const TAIL = [
  ['美咲', 'じゃあ、つな', 'smile'],['美咲', 'がったまま、', 'smile'],['美咲', 'ここから', 'smile'],['美咲', '選ぶね', 'smile'],
];
const START = 2876;

const brNode = g.scenes.find(x => x.id === 'b1739');
if (!brNode || brNode.branch.flag !== 'seek' || brNode.branch.min !== 1 ||
    brNode.branch.then !== 'b1740' || brNode.branch.else !== 'b1746') {
  throw new Error(`b1739 branch mismatch: ${JSON.stringify(brNode)}`);
}
const tail = g.scenes.find(x => x.id === 'b1751');
if (!tail || tail.name !== '美咲' || tail.text !== '今につながった。' || tail.jump !== 'b1529') {
  throw new Error(`b1751 mismatch: ${JSON.stringify(tail)}`);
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
if (predsBefore.join(',') !== 'b1745,b1751') {
  throw new Error(`b1529 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
const checks = [
  ['b1746', '雨を'],['b1748', '店長を信じて'],['b1750', '待つ強さが'],['b1529', '帰る場所を'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['つながったまま', 'つながった先', '次まで決ま']) {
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
  const hits = { ['b' + START]: new Set(), b1751: new Set(), b1529: new Set() };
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
if (before.hits.b1751.size === 0 || ![...before.hits.b1751].every(s => !sought(s))) {
  throw new Error(`b1751 states before mismatch: ${[...before.hits.b1751]}`);
}
if (![...before.hits.b1529].some(sought) || ![...before.hits.b1529].some(s => !sought(s))) {
  throw new Error(`b1529 states before mismatch: ${[...before.hits.b1529]}`);
}

g.scenes.find(x => x.id === 'b1751').jump = 'b' + START;
const ALL = [...LINES, ...TAIL];
ALL.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + ALL.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの時雨を待つと決めて店長と五年を信じて待つ強さが今につながったことを、つながった先まで決まった線にも、次を考えなくて済む理由にも、帰る場所を作ることを当然の続きにもせず、彼女が自分の言葉で「じゃあ、つながったまま、ここから選ぶね」と言えるよう、待ったことは待ったまま、信じたことは信じたまま、つながった今は彼女の今のまま、次はここから選ぶための手だった。美咲さんは計画書の次のページに指を置いた。', jump: 'b1529' });
const after = explore();
const startHits = after.hits['b' + START];
if (startHits.size === 0 || ![...startHits].every(s => !sought(s))) {
  throw new Error(`b${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.b1529].some(sought) || ![...after.hits.b1529].some(s => !sought(s))) {
  throw new Error(`b1529 merge mismatch: ${[...after.hits.b1529]}`);
}
if ([...after.endsReached].sort().join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('b1529').slice().sort();
const expected = predsBefore.filter(id => id !== 'b1751').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`b1529 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${ALL.length + 1} nodes), b1751->b${START}, merge b1529; ends=${[...after.endsReached].join(',')}`);
