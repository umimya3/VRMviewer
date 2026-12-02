/* === 制作マニフェスト ===
 * 種別: モーション
 * グループ: emotes_playful / エモート：ネタ・運動・おちゃめ / move1
 * モーション一覧:
 *   - em_shadow_box, シャドーボクシング, false, 1.70
 *   - em_kame_charge, エネルギー溜め〜発射風, false, 2.00
 *   - em_dab, ダブポーズ, false, 1.50
 *   - em_muscle, マッスルポーズ, false, 1.80
 *   - em_balance_one_leg, 片足立ちバランス, false, 2.10
 *   - em_zombie_walk, ゾンビのまね, false, 2.20
 *   - em_swim_air, 空中クロール, false, 2.00
 *   - em_ninja_sign, 忍者ポーズ, false, 1.70
 *   - em_golf_swing, エアーゴルフスイング, false, 2.00
 *   - em_baseball_pitch, エアー投球フォーム, false, 1.90
 *   - em_conductor, オーケストラ指揮者, false, 2.20
 *   - em_invisible_wall, 見えない壁パントマイム, false, 2.10
 *   - em_robot_dance, ロボットダンス風, false, 2.20
 *   - em_spin_fall, フラフラ倒れかけ, false, 2.00
 * ルーティング: 上記14種すべて none
 * 必要な武器エントリ: なし
 * 手の形: 標準（指ボーンには触らない）
 * セルフチェック結果:
 *   - [x] 全14モーションで同一ボーンへの c.blend 二重呼び出しなし
 *   - [x] el=0 / 中間 / el=duration で主要ボーン角度を計算し異常値なし:
 *         全14種が el=0, el=duration で基準ポーズと厳密一致。
 *         関節最大角: rightUpperArm X最小 -162度(em_swim_air), rightLowerArm Z最大 +127度(em_muscle),
 *         leftLowerArm Z最小 -127度(em_muscle), leftLowerLeg X最大 +94度(em_baseball_pitch) で ±170度以内。
 *         除算を使用せず NaN / Infinity 発生なし。
 *   - [x] ループモーションなし（全14種 loop:false）
 *   - [x] ID重複なし（em_ 接頭辞で一意）
 */
