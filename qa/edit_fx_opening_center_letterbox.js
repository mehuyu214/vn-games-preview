// W2/UI演出：U8演出レイヤー残り監査（textMode / letterbox）の実データ適用。
// 診断（2026-12-23 20:46 ラン）：前ラン次回候補の監査結果。
// (1) textMode:"center" は美咲 b01・セレナ e01 の冒頭1ノードのみで、
//     桜 a01・凛 c01・優奈 d01 の冒頭地の文は通常表示。作品間で冒頭の
//     見せ方が不統一（前後スクリーンショット qa/shots/fx-opening-before で確認）。
// (2) letterbox は全作品・全ノードで未使用。
// (3) 既存センターテキストではロケーションカード（右中央）が中央本文に
//     重なる（misaki-b01-opening-1920.png で「コンビニ・店内」が本文に被る）。
//     こちらは style.css で center-text 時のカードを上部へ移して解消する。
// 対応：全5作品の冒頭1ノードを textMode:"center" + letterbox:true に統一し、
// 実遷移先の次ノード（a02 / b1506 / c02 / d02 / e02）に letterbox:false を
// 置いて通常画面へ戻す。b01 の次は jump 先 b1506 である点に注意。
// cutin の第二山場への拡張は見送り：候補台詞の多くが9字分割の断片で、
// 山場1件に絞る現行の方が演出として効くため（監査で確認）。
// テキスト・ノードID・選択肢・フラグ・既存セーブ互換は不変。
const fs = require('fs');
const src = fs.readFileSync('data.js', 'utf8');
eval(src.replace('const GAMES', 'global.GAMES'));

// [gameId, openingId, successorId, openingTextPrefix]
const OPENINGS = [
  ['sakura', 'a01', 'a02', '五月の駅前。'],
  ['misaki', 'b01', 'b1506', '――深夜0時。'],
  ['rin', 'c01', 'c02', '高峰研究室に、恐ろしい女がいる。'],
  ['yuna', 'd01', 'd02', '棚卸し。それは、図書館最大の敵である。'],
  ['serena', 'e01', 'e02', '恐ろしい相手が、俺を待っていた。'],
];

for (const g of GAMES) {
  for (const n of g.scenes) {
    if (n.letterbox !== undefined) {
      throw new Error(`unexpected existing letterbox: ${g.id} ${n.id}`);
    }
  }
  const centers = g.scenes.filter(n => n.textMode === 'center').map(n => n.id);
  const expect = (g.id === 'misaki' || g.id === 'serena') ? g.scenes[0].id : '';
  if (centers.join(',') !== expect) {
    throw new Error(`${g.id} center mismatch: ${centers}`);
  }
}

for (const [gid, openId, succId, prefix] of OPENINGS) {
  const g = GAMES.find(x => x.id === gid);
  const idx = g.scenes.findIndex(n => n.id === openId);
  const open = g.scenes[idx];
  if (!open || idx !== 0 || open.name || !(open.text || '').startsWith(prefix)) {
    throw new Error(`${openId} mismatch: ${JSON.stringify(open)}`);
  }
  // 実遷移先が想定の successor であることを確認
  const actualSucc = open.jump || g.scenes[idx + 1].id;
  if (actualSucc !== succId) {
    throw new Error(`${openId} successor mismatch: ${actualSucc} !== ${succId}`);
  }
  const succ = g.scenes.find(n => n.id === succId);
  if (!succ) throw new Error(`${succId} not found`);
  open.textMode = 'center';
  open.letterbox = true;
  succ.letterbox = false;
}

const out = 'const GAMES = ' + JSON.stringify(GAMES, null, 1) + ';\n';
fs.writeFileSync('data.js', out);
console.log('OK: center+letterbox on a01,b01,c01,d01,e01; letterbox:false on a02,b1506,c02,d02,e02');
