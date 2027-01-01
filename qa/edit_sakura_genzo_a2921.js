// W2 質的改善：桜編 a02 区間（長地の文なし33ノード）の履行欠落解消。
// 五年ぶりの再会でさくらは「現像みたいだね。時間を置くと、像が
// 浮かんでくるの」と笑い、悠太は「綺麗になったな」、さくらは
// 「悠太も、昔よりずっと大人っぽいよ」と言い合ったまま、
// a816 の信号の場面へ直行していた。そのままでは五年は像を浮かべる
// ために置いた時間として肯定され、会えなかった日々も、昔の二人が
// 未完成だったことも、その場で言い直されないままになる。どちらにも
// せず、会えなかった日はそのままに今日のさくらと歩く選び直し
// a2921 以降を a412 の直後に挿入し、a816 へ接続する。
// 直後の a816 で信号を待つ前に、五年の受け取り方を置く伏線になる。
// 診断（2027-01-02 05:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、末尾が挿入済み選び直しの処理済み区間と
// 告白・手紙開封・ED直前・H等の山場区間（優奈編 d243・d213、美咲編 b270、
// 桜編 a253 等）を除く最長33ノードの桜編 a02 区間を対象にした
// （美咲編 b213 の NORMAL 経路35ノードは b251 の直後に既存の選び直し
// b2002 以降があるため除外）。区間直前の a01 は導入の地の文、区間直後の
// a816 以降は信号を待つ場面であるのに対し、ここでは五年の受け取り方
// ——像を浮かべるために置いた時間にするのか、なかったことにするのか
// ——という軸が別であることを確認した（新規フレーズ「会えなかった」
// 「未完成」「今日のさくら」は桜編に未使用であることを機械確認。
// a33 区間の気づいた嘘を預かる軸、a14 区間の客ではない名乗りの軸とは
// 対象が別）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に a412 到達状態と a816 到達状態が
// 同集合であること、変更後に新規場面到達状態が a412 と同集合で
// a816 到達状態が不変であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'sakura');
if (!g) throw new Error('sakura not found');

const LINES = [
  ['', '「現像みたいだね。時間を置くと、像が浮かんでくるの」——さくらは笑った。五年を置いた時間にすれば、会えなかった日々は像を浮かべるために必要な時間になる。置いた時間をなかったことにすれば、綺麗になった彼女も、大人っぽくなった俺も、五年の向こうから来たことになる。どちらでもない言い方が要る。俺は足を止めた。'],
  ['悠太', '五年、置いたん'],
  ['悠太', 'じゃないよ'],
  ['さくら', '……うん'],
  ['悠太', '会えなかった日も'],
  ['悠太', 'あった'],
  ['さくら', '像は、浮かんだよ'],
  ['悠太', 'それは、今日の'],
  ['悠太', 'さくらだ'],
  ['さくら', '昔のわたしは'],
  ['さくら', '未完成？'],
  ['悠太', '未完成じゃない'],
  ['悠太', 'あの頃のさくらだ'],
  ['さくら', '……じゃあ、今日は'],
  ['さくら', '今日のわたし'],
  ['悠太', 'うん。今日の'],
  ['悠太', 'さくらと歩く'],
];
const START = 2921;

const anchor = g.scenes.find(x => x.id === 'a412');
if (!anchor || anchor.name !== 'さくら' || anchor.text !== '小さな館だよ' || anchor.jump !== 'a816') {
  throw new Error(`a412 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['a08', '現像'],
  ['a414', '像が浮かんで'],
  ['a550', '綺麗になったな'],
  ['a477', '大人っぽいよ'],
  ['a816', '横断歩道の信号は赤'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^a(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= a${START}: ${n.id}`);
}
for (const ph of ['会えなかった', '未完成', '今日のさくら']) {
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
  const hits = { ['a' + START]: new Set(), a412: new Set(), a816: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(JSON.stringify(f));
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
const sameSet = (a, b) => a.size === b.size && [...a].every(x => b.has(x));
if (before.hits.a412.size === 0 || !sameSet(before.hits.a412, before.hits.a816)) {
  throw new Error(`a412/a816 states before mismatch: ${[...before.hits.a412]} vs ${[...before.hits.a816]}`);
}

anchor.jump = 'a' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'a' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'a' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'a' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '五年を像を浮かべるための時間にも、なかったことにもせず、会えなかった日はそのままに、今日のさくらと歩く言い直しだった。さくらは笑って、写真館の方を指した。', jump: 'a816' });
const after = explore();
if (!sameSet(after.hits['a' + START], before.hits.a412)) {
  throw new Error(`a${START} states mismatch: ${[...after.hits['a' + START]]}`);
}
if (!sameSet(after.hits.a816, before.hits.a816)) {
  throw new Error(`a816 merge mismatch: ${[...after.hits.a816]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'a297,a527') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted a${START}-${CLOSE} (${LINES.length + 1} nodes), a412->a${START}, merge a816; states=${before.hits.a412.size}; ends=${ends.join(',')}`);
