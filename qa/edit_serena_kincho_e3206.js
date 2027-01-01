// W2 質的改善：セレナ編 e09 区間（長地の文なし37ノード）の履行欠落解消。
// 初対面の挨拶でセレナは「ペラペラは失礼な言い方ですわね」と自分の
// 言い間違いを自分で訂正し、ベルタの「判定、お嬢様はたいそう緊張して
// おられます」へ「ベルタ、判定は結構ですわ。お茶の用意を」と返して
// e19 の地の文へ直行していた。そのままでは緊張は判定で言い当てられた
// 恥になり、判定を止めた言葉は強がりの証拠になってしまう。どちらにも
// せず、緊張は緊張のまま、「判定は結構」という彼女の言葉のまま受け取る
// 選び直し e3206 以降を e351 の直後に挿入し、e19 へ接続する。
// 直後の e19 で肖像画のホールへ移る前に、緊張の受け取り方を彼女の側に
// 戻しておく伏線になる。
// 診断（2027-01-01 21:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、末尾が挿入済み選び直しの処理済み
// 区間（桜編 a66・a85・a148・a14・a162、美咲編 b218・b173・b148・b79、
// 凛編 c33・c175・c185・c105、優奈編 d71・d182・d143・d87・d03、
// セレナ編 e77 等）を除いた。美咲編 b08 区間（38ノード）は直前ランで
// 処理した店長の口癖「なんとかなるっしょ」の軸と重なり、桜編 a32 区間
// （38ノード）は後段の嘘の選び直しと軸が重なるため、次に長い37ノードの
// セレナ編 e09 区間を対象にした。区間直前の e08 はベルタの判定の説明、
// 区間直後の e19 以降は肖像画と授業の場面であるのに対し、ここでは
// 「たいそう緊張しておられます」への「判定は結構ですわ」の受け取り方
// ——言い当てられた恥にするのか、強がりの証拠にするのか——という軸が
// 別であることを確認した（新規フレーズ「緊張は緊張」「言い当て」
// 「強がり」「判定なし」はセレナ編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e351 到達状態と e19 到達状態が
// 同集合であること、変更後に新規場面到達状態が e351 と同集合で
// e19 到達状態が不変であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「ベルタ、判定は結構ですわ。お茶の用意を」——セレナさんは言った。ベルタさんの「たいそう緊張しておられます」は、当たっていた。当たっているからと笑えば、緊張は言い当てられた恥になる。判定を止めた言葉を強がりと決めれば、彼女の「結構ですわ」は嘘になる。どちらでもない受け取り方が要る。俺は言った。'],
  ['悠太', '緊張して'],
  ['悠太', 'いるんですね'],
  ['セレナ', '……先生'],
  ['悠太', '判定なしでも'],
  ['悠太', '分かります'],
  ['セレナ', 'あら、判定は'],
  ['セレナ', '済みましたわ'],
  ['悠太', 'はい。お茶を'],
  ['悠太', 'いただきます'],
  ['セレナ', '……ふふ'],
];
const START = 3206;

const anchor = g.scenes.find(x => x.id === 'e351');
if (!anchor || anchor.name !== 'セレナ' || anchor.text !== 'お茶の用意を。' || anchor.jump !== 'e19') {
  throw new Error(`e351 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['e17', '判定、お嬢様は'],
  ['e314', '緊張して'],
  ['e18', 'ベルタ、判定は'],
  ['e19', 'ホールには大きな肖像画が掛かっていた'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
for (const ph of ['緊張は緊張', '言い当て', '強がり', '判定なし']) {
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
  const hits = { ['e' + START]: new Set(), e351: new Set(), e19: new Set() };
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
if (before.hits.e351.size === 0 || !sameSet(before.hits.e351, before.hits.e19)) {
  throw new Error(`e351/e19 states before mismatch: ${[...before.hits.e351]} vs ${[...before.hits.e19]}`);
}

anchor.jump = 'e' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '緊張を、判定で言い当てられた恥にも、強がりの証拠にもせず、緊張は緊張のまま、「判定は結構」という彼女の言葉のまま受け取る言い直しだった。ベルタさんは、静かに下がった。', jump: 'e19' });
const after = explore();
if (!sameSet(after.hits['e' + START], before.hits.e351)) {
  throw new Error(`e${START} states mismatch: ${[...after.hits['e' + START]]}`);
}
if (!sameSet(after.hits.e19, before.hits.e19)) {
  throw new Error(`e19 merge mismatch: ${[...after.hits.e19]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${LINES.length + 1} nodes), e351->e${START}, merge e19; states=${before.hits.e351.size}; ends=${ends.join(',')}`);
