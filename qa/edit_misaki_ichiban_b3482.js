// W2 質的改善：美咲編 b283 区間（長地の文なし54ノード）の履行欠落解消。
// 藤井さんは「常連第一号はあたしだよ。五年、待ったんだから」と言うが、
// その受け取りがないまま相沢さんからのエアメールへ進む。美咲が内緒だと
// 言った最初のお客さんと五年待った藤井さんとで一番を決めれば、待った
// 年月が順番の物差しになる。かといって一番ではないと退ければ、五年
// 待ったことまで軽くなる。どちらにもせず、一番は決めないまま、待った
// 分は待った分のまま、席は席のままにする選び直し b3482 以降を b1398 の
// 直後に挿入し、b288 へ接続する。
// 診断（2027-01-01 06:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、処理済み区間（優奈編 d71・d182 等）を
// 除く最長54ノードの美咲編 b283 区間を現行テキストで確認した。区間直前
// の b1545 は朝の自販機を笑って受け取る地の文、区間末尾の b825 以降は
// 開店と GOOD END の地の文であるのに対し、ここでは「五年、待ったんだ
// から」の受け取り方——待った年月を順番の物差しにするのか、一番では
// ないと退けるのか——という軸が別であることを確認した（新規フレーズ
// 「一番は」「待った分」「物差し」「席はあります」「順番じゃ」は美咲編に
// 未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1398・b288 へ到達する状態集合が
// 一致すること、変更後に新規場面・b288 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「常連第一号はあたしだよ。五年、待ったんだから」——藤井さんはそう言った。美咲が内緒だと言った最初のお客さんと、五年待った藤井さんとで一番を決めれば、待った年月が順番の物差しになる。かといって一番ではないと退ければ、五年待ったことまで軽くなる。美咲は、小さく言った。'],
  ['美咲', '一番は、'],
  ['美咲', '決めないの'],
  ['藤井', 'あたしは、'],
  ['藤井', '待ったのよ'],
  ['美咲', '待った分は、'],
  ['美咲', '残ります'],
  ['藤井', '順番じゃ、'],
  ['藤井', 'ないのね'],
  ['美咲', 'ええ、'],
  ['美咲', '席はあります'],
];
const START = 3482;

const anchor = g.scenes.find(x => x.id === 'b1398');
if (!anchor || anchor.name !== '藤井' || anchor.text !== '待ったんだから' || anchor.jump !== 'b288') {
  throw new Error(`b1398 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['b441', '五年、'],
  ['b619', '内緒だけどね。'],
  ['b288', 'これ……'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
for (const ph of ['一番は', '待った分', '物差し', '席はあります', '順番じゃ']) {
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
  const hits = { ['b' + START]: new Set(), b1398: new Set(), b288: new Set() };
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
if (!sameSet(before.hits.b1398, before.hits.b288) || before.hits.b1398.size === 0) {
  throw new Error(`b1398/b288 states before mismatch: ${[...before.hits.b1398]} vs ${[...before.hits.b288]}`);
}

anchor.jump = 'b' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '最初のお客さんが誰かを明かすことにも、五年待ったことを順番の物差しにすることにも、一番ではないと退けることにもせず、待った分は待った分のまま、席は席のままであるための頷きだった。藤井さんは、卵焼きの皿を置いた。', jump: 'b288' });
const after = explore();
if (!sameSet(after.hits['b' + START], before.hits.b1398)) {
  throw new Error(`b${START} states mismatch: ${[...after.hits['b' + START]]}`);
}
if (!sameSet(after.hits.b288, before.hits.b288)) {
  throw new Error(`b288 merge mismatch: ${[...after.hits.b288]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${LINES.length + 1} nodes), b1398->b${START}, merge b288; states=${before.hits.b1398.size}; ends=${ends.join(',')}`);
