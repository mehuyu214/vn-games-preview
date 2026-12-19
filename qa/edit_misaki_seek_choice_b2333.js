// W2 質的改善：美咲編 seek 選択肢 b155（店長に相沢の連絡先を聞く
// seek=1／店長を信じて雨を待つ seek=0）の直前（設定地の文 b1825
// 「急ぐな、と言われた。けれど、聞くことと急ぐことは、同じでは
// ないはずだった。答えは、二つある気がした。」の直後）に、
// 店長に聞けば五年は終わると言いたい気持ちと「雨を待てばいい」と
// 言って待つ姿から目を逸らす逃げへのすれ違いと、彼女の選んだ
// 待つことを俺の段取りで終わらせるものにも待つ姿から目を逸らす
// ものにもしない選び直し b2333-b2364 の挿入
// 診断（2026-12-19 23:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）
// と W2（質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を
// 選んだ。前ランで全5作品の判定ゲート直前に対応が揃ったため、
// 次回候補の手順どおり全作品の分岐・選択肢ノードから選び直しの
// 地の文「ための手だった」までの距離を全件計測した。分岐ノードは
// 全作品とも直前（距離1〜3）に選び直しがあり、残る距離の離れた
// 場面は選択肢5件（桜 a115、美咲 b155、凛 c91、優奈 d203、
// セレナ e226）で、いずれも直前は設定地の文のみだった。そのうち
// 美咲編 b155 は seek フラグの唯一の設定箇所であり、直前の場面で
// 美咲自身が「待つのは、私が選んだの。五年も、ずっと」（b1820）
// と言い、悠太が「連絡先、聞けば早いのに」（b1802）と口にして
// 「急がないで、考えます」（b1824）と答えた直後であることを現行
// テキストで確認して対象にした。既存の選び直しとの切り分け：
// b1854 が美咲さんを一人にしない軸、b1883 が美咲さんの沈黙を守る
// 軸、b1914 が仕事の影に隠れず彼女の隣に立つ軸、seek 回収直前の
// b2293 が相沢のありがとうを五年の答えにしない軸であるのに対し、
// ここでは彼女自身の「待つのは、私が選んだの」という言葉を、
// 店長に聞いて五年を終わらせる俺の段取りにも、雨を待つと言って
// 待つ姿から目を逸らすものにもしないという、彼女の選んだ待つ
// ことの帰属の軸が別である（「彼女の選んだ待つこと」「段取りで
// 終わらせる」「待つ姿から目を逸らす」は美咲編に未使用）。
// 現在場面では b1825 の設定地の文から b155 の選択肢へ直行し、
// seek=1 は b156 店長「連絡先は、知らないよ」、seek=0 は b158
// 美咲「待ちます。五年間、そうしてきたんです」へ進んでいた。
// だが現在場面で「待つのは、私が選んだの」は彼女が自分の言葉で
// 言った待つことの帰属であり、店長に聞けば五年は終わると言って
// 彼女の選んだ待つことを俺の段取りで終わらせるものにせず、
// 「雨を待てばいい」と言って待つ姿から目を逸らすものにもせず、
// 彼女が自分の言葉で待つことを選べるよう彼女の選んだ待つことを
// 俺の段取りで終わらせるものにも待つ姿から目を逸らすものにも
// しないための手だったと選び直した場面を経ていないため、
// 「連絡先、聞けば早いのに」と言った悠太が連絡先を聞く／雨を待つ
// どちらを選んでも、彼女の選んだ待つことへの向き合い方の接続が
// 弱かった。対応：b1825 の直後・b155 の直前に同じ店内の続きと
// して挿入した。悠太は「聞きたいです。でも、五年を終わらせたい
// だけかもしれません」と終わらせたい気持ちを口にするが、美咲は
// 「私の待つことを見ないで」と小さく衝突する。悠太は「雨を待つ
// のは楽なんです。待つ姿から目を逸らせます」と逃げの正体を認め、
// 美咲は「目を逸らすのは一人で待つみたいで」と本音を口にする。
// 悠太は「聞くなら、段取りにせず彼女の言葉で聞きます。待つ
// なら、目を逸らさず隣で待ちます」と向き合い方を選び直し、美咲は
// 「段取りか、目を逸らすか。どちらも、私の待つことね」と受けて
// 「……決めて、悠太くん」と促し、地の文「連絡先を聞くことも、
// 雨を待つことも、彼女の選んだ待つことを俺の段取りで終わらせる
// ものにも、待つ姿から目を逸らすものにもしないための手だった。
// 店長の言葉が落ちた店内で、答えが待っていた」で b155 へ接続
// した。seek=1 で店長が「知らないよ」と答える場面も、seek=0 で
// 彼女が「待ちます」と言う場面も、彼女の選んだ待つことを段取り
// にも目を逸らすものにもしない者同士の続きとして地続きになった。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で挿入点 b1825 への到達
// 状態で s1／s2 の全組合せが到達可能であることを検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'misaki');
if (!g) throw new Error('misaki not found');

