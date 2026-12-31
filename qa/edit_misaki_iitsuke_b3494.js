// W2 質的改善：美咲編 b181 区間（長地の文なし53ノード）の履行欠落解消。
// 美咲は傘の内側の『雨の日は、傘を貸せる人間であれ』を「これ、父の
// 言葉だ」「この字、お父さんの字だよ」と言うが、その受け取りがないまま
// 悠太の内心へ進む。父の言葉を言いつけにすれば、貸せない日は父を
// 裏切った日になる。かといってただの字の形見にすれば、言葉まで
// 残らなくなる。どちらにもせず、貸せない日は貸せない日のまま、字は
// 字のまま、言葉は言葉のまま受け取る選び直し b3494 以降を b1158 の
// 直後に挿入し、b182 へ接続する。
// 診断（2027-01-01 07:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、処理済み区間（優奈編 d71・d182、
// 美咲編 b227・b283 等）を除く最長53ノードの美咲編 b181 区間を現行
// テキストで確認した。区間末尾の b2182 以降は「全部聞きましょう」を
// 相沢さんを責められる人にする軸、b3289 以降は謝罪の受け取りを許した
// ことにしない軸であるのに対し、ここでは父の言葉の受け取り方——
// 言いつけとして守らなければならないのか、ただの字の形見なのか——
// という軸が別であることを確認した（新規フレーズ「言いつけじゃ」
// 「貸せない日」「字は残る」は美咲編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に b1158・b182 へ到達する状態集合が
// 一致すること、変更後に新規場面・b182 へ到達する状態集合が同集合
// であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const LINES = [
  ['', '「この字、お父さんの字だよ」——美咲さんはそう言った。『雨の日は、傘を貸せる人間であれ』。父の言葉を言いつけにすれば、貸せない日は父を裏切った日になる。かといってただの字の形見にすれば、言葉まで残らなくなる。俺は、言った。'],
  ['悠太', '守って、'],
  ['悠太', 'きたんですね'],
  ['美咲', '言いつけじゃ、'],
  ['美咲', 'ないの'],
  ['悠太', '貸せない日も、'],
  ['悠太', 'あります'],
  ['美咲', 'それでも、'],
  ['美咲', '字は残るの'],
  ['悠太', '言葉のまま、'],
  ['悠太', '受け取ります'],
];
const START = 3494;

const anchor = g.scenes.find(x => x.id === 'b1158');
if (!anchor || anchor.name !== '美咲' || anchor.text !== 'お父さんの字だよ' || anchor.jump !== 'b182') {
  throw new Error(`b1158 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['b549', '父の言葉だ'],
  ['b768', '傘を貸せる人間'],
  ['b182', 'この傘は'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= b${START}: ${n.id}`);
}
for (const ph of ['言いつけじゃ', '貸せない日', '字は残る']) {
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
  const hits = { ['b' + START]: new Set(), b1158: new Set(), b182: new Set() };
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
if (!sameSet(before.hits.b1158, before.hits.b182) || before.hits.b1158.size === 0) {
  throw new Error(`b1158/b182 states before mismatch: ${[...before.hits.b1158]} vs ${[...before.hits.b182]}`);
}

anchor.jump = 'b' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'b' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'b' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'b' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '父の言葉を守らなければならない言いつけにも、ただの字の形見にもせず、貸せない日は貸せない日のまま、字は字のまま、言葉は言葉のまま受け取るための頷きだった。美咲さんは、傘の柄にそっと触れた。', jump: 'b182' });
const after = explore();
if (!sameSet(after.hits['b' + START], before.hits.b1158)) {
  throw new Error(`b${START} states mismatch: ${[...after.hits['b' + START]]}`);
}
if (!sameSet(after.hits.b182, before.hits.b182)) {
  throw new Error(`b182 merge mismatch: ${[...after.hits.b182]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'b260,b293') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted b${START}-${CLOSE} (${LINES.length + 1} nodes), b1158->b${START}, merge b182; states=${before.hits.b1158.size}; ends=${ends.join(',')}`);
