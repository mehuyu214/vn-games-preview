// W2 質的改善：セレナ編 e77 区間（長地の文なし40ノード）の履行欠落解消。
// 庭を歩くセレナは「試験中ですわ。今は、まだ内緒」と言い、二階の
// 鍵の部屋については「鍵はありますわ。資格こそが、本当の鍵」と
// 言い切って e91 の地の文へ直行していた。そのままでは資格は
// 取れば開けてよい合格の許可になり、開けない今日は不合格に
// なってしまう。どちらにもせず、資格を合格にも開けない今日を
// 不合格にもせず、開ける日はまだ内緒のまま待つ選び直し e3192
// 以降を e713 の直後に挿入し、e91 へ接続する。
// 直後の e91 で温室の脇のベンチに座る前に、「試験中」の言葉を
// 合格・不合格で閉じずに受け取ったまま歩く伏線になる。
// 診断（2027-01-01 18:46 ラン）：残る未完了は A3b（Android SDK待ち。
// 本ランでも adb／java／ANDROID_HOME なしのため実施不可）と W2 のみで、
// U 項目はすべて完了済みのため W2 を選択。長地の文（地の文40字以上）
// なし区間を経路ベースで再走査し、末尾が挿入済み選び直しの処理済み
// 区間（桜編 a66・a85・a148・a14、美咲編 b218・b79・b173、凛編
// c33・c175・c185・c105、優奈編 d71・d182・d143・d87・d03 等）を
// 除いて現行テキストで確認した40ノードのセレナ編 e77 区間を対象にした。
// 区間直前の e76 は秘密の共有と試すことの軸、区間直後の e91 以降は
// ベンチでの回想と遺言・一年の試験期間の軸であるのに対し、ここでは
// 「資格こそが、本当の鍵」の受け取り方——合格の許可にするのか、
// 開けない今日を不合格にするのか——という軸が別であることを確認した
// （新規フレーズ「開けない今日」「合格の許可」「開ける日は」は
// セレナ編に未使用であることを機械確認）。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// フラグ付き状態探索で、変更前に e713 到達状態と e91 到達状態が
// 同集合であること、変更後に新規場面到達状態が e713 と同集合で
// e91 到達状態が不変であること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'serena');
if (!g) throw new Error('serena not found');

const LINES = [
  ['', '「資格こそが、本当の鍵」——鍵があるのに開かない扉を前に、俺は資格を取れば開けてよい許可のように聞いていた。だが資格を試験の合格にすれば、開けない今日は不合格になり、セレナの「いつか」は俺が急ぐ理由になる。どちらでもない聞き方が要る。俺は、バラの前で言った。'],
  ['悠太', '資格は、'],
  ['悠太', '合格じゃ'],
  ['悠太', 'ないんですね'],
  ['セレナ', 'あら'],
  ['セレナ', '分かりますの'],
  ['悠太', '開けない今日も'],
  ['悠太', '不合格じゃ'],
  ['悠太', 'ないんですね'],
  ['セレナ', 'ええ。開ける日は'],
  ['セレナ', 'まだ内緒ですわ'],
  ['悠太', 'はい。その日まで'],
  ['悠太', '待ちます'],
];
const START = 3192;

const anchor = g.scenes.find(x => x.id === 'e713');
if (!anchor || anchor.name !== 'セレナ' || anchor.text !== '本当の鍵。' || anchor.jump !== 'e91') {
  throw new Error(`e713 mismatch: ${JSON.stringify(anchor)}`);
}
const checks = [
  ['e81', '試験中ですわ'],
  ['e90', '鍵はありますわ'],
  ['e91', '温室の脇に古いベンチ'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
for (const n of g.scenes) {
  const m = n.id.match(/^e(\d+)$/);
  if (m && +m[1] >= START) throw new Error(`unexpected id >= e${START}: ${n.id}`);
}
for (const ph of ['開けない今日', '合格の許可', '開ける日は']) {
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
  const hits = { ['e' + START]: new Set(), e713: new Set(), e91: new Set() };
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
if (before.hits.e713.size === 0 || !sameSet(before.hits.e713, before.hits.e91)) {
  throw new Error(`e713/e91 states before mismatch: ${[...before.hits.e713]} vs ${[...before.hits.e91]}`);
}

anchor.jump = 'e' + START;
LINES.forEach(([name, text, face], i) => {
  const id = 'e' + (START + i);
  if (name && [...text].length > 9) throw new Error(`dialogue too long: ${id} ${text}`);
  const jump = 'e' + (START + i + 1);
  g.scenes.push({ id, name, text, jump, ...(face ? { face, char: true } : {}) });
});
const CLOSE = 'e' + (START + LINES.length);
g.scenes.push({ id: CLOSE, name: '', text: '資格を合格の許可にも、開けない今日を不合格にもせず、開ける日はまだ内緒のまま待つことにした言い直しだった。セレナは、バラに触れて笑った。', jump: 'e91' });
const after = explore();
if (!sameSet(after.hits['e' + START], before.hits.e713)) {
  throw new Error(`e${START} states mismatch: ${[...after.hits['e' + START]]}`);
}
if (!sameSet(after.hits.e91, before.hits.e91)) {
  throw new Error(`e91 merge mismatch: ${[...after.hits.e91]}`);
}
const ends = [...after.endsReached].sort();
if (ends.join(',') !== 'e455,e560') {
  throw new Error(`ends mismatch: ${ends}`);
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log(`OK: inserted e${START}-${CLOSE} (${LINES.length + 1} nodes), e713->e${START}, merge e91; states=${before.hits.e713.size}; ends=${ends.join(',')}`);