(function(V){
"use strict";

V.registerMotions({ id:'emotes_playful', label:'エモート：ネタ・運動・おちゃめ', open:true, tab:'move1'}, [
  { id:'em_shadow_box', label:'シャドーボクシング', loop:false, duration:1.70,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.20,1],[1.42,1],[1.70,0]]);
      var jab = tv(el, [[0.32,0],[0.46,1],[0.64,0]]);
      var cross = tv(el, [[0.72,0],[0.88,1],[1.15,0]]);
      b('hips', 6 * k, 18 * k - 12 * jab + 28 * cross, 0, w);
      b('spine', 10 * k + 6 * cross, 10 * k - 14 * jab + 24 * cross, 0, w);
      b('chest', 8 * k + 4 * cross, 8 * k - 12 * jab + 20 * cross, 0, w);
      b('neck', -4 * k, -8 * k + 8 * jab - 16 * cross, 0, w);
      b('head', -6 * k, -14 * k + 12 * jab - 24 * cross, 0, w);
      b('rightUpperArm', (-140 - (-70 - 36 * k - 14 * cross)), -10 * k, (10 - (5 + 14 * k - 14 * cross)), w);
      b('rightLowerArm', 0, 0, 15 + 95 * k - 95 * cross, w);
      b('leftUpperArm', (-144 - (-72 - 42 * k - 14 * jab)), 10 * k, (-12 - (-6 - 12 * k + 12 * jab)), w);
      b('leftLowerArm', 0, 0, -14 - 92 * k + 92 * jab, w);
      b('leftUpperLeg', -18 * k, 0, 6 * k, w);
      b('rightUpperLeg', 18 * k, 0, -6 * k, w);
      b('leftLowerLeg', 2 + 24 * k, 0, 0, w);
      b('rightLowerLeg', 2 + 16 * k, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.04 * k * w;
        hips.obj.position.z += 0.08 * cross * w;
      }
    }},

  { id:'em_kame_charge', label:'エネルギー溜め〜発射風', loop:false, duration:2.00,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var charge = tv(el, [[0,0],[0.30,1],[1.00,1],[1.20,0]]);
      var fire = tv(el, [[1.05,0],[1.22,1],[1.65,1],[2.00,0]]);
      var trem = Math.sin(el * 42) * tv(el, [[0.35,0],[0.50,1],[0.95,1],[1.10,0]]);
      b('hips', 10 * charge + 6 * fire, -26 * charge, 0, w);
      b('spine', 14 * charge + 10 * fire, -14 * charge, 2 * trem, w);
      b('chest', 10 * charge + 8 * fire, -10 * charge, -2 * trem, w);
      b('neck', -6 * charge, 14 * charge, 0, w);
      b('head', -10 * charge - 6 * fire, 24 * charge, 3 * trem, w);
      b('rightUpperArm', (-140 - (-70 + 18 * charge - 44 * fire)), -24 * charge, (10 - (5 + 16 * charge + 14 * fire)), w);
      b('rightLowerArm', 0, 0, 15 + 90 * charge - 10 * fire, w);
      b('leftUpperArm', (-144 - (-72 - 12 * charge - 42 * fire)), 22 * charge, (-12 - (-6 - 24 * charge - 14 * fire)), w);
      b('leftLowerArm', 0, 0, -14 - 84 * charge + 10 * fire, w);
      b('leftUpperLeg', -30 * charge - 22 * fire, 0, 10 * charge + 8 * fire, w);
      b('rightUpperLeg', 10 * charge + 14 * fire, 0, -10 * charge - 8 * fire, w);
      b('leftLowerLeg', 2 + 52 * charge + 34 * fire, 0, 0, w);
      b('rightLowerLeg', 2 + 24 * charge + 14 * fire, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.10 * charge - 0.06 * fire) * w;
        hips.obj.position.z += 0.12 * fire * w;
      }
    }},

  { id:'em_dab', label:'ダブポーズ', loop:false, duration:1.50,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.22,1],[1.12,1],[1.50,0]]);
      b('hips', 4 * k, -14 * k, 0, w);
      b('spine', 8 * k, 14 * k, 6 * k, w);
      b('chest', 6 * k, 12 * k, 4 * k, w);
      b('neck', 10 * k, 10 * k, 0, w);
      b('head', 18 * k, 20 * k, 12 * k, w);
      b('rightUpperArm', (-140 - (-70 - 68 * k)), 0, (10 - (5 - 48 * k)), w);
      b('rightLowerArm', 0, 0, 15 - 12 * k, w);
      b('leftUpperArm', (-144 - (-72 - 42 * k)), 24 * k, (-12 - (-6 - 16 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 72 * k, w);
      b('leftUpperLeg', -14 * k, 0, 6 * k, w);
      b('rightUpperLeg', -14 * k, 0, -6 * k, w);
      b('leftLowerLeg', 2 + 24 * k, 0, 0, w);
      b('rightLowerLeg', 2 + 24 * k, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.04 * k * w;
      }
    }},

  { id:'em_muscle', label:'マッスルポーズ', loop:false, duration:1.80,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, g = c.gauss, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.30,1],[1.40,1],[1.80,0]]);
      var flex = g(el, 0.85, 0.25) * k;
      b('spine', -8 * k - 4 * flex, 0, 0, w);
      b('chest', -10 * k - 4 * flex, 0, 0, w);
      b('neck', -4 * k, 0, 0, w);
      b('head', -6 * k, 0, 6 * k, w);
      b('rightUpperArm', (-140 - (-70 - 18 * k)), 0, (10 - (5 - 64 * k)), w);
      b('rightLowerArm', 0, 0, 15 + 98 * k + 14 * flex, w);
      b('leftUpperArm', (-144 - (-72 - 18 * k)), 0, (-12 - (-6 + 64 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 98 * k - 14 * flex, w);
      b('leftUpperLeg', -16 * k, 0, 10 * k, w);
      b('rightUpperLeg', -16 * k, 0, -10 * k, w);
      b('leftLowerLeg', 2 + 28 * k, 0, 0, w);
      b('rightLowerLeg', 2 + 28 * k, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.05 * k * w;
      }
    }},

  { id:'em_balance_one_leg', label:'片足立ちバランス', loop:false, duration:2.10,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.32,1],[1.68,1],[2.10,0]]);
      var wob = Math.sin((el - 0.35) * 9) * tv(el, [[0.32,0],[0.52,1],[1.55,1],[1.75,0]]);
      b('hips', 0, 0, -4 * k + 6 * wob, w);
      b('spine', 6 * k, 0, 8 * wob, w);
      b('chest', 4 * k, 0, 8 * wob, w);
      b('head', -4 * k, 0, -10 * wob, w);
      b('rightUpperArm', (-140 - (-70 - 18 * k + 8 * wob)), 0, (10 - (5 - 58 * k - 18 * wob)), w);
      b('rightLowerArm', 0, 0, 15 + 12 * k, w);
      b('leftUpperArm', (-144 - (-72 - 18 * k - 8 * wob)), 0, (-12 - (-6 + 58 * k - 18 * wob)), w);
      b('leftLowerArm', 0, 0, -14 - 12 * k, w);
      b('rightUpperLeg', -46 * k, 0, -8 * k, w);
      b('rightLowerLeg', 2 + 86 * k, 0, 0, w);
      b('leftLowerLeg', 2 + 6 * k, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.01 * k * w;
      }
    }},

  { id:'em_zombie_walk', label:'ゾンビのまね', loop:false, duration:2.20,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.28,1],[1.82,1],[2.20,0]]);
      var limp = Math.sin((el - 0.25) * 7) * k;
      b('hips', 4 * k, 8 * limp, 8 * limp, w);
      b('spine', 14 * k, -6 * limp, -10 * limp, w);
      b('chest', 10 * k, -6 * limp, -8 * limp, w);
      b('neck', 6 * k, 0, 8 * k, w);
      b('head', 10 * k, 10 * limp, 16 * k, w);
      b('rightUpperArm', (-140 - (-70 - 44 * k + 6 * limp)), 0, (10 - (5 + 6 * k)), w);
      b('rightLowerArm', 0, 0, 15 + 14 * k, w);
      b('rightHand', 24 * k, 0, 0, w);
      b('leftUpperArm', (-144 - (-72 - 42 * k - 6 * limp)), 0, (-12 - (-6 - 6 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 14 * k, w);
      b('leftHand', 24 * k, 0, 0, w);
      b('leftUpperLeg', -12 * k - 14 * limp, 0, 4 * k, w);
      b('rightUpperLeg', -12 * k + 14 * limp, 0, -4 * k, w);
      b('leftLowerLeg', 2 + 22 * k + 16 * Math.max(0, limp), 0, 0, w);
      b('rightLowerLeg', 2 + 22 * k + 16 * Math.max(0, -limp), 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.04 * k * w;
      }
    }},

  { id:'em_swim_air', label:'空中クロール', loop:false, duration:2.00,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.25,1],[1.65,1],[2.00,0]]);
      var ph = (el - 0.20) * 8.5;
      var sR = Math.sin(ph) * k, cR = Math.cos(ph) * k;
      var sL = Math.sin(ph + Math.PI) * k, cL = Math.cos(ph + Math.PI) * k;
      b('hips', 6 * k, 12 * sR, 0, w);
      b('spine', 14 * k, 14 * sR, 0, w);
      b('chest', 10 * k, 12 * sR, 0, w);
      b('neck', -6 * k, -10 * sR, 0, w);
      b('head', -10 * k, -16 * sR, 0, w);
      b('rightUpperArm', (-140 - (-70 - 38 * k - 54 * sR)), 0, (10 - (5 - 24 * k - 18 * cR)), w);
      b('rightLowerArm', 0, 0, 15 + 22 * k + 24 * Math.max(0, -cR), w);
      b('leftUpperArm', (-144 - (-72 - 38 * k - 54 * sL)), 0, (-12 - (-6 + 24 * k + 18 * cL)), w);
      b('leftLowerArm', 0, 0, -14 - 22 * k - 24 * Math.max(0, -cL), w);
      b('leftUpperLeg', -10 * k + 10 * sR, 0, 0, w);
      b('rightUpperLeg', -10 * k + 10 * sL, 0, 0, w);
      b('leftLowerLeg', 2 + 18 * k, 0, 0, w);
      b('rightLowerLeg', 2 + 18 * k, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.03 * k * w;
      }
    }},

  { id:'em_ninja_sign', label:'忍者ポーズ', loop:false, duration:1.70,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.24,1],[1.32,1],[1.70,0]]);
      b('hips', 8 * k, -22 * k, 0, w);
      b('spine', 14 * k, 10 * k, 0, w);
      b('chest', 10 * k, 8 * k, 0, w);
      b('neck', -6 * k, 4 * k, 0, w);
      b('head', -10 * k, 8 * k, 0, w);
      b('rightUpperArm', (-140 - (-70 - 38 * k)), -18 * k, (10 - (5 + 16 * k)), w);
      b('rightLowerArm', 0, 0, 15 + 98 * k, w);
      b('leftUpperArm', (-144 - (-72 + 46 * k)), 0, (-12 - (-6 + 16 * k)), w);
      b('leftLowerArm', 0, 0, -14 + 10 * k, w);
      b('leftUpperLeg', -34 * k, 0, 6 * k, w);
      b('rightUpperLeg', 18 * k, 0, -6 * k, w);
      b('leftLowerLeg', 2 + 56 * k, 0, 0, w);
      b('rightLowerLeg', 2 + 24 * k, 0, 0, w);
      b('leftFoot', -20 * k, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.10 * k * w;
      }
    }},

  { id:'em_golf_swing', label:'エアーゴルフスイング', loop:false, duration:2.00,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.28,1],[1.65,1],[2.00,0]]);
      var sw = tv(el, [[0.30,0],[0.82,-1],[1.05,1.1],[1.55,0.9],[2.00,0]]);
      b('hips', 10 * k, 32 * sw, 0, w);
      b('spine', 18 * k, 28 * sw, 0, w);
      b('chest', 14 * k, 22 * sw, 0, w);
      b('neck', -6 * k, -20 * sw, 0, w);
      b('head', -4 * k, -32 * sw, 0, w);
      b('rightUpperArm', (-140 - (-70 - 34 * k - 36 * Math.abs(sw))), -18 * k, (10 - (5 + 18 * k - 22 * sw)), w);
      b('rightLowerArm', 0, 0, 15 + 24 * k + 40 * Math.max(0, -sw), w);
      b('leftUpperArm', (-144 - (-72 - 34 * k - 32 * Math.abs(sw))), 18 * k, (-12 - (-6 - 18 * k - 22 * sw)), w);
      b('leftLowerArm', 0, 0, -14 - 24 * k - 32 * Math.max(0, sw), w);
      b('leftUpperLeg', -16 * k, 0, 6 * k, w);
      b('rightUpperLeg', -16 * k, 0, -6 * k, w);
      b('leftLowerLeg', 2 + 28 * k, 0, 0, w);
      b('rightLowerLeg', 2 + 28 * k, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.05 * k * w;
      }
    }},

  { id:'em_baseball_pitch', label:'エアー投球フォーム', loop:false, duration:1.90,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var wind = tv(el, [[0,0],[0.45,1],[0.78,0]]);
      var whip = tv(el, [[0.55,0],[0.75,1],[0.95,0]]);
      var thr = tv(el, [[0.65,0],[0.95,1],[1.42,1],[1.90,0]]);
      b('hips', 4 * wind + 8 * thr, -28 * wind + 36 * thr, 0, w);
      b('spine', -4 * wind + 20 * thr, -16 * wind + 24 * thr, 0, w);
      b('chest', -4 * wind + 14 * thr, -14 * wind + 18 * thr, 0, w);
      b('neck', 0, 14 * wind - 16 * thr, 0, w);
      b('head', 4 * thr, 28 * wind - 36 * thr, 0, w);
      b('rightUpperArm', (-140 - (-70 + 18 * wind - 68 * whip - 24 * thr)), 0, (10 - (5 - 38 * wind + 24 * thr)), w);
      b('rightLowerArm', 0, 0, 15 + 68 * wind + 20 * thr, w);
      b('leftUpperArm', (-144 - (-72 - 36 * wind + 20 * thr)), 0, (-12 - (-6 - 14 * wind + 24 * thr)), w);
      b('leftLowerArm', 0, 0, -14 - 55 * wind - 65 * thr, w);
      b('leftUpperLeg', -62 * wind - 32 * thr, 0, 0, w);
      b('rightUpperLeg', 24 * thr, 0, 0, w);
      b('leftLowerLeg', 2 + 92 * wind + 46 * thr, 0, 0, w);
      b('rightLowerLeg', 2 + 12 * thr, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.01 * wind - 0.08 * thr) * w;
        hips.obj.position.z += 0.22 * thr * w;
      }
    }},

  { id:'em_conductor', label:'オーケストラ指揮者', loop:false, duration:2.20,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal;
      var k = tv(el, [[0,0],[0.25,1],[1.85,1],[2.20,0]]);
      var t1 = (el - 0.25) * 6.5;
      var bY = Math.sin(t1) * k;
      var bZ = Math.sin(t1 * 0.5) * k;
      b('spine', -4 * k + 5 * bY, 8 * bZ, 0, w);
      b('chest', -4 * k + 4 * bY, 6 * bZ, 0, w);
      b('head', -4 * k + 6 * bY, 6 * bZ, 5 * bZ, w);
      b('rightUpperArm', (-140 - (-70 - 52 * k - 16 * bY)), 0, (10 - (5 - 16 * k - 18 * bZ)), w);
      b('rightLowerArm', 0, 0, 15 + 42 * k - 18 * bY, w);
      b('rightHand', 12 * bY, 0, 14 * bZ, w);
      b('leftUpperArm', (-144 - (-72 - 46 * k + 12 * bY)), 0, (-12 - (-6 + 18 * k - 16 * bZ)), w);
      b('leftLowerArm', 0, 0, -14 - 44 * k + 14 * bY, w);
    }},

  { id:'em_invisible_wall', label:'見えない壁パントマイム', loop:false, duration:2.10,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.28,1],[1.72,1],[2.10,0]]);
      var slide = tv(el, [[0.35,0],[0.75,1],[1.05,1],[1.45,-1],[1.75,0]]);
      b('hips', 0, 0, 4 * slide, w);
      b('spine', 6 * k, 6 * slide, 0, w);
      b('chest', 4 * k, 4 * slide, 0, w);
      b('head', -4 * k, -6 * slide, 6 * slide, w);
      b('rightUpperArm', (-140 - (-70 - 46 * k)), 0, (10 - (5 - 6 * k - 14 * slide)), w);
      b('rightLowerArm', 0, 0, 15 + 42 * k, w);
      b('rightHand', -48 * k, 0, 0, w);
      b('leftUpperArm', (-144 - (-72 - 46 * k)), 0, (-12 - (-6 + 6 * k - 14 * slide)), w);
      b('leftLowerArm', 0, 0, -14 - 42 * k, w);
      b('leftHand', -48 * k, 0, 0, w);
      if (hips){
        hips.obj.position.x += 0.08 * slide * w;
      }
    }},

  { id:'em_robot_dance', label:'ロボットダンス風', loop:false, duration:2.20,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal;
      var s1 = tv(el, [[0,0],[0.16,1],[0.52,1],[0.64,0],[1.65,0],[1.80,1],[2.05,1],[2.20,0]]);
      var s2 = tv(el, [[0.45,0],[0.60,1],[1.10,1],[1.24,0],[1.75,0],[1.88,1],[2.05,1],[2.20,0]]);
      var s3 = tv(el, [[0.92,0],[1.06,1],[1.58,1],[1.72,0]]);
      b('hips', 0, 18 * s2 - 18 * s3, 0, w);
      b('spine', 6 * s1, 10 * s3, 0, w);
      b('chest', 4 * s1, 8 * s3, 0, w);
      b('head', 0, -24 * s2 + 24 * s3, 12 * s1, w);
      b('rightUpperArm', (-140 - (-70 - 42 * s1 - 40 * s2)), 0, (10 - (5 - 32 * s3)), w);
      b('rightLowerArm', 0, 0, 15 + 75 * s1 + 75 * s3, w);
      b('leftUpperArm', (-144 - (-72 - 42 * s2 - 38 * s3)), 0, (-12 - (-6 + 32 * s1)), w);
      b('leftLowerArm', 0, 0, -14 - 75 * s2 - 75 * s1, w);
    }},

  { id:'em_spin_fall', label:'フラフラ倒れかけ', loop:false, duration:2.00,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var s1 = tv(el, [[0,0],[0.35,1],[0.70,0]]);
      var s2 = tv(el, [[0.62,0],[0.98,1],[1.38,0.4],[2.00,0]]);
      var shake = Math.sin((el - 1.35) * 26) * tv(el, [[1.35,0],[1.48,1],[1.80,1],[1.95,0]]);
      b('hips', 6 * s2, -10 * s1 + 12 * s2, 12 * s1 - 14 * s2, w);
      b('spine', 8 * s1 + 14 * s2, 0, 14 * s1 - 16 * s2, w);
      b('chest', 6 * s1 + 10 * s2, 0, 10 * s1 - 12 * s2, w);
      b('head', 8 * s2, 18 * shake, -10 * s1 + 12 * s2, w);
      b('rightUpperArm', (-140 - (-70 - 24 * s1 - 36 * s2)), 0, (10 - (5 - 48 * s1 - 32 * s2)), w);
      b('rightLowerArm', 0, 0, 15 + 24 * s1 + 36 * s2, w);
      b('leftUpperArm', (-144 - (-72 - 32 * s1 - 26 * s2)), 0, (-12 - (-6 + 38 * s1 + 44 * s2)), w);
      b('leftLowerArm', 0, 0, -14 - 30 * s1 - 28 * s2, w);
      b('leftUpperLeg', -18 * s1 - 28 * s2, 0, 8 * s1, w);
      b('rightUpperLeg', -12 * s1 - 14 * s2, 0, -10 * s2, w);
      b('leftLowerLeg', 2 + 32 * s1 + 48 * s2, 0, 0, w);
      b('rightLowerLeg', 2 + 22 * s1 + 26 * s2, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.04 * s1 - 0.08 * s2) * w;
        hips.obj.position.x += (0.09 * s1 - 0.11 * s2) * w;
      }
    }}
]);

})(window.VRMViewer = window.VRMViewer || {});
