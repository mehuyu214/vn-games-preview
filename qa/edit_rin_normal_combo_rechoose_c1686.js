// W2 質的改善：凛編 NORMAL 後段（c271→組合せ回収 c1334 の直前）に、
// 距離を言い訳にした引き止めと受け止めるふりの沈黙へのすれ違いと、
// 言う／聞くことの選び直し c1686-c1715 を挿入する
// 診断（2026-12-16 09:46 ラン、現行テキスト照合）：前ラン候補
// 「GOOD/NORMAL 後段の回収場面の再照合を続け、回収台詞の直前に現在
// 場面の選び直しが無い回収1件に同じ手順で小さな対立・軸の回収を
// 追加する」に対応し、各作品の判定後組合せ回収の直前場面を照合した。
// 美咲編 GOOD の組合せ回収 b1656 は前ランで対応済み。次に薄かったのは
// 凛編 NORMAL の組合せ回収 c1334 だった。判定ゲート c228（stand）・
// c229（join）をどちらか欠いて NORMAL の並木道 c270 に入り、地の文
// c271 で悠太が内心で「何を言われても、受け止めようと」覚悟を決めた
// 直後に、組合せ回収 c1334-c1335 へ直行していた。回収は型により
// 「あの日、隣に立ってくれた。でもあの夜は、帰ったのよね。その距離
// が、今も残ってるの。」（c1336-c1341、stand=1/join=0）／「あの夜、
// 手伝ってくれたのよね。でも発表では、一歩下がった。その距離が、
// 今も残ってるの。」（c1342-c1347、stand=0/join=1）／「あの夜も、
// 発表も、二人の距離は、縮まらなかった。それが、今の答えなの。」
// （c1348-c1353、stand=0/join=0）であり、合流直後に凛の転出報告
// c272「悠太、報告がある。」→c338「来春から、他大学のポストに
// 行くわ」が始まる。だが並木道の現在場面で悠太は内心で覚悟を決める
// だけで、引き止めることも黙って聞くことも彼女の決断を奪わず距離を
// ごまかさず彼女が自分の言葉で報告できるよう隣に立つための手だった
// と選び直した場面を経ていないため、「その距離が、今も残ってるの」
// という帰属と直後の転出報告の根拠が薄かった（「私の決断を」
// 「距離のせいに」「引き止めたい」「黙るのは楽」「受け止めるふり」
// 「引き止められる」「距離のまま」「理由は俺の」「覚悟のふり」
// 「言うか、聞くか」「今の距離だね」「決断を奪わず」「距離を
// ごまかさず」「自分の言葉で報告」「隣に立つことには」「決断を
// 揺らして」「聞きたい理由」「言いたいです」「距離は、縮まら
// なかった」「街灯の影」は現行テキストに 0 件）。引き止めたいと言う
// ことが距離を言い訳に彼女の決断を揺らすことと紙一重であることも、
// 受け止めようという覚悟の後ろに隠れて黙ることが聞きたい理由を
// 置き去りにすることと表裏であることも描かれていなかった。
// 対応：c271 の直後・組合せ回収 c1334 の直前に同じ並木道の続きと
// して挿入した。悠太は「言いたいです。でも、引き止めたいだけかも
// しれません」と引き止めたい気持ちを口にするが、凛は「私の決断を、
// 距離のせいにしないで」と小さく衝突する。悠太は「黙るのは楽です。
// 受け止めるふりができます」と逃げの正体を認め、凛は「言えば、
// 引き止められる気がして、怖いの。でも、言わないと距離のままなの」
// と本音を口にする。悠太は「言うなら、理由は俺の言葉で言います。
// 距離のせいにせずに。黙るなら、覚悟のふりはせず、隣で聞くよ」と
// 向き合い方を選び直し、凛は「言うか、聞くか。どちらも、今の距離
// だね」と受けて、地の文「引き止めることも、黙って聞くことも、
// 彼女の決断を奪わず距離をごまかさず、彼女が自分の言葉で報告
// できるよう隣に立つための手だった」で組合せ回収 c1334 へ接続した。
// 距離は縮まらなかったままであるため NORMAL の成立は変わらず、三つ
// の回収型が距離を言い訳にした引き止めと受け止めるふりの沈黙を
// 引っ込めた後の具体的な手として読めるようになり、合流後の転出
// 報告 c272 も距離への責任転嫁ではなく彼女自身の言葉として地続きに
// なった。edit スクリプトのフラグ付き状態探索で挿入点 c271 への
// 全到達状態が NORMAL 判定通過後（c270 通過・c230 未通過）のみで
// あり、到達する stand/join の組合せが NORMAL の3型（10/01/00）
// のみであることを検証済み。判定条件・既存セーブ互換は不変、台詞は
// 9字以内、ノードID不変、全員成人・合意あり維持。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));
const g = GAMES.find(x => x.id === 'rin');
if (!g) throw new Error('rin not found');

