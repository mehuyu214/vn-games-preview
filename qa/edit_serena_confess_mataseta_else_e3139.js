// W2 質的改善：セレナ編 e1145 confess else 経路の回収台詞
// 「あの日は、寒くなってきたと言えなかった。今日は、言え
// ましたわね。ずっと、待ってましたわ」への履行欠落解消。
// ずっと待ってくれたことを、待たせた分を取り戻さなければ
// ならない借りにも、待った時間の分だけ急いで埋めなければ
// ならない義務にもせず、待ってくれた時間は彼女の選択・
// 彼女のもののまま受け取る選び直し e3139 以降をこの経路
// だけに挿入し、共通場面 e252 へ接続。これで e1145 confess
// の両経路の薄さは解消済み。
// 診断（2026-12-29 13:46 ラン）：残る未完了は A3b（Android
// SDK待ち。本ランでも adb／java／ANDROID_HOME なしのため
// 実施不可）と W2 のみで、U 項目はすべて完了済みのため W2
// を選択。前ラン次回候補の e1145 confess else 経路
// e1154-e1160 は回収台詞7ノードのみで e252 へ直行していた。
// 分岐直前の e1471-e1499 は改めて言うことを運命の証明・
// 儀式にしない軸、元の選択場面 e2333-e2352 は両想いを判定・
// 最初からの証明で閉じない軸、then 経路 e3114-e3138 は胸に
// 置いた言葉を言い直しの義務・返礼の借りにしない軸、合流
// 直後の e1500 以降は最初の日の聞き方を今日の資格にしない
// 軸であるのに対し、ここではずっと待ってくれたこと——
// 待たせた分を取り戻す借りにも、急いで埋める義務にも
// ならない——という待った時間の帰属の軸が別であることを
// 現行テキストで確認した（新規フレーズ「待たせた」
// 「待った分」「取り戻」「待つのは」「私の選択」「数えず」
// はセレナ編に未使用）。
// 対応：e1160 の jump を e252 から新規場面へ付け替え、この
// 経路だけに挿入した（e1145 の branch 自体は不変。then 経路
// は e3138 から従来どおり e252 へ合流）。待たせた分を
// 取り戻さなきゃと思っていた誘惑を退け、待ってくれた時間
// も彼女のもののまま受け取り、今日は待たせた分を数えずに
// 言うと選び直す。地の文で取り戻す借りにも急ぐ義務にも
// せず e252 へ接続した。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e1160 へ到達する状態が
// confess=0 のみ・e252 へ到達する状態が両経路であること、
// 変更後に新規場面へ到達する状態が同条件のみ・e252 へ
// 両経路が到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「あの日は、寒くなってきたと言えなかった。今日は、言えましたわね。ずっと、待ってましたわ」——そう言われた直後、俺は待たせた分を取り戻さなきゃと思った。ずっと待ってくれたのだから、待った時間の分だけ、急いで埋めなければならないのだと。'],
  ['悠太', '待たせた分を'],
  ['悠太', '取り戻さなきゃ'],
  ['悠太', 'と思いました'],
  ['セレナ', '待った分は、'],
  ['セレナ', '返さなくて'],
  ['セレナ', '結構ですわ'],
  ['悠太', 'ずっと、と'],
  ['悠太', '言われると、'],
  ['悠太', '急がなきゃと'],
  ['悠太', 'なってました'],
  ['セレナ', '待つのは、'],
  ['セレナ', '私の選択ですわ'],
  ['悠太', '待ってくれた'],
  ['悠太', '時間も、'],
  ['悠太', 'あなたのもの'],
  ['悠太', 'ですね'],
  ['セレナ', '待ったのは、'],
  ['セレナ', '私ですもの'],
  ['悠太', '今日は、'],
  ['悠太', '待たせた分を'],
  ['悠太', '数えずに'],
  ['悠太', '言います'],
  ['セレナ', 'ええ、それで'],
  ['セレナ', '結構ですわ'],
];
const START = 3139;

const br = g.scenes.find(x => x.id === 'e1145');
if (!br || !br.branch || br.branch.flag !== 'confess' || br.branch.min !== 1 ||
    br.branch.then !== 'e1146' || br.branch.else !== 'e1154') {
  throw new Error(`e1145 branch mismatch: ${JSON.stringify(br)}`);
}
const tail = g.scenes.find(x => x.id === 'e1160');
if (!tail || tail.name !== 'セレナ' || tail.text !== '待ってましたわ。' || tail.jump !== 'e252') {
  throw new Error(`e1160 mismatch: ${JSON.stringify(tail)}`);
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
const predsBefore = predsOf('e252').slice().sort();
if (predsBefore.join(',') !== 'e1160,e3138') {
  throw new Error(`e252 predecessors mismatch: ${JSON.stringify(predsBefore)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
const checks = [
  ['e1499', '運命の証明にも'],
  ['e252', 'わたしもですわ。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const ph of ['待たせた', '待った分', '取り戻', '待つのは', '私の選択', '数えず']) {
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
  const hits = { ['e' + START]: new Set(), e1160: new Set(), e252: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`confess=${f.confess || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const isThen = s => parseInt(s.split('=')[1], 10) >= 1;
const before = explore();
if (before.hits.e1160.size === 0 || [...before.hits.e1160].some(isThen)) {
  throw new Error(`e1160 states before mismatch: ${[...before.hits.e1160]}`);
}
if (![...before.hits.e252].some(isThen) || ![...before.hits.e252].some(s => !isThen(s))) {
  throw new Error(`e252 states before mismatch: ${[...before.hits.e252]}`);
}

g.scenes.find(x => x.id === 'e1160').jump = 'e' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: 'あの日「……寒くなってきた」としか言えなかったことも、今日「ずっと、待ってましたわ」と言われたことも、待たせた分を取り戻さなければならない借りにも、待った時間の分だけ急いで埋めなければならない義務にもせず、彼女が自分の言葉で「待った分は、返さなくて結構ですわ」「待つのは、私の選択ですわ」と言えるよう、待ってくれた時間は彼女のもの・今日は待たせた分を数えずに言うための手だった。セレナは月明かりの中で、まっすぐ俺を見た。', jump: 'e252' });
const after = explore();
const startHits = after.hits['e' + START];
if (startHits.size === 0 || [...startHits].some(isThen)) {
  throw new Error(`e${START} states mismatch: ${[...startHits]}`);
}
if (![...after.hits.e252].some(isThen) || ![...after.hits.e252].some(s => !isThen(s))) {
  throw new Error(`e252 merge mismatch: ${[...after.hits.e252]}`);
}
if ([...after.endsReached].sort().join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
const predsAfter = predsOf('e252').slice().sort();
const expected = predsBefore.filter(id => id !== 'e1160').concat(CLOSE).sort();
if (predsAfter.join(',') !== expected.join(',')) {
  throw new Error(`e252 predecessors after edit mismatch: ${JSON.stringify(predsAfter)} vs ${JSON.stringify(expected)}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${LINES.length + 1} nodes), e1160->e${START}, merge e252; e1160 states=${[...before.hits.e1160].join(' ')}; ends=${[...after.endsReached].join(',')}`);
