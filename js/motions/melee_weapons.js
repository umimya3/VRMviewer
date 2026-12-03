/* melee_weapons.js — 格闘武器の装着・選択 + 手の形 (グリップ) モジュール (2026-11-26)
 *
 * 役割: 格闘武器 GLB をビューワーの右手に装着し、武器と色 (バリアント) を
 *       選択できるようにする。鰤ソードも格闘武器としてここに含む。
 *       武器を持っている間は、武器ごとの「手の形」(指の握り) を自動で適用する。
 *
 * shooting.js との連携:
 *   - 格闘武器を選ぶと V.gunEquip(null) で銃器を外し、V.meleeArmed = true にする。
 *   - 銃器が装備されたら shooting.js から V.onMeleeDisarm() が呼ばれ、格闘武器は外れる。
 *   - 斬撃系モーション (shooting.js の ROUTE.keep) 再生中は、格闘武器が選択されていれば
 *     鰤ソードへ自動で切り替えず、選択中の武器のままにする (shooting.js 側で判定)。
 *   - 射撃モーション再生時は従来通り銃器が自動装備され、格闘武器は外れる。
 *
 * 手の形 (HAND_POSES):
 *   - 指の屈曲方向は model00.vrm の FK 実測で確定: 四指の屈曲は全関節ともローカル -X 回転
 *     (両手共通。+X は手の甲側への反り = 過伸展になる)。親指の対立 (付け根) は
 *     右手 -Z / 左手 +Z の回し込み + 四指と同じ -X の屈曲。
 *   - 角度は関節ごとに [x, y, z] のオイラー角 (deg)。ゆる/強は grip の 0.6 / 1.25 倍。
 *   - 武器ごとの既定: MELEE_WEAPONS の gripR / gripL (両手武器は左手も握る)。
 *   - パネルの「手の形」セレクトで手動上書きもできる (おまかせ = 武器連動)。
 *   - 指ボーンは他のモーションが一切触らないため、ここで書いた姿勢がそのまま残る。
 *
 * 武器の追加方法:
 *   1. GLB を models/weapons/ に置く (ファイル名 = <prefix>_<variant>.glb、単品は file で直接指定)
 *   2. MELEE_WEAPONS に1エントリ追加する
 * p / r は装着オフセット [m] / 回転 [deg]。初期値は鰤ソードと同じ値。
 */