const SCENE = [
  ['c1686', '', '並木道の街灯の下で、凛は何度か口を開いては閉じた。引き止めたいと言えば、距離を言い訳に彼女の決断を揺らしてしまう。何も言わず受け止めるふりをすれば、聞きたい理由を置き去りにしてしまう。どちらも、そのままでは隣に立つことにはならなかった。', 'c1687'],
  ['c1687', '悠太', '言いたいです', 'c1688'],
  ['c1688', '悠太', 'でも、引き止め', 'c1689'],
  ['c1689', '悠太', 'たいだけかも', 'c1690'],
  ['c1690', '悠太', 'しれません', 'c1691'],
  ['c1691', '凛', '私の決断を、', 'c1692', { face: 'serious', char: true }],
  ['c1692', '凛', '距離のせいに', 'c1693', { face: 'serious', char: true }],
  ['c1693', '凛', 'しないで', 'c1694', { face: 'serious', char: true }],
  ['c1694', '悠太', '黙るのは楽です', 'c1695'],
  ['c1695', '悠太', '受け止める', 'c1696'],
  ['c1696', '悠太', 'ふりができます', 'c1697'],
  ['c1697', '凛', '言えば、', 'c1698', { face: 'sad', char: true }],
  ['c1698', '凛', '引き止められる', 'c1699', { face: 'sad', char: true }],
  ['c1699', '凛', '気がして、怖いの', 'c1700', { face: 'sad', char: true }],
  ['c1700', '凛', 'でも、言わないと', 'c1701', { face: 'sad', char: true }],
  ['c1701', '凛', '距離のままなの', 'c1702', { face: 'sad', char: true }],
  ['c1702', '悠太', '言うなら、', 'c1703'],
  ['c1703', '悠太', '理由は俺の', 'c1704'],
  ['c1704', '悠太', '言葉で言います', 'c1705'],
  ['c1705', '悠太', '距離のせいに', 'c1706'],
  ['c1706', '悠太', 'せずに', 'c1707'],
  ['c1707', '悠太', '黙るなら、', 'c1708'],
  ['c1708', '悠太', '覚悟のふりは', 'c1709'],
  ['c1709', '悠太', 'せず、隣で聞くよ', 'c1710'],
  ['c1710', '凛', '言うか、聞くか', 'c1711', { face: 'sad', char: true }],
  ['c1711', '凛', 'どちらも、', 'c1712', { face: 'sad', char: true }],
  ['c1712', '凛', '今の距離だね', 'c1713', { face: 'sad', char: true }],
  ['c1713', '悠太', 'うん。隣で', 'c1714'],
  ['c1714', '悠太', '聞くよ', 'c1715'],
  ['c1715', '', '引き止めることも、黙って聞くことも、彼女の決断を奪わず距離をごまかさず、彼女が自分の言葉で報告できるよう隣に立つための手だった。凛は街灯の影の中で、ゆっくりと息を整えた。だが距離は、縮まらなかった。', 'c1334'],
];

