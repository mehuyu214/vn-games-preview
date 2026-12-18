// W2 質的改善：凛編 GOOD後半 close回収直前（c1222 悠太
// 「分担です、二人の。」→close回収 c1440 の直前）に、
// 「分担」という言葉で頼る重さ・甘えだと思われる怖さを
// 消して楽にしたい気持ちと、「半分ください」と言えば
// 受け取る側も楽になる逃げへのすれ違いと、分担する／
// 頼るの選び直し c1974-c2010 を挿入する
// 診断（2026-12-18 12:46 ラン、現行テキスト照合）：残る
// 未完了は A3b（Android SDK待ち）と W2（質的改善の継続）のみ。
// U 項目はすべて完了済みのため W2 を選んだ。前ラン候補のうち
// 凛編 c1440（close-GOOD後半）を対象にした。GOOD後半、
// 数週間後の深夜の研究室で後輩の照合表を一人で引き受けていた
// 凛に悠太が「共犯、ですよね」（c1215）「隣にいてって、
// 約束しましたよね」（c1218-c1219）と重ね、凛は join 回収
// c1468-c1474「あの夜、手伝うと言ってくれた。一人じゃ、
// なかった。あの夜から、二人なの」と受けた上で「頼るのは、
// 甘えよ」（c1220）と口にする。悠太は「甘えじゃないです。
// 分担です、二人の。」（c1221-c1222）と即座に言い換えるのみで、
// そのまま close 回収 c1440 へ直行していた。回収は型により
// 「あの夜、肩を貸してくれた。三十分、眠れたの。人に頼れたのは
// 初めてだった。今も、頼っていいのね」（c1441-c1448、close=1）／
// 「あの夜、熱いコーヒーを淹れてくれた。起きていられた。
// 支えられていたの。今は、分担できるの」（c1449-c1456、close=0）
// であり、二型とも c1223「……悠太は、本当にしつこい」→
// c1225「半分、ください」→c1226「じゃあ、右半分」へ合流する。
// だが現在場面で悠太は「頼るのは、甘えよ」という彼女の怖さを
// 「分担」という言葉で即座に消したのみであり、分担と言い換えれば
// 頼る重さが消えて楽になることと、頼っていいと思えることは
// 同じではないと選び直した場面を経ていないため、「今も、頼って
// いいのね」「今は、分担できるの」という彼女自身の言葉の帰属が
// 薄かった。直前の join 回収（c1468、二人であることの軸）、
// 選択直前の選び直し（c1606-c1631、弱さを見せさせる肩と弱さを見せずに
// 済むコーヒーのどちらもそのままでは支えではない軸）、前ランの
// close 回収直前（c1937-c1973、支えを手柄・成果にしない軸）とは
// 別に、ここでは頼る重さを「分担」の言葉で消さないことと、
// 「半分ください」の申し出で受け取る側も楽にならない姿勢そのものを
// 軸にした。
// 対応：c1222 の直後・close 回収 c1440 の直前に同じ研究室の
// 続きとして挿入した。悠太は「分担と言えば、楽になります。
// でも、それは頼る重さを消したいだけかもしれません」と
// 言葉で消したい気持ちを口にするが、凛は「分担って言われても、
// 頼るのは怖いのよ」と小さく衝突する。悠太は「半分くださいと
// 言えば、俺も楽です」と逃げの正体を認め、凛は「甘えだと
// 思われるのが、怖いの。分担の言葉で消えないの」と本音を
// 口にする。悠太は「分担するなら、頼る重さを消さずに分担します。
// 頼るなら、甘えと言われても隣にいます」と向き合い方を
// 選び直し、凛は「重さを、消さないのね。……じゃあ、頼っても
// いいの？」と受けて、地の文「頼る重さを、分担という言葉で
// 消さず、甘えだと思われる怖さも、半分くださいという申し出で
// 楽にせず、彼女が自分の言葉で『今も、頼っていいのね』
// 『今は、分担できるの』と言えるよう、頼る重さを消さないための
// 手だった。凛は照合表から顔を上げた」で close 回収 c1440 へ
// 接続した。二つの回収型が言葉で消したい気持ちと申し出で
// 楽になる逃げを引っ込めた後の彼女自身の言葉として読めるように
// なり、合流後の「半分、ください」「じゃあ、右半分」も重さを
// 消す言い換えではなく重さごと受け取る者同士の具体的な分け方として
// 地続きになった。
// 判定条件・既存セーブ互換は不変、台詞は9字以内、ノードID不変、
// 全員成人・合意あり維持。
// edit スクリプトのフラグ付き状態探索で挿入点 c1222 への全到達
// 状態が GOOD 判定ゲート c230 通過後・NORMAL c270 未通過のみで
// あり、close が 0／1 の両型とも到達可能であることを検証する。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const SCENE = [
  ['c1974', '', '「分担です、二人の」と俺は言った。だがその言葉が、「頼るのは、甘えよ」と言った彼女の怖さを、消してしまう気がした。頼る重さを分担と言い換えれば、彼女は楽になる。だが楽になることと、頼っていいと思えることは、同じではなかった。', 'c1975'],
  ['c1975', '悠太', '分担と言えば、', 'c1976'],
  ['c1976', '悠太', '楽になります', 'c1977'],
  ['c1977', '悠太', 'でも、それは', 'c1978'],
  ['c1978', '悠太', '頼る重さを', 'c1979'],
  ['c1979', '悠太', '消したいだけ', 'c1980'],
  ['c1980', '悠太', 'かもしれません', 'c1981'],
  ['c1981', '凛', '分担って', 'c1982'],
  ['c1982', '凛', '言われても、', 'c1983'],
  ['c1983', '凛', '頼るのは', 'c1984'],
  ['c1984', '凛', '怖いのよ', 'c1985'],
  ['c1985', '悠太', '半分くださいと', 'c1986'],
  ['c1986', '悠太', '言えば、俺も', 'c1987'],
  ['c1987', '悠太', '楽です', 'c1988'],
  ['c1988', '凛', '甘えだと', 'c1989'],
  ['c1989', '凛', '思われるのが、', 'c1990'],
  ['c1990', '凛', '怖いの', 'c1991'],
  ['c1991', '凛', '分担の言葉で', 'c1992'],
  ['c1992', '凛', '消えないの', 'c1993'],
  ['c1993', '悠太', '分担するなら、', 'c1994'],
  ['c1994', '悠太', '頼る重さを', 'c1995'],
  ['c1995', '悠太', '消さずに', 'c1996'],
  ['c1996', '悠太', '分担します', 'c1997'],
  ['c1997', '悠太', '頼るなら、', 'c1998'],
  ['c1998', '悠太', '甘えと', 'c1999'],
  ['c1999', '悠太', '言われても', 'c2000'],
  ['c2000', '悠太', '隣にいます', 'c2001'],
  ['c2001', '凛', '重さを、', 'c2002'],
  ['c2002', '凛', '消さないのね', 'c2003'],
  ['c2003', '凛', '……じゃあ、', 'c2004'],
  ['c2004', '凛', '頼っても', 'c2005'],
  ['c2005', '凛', 'いいの？', 'c2006'],
  ['c2006', '悠太', 'はい。頼って、', 'c2007'],
  ['c2007', '悠太', 'ください', 'c2008'],
  ['c2008', '悠太', '重さごと、', 'c2009'],
  ['c2009', '悠太', '受けます', 'c2010'],
  ['c2010', '凛', '……悠太。', 'c1440'],
];

