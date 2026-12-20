// W2 質的改善：凛編 選択肢 c126「肩を貸して、仮眠させる」
// （close=1）経路の仮眠場面の欠落解消。凛「30分だけ。誤差なく
// 起こしてね」c649 の直後に、もう少し寝かせれば頼られている間は
// 平気だと思える気持ちと、私の30分を延ばさないでという小さな衝突と、
// 30分を頼られ続ける安心にも頼られる重さから逃げる早起こしにも
// しない選び直し c2436-c2471 を挿入し、コーヒー場面 c131 へ接続する
// 診断（2026-12-20 09:46 ラン、現行テキスト照合）：残る未完了は
// A3b（Android SDK待ち。本ランでも adb／java／ANDROID_HOME なし）
// と W2（質的改善の継続）のみ。U 項目はすべて完了済みのため W2 を
// 選んだ。前ランの次回候補（凛編 c126／c160 の分岐照合）のうち
// c126 を照合した。選択肢 c126 で「肩を貸して、仮眠させる」
// （close=1）を選ぶと、悠太「30分だけ仮眠を。肩、貸しますから、
// 凛さん、遠慮なくどうぞ」（c127-c990）、凛「学部生の肩で寝る
// 大学院生……噂になったら、どうするのよ、私たち」（c128-c1082）、
// 悠太「噂の心配は、起きてから二人でしましょう。今は寝て
// ください」（c129-c491）、凛「……じゃあ30分だけ。誤差なく
// 起こしてね、悠太、頼んだわよ」（c130-c649）の直後に、
// もう一方の選択肢と共通のコーヒー場面 c131「コーヒーです、
// 熱いやつ」へ直行し、約束した30分の仮眠そのものも、
// 「誤差なく起こしてね」の起こす場面も描かれていなかった。
// 回収 c1279-c1281「三十分、眠れた。人に頼れたのは初めてだった」
// は仮眠が実際に起きたことを前提とするため、現在場面の欠落で
// 根拠が薄かった。既存の選び直しとの切り分け：選択直前の c1631 が
// 「肩を貸すことも、コーヒーを淹れることも、彼女に一人で
// 耐えさせず、弱さの隣に立つための手だった」という肩／コーヒーの
// 提示の軸であるのに対し、ここでは肩を貸した後の30分そのもの
// ——頼られ続ける安心のために延ばすことでも、頼られる重さから
// 逃げるために早めることでもなく、彼女の30分が約束どおりである
// よう誤差なく起こすこと——という30分の帰属の軸が別であることを
// 現行テキストで確認して対象にした（「もう少し寝かせたい」
// 「頼られてる間は」「平気だって思える」「私の30分を、」
// 「延ばさないで」「早く起こせば、」「肩も楽で、」「数値も
// 見られます」「頼られる重さが」「重さが怖くて」「重いのは、」
// 「肩だけじゃ」「頼った私も、」「30分ちょうど、」「延ばしも、」
// 「早めも、」「延ばすか、」「早めるか。」「私の30分ね」
// 「約束どおりが、」「一番休めるの」「30分です」「誤差、なしね」
// 「肩から頭を上げ」「頼られ続ける安心」「彼女の30分が約束
// どおり」「延ばすものにも早めるものにもしないための手だった」
// は凛編に未使用）。対応：c649 の jump を c131 から新規場面へ
// 付け替え、close=1 経路だけに仮眠場面を挿入した（close=0 経路は
// 選択肢から c131 へ直接進む従来どおり）。新規場面では凛の頭が
// 肩に寄り寝息が均一になる中、悠太が「（もう少し寝かせたい。
// 頼られてる間は、平気だって思えるから）」と延ばしたい気持ちを
// 口にするが、凛は半分目覚めて「私の30分を、延ばさないで」と
// 小さく衝突する。悠太は「早く起こせば、肩も楽で、数値も
// 見られます。頼られる重さが怖くて」と逃げの正体を認め、凛は
// 「重いのは、肩だけじゃないの。頼った私も、同じよ」と本音を
// 口にする。悠太は「30分ちょうど、起こします。延ばしも、早めも、
// しません」と向き合い方を選び直し、凛は「延ばすか、早めるか。
// どちらも、私の30分ね。約束どおりが、一番休めるの」と受ける。
// 凛が再び目を閉じ、針が約束の位置に重なって悠太が「凛さん、
// 30分です」と起こし、凛「……誤差、なしね」を経て、地の文
// 「もう少し寝かせることも、早く起こして数値を見ることも、彼女が
// 自分の言葉で『誤差なく起こしてね』と言える30分を頼られ続ける
// 安心にせず、『早く起こせば楽だ』と頼られる重さから逃げるもの
// にもせず、彼女の30分が約束どおりであるよう、30分を延ばすもの
// にも早めるものにもしないための手だった。凛さんは肩から頭を
// 上げ、俺はコーヒーを淹れた」で c131 へ接続した。c132「助かるわ」
// も c134「窓の外は、もうすぐ夜明けの色だった」も、30分を延ばす
// ものにも早めるものにもしない者同士の続きとして地続きになった。
// 選択肢・フラグ・既存セーブ互換は不変、台詞は9字以内、
// ノードID不変、全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で、変更前に挿入点 c649 へ
// 到達する状態が close=1 のみであること、変更後に c131 へ両経路が
// 到達すること・両ED到達を検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const SCENE = [
  ['c2436', '', '凛さんの頭が、俺の肩にそっと寄った。寝息が均一になるまで、俺は時計を見ていた。もう少し寝かせれば、頼られている間は彼女は平気だと思える。早く起こせば、肩は楽になり、数値も見られる。どちらも、彼女の30分ではなかった。', 'c2437'],
  ['c2437', '悠太', '（もう少し', 'c2438'],
  ['c2438', '悠太', '寝かせたい。', 'c2439'],
  ['c2439', '悠太', '頼られてる間は、', 'c2440'],
  ['c2440', '悠太', '平気だって', 'c2441'],
  ['c2441', '悠太', '思えるから）', 'c2442'],
  ['c2442', '凛', '私の30分を、', 'c2443', { face: 'sleepy', char: true }],
  ['c2443', '凛', '延ばさないで', 'c2444', { face: 'sleepy', char: true }],
  ['c2444', '悠太', '早く起こせば、', 'c2445'],
  ['c2445', '悠太', '肩も楽で、', 'c2446'],
  ['c2446', '悠太', '数値も', 'c2447'],
  ['c2447', '悠太', '見られます。', 'c2448'],
  ['c2448', '悠太', '頼られる', 'c2449'],
  ['c2449', '悠太', '重さが怖くて', 'c2450'],
  ['c2450', '凛', '重いのは、', 'c2451', { face: 'sleepy', char: true }],
  ['c2451', '凛', '肩だけじゃ', 'c2452', { face: 'sleepy', char: true }],
  ['c2452', '凛', 'ないの。', 'c2453', { face: 'sleepy', char: true }],
  ['c2453', '凛', '頼った私も、', 'c2454', { face: 'sleepy', char: true }],
  ['c2454', '凛', '同じよ', 'c2455', { face: 'sleepy', char: true }],
  ['c2455', '悠太', '30分ちょうど、', 'c2456'],
  ['c2456', '悠太', '起こします。', 'c2457'],
  ['c2457', '悠太', '延ばしも、', 'c2458'],
  ['c2458', '悠太', '早めも、', 'c2459'],
  ['c2459', '悠太', 'しません', 'c2460'],
  ['c2460', '凛', '延ばすか、', 'c2461', { face: 'sleepy', char: true }],
  ['c2461', '凛', '早めるか。', 'c2462', { face: 'sleepy', char: true }],
  ['c2462', '凛', 'どちらも、', 'c2463', { face: 'sleepy', char: true }],
  ['c2463', '凛', '私の30分ね。', 'c2464', { face: 'sleepy', char: true }],
  ['c2464', '凛', '約束どおりが、', 'c2465', { face: 'sleepy', char: true }],
  ['c2465', '凛', '一番休めるの', 'c2466', { face: 'sleepy', char: true }],
  ['c2466', '', '凛さんは、もう一度目を閉じた。残りの分を、俺は数えた。延ばすことも、早めることもなく、針が約束の位置に重なった。', 'c2467'],
  ['c2467', '悠太', '凛さん、', 'c2468'],
  ['c2468', '悠太', '30分です', 'c2469'],
  ['c2469', '凛', '……誤差、', 'c2470', { face: 'sleepy', char: true }],
  ['c2470', '凛', 'なしね', 'c2471', { face: 'sleepy', char: true }],
];