// 判定ゲート：stand>=1 かつ join>=1 で GOOD c230、他は NORMAL c270
const gates = {
  c228: { flag: 'stand', min: 1, then: 'c229', else: 'c270' },
  c229: { flag: 'join', min: 1, then: 'c230', else: 'c270' },
};
for (const [id, want] of Object.entries(gates)) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || JSON.stringify(n.branch) !== JSON.stringify(want)) {
    throw new Error(`${id} branch mismatch: ${JSON.stringify(n && n.branch)}`);
  }
}
// 組合せ回収：c1334 stand → c1335 join、三型とも c272 へ合流
const combos = {
  c1334: { flag: 'stand', min: 1, then: 'c1336', else: 'c1335' },
  c1335: { flag: 'join', min: 1, then: 'c1342', else: 'c1348' },
};
for (const [id, want] of Object.entries(combos)) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || JSON.stringify(n.branch) !== JSON.stringify(want)) {
    throw new Error(`${id} branch mismatch: ${JSON.stringify(n && n.branch)}`);
  }
}
for (const tail of ['c1341', 'c1347', 'c1353']) {
  const n = g.scenes.find(x => x.id === tail);
  if (!n || n.jump !== 'c272') throw new Error(`${tail} mismatch: ${JSON.stringify(n)}`);
}
// 挿入点：c271（地の文「受け止めようと」→c1334）、c1334 の前任はこの1件のみ
const anchor = g.scenes.find(x => x.id === 'c271');
if (!anchor || anchor.jump !== 'c1334' || anchor.choice || anchor.branch || anchor.end ||
    anchor.name !== '' || !(anchor.text || '').includes('何を言われても、受け止めようと')) {
  throw new Error(`c271 mismatch: ${JSON.stringify(anchor)}`);
}
const preds = [];
g.scenes.forEach((n, i) => {
  if (n.jump === 'c1334') preds.push(n.id);
  if (n.choice) n.choice.forEach(c => { if (c.jump === 'c1334') preds.push(n.id); });
  if (n.branch && (n.branch.then === 'c1334' || n.branch.else === 'c1334')) preds.push(n.id);
  if (!n.jump && !n.choice && !n.branch && !n.end &&
      g.scenes[i + 1] && g.scenes[i + 1].id === 'c1334') preds.push(n.id);
});
if (preds.join(',') !== 'c271') {
  throw new Error(`c1334 predecessors mismatch: ${JSON.stringify(preds)}`);
}
// 前提：並木道 c270、回収三型 c1336/c1342/c1348、転出報告 c272/c338/c536、
// 中盤回収 c1307（stand=1）／c1314（stand=0）
const checks = [
  ['c270', '並木道で立ち止まった'], ['c270', '決定的な距離があった'],
  ['c1336', 'あの日、隣に'], ['c1339', '帰ったのよね。'],
  ['c1340', 'その距離が、'], ['c1341', '今も残ってるの。'],
  ['c1342', 'あの夜、手伝って'], ['c1345', '一歩下がった。'],
  ['c1348', 'あの夜も、'], ['c1351', '縮まらなかった。'],
  ['c1353', '今の答えなの。'],
  ['c272', '悠太、報告がある。'], ['c338', '来春から、他大学の'],
  ['c536', '私、決めたの。'],
  ['c1307', 'あの日、隣に'], ['c1314', 'あの日、一歩'],
  ['c1320', 'ほしいの。'],
];
for (const [id, frag] of checks) {
  const n = g.scenes.find(x => x.id === id);
  if (!n || !(n.text || '').includes(frag)) throw new Error(`${id} mismatch: ${JSON.stringify(n)}`);
}
// 前提：join/stand の設定箇所は c49/c197 のみで肯定=1／否定=0
for (const [id, flag] of [['c49', 'join'], ['c197', 'stand']]) {
  const c = g.scenes.find(x => x.id === id);
  if (!c || !c.choice || c.choice[0].set[flag] !== 1 || c.choice[1].set[flag] !== 0) {
    throw new Error(`${id} set mismatch: ${JSON.stringify(c && c.choice)}`);
  }
}
for (const n of g.scenes) {
  if (!n.choice) continue;
  for (const c of n.choice) {
    if (!c.set) continue;
    for (const flag of ['join', 'stand']) {
      if (flag in c.set && !['c49', 'c197'].includes(n.id)) {
        throw new Error(`unexpected ${flag} setter: ${n.id}`);
      }
    }
  }
}
// 前提：現行テキストに新規フレーズは 0 件
for (const ph of ['私の決断を', '距離のせいに', '引き止めたい', '黙るのは楽', '受け止めるふり', '引き止められる', '距離のまま', '理由は俺の', '覚悟のふり', '言うか、聞くか', '今の距離だね', '決断を奪わず', '距離をごまかさず', '自分の言葉で報告', '隣に立つことには', '決断を揺らして', '聞きたい理由', '言いたいです', '距離は、縮まらなかった', '街灯の影']) {
  if (g.scenes.some(n => (n.text || '').includes(ph))) throw new Error(`unexpected existing text: ${ph}`);
}
// フラグ付き状態探索（end ノードで停止）：挿入点 c271 への全到達状態が
// NORMAL 判定通過後（c270 通過・c230 未通過）のみであり、stand/join の
// 組合せが NORMAL の3型のみであること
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
let hits = 0;
const combosAtAnchor = new Set();
while (q.length) {
  const [id, f, good, normal] = q.shift();
  const isGood = good || id === 'c230';
  const isNormal = normal || id === 'c270';
  const key = id + '|' + JSON.stringify(f) + '|' + isGood + '|' + isNormal;
  if (seen.has(key)) continue;
  seen.add(key);
  if (id === 'c271') {
    hits++;
    if (!isNormal || isGood) throw new Error(`c271 reached off NORMAL route: ${JSON.stringify(f)}`);
    combosAtAnchor.add(`${f.stand || 0}${f.join || 0}`);
  }
  const entry = byId[id];
  if (!entry) continue;
  for (const [nid, nf] of nxts(entry.n, f)) q.push([nid, nf, isGood, isNormal]);
}
if (!hits) throw new Error('anchor unreachable: c271');
if ([...combosAtAnchor].sort().join(',') !== '00,01,10') {
  throw new Error(`stand/join combos at c271 mismatch: ${JSON.stringify([...combosAtAnchor])}`);
}
for (const [id, name, text] of SCENE) {
  if (g.scenes.some(n => n.id === id)) throw new Error(`id collision: ${id}`);
  if (name && [...text].length > 9) throw new Error(`dialogue too long (${[...text].length}): ${id} ${text}`);
}

g.scenes.find(x => x.id === 'c271').jump = 'c1686';
for (const [id, name, text, jump, extra] of SCENE) {
  g.scenes.push({ id, name, text, jump, ...(extra || {}) });
}
fs.writeFileSync('data.js', 'const GAMES = ' + JSON.stringify(GAMES, null, 2) + ';\n');
console.log(`OK: c271 -> c1686..c1715 -> c1334 (${SCENE.length} new nodes, anchor hits ${hits}, combos ${[...combosAtAnchor].sort().join('/')})`);
