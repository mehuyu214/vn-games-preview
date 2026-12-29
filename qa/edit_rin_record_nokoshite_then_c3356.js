// W2 質的改善：凛編 c145 record then 経路の回収台詞
// 「凛さん。あの夜のアクセスログ、実は残してあります、全部。
// 消さなかったの。……あなた、怖い子ね、悠太、本当に、時々ね。
// 時刻つきです。貼り間違いの発生時刻まで特定できますよ、これで。
// 故意じゃない証拠になるわ。訂正文書に添えましょう、それを。」
// への履行欠落解消。証拠になることを、黙って残していたことが
// 正しかったことの証明にも、添えるかどうかを俺が決めてよい
// 許可にもせず、黙ってたことは黙ってたまま、添えるのは彼女が
// 決める選び直し c3356 以降をこの経路だけに挿入し、共通場面
// c150 へ接続。これで c145 record の両経路の薄さは解消済み。
// 診断（2026-12-29 14:46 ラン）：残る未完了は A3b（Android
// SDK待ち。本ランでも adb／java／ANDROID_HOME なしのため
// 実施不可）と W2 のみで、U 項目はすべて完了済みのため W2
// を選択。全5作品の分岐経路を合流点までの長さで再走査した
// 結果、構造上の多段判定（美咲 b213 等の branch 直行）と
// 既存の選び直し場面（凛 c2618 close else 17ノード）を除く
// 最薄は凛編 c145 record then 経路19ノードで、回収台詞のみで
// 共通場面 c150 へ直行していた（else 経路は c3333-c3355 で
// 対応済み）。分岐直前の c2235 は肩代わり・潔白の証明で閉じず
// 責任を彼女の名前のままにする軸、else 経路 c3333 以降は無い
// 記録を埋めず訂正文書を償いにしない軸、c1396 record then の
// c3001 以降はログの正確さを気持ちの量に換算しない軸、合流
// 直後の c150 以降は一緒に書くことを巻き込みにしない軸で
// あるのに対し、ここでは黙って残していたこと——証拠になった
// から正しかったことにはならず、添えるかどうかは彼女が決める
// ——という軸が別であることを現行テキストで確認した（新規
// フレーズ「黙って残」「黙ってた」「役に立った」「正しかった
// こと」「添えるかどうか」「残してよかった」「証拠になった
// から」「添えるのは」は凛編に未使用）。
// 対応：c740 の jump を c150 から新規場面へ付け替え、この
// 経路だけに挿入した（c145 の branch 自体は不変。else 経路は
// c3355 から従来どおり c150 へ合流）。残してよかったでしょうと
// 認めてもらいたい誘惑を退け、凛の「証拠になるのと残した
// ことが正しかったことは別よ」「黙ってたことは黙ってたままよ」
// へ「添えるかどうかは凛さんが決めてください」「残したことは
// 正しさにしません」と選び直す。地の文で証拠になったことを
// 正しかったことの証明にも添える判断を俺のものにもせず
// c150 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に c740 へ到達する状態が
// record>=1 のみ・c150 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・c150 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const LINES = [
  ['', '「消さなかったの。……あなた、怖い子ね、悠太、本当に、時々ね」——凛さんはそう言った。俺は「残してよかったでしょう」と言いたくなった。証拠になるのだから、黙って残していたことも、正しかったことになるのだと。'],
  ['悠太', '残してよかった'],
  ['悠太', 'でしょう'],
  ['凛', '証拠になるのと', 'serious'],
  ['凛', '残したことが', 'serious'],
  ['凛', '正しかったことは', 'serious'],
  ['凛', '別よ', 'serious'],
  ['悠太', '黙って残してた'],
  ['悠太', '分も、証拠で'],
  ['悠太', '済むと'],
  ['悠太', '思ってました'],
  ['凛', '黙ってたことは', 'serious'],
  ['凛', '黙ってたままよ', 'serious'],
  ['悠太', '添えるかどうかは'],
  ['悠太', '凛さんが'],
  ['悠太', '決めてください'],
  ['凛', '添えるのは', 'serious'],
  ['凛', '私が決めるわ', 'serious'],
  ['凛', 'ログは添えるわ', 'serious'],
  ['凛', '証拠として', 'serious'],
  ['悠太', '残したことは'],
  ['悠太', '正しさに'],
  ['悠太', 'しません'],
  ['凛', 'うん、それで', 'smile'],
  ['凛', 'いいの', 'smile'],
];
const START = 3356;

const br = g.scenes.find(x => x.id === 'c145');
if (!br || !br.branch || br.branch.flag !== 'record' || br.branch.min !== 1 ||
    br.branch.then !== 'c146' || br.branch.else !== 'c3333') {
  throw new Error(`c145 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'c740');
if (!tail || tail.name !== '凛' || tail.text !== 'それを。' || tail.jump !== 'c150') {
  throw new Error(`c740 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('c150').slice().sort();
if (predsBefore.join(',') !== 'c3355,c740') {
  throw new Error(`c150 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= c${START}: ${n.id}`);
}
const checks = [
  ['c2235', '責任を彼女の名前のままに'],
  ['c150', '訂正文書、俺も一緒'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['黙って残', '黙ってた', '役に立った', '正しかったこと', '添えるかどうか', '残してよかった', '証拠になったから', '添えるのは']) {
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
  const hits = { ['c' + START]: new Set(), c740: new Set(), c150: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`record=${f.record || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isThen = s => parseInt(s.split('=')[1], 10) >= 1;
const before = explore();
if (before.hits.c740.size === 0 || [...before.hits.c740].some(s => !isThen(s))) {
  throw new Error(`c740 states before mismatch: ${[...before.hits.c740]}`);
}
if (![...before.hits.c150].some(isThen) || ![...before.hits.c150].some(s => !isThen(s))) {
  throw new Error(`c150 states before mismatch: ${[...before.hits.c150]}`);
}

g.scenes.find(x => x.id === 'c740').jump = 'c' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'c' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'c' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'c' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの夜「あのフォルダ、今すぐ消してちょうだい」と言われて消さず、今日「消さなかったの。……あなた、怖い子ね」と言われたことも、時刻つきのログが故意じゃない証拠になることも、黙って残していたことが正しかったことの証明にも、訂正文書に添えるかどうかを俺が決めてよい許可にもせず、彼女が自分の言葉で「証拠になるのと残したことが正しかったことは別よ」「黙ってたことは黙ってたままよ」「添えるのは私が決めるわ」と言えるよう、黙ってたことは黙ってたまま、添える判断は彼女のままであるための手だった。凛は通知のファイルを脇へ置き、訂正文書の原稿をこちらへ向けた。', jump: 'c150' });
const after = explore();
const startHits = after.hits['c' + START];
if (startHits.size === 0 || [...startHits].some(s => !isThen(s))) {
  throw new Error(`c${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.c150].some(isThen) || ![...after.hits.c150].some(s => !isThen(s))) {
  throw new Error(`c150 merge mismatch: ${[...after.hits.c150]}`);
}
const ends = [...after.endsReached].sort();
if (ends.length !== 2) {
  throw new Error(`ends mismatch: ${ends}`);
}
const predsAfter = predsOf('c150').slice().sort();
const expected = predsBefore.filter(id => id !== 'c740').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`c150 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted c${START}-${CLOSE} (${LINES.length + 1} nodes), c740->c${START}, merge c150; c740 states=${[...before.hits.c740].join(' ')}; ends=${ends.join(',')}`);