(function(V){
"use strict";

var WEAPON_DIR = 'models/weapons/';
var DEFAULT_P = [0.000, 0.050, -0.010]; /* 手ローカル実測のグリップ中心 (shooting.js の注記参照) */

/* ============ 手の形 (指ポーズ) ============ */
var HAND_POSES = {
  grip: { /* 標準の握り。[x,y,z] deg / 関節。親指の第1関節 z は対立 (右手基準、左手は反転) */
    thumb:  [[-15, 0, -35], [-30, 0, 0], [-20, 0, 0]],
    index:  [[-50, 0, 0], [-65, 0, 0], [-40, 0, 0]],
    middle: [[-55, 0, 0], [-70, 0, 0], [-45, 0, 0]],
    ring:   [[-60, 0, 0], [-75, 0, 0], [-50, 0, 0]],
    little: [[-65, 0, 0], [-80, 0, 0], [-55, 0, 0]] },
  grip_loose: null, /* grip の 0.6 倍 (下で生成) */
  grip_tight: null  /* grip の 1.25 倍 (下で生成) */
};
function scalePose(pose, s){
  var out = {};
  for (var fk in pose) out[fk] = pose[fk].map(function(j){
    return [j[0] * s, j[1] * s, j[2] * s];
  });
  return out;
}
HAND_POSES.grip_loose = scalePose(HAND_POSES.grip, 0.6);
HAND_POSES.grip_tight = scalePose(HAND_POSES.grip, 1.25);
var FINGER_KEYS = ['thumb', 'index', 'middle', 'ring', 'little'];
var FINGER_BONES = {
  thumb:  ['ThumbMetacarpal', 'ThumbProximal', 'ThumbDistal'],
  index:  ['IndexProximal', 'IndexIntermediate', 'IndexDistal'],
  middle: ['MiddleProximal', 'MiddleIntermediate', 'MiddleDistal'],
  ring:   ['RingProximal', 'RingIntermediate', 'RingDistal'],
  little: ['LittleProximal', 'LittleIntermediate', 'LittleDistal']
};
V.HAND_POSES = HAND_POSES;

/* ============ 武器定義 ============ */
var MELEE_WEAPONS = {
  sword: { label:'鰤ソード', file:'buri_sword.glb', gripR:'grip', basis:'game', variants:[
    ['default','標準'] ] },
  bat: { label:'バット', gripR:'grip', variants:[
    ['silver','シルバー'], ['wood','木'], ['gold','金'], ['black','黒'] ] },
  beam_saber: { label:'ビームセーバー', gripR:'grip', variants:[
    ['pink','ピンク'], ['blue','青'], ['green','緑'], ['red','赤'], ['purple','紫'], ['yellow','黄'] ] },
  sledgehammer: { label:'スレッジハンマー', gripR:'grip', gripL:'grip', variants:[
    ['classic','クラシック'], ['construction','工事現場'], ['gold','金'], ['crimson','クリムゾン'] ] },
  crowbar: { label:'バール', gripR:'grip', variants:[
    ['red','赤'], ['steel','鋼'], ['black','黒'], ['gold','金'] ] },
  baton: { label:'警棒', gripR:'grip', variants:[
    ['black','黒'], ['steel','鋼'], ['tricolor','トリコロール'] ] },
  chainsaw: { label:'チェーンソーソード', prefix:'chainsaw_sword', gripR:'grip', gripL:'grip', r:[90,0,0], variants:[
    ['orange','オレンジ'], ['red','赤'], ['black','黒'], ['yellow','黄'] ] },
  halberd: { label:'ハルバード', gripR:'grip', gripL:'grip', variants:[
    ['classic','クラシック'], ['black','黒'], ['gold','金'], ['azure','蒼'] ] },
  umbrella: { label:'ビニール傘', prefix:'vinyl_umbrella', gripR:'grip_loose', variants:[
    ['closed_clear','閉・クリア'], ['closed_milk','閉・ミルク'], ['closed_pink','閉・ピンク'],
    ['closed_sky','閉・スカイ'], ['closed_mint','閉・ミント'], ['closed_black','閉・黒'],
    ['open_clear','開・クリア'], ['open_milk','開・ミルク'], ['open_pink','開・ピンク'],
    ['open_sky','開・スカイ'], ['open_mint','開・ミント'], ['open_black','開・黒'] ] },
  knife: { label:'アーミーナイフ', prefix:'army_knife', gripR:'grip', variants:[
    ['olive','オリーブ'], ['black','黒'], ['orange','オレンジ'], ['wood','木'] ] },
  katana: { label:'刀', gripR:'grip', gripL:'grip', variants:[
    ['classic','クラシック'], ['kuro','黒'], ['aka','赤'], ['ao','青'] ] },
  /* --- 投擲オブジェクト (2026-12-02 追加): 投擲モーションで自動装備される --- */
  throwing_knife: { label:'投擲ナイフ', gripR:'grip', variants:[
    ['kuro','黒'], ['gin','銀'], ['aka','赤'] ] },
  stick_grenade: { label:'柄付き手榴弾', gripR:'grip', variants:[
    ['olive','オリーブ'], ['gray','グレー'], ['desert','デザート'] ] },
  boomerang: { label:'ブーメラン', gripR:'grip', variants:[
    ['wood','木'], ['sky','スカイ'], ['orange','オレンジ'] ] },
  molotov: { label:'火炎瓶', gripR:'grip', variants:[
    ['amber','琥珀'], ['green','緑'], ['blue','青'] ] },
  tomahawk: { label:'トマホーク', gripR:'grip', variants:[
    ['wood','木'], ['tactical','タクティカル'], ['red','赤'] ] },
  frying_pan: { label:'フライパン', gripR:'grip', variants:[
    ['iron','鉄'], ['copper','銅'], ['red','赤'] ] },
  frozen_sanma: { label:'冷凍サンマ', gripR:'grip', variants:[
    ['silver','銀'], ['ice','氷'], ['grilled','焼き'] ] },
  uni_bomb: { label:'ウニ爆弾', gripR:'grip', variants:[
    ['murasaki','ムラサキ'], ['bafun','バフン'], ['mine','機雷'] ] },
  banana: { label:'バナナ', gripR:'grip', variants:[
    ['ripe','完熟'], ['green','青'], ['spotted','斑点'] ] },
  pizza: { label:'ピザ（ピール付き）', gripR:'grip', gripL:'grip', variants:[
    ['margherita','マルゲリータ'], ['pepperoni','ペパロニ'], ['cheese','チーズ'] ] },

  /* --- 盾カテゴリ (2026-12-03 追加、v18で左手装備化): slot:'shield' は左手レイヤー --- */
  riot_shield: { label:'ライオットシールド', slot:'shield', basis:'shield', gripR:'grip', gripL:'grip', variants:[
    ['navy','ネイビー'], ['black','ブラック'], ['tan','タン'] ] },
  heater_shield: { label:'ヒーターシールド', slot:'shield', basis:'shield', gripR:'grip', gripL:'grip', variants:[
    ['royal','ロイヤル'], ['crimson','クリムゾン'], ['dark','ダーク'] ] },
  beam_shield: { label:'ビームシールド', slot:'shield', basis:'shield', gripR:'grip', gripL:'grip', variants:[
    ['cyan','シアン'], ['magenta','マゼンタ'], ['amber','アンバー'], ['emerald','エメラルド'] ] },
  magic_shield: { label:'魔法陣シールド', slot:'shield', basis:'shield', gripR:'grip', gripL:'grip', variants:[
    ['aqua','アクア'], ['violet','バイオレット'], ['gold','ゴールド'], ['crimson','クリムゾン'] ] },

  /* --- 徒手系 (2026-12-03 追加、v18で両手装備化): slot:'fist' は両手レイヤー、被せ物。basis は v20 で系統別 (A系統6種='fist' / トンファー・ブラス='melee') --- */
  boxing_glove: { label:'ボクシンググローブ', slot:'fist', basis:'fist', gripR:'grip', gripL:'grip', variants:[
    ['red','レッド'], ['blue','ブルー'], ['black','ブラック'] ] },
  claw_gauntlet: { label:'クローガントレット', slot:'fist', basis:'fist', gripR:'grip', gripL:'grip', variants:[
    ['black','ブラック'], ['silver','シルバー'], ['crimson','クリムゾン'] ] },
  rocket_punch: { label:'ロケットパンチ', slot:'fist', basis:'fist', gripR:'grip', gripL:'grip', variants:[
    ['red','レッド'], ['blue','ブルー'], ['white','ホワイト'], ['gunmetal','ガンメタル'] ] },
  tonfa: { label:'トンファー', slot:'fist', basis:'melee', gripR:'grip', gripL:'grip', variants:[
    ['wood','木'], ['black','ブラック'], ['steel','スチール'] ] },
  pile_bunker: { label:'パイルバンカー', slot:'fist', basis:'fist', gripR:'grip', gripL:'grip', variants:[
    ['olive','オリーブ'], ['black','ブラック'], ['hazard','ハザード'] ] },
  brass_knuckle: { label:'ブラスナックル', slot:'fist', basis:'melee', gripR:'grip', gripL:'grip', variants:[
    ['brass','ブラス'], ['black','ブラック'], ['silver','シルバー'] ] },
  cat_paw_glove: { label:'猫手グローブ', slot:'fist', basis:'fist', scale:1.25, gripR:'grip', gripL:'grip', variants:[
    ['white','ホワイト'], ['calico','三毛'], ['black','ブラック'] ] },
  crab_claw: { label:'カニのハサミ', slot:'fist', basis:'fist', scale:1.25, r:[180,0,0], /* v21: 上顎(+Y)と下顎の左右が逆だったため長軸まわりに180度 (実機指摘) */ gripR:'grip', gripL:'grip', variants:[
    ['boiled','茹で'], ['brown','ブラウン'], ['gold','ゴールド'] ] }
};
Object.keys(MELEE_WEAPONS).forEach(function(id){
  var def = MELEE_WEAPONS[id];
  if (!def.prefix) def.prefix = id;
  if (!def.p) def.p = DEFAULT_P;
  if (!def.r) def.r = [0, 0, 0];
});
V.MELEE_WEAPONS = MELEE_WEAPONS;

var state = {
  weapon:null, shield:null, fist:null, variant:{}, holder:null, holderL:null, pivots:{}, pivotsL:{}, failed:{}, lastHand:null, lastHandL:null,
  poseOverride:null, gripK:{ right:0, left:0 }, gripApplied:{ right:false, left:false }, lastTs:0
};
Object.keys(MELEE_WEAPONS).forEach(function(id){ state.variant[id] = MELEE_WEAPONS[id].variants[0][0]; });

function fileOf(wid, vid){
  var def = MELEE_WEAPONS[wid];
  return def.file ? def.file : def.prefix + '_' + vid + '.glb';
}
function keyOf(wid, vid){ return wid + ':' + vid; }

/* 'fist' (v20): 拳系A系統6種専用。モデル実測の作り (先端=-X, 横幅=Y, 甲=+Z/掌=-Z) を
   手の実測 (指方向=+Y, 横幅=X, 掌=-Z) へ写す。game basis は Y->掌法線 / Z->横幅で
   ロール90度ズレていたため、長軸を保ったままロール補正したもの。 */
function basisQuat(kind){
  /* 装着の基準姿勢は2系統ある (model00.vrm の手ボーン実測に基づく):
     'game': ゲーム本家の魚の持ち方。武器の -X (刃・銃口) が手の +Y (指の伸びる方向) を向く。
             魚は元モデルでも尾→頭が手の +Y 方向にスキニングされており、斬撃モーションは
             この前提で作られている。銃もこの系統 (グリップ軸が指の屈曲軸と一致する)。
     'melee': 格闘武器用。グリップ軸 (武器の X 軸) を指の屈曲軸 (手の X 軸) に一致させ、
             刃を親指側 (-X) へ出す通常の握り。魚と同じ game 系統だと柄が手首に刺さり、
             逆手持ちに見えるため格闘武器はこちらを使う。 */
  var cols = (kind === 'fist')
    ? [[0,-1,0], [1,0,0], [0,0,1]]
    : (kind === 'game')
    ? [[0,-1,0], [0,0,1], [-1,0,0]]
    : (kind === 'shield')
    ? [[0,-1,0], [-1,0,0], [0,0,-1]]
    : [[1,0,0], [0,0,-1], [0,1,0]];
  var m = new THREE.Matrix4().makeBasis(
    new THREE.Vector3(cols[0][0], cols[0][1], cols[0][2]),
    new THREE.Vector3(cols[1][0], cols[1][1], cols[1][2]),
    new THREE.Vector3(cols[2][0], cols[2][1], cols[2][2]));
  return new THREE.Quaternion().setFromRotationMatrix(m);
}
function basisQuatLeft(kind){
  /* 左手用 (v20): 追加回転なし。左右の手ボーンはローカルフレーム自体が鏡像
     (親指側が右=-X / 左=+X、指方向=+Y・掌=-Z は共通) なので、同じ basis を
     左手ボーンに付ければ世界では鏡像になる。
     v18 RotX(180) は掌を反転させ、v19 RotZ(180) は先端 (武器X) を反転させて
     頭尾逆転した (実機否認済み)。回転では先端と掌を同時に保てない。
     既知の残件: 親指のある物 (ボクシング/ロケット) は左手で親指側が小指側に
     なる。これは右手用GLBを回転で左手化する限り避けられず、要るなら鏡像GLB。 */
  return basisQuat(kind);
}
function makeHolder(){
  var holder = new THREE.Group();
  holder.name = 'MeleeHolder';
  return holder;
}
function ensurePivot(wid, vid, layer){
  /* layer: 'R' 右手の保持武器 (既定) / 'F' 拳レイヤー右手 / 'L' 左手 (拳・盾) */
  layer = layer || 'R';
  var key = (layer === 'R' ? '' : layer + ':') + keyOf(wid, vid);
  var map = (layer === 'L') ? state.pivotsL : state.pivots;
  if (map[key]) return map[key];
  var def = MELEE_WEAPONS[wid];
  var pivot = new THREE.Group();
  pivot.name = 'Melee_' + key;
  pivot.visible = false;
  pivot.quaternion.copy(layer === 'L' ? basisQuatLeft(def.basis) : basisQuat(def.basis));
  if (def.r){
    pivot.quaternion.multiply(new THREE.Quaternion().setFromEuler(
      new THREE.Euler(def.r[0] * Math.PI / 180, def.r[1] * Math.PI / 180, def.r[2] * Math.PI / 180)));
  }
  pivot.position.set(def.p[0], def.p[1], def.p[2]);
  if (def.scale) pivot.scale.setScalar(def.scale);
  if (layer === 'L'){
    if (!state.holderL) { state.holderL = makeHolder(); state.holderL.name = 'MeleeHolderL'; }
    state.holderL.add(pivot);
  } else {
    if (!state.holder) state.holder = makeHolder();
    state.holder.add(pivot);
  }
  map[key] = pivot;
  if (typeof THREE !== 'undefined' && THREE.GLTFLoader){
    new THREE.GLTFLoader().load(WEAPON_DIR + fileOf(wid, vid), function(gltf){
      pivot.add(gltf.scene);
    }, undefined, function(){
      state.failed[key] = true;
      if (layer === 'R' && state.weapon === wid && state.variant[wid] === vid) disarm();
      if (layer !== 'R' && state.fist === wid && state.variant[wid] === vid) disarmFist();
      if (layer === 'L' && state.shield === wid && state.variant[wid] === vid) disarmShield();
      syncUi();
    });
  }
  return pivot;
}
function applyVisibility(){
  var cur = state.weapon ? keyOf(state.weapon, state.variant[state.weapon]) : null;
  var curF = state.fist ? 'F:' + keyOf(state.fist, state.variant[state.fist]) : null;
  Object.keys(state.pivots).forEach(function(key){
    state.pivots[key].visible = ((key === cur) && !!V.meleeArmed) || (key === curF);
  });
  var curFL = state.fist ? 'L:' + keyOf(state.fist, state.variant[state.fist]) : null;
  var curS = state.shield ? 'L:' + keyOf(state.shield, state.variant[state.shield]) : null;
  Object.keys(state.pivotsL).forEach(function(key){
    state.pivotsL[key].visible = (key === curFL) || (key === curS);
  });
}
function arm(wid){
  if (V.gunEquip) V.gunEquip(null);
  state.weapon = wid;
  V.meleeArmed = true;
  ensurePivot(wid, state.variant[wid]);
  applyVisibility();
  syncUi();
}
function disarm(){
  state.weapon = null;
  V.meleeArmed = false;
  applyVisibility();
  syncUi();
}
function armFist(wid){
  state.fist = wid;
  ensurePivot(wid, state.variant[wid], 'F');
  ensurePivot(wid, state.variant[wid], 'L');
  applyVisibility();
  syncUi();
}
function disarmFist(){
  state.fist = null;
  applyVisibility();
  syncUi();
}
function armShield(wid){
  state.shield = wid;
  ensurePivot(wid, state.variant[wid], 'L');
  applyVisibility();
  syncUi();
}
function disarmShield(){
  state.shield = null;
  applyVisibility();
  syncUi();
}
V.meleeArmFist = armFist;
V.meleeDisarmFist = disarmFist;
V.meleeArmShield = armShield;
V.meleeDisarmShield = disarmShield;
V.onMeleeDisarm = function(){
  state.weapon = null;
  applyVisibility();
  syncUi();
};
V.meleeArm = arm;
V.meleeDisarm = disarm;

/* ============ 投擲モーション → 投げオブジェクト自動装備 ============
   投擲モーションの再生が始まったら、対応する投げオブジェクトを自動で持たせる
   (近接武器・遠距離武器と同じルーティング方式)。対応は 10 モーション ↔ 10 オブジェクトの 1:1。 */
var THROW_ROUTE = {
  throw_overhand: 'tomahawk',
  throw_underhand: 'banana',
  throw_sidearm: 'frying_pan',
  throw_knife_quick: 'throwing_knife',
  throw_double: 'molotov',
  throw_spear: 'frozen_sanma',
  throw_heavy_both: 'pizza',
  throw_jump: 'uni_bomb',
  throw_spin: 'boomerang',
  throw_lob: 'stick_grenade'
};
V.THROW_ROUTE = THROW_ROUTE;

/* ============ 固有武器モーション → 専用武器の自動装備 (weapon_unique_arts) ============ */
var UNIQUE_ROUTE = {
  bat_homerun: 'bat', bat_bunt: 'bat', bat_ready_loop: 'bat',
  katana_iaijutsu: 'katana', katana_kabutowari: 'katana', katana_stance_loop: 'katana',
  umb_glide: 'umbrella', umb_thrust_combo: 'umbrella', umb_walk_spin: 'umbrella',
  hmr_windmill: 'sledgehammer', hmr_earthshaker: 'sledgehammer', hmr_rest_loop: 'sledgehammer',
  cs_rev_up: 'chainsaw', cs_saw_rush: 'chainsaw', cs_idle_loop: 'chainsaw'
};
V.UNIQUE_ROUTE = UNIQUE_ROUTE;
var throwLastMotion = '';
function setVariant(vid){
  if (!state.weapon) return;
  state.variant[state.weapon] = vid;
  ensurePivot(state.weapon, vid);
  applyVisibility();
}

/* ============ 手の形の適用 ============ */
var D2R = Math.PI / 180;
var _e = (typeof THREE !== 'undefined' && THREE.Euler) ? new THREE.Euler() : null;
var _q = (typeof THREE !== 'undefined' && THREE.Quaternion) ? new THREE.Quaternion() : null;
var lastPose = { right:null, left:null };
function effectivePose(hand){ /* hand: 'right' | 'left' -> pose name or null */
  if (state.poseOverride) return state.poseOverride === 'open' ? null : state.poseOverride;
  if (hand === 'left' && (state.shield || state.fist)) return 'grip';
  if (hand === 'right' && state.fist && !state.weapon) return 'grip';
  if (state.weapon){
    var def = MELEE_WEAPONS[state.weapon];
    return (hand === 'right' ? def.gripR : def.gripL) || null;
  }
  /* 射撃武器 (鰤ライフル含む) を装備中も握り手にする。左手は両手持ちの構えのときだけ添える */
  if (V.gunEquippedId && V.GUN_WEAPONS){
    var gw = V.GUN_WEAPONS[V.gunEquippedId];
    if (gw){
      if (hand === 'right') return 'grip';
      return (gw.hold === 'assault' || gw.hold === 'carry' || gw.hold === 'hip' || gw.hold === 'wand') ? 'grip' : null;
    }
  }
  return null;
}
function applyHandPose(hand, poseName, k){
  if (!V.bones || !_q) return;
  var pose = poseName ? HAND_POSES[poseName] : null;
  FINGER_KEYS.forEach(function(fk){
    var joints = pose ? pose[fk] : null;
    FINGER_BONES[fk].forEach(function(bn, ji){
      var b = V.bones[hand + bn];
      if (!b) return;
      var a = joints ? joints[ji] : [0, 0, 0];
      var z = (hand === 'left') ? -a[2] : a[2]; /* 親指対立の Z は左右で鏡像 */
      var mag = Math.max(Math.abs(a[0]), Math.abs(a[2])) * k;
      if (mag < 0.01 && !state.gripApplied[hand]) return;
      _e.set(a[0] * k * D2R, a[1] * k * D2R, z * k * D2R);
      _q.setFromEuler(_e);
      b.obj.quaternion.copy(b.rest).multiply(_q);
    });
  });
  state.gripApplied[hand] = k > 0.001;
}
function stepGrip(dt){
  ['right', 'left'].forEach(function(hand){
    var poseName = effectivePose(hand);
    var target = poseName ? 1 : 0;
    var k = state.gripK[hand];
    var nk = k + (target - k) * Math.min(1, dt * 10);
    if (Math.abs(nk - target) < 0.002) nk = target;
    if (nk !== k || state.gripApplied[hand]){
      state.gripK[hand] = nk;
      applyHandPose(hand, poseName || lastPose[hand], nk);
      if (poseName) lastPose[hand] = poseName;
    }
  });
}

function watcher(ts){
  var hand = (V.bones && V.bones.rightHand) ? V.bones.rightHand.obj : null;
  if (hand && hand !== state.lastHand){
    state.lastHand = hand;
    if (!state.holder) state.holder = makeHolder();
    hand.add(state.holder);
  }
  var handL = (V.bones && V.bones.leftHand) ? V.bones.leftHand.obj : null;
  if (handL && handL !== state.lastHandL){
    state.lastHandL = handL;
    if (!state.holderL) { state.holderL = makeHolder(); state.holderL.name = 'MeleeHolderL'; }
    handL.add(state.holderL);
  }
  var mn = (V.motion && !V.motionFading) ? V.motion.name : '';
  if (mn !== throwLastMotion){
    throwLastMotion = mn;
    var tw = THROW_ROUTE[mn] || UNIQUE_ROUTE[mn];
    if (tw){
      /* 傘の滑空と開傘ガードは「開いた傘」で再生する */
      if (tw === 'umbrella' && (mn === 'umb_glide' || mn === 'umb_thrust_combo')
          && state.variant.umbrella.indexOf('open') !== 0){
        state.variant.umbrella = 'open_clear';
        if (state.weapon === 'umbrella'){ ensurePivot('umbrella', 'open_clear'); applyVisibility(); }
      }
      if (state.weapon !== tw) arm(tw);
    }
  }
  var dt = state.lastTs ? Math.min(0.05, (ts - state.lastTs) / 1000) : 0.016;
  state.lastTs = ts || 0;
  stepGrip(dt);
  requestAnimationFrame(watcher);
}

/* ============ UI ============ */
var weaponBtns = {}, variantSel = null, poseSel = null;
var fistBtns = {}, shieldBtns = {}, fistVarSel = null, shieldVarSel = null;
function syncVarSel(sel, wid){
  if (!sel) return;
  var def = wid ? MELEE_WEAPONS[wid] : null;
  sel.disabled = !def;
  if (def && sel.getAttribute('data-weapon') !== wid){
    sel.setAttribute('data-weapon', wid);
    sel.innerHTML = '';
    def.variants.forEach(function(pair){
      var op = document.createElement('option');
      op.value = pair[0]; op.textContent = pair[1];
      sel.appendChild(op);
    });
  }
  if (def) sel.value = state.variant[wid];
}
function syncUi(){
  Object.keys(weaponBtns).forEach(function(id){
    weaponBtns[id].classList.toggle('on', state.weapon === id);
  });
  if (weaponBtns.__none) weaponBtns.__none.classList.toggle('on', !state.weapon);
  Object.keys(fistBtns).forEach(function(id){
    if (id !== '__none') fistBtns[id].classList.toggle('on', state.fist === id);
  });
  if (fistBtns.__none) fistBtns.__none.classList.toggle('on', !state.fist);
  Object.keys(shieldBtns).forEach(function(id){
    if (id !== '__none') shieldBtns[id].classList.toggle('on', state.shield === id);
  });
  if (shieldBtns.__none) shieldBtns.__none.classList.toggle('on', !state.shield);
  syncVarSel(variantSel, state.weapon);
  syncVarSel(fistVarSel, state.fist);
  syncVarSel(shieldVarSel, state.shield);
}
function makeLayerSection(title, slotName, btnMap, onArm, onNone, onVariant){
  var det = document.createElement('details');
  det.className = 'grp'; det.open = true;
  var sum = document.createElement('summary'); sum.textContent = title;
  det.appendChild(sum);
  var row = document.createElement('div'); row.className = 'row';
  var none = document.createElement('button');
  none.type = 'button'; none.className = 'act small'; none.textContent = 'なし';
  none.addEventListener('click', onNone);
  row.appendChild(none); btnMap.__none = none;
  Object.keys(MELEE_WEAPONS).forEach(function(id){
    if (MELEE_WEAPONS[id].slot !== slotName) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'act small'; b.textContent = MELEE_WEAPONS[id].label;
    b.addEventListener('click', function(){ onArm(id); });
    row.appendChild(b); btnMap[id] = b;
  });
  det.appendChild(row);
  var vrow = document.createElement('div'); vrow.className = 'row';
  var lab = document.createElement('span');
  lab.style.cssText = 'font-size:11px;opacity:.85;';
  lab.textContent = '色：';
  var sel = document.createElement('select');
  sel.style.cssText = 'font-size:11px;padding:2px;';
  sel.addEventListener('change', function(){ onVariant(sel.value); });
  vrow.appendChild(lab); vrow.appendChild(sel);
  det.appendChild(vrow);
  return { det: det, sel: sel };
}
function injectUi(){
  if (document.getElementById('melee-weapon-row')) return true;
  var anchor = document.getElementById('close-groups');
  if (!anchor) return false;

  var det = document.createElement('details');
  det.className = 'grp'; det.open = true; det.id = 'melee-weapon-row';
  var sum = document.createElement('summary'); sum.textContent = '格闘武器（右手に装着）';
  det.appendChild(sum);

  var row = document.createElement('div'); row.className = 'row';
  var none = document.createElement('button');
  none.type = 'button'; none.className = 'act small'; none.textContent = 'なし';
  none.addEventListener('click', function(){ disarm(); });
  row.appendChild(none); weaponBtns.__none = none;
  Object.keys(MELEE_WEAPONS).forEach(function(id){
    if (MELEE_WEAPONS[id].slot) return; /* 拳・盾は専用セクションへ */
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'act small'; b.textContent = MELEE_WEAPONS[id].label;
    b.addEventListener('click', function(){ arm(id); });
    row.appendChild(b); weaponBtns[id] = b;
  });
  det.appendChild(row);

  var vrow = document.createElement('div'); vrow.className = 'row';
  var lab = document.createElement('span');
  lab.style.cssText = 'font-size:11px;opacity:.85;';
  lab.textContent = '色：';
  variantSel = document.createElement('select');
  variantSel.style.cssText = 'font-size:11px;padding:2px;';
  variantSel.addEventListener('change', function(){ setVariant(variantSel.value); });
  vrow.appendChild(lab); vrow.appendChild(variantSel);
  var lab2 = document.createElement('span');
  lab2.style.cssText = 'font-size:11px;opacity:.85;margin-left:10px;';
  lab2.textContent = '手の形：';
  poseSel = document.createElement('select');
  poseSel.style.cssText = 'font-size:11px;padding:2px;';
  [['', 'おまかせ（武器連動）'], ['grip', '握り'], ['grip_loose', 'ゆる握り'],
   ['grip_tight', '強く握る'], ['open', '開く']].forEach(function(pair){
    var op = document.createElement('option');
    op.value = pair[0]; op.textContent = pair[1];
    poseSel.appendChild(op);
  });
  poseSel.addEventListener('change', function(){
    state.poseOverride = poseSel.value ? poseSel.value : null;
  });
  vrow.appendChild(lab2); vrow.appendChild(poseSel);
  det.appendChild(vrow);

  anchor.parentNode.insertBefore(det, anchor);
  var fs = makeLayerSection('拳（両手に装着）', 'fist', fistBtns,
    function(id){ armFist(id); }, function(){ disarmFist(); },
    function(v){ if (state.fist){ state.variant[state.fist] = v; ensurePivot(state.fist, v, 'F'); ensurePivot(state.fist, v, 'L'); applyVisibility(); } });
  fistVarSel = fs.sel;
  anchor.parentNode.insertBefore(fs.det, anchor);
  var ss2 = makeLayerSection('盾（左手に装着）', 'shield', shieldBtns,
    function(id){ armShield(id); }, function(){ disarmShield(); },
    function(v){ if (state.shield){ state.variant[state.shield] = v; ensurePivot(state.shield, v, 'L'); applyVisibility(); } });
  shieldVarSel = ss2.sel;
  anchor.parentNode.insertBefore(ss2.det, anchor);
  syncUi();
  return true;
}
if (typeof document !== 'undefined'){
  if (!injectUi()){
    var tries = 0;
    var iv = setInterval(function(){
      tries++;
      if (injectUi() || tries > 40) clearInterval(iv);
    }, 200);
  }
}
if (typeof requestAnimationFrame !== 'undefined' && typeof THREE !== 'undefined'){
  requestAnimationFrame(watcher);
}
})(window.VRMViewer = window.VRMViewer || {});