const SCENE = [
  ['b2333', '', '「連絡先、聞けば早いのに」「待つのは、私が選んだの。五年も、ずっと」——店長はまだそこにいた。聞けば、五年は終わる気がした。だがそれは、彼女の選んだ待つことを俺の段取りで終わらせることになる。雨を待てば、待つ姿から目を逸らすことになる。どちらも、彼女の言葉を彼女の言葉で聞く手ではなかった。', 'b2334'],
  ['b2334', '悠太', '聞きたい、です', 'b2335'],
  ['b2335', '悠太', 'でも、五年を', 'b2336'],
  ['b2336', '悠太', '終わらせたい', 'b2337'],
  ['b2337', '悠太', 'だけかも', 'b2338'],
  ['b2338', '悠太', 'しれません', 'b2339'],
  ['b2339', '美咲', '終わらせる、で', 'b2340'],
  ['b2340', '美咲', '私の待つことを', 'b2341'],
  ['b2341', '美咲', '見ないで', 'b2342'],
  ['b2342', '悠太', '雨を待つ、は', 'b2343'],
  ['b2343', '悠太', '楽なんです', 'b2344'],
  ['b2344', '悠太', '待つ姿から', 'b2345'],
  ['b2345', '悠太', '目を逸らせる', 'b2346'],
  ['b2346', '美咲', '目を逸らす、は', 'b2347'],
  ['b2347', '美咲', '一人で待つ', 'b2348'],
  ['b2348', '美咲', 'みたいで', 'b2349'],
  ['b2349', '悠太', '聞くなら、', 'b2350'],
  ['b2350', '悠太', '段取りにせず', 'b2351'],
  ['b2351', '悠太', '彼女の言葉で', 'b2352'],
  ['b2352', '悠太', '聞きます', 'b2353'],
  ['b2353', '悠太', '待つなら、', 'b2354'],
  ['b2354', '悠太', '目を逸らさず', 'b2355'],
  ['b2355', '悠太', '隣で待ちます', 'b2356'],
  ['b2356', '美咲', '段取りか、', 'b2357'],
  ['b2357', '美咲', '目を逸らすか', 'b2358'],
  ['b2358', '美咲', 'どちらも、', 'b2359'],
  ['b2359', '美咲', '私の待つことね', 'b2360'],
  ['b2360', '美咲', '逃げじゃない', 'b2361'],
  ['b2361', '美咲', 'んだね', 'b2362'],
  ['b2362', '美咲', '……決めて', 'b2363'],
  ['b2363', '美咲', '悠太くん', 'b2364'],
];