// close 回収ゲート：c1440 close 1以上で c1441、他は c1449、二型とも c1223 へ合流
const cg = g.scenes.find(x => x.id === 'c1440');
if (!cg || JSON.stringify(cg.branch) !== JSON.stringify({ flag: 'close', min: 1, then: 'c1441', else: 'c1449' })) {
  throw new Error(`c1440 branch mismatch: ${JSON.stringify(cg && cg.branch)}`);
}
for (const tail of ['c1448', 'c1456']) {
  const n = g.scenes.find(x => x.id === tail);
  if (!n || n.jump !== 'c1223') throw new Error(`${tail} mismatch: ${JSON.stringify(n)}`);
}
// 判定ゲート：c228 stand 1以上で c229、他は c270（NORMAL）。c229 join 1以上で c230（GOOD）、他は c270
const gate1 = g.scenes.find(x => x.id === 'c228');
if (!gate1 || JSON.stringify(gate1.branch) !== JSON.stringify({ flag: 'stand', min: 1, then: 'c229', else: 'c270' })) {
  throw new Error(`c228 branch mismatch: ${JSON.stringify(gate1 && gate1.branch)}`);
}
const gate2 = g.scenes.find(x => x.id === 'c229');
if (!gate2 || JSON.stringify(gate2.branch) !== JSON.stringify({ flag: 'join', min: 1, then: 'c230', else: 'c270' })) {
  throw new Error(`c229 branch mismatch: ${JSON.stringify(gate2 && gate2.branch)}`);
}
// 挿入点：c1222（悠太「分担です、二人の。」→c1440）、c1440 の前任は c1222 のみ
const c1222 = g.scenes.find(x => x.id === 'c1222');
if (!c1222 || c1222.jump !== 'c1440' || c1222.choice || c1222.branch || c1222.end ||
    c1222.name !== '悠太' || c1222.text !== '分担です、二人の。') {
  throw new Error(`c1222 mismatch: ${JSON.stringify(c1222)}`);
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
if (predsOf('c1440').join(',') !== 'c1222') {
  throw new Error(`c1440 predecessors mismatch: ${JSON.stringify(predsOf('c1440'))}`);
}
// 前提：頼るのは甘えよと分担、join 回収、回収二型、合流後の半分、既存の選び直し軸
const checks = [
  ['c1215', '共犯、ですよね。'], ['c1219', '約束しましたよね。'],
  ['c1474', '二人なの。'], ['c1220', '頼るのは、甘えよ。'],
  ['c1221', '甘えじゃないです。'],
  ['c1441', 'あの夜、肩を'], ['c1446', '初めてだった。'], ['c1448', 'いいのね。'],
  ['c1449', 'あの夜、熱い'], ['c1454', 'いたの。'], ['c1456', 'できるの。'],
  ['c1225', '半分、ください。'], ['c1226', 'じゃあ、右半分。'],
  ['c1606', 'どちらも、そのままでは支えではなかった'],
  ['c1937', '手柄にしてしまう気がした'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：close の設定箇所は c126 のみで肩=1／コーヒー=0
const c126 = g.scenes.find(x => x.id === 'c126');
if (!c126 || !c126.choice || c126.choice[0].set.close !== 1 || c126.choice[1].set.close !== 0) {
  throw new Error(`c126 set mismatch: ${JSON.stringify(c126 && c126.choice)}`);
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (c.set && 'close' in c.set && n.id !== 'c126') throw new Error(`unexpected close setter: ${n.id}`);
  }
}
// 前提：現行テキストに新規フレーズは 0 件（「隣にいます」は
// 無関係ノードにある汎用断片のため対象外）
for (const ph of ['分担と言えば、', '楽になります', '頼る重さを', '消したいだけ', '分担って', '怖いのよ', '半分くださいと', '言えば、俺も', '甘えだと', '思われるのが、', '分担の言葉で', '消えないの', '分担するなら、', '消さずに', '分担します', '頼るなら、', '重さを、', '消さないのね', '頼っても', 'はい。頼って、', '重さごと、', '彼女の怖さを、消してしまう気がした', '頼っていいと思えることは、同じではなかった', '頼る重さを消さないための手だった', '凛は照合表から顔を上げた']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 c1222 への全到達
// 状態が GOOD 判定ゲート c230 通過後・NORMAL c270 未通過のみであり、
// close が 0／1 の両型とも到達可能であること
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
const q = [[g.scenes[0].id, {}, false, false]];
const hits = { c1222: 0 };
const closeSeen = new Set();
while (q.length) {
  const [id, f, goodPassed, normalPassed] = q.shift();
  const gp = goodPassed || id === 'c230';
  const np = normalPassed || id === 'c270';
  const key = id + '|' + JSON.stringify(f) + '|' + gp + '|' + np;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'c1222') {
    hits.c1222++;
    closeSeen.add(String(f.close || 0));
    if (!gp || np) throw new Error(`c1222 reached outside GOOD route: gp=${gp} np=${np} ${JSON.stringify(f)}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, gp, np]);
}
if (!hits.c1222) throw new Error('anchor unreachable: c1222');
if ([...closeSeen].sort().join(',') !== '0,1') {
  throw new Error(`close variants mismatch: ${[...closeSeen]}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'c1222').jump = 'c1974';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
// c2010 の次に地の文を置くため、c2010 は地の文ノードへ付け替える
const last = g.scenes.find(x => x.id === 'c2010');
last.jump = 'c2011';
g.scenes.push({ id: 'c2011', name: '', text: '頼る重さを、分担という言葉で消さず、甘えだと思われる怖さも、半分くださいという申し出で楽にせず、彼女が自分の言葉で「今も、頼っていいのね」「今は、分担できるの」と言えるよう、頼る重さを消さないための手だった。凛は照合表から顔を上げた。', jump: 'c1440' });
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: c1222 -> c1974..c2011 -> c1440 (${SCENE.length + 1} new nodes, anchor hits c1222=${hits.c1222}, close ${[...closeSeen].sort().join('/')})`);