// 前提：選択肢 c126 の分岐と set
const choiceNode = g.scenes.find(x => x.id === 'c126');
const expectedChoice = [
  { text: '肩を貸して、仮眠させる', jump: 'c127', set: { close: 1 } },
  { text: '熱いコーヒーを淹れて起こす', jump: 'c131', set: { close: 0 } },
];
if (!choiceNode || JSON.stringify(choiceNode.choice) !== JSON.stringify(expectedChoice)) {
  throw new Error(`c126 choice mismatch: ${JSON.stringify(choiceNode && choiceNode.choice)}`);
}
const anchor = g.scenes.find(x => x.id === 'c649');
if (!anchor || anchor.name !== '凛' || anchor.text !== '悠太、頼んだわよ。' || anchor.jump !== 'c131') {
  throw new Error(`c649 mismatch: ${JSON.stringify(anchor)}`);
}
const coffee = g.scenes.find(x => x.id === 'c131');
if (!coffee || coffee.name !== '悠太' || coffee.text !== 'コーヒーです、') {
  throw new Error(`c131 mismatch: ${JSON.stringify(coffee)}`);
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
if (predsOf('c131').join(',') !== 'c126,c649') {
  throw new Error(`c131 predecessors mismatch: ${JSON.stringify(predsOf('c131'))}`);
}
if (predsOf('c649').join(',') !== 'c1162') {
  throw new Error(`c649 predecessors mismatch: ${JSON.stringify(predsOf('c649'))}`);
}
// 新規ID帯：c2435 が凛編末尾、c2436 以降は未使用
if (!g.scenes.find(x => x.id === 'c2435')) throw new Error('c2435 missing');
for (const n of g.scenes) {
  const m = n.id.match(/^c(\d+)$/);
  if (m && +m[1] >= 2436) throw new Error(`unexpected id >= c2436: ${n.id}`);
}
// 前提：仮眠の約束、回収、既存の選び直し軸、合流先の地の文
const checks = [
  ['c127', '30分だけ仮眠を。'],
  ['c128', '学部生の肩で寝る'],
  ['c450', '誤差なく'],
  ['c1162', '起こしてね、'],
  ['c132', '助かるわ。'],
  ['c134', 'もうすぐ夜明けの色だった'],
  ['c1279', '三十分、眠れた'],
  ['c1280', '人に頼れたのは'],
  ['c1631', '弱さの隣に立つための手だった'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：現行テキストに新規フレーズは 0 件（「誤差なく起こしてね」
// は c450-c1162 の彼女の言葉として地の文に引用するため対象外）
for (const ph of ['もう少し寝かせたい', '頼られてる間は', '平気だって思える', '私の30分を、', '延ばさないで', '早く起こせば、', '肩も楽で、', '数値も見られます', '頼られる重さが', '重さが怖くて', '重いのは、', '肩だけじゃ', '頼った私も、', '30分ちょうど、', '延ばしも、', '早めも、', '延ばすか、', '早めるか。', '私の30分ね', '約束どおりが、', '一番休めるの', '30分です', '誤差、なしね', '肩から頭を上げ', '頼られ続ける安心', '彼女の30分が約束どおり', '延ばすものにも早めるものにもしないための手だった', '寝息が均一になるまで', '針が約束の位置に重なった']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）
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
  const hits = { c649: new Set(), c131: new Set() };
  const endsReached = new Set();
  while (q.length) {
    const [id, f] = q.shift();
    const key = id + '|' + JSON.stringify(f);
    if (seen.has(key)) continue;
    seen.add(key);
    if (hits[id]) hits[id].add(`record=${f.record || 0},close=${f.close || 0}`);
    const entry = byId[id];
    if (!entry) continue;
    if (entry.n.end) endsReached.add(id);
    for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf]);
  }
  return { hits, endsReached };
}
const before = explore();
if (!before.hits.c649.size) throw new Error('anchor c649 unreachable');
for (const c of before.hits.c649) {
  if (!c.endsWith('close=1')) throw new Error(`non-close combo reached anchor: ${c}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'c649').jump = 'c2436';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
g.scenes.push({ id: 'c2471', name: '', text: 'もう少し寝かせることも、早く起こして数値を見ることも、彼女が自分の言葉で「誤差なく起こしてね」と言える30分を頼られ続ける安心にせず、「早く起こせば楽だ」と頼られる重さから逃げるものにもせず、彼女の30分が約束どおりであるよう、30分を延ばすものにも早めるものにもしないための手だった。凛さんは肩から頭を上げ、俺はコーヒーを淹れた。', jump: 'c131' });

// 変更後の検証：c131 は両経路、両ED到達
const after = explore();
const c131closes = new Set([...after.hits.c131].map(c => c.split(',')[1]));
if (!c131closes.has('close=0') || !c131closes.has('close=1')) {
  throw new Error(`c131 merge mismatch: ${[...after.hits.c131]}`);
}
for (const c of after.hits.c649) {
  if (!c.endsWith('close=1')) throw new Error(`non-close combo reached anchor after edit: ${c}`);
}
if ([...after.endsReached].sort().join(',') !== 'c1172,c291') {
  throw new Error(`ends mismatch: ${[...after.endsReached]}`);
}
if (predsOf('c131').join(',') !== 'c126,c2471') {
  throw new Error(`c131 predecessors after edit mismatch: ${JSON.stringify(predsOf('c131'))}`);
}

fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n');
console.log(`inserted c2436-c2471 (${SCENE.length + 1} nodes), anchor combos=${[...before.hits.c649].join(' ')}, c131 combos=${[...after.hits.c131].join(' ')}`);