// seek 選択肢：b155（seek=1 で b156、seek=0 で b158）
const choiceNode = g.scenes.find(x => x.id === 'b155');
const expectedChoice = [
  { text: '店長に、相沢の連絡先を聞く', jump: 'b156', set: { seek: 1 } },
  { text: '店長を信じて、雨を待つ', jump: 'b158', set: { seek: 0 } },
];
if (!choiceNode || JSON.stringify(choiceNode.choice) !== JSON.stringify(expectedChoice)) {
  throw new Error(`b155 choice mismatch: ${JSON.stringify(choiceNode && choiceNode.choice)}`);
}
// seek 回収ゲート：b1575 seek 1以上で b1576、他は b1582
const rg = g.scenes.find(x => x.id === 'b1575');
if (!rg || JSON.stringify(rg.branch) !== JSON.stringify({ flag: 'seek', min: 1, then: 'b1576', else: 'b1582' })) {
  throw new Error(`b1575 branch mismatch: ${JSON.stringify(rg && rg.branch)}`);
}
const setup = g.scenes.find(x => x.id === 'b1825');
if (!setup || setup.name !== '' || setup.text !== '急ぐな、と言われた。けれど、聞くことと急ぐことは、同じではないはずだった。答えは、二つある気がした。' || setup.jump !== 'b155') {
  throw new Error(`b1825 mismatch: ${JSON.stringify(setup)}`);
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
if (predsOf('b155').join(',') !== 'b1825') {
  throw new Error(`b155 predecessors mismatch: ${JSON.stringify(predsOf('b155'))}`);
}
// 新規ID帯：b2332 が美咲編末尾、b2333 以降は未使用
const last = g.scenes.find(x => x.id === 'b2332');
if (!last) throw new Error('b2332 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^b(\d+)$/);
  if (m && +m[1] >= 2333) throw new Error(`unexpected id >= b2333: ${n.id}`);
}
// 前提：直前場面の台詞、既存の選び直し軸、選択後の入口
const checks = [
  ['b1802', '連絡先、'],
  ['b1813', '私が決める'],
  ['b1815', '待つ姿を、'],
  ['b1820', '私が選んだの'],
  ['b1821', '五年も、ずっと'],
  ['b1824', '考えます'],
  ['b1854', '美咲さんを一人にしないための手だった'],
  ['b1883', '美咲さんの沈黙を守るための手だった'],
  ['b1914', '仕事の影に隠れず彼女の隣に立つための手だった'],
  ['b2293', '相沢のありがとうを五年の答えにしないための手だった'],
  ['b156', '連絡先は、'],
  ['b158', '待ちます。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：s1／s2／seek の設定箇所は選択肢 b35／b108／b155 のみ（各2件）
for (const [flag, nodeId] of [['s1', 'b35'], ['s2', 'b108'], ['seek', 'b155']]) {
  let cnt = 0;
  const nodes = new Set();
  for (const n of g.scenes) {
    if (n.set && (flag in n.set)) throw new Error(`unexpected node setter: ${n.id}`);
    if (!n.choice) continue;
    for (const c of n.choice) {
      if (c.set && flag in c.set) { cnt++; nodes.add(n.id); }
    }
  }
  if (cnt !== 2 || [...nodes].join(',') !== nodeId) {
    throw new Error(`${flag} setters mismatch: count=${cnt} nodes=${[...nodes]}`);
  }
}
// 前提：現行テキストに新規フレーズは 0 件（「どちらも、」「……決めて」
// 「悠太くん」「逃げじゃない」「んだね」「楽なんです」「聞きます」
// 「隣で待ちます」「待つ姿」「雨を待つことも」は既存選び直し・直前場面に
// ある汎用断片のため対象外）
for (const ph of ['五年は終わる気がした', '彼女の選んだ待つこと', '段取りで終わらせる', '待つ姿から目を逸らす', '彼女の言葉を彼女の言葉で聞く', '聞く手ではなかった', '聞きたい、です', '五年を終わらせたい', '私の待つことを', '終わらせる、で', '雨を待つ、は', '目を逸らせる', '段取りにせず', '彼女の言葉で聞きます', '目を逸らさず', '段取りか、', '目を逸らすか', '私の待つことね', '連絡先を聞くことも、雨を待つことも、彼女の選んだ待つことを', '終わらせるものにも', '目を逸らすものにもしないための手だった', '店長の言葉が落ちた店内で']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 b1825 への到達
// 状態で s1／s2 の全組合せが到達可能であること
const byId = {};
g.scenes.forEach((n, i) => { byId[n.id] = { n, i }; });
function nxts(n, flags) {
  if (n.end) return [];
  if (n.choice) return n.choice.map(c => [c.jump, { ...flags, ...(c.set || {}) }]);
  if (n.branch) return [[(flags[n.branch.flag] || 0) >= n.branch.min ? n.branch.then : n.branch.else, flags]];
  if (n.jump) return [[n.jump, flags]];
  const i = byId[n.id].i;
  return g.scenes[i + 1] ? [[g.scenes[i + 1].id, flags]] : [];
}
const seen = new Set();
const q = [[g.scenes[0].id, {}]];
let hits = 0;
const combos = new Set();
const endsReached = new Set();
while (q.length) {
  const [id, f] = q.shift();
  const key = id + '|' + JSON.stringify(f);
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'b1825') {
    hits++;
    combos.add(`s1=${f.s1 || 0},s2=${f.s2 || 0}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  if (entry.n.end) endsReached.add(id);
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
}
if (!hits) throw new Error('anchor b1825 unreachable');
if (combos.size !== 4) throw new Error(`s1/s2 combos mismatch: ${[...combos]}`);
if ([...endsReached].sort().join(',') !== 'b260,b293') throw new Error(`ends mismatch: ${[...endsReached]}`);
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'b1825').jump = 'b2333';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'b2364', name: '', text: '連絡先を聞くことも、雨を待つことも、彼女の選んだ待つことを俺の段取りで終わらせるものにも、待つ姿から目を逸らすものにもしないための手だった。店長の言葉が落ちた店内で、答えが待っていた。', jump: 'b155' });

fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n');
console.log(`inserted b2333-b2364 (${SCENE.length + 1} nodes), anchor hits=${hits}, combos=${[...combos].sort().join(' ')}`);
