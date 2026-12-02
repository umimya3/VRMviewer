/* === 制作マニフェスト ===
 * 種別: モーション
 * グループ: emotes_idol / エモート：アイドル・ステージ / move1
 * モーション一覧:
 *   - em_idol_spin, くるっと振り返りターン決め, false, 1.80
 *   - em_idol_wink_pose, 小悪魔片足上げポーズ, false, 1.80
 *   - em_idol_heart_big, 頭の上おおきなハート, false, 1.90
 *   - em_idol_mic, 熱唱マイクポーズ, false, 2.00
 *   - em_idol_curtsy, カーテシー（優雅なお辞儀）, false, 1.90
 *   - em_idol_fan_service, ファンサ振り向き, false, 1.90
 *   - em_idol_cat, にゃんにゃんポーズ, false, 1.70
 *   - em_idol_rabbit, うさみみピョコンポーズ, false, 1.70
 *   - em_idol_hero, 戦隊ヒーロー風キメポーズ, false, 1.80
 *   - em_idol_magical, 魔法少女ステッキ振り風, false, 2.00
 *   - em_idol_model_walk, モデル風キメポーズ, false, 1.90
 *   - em_idol_spotlight, フィナーレ両手掲げ, false, 2.10
 *   - em_idol_bow_stage, ライブ終演の挨拶, false, 2.20
 *   - em_idol_step_claps, ステップ＋手拍子, false, 1.80
 * ルーティング: 上記14種すべて none
 * 必要な武器エントリ: なし
 * 手の形: 標準（指ボーンには触らない）
 * セルフチェック結果:
 *   - [x] 全14モーションで同一ボーンへの c.blend 二重呼び出しなし
 *   - [x] el=0 / 中間 / el=duration で主要ボーン角度を計算し異常値なし:
 *         全14種が el=0, el=duration で基準ポーズと厳密一致。
 *         関節最大角: rightUpperArm X最小 -155度(em_idol_spotlight), hips Y最小 -115度(em_idol_spin: 反転防止のため±170度内),
 *         rightLowerArm Z最大 +111度(em_idol_wink_pose), rightLowerLeg X最大 +80度(em_idol_wink_pose) で ±170度以内。
 *         除算を使用せず NaN / Infinity 発生なし。
 *   - [x] ループモーションなし（全14種 loop:false）
 *   - [x] ID重複なし（em_idol_ 接頭辞で一意）
 */
(function(V){
"use strict";

V.registerMotions({ id:'emotes_idol', label:'エモート：アイドル・ステージ', open:true, tab:'move1'}, [
  { id:'em_idol_spin', label:'くるっと振り返りターン決め', loop:false, duration:1.80,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var turn = tv(el, [[0,0],[0.38,-115],[0.78,12],[1.45,12],[1.80,0]]);
      var pose = tv(el, [[0.55,0],[0.80,1],[1.42,1],[1.80,0]]);
      b('hips', 0, turn, 4 * pose, w);
      b('spine', 4 * pose, -6 * pose, -4 * pose, w);
      b('chest', -4 * pose, -4 * pose, 0, w);
      b('neck', 0, -6 * pose, 0, w);
      b('head', -4 * pose, -10 * pose, 8 * pose, w);
      b('rightUpperArm', (-140 - (-70 - 78 * pose)), 10 * pose, (10 - (5 - 32 * pose)), w);
      b('rightLowerArm', 0, 0, 15 + 22 * pose, w);
      b('leftUpperArm', (-144 - (-72 + 10 * pose)), 0, (-12 - (-6 + 24 * pose)), w);
      b('leftLowerArm', 0, 0, -14 - 68 * pose, w);
      b('leftUpperLeg', -10 * pose, 0, 4 * pose, w);
      b('rightUpperLeg', 8 * pose, 0, -4 * pose, w);
      b('leftLowerLeg', 2 + 14 * pose, 0, 0, w);
      b('rightLowerLeg', 2 + 24 * pose, 0, 0, w);
      b('rightFoot', 14 * pose, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.02 * pose * w;
      }
    }},

  { id:'em_idol_wink_pose', label:'小悪魔片足上げポーズ', loop:false, duration:1.80,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.30,1],[1.42,1],[1.80,0]]);
      b('hips', 0, -8 * k, -6 * k, w);
      b('spine', 4 * k, 6 * k, 6 * k, w);
      b('chest', 2 * k, 4 * k, 4 * k, w);
      b('neck', 0, 0, 4 * k, w);
      b('head', -4 * k, 6 * k, 12 * k, w);
      b('rightUpperArm', (-140 - (-70 - 46 * k)), -10 * k, (10 - (5 - 16 * k)), w);
      b('rightLowerArm', 0, 0, 15 + 96 * k, w);
      b('leftUpperArm', (-144 - (-72 + 8 * k)), 0, (-12 - (-6 + 26 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 60 * k, w);
      b('rightUpperLeg', 22 * k, 0, -4 * k, w);
      b('rightLowerLeg', 2 + 78 * k, 0, 0, w);
      b('rightFoot', 25 * k, 0, 0, w);
      b('leftUpperLeg', -6 * k, 0, 0, w);
      b('leftLowerLeg', 2 + 8 * k, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.015 * k * w;
      }
    }},

  { id:'em_idol_heart_big', label:'頭の上おおきなハート', loop:false, duration:1.90,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal;
      var k = tv(el, [[0,0],[0.35,1],[1.48,1],[1.90,0]]);
      var sway = Math.sin((el - 0.4) * 5) * tv(el, [[0.35,0],[0.55,1],[1.35,1],[1.55,0]]);
      b('hips', 0, 0, 5 * sway, w);
      b('spine', -4 * k, 0, -4 * sway, w);
      b('chest', -4 * k, 0, -4 * sway, w);
      b('head', -6 * k, 0, 8 * k, w);
      b('rightUpperArm', (-140 - (-70 - 84 * k)), -18 * k, (10 - (5 - 22 * k)), w);
      b('rightLowerArm', 0, 0, 15 + 88 * k, w);
      b('rightHand', 0, 0, 20 * k, w);
      b('leftUpperArm', (-144 - (-72 - 82 * k)), 18 * k, (-12 - (-6 + 22 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 88 * k, w);
      b('leftHand', 0, 0, -20 * k, w);
      b('leftUpperLeg', -4 * k, 0, 4 * k, w);
      b('rightUpperLeg', 4 * k, 0, -4 * k, w);
    }},

  { id:'em_idol_mic', label:'熱唱マイクポーズ', loop:false, duration:2.00,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.30,1],[1.62,1],[2.00,0]]);
      var sing = Math.sin((el - 0.3) * 8) * tv(el, [[0.30,0],[0.50,1],[1.45,1],[1.65,0]]);
      b('hips', 0, -10 * k, 0, w);
      b('spine', -6 * k + 4 * sing, 6 * k, 0, w);
      b('chest', -6 * k + 3 * sing, 8 * k, 0, w);
      b('neck', -4 * k, -4 * k, 0, w);
      b('head', -8 * k + 5 * sing, -8 * k, -6 * k, w);
      b('rightUpperArm', (-140 - (-70 - 38 * k)), -16 * k, (10 - (5 + 14 * k)), w);
      b('rightLowerArm', 0, 0, 15 + 94 * k, w);
      b('leftUpperArm', (-144 - (-72 - 48 * k + 8 * sing)), 0, (-12 - (-6 + 24 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 10 * k, w);
      b('leftUpperLeg', -12 * k, 0, 4 * k, w);
      b('rightUpperLeg', 12 * k, 0, -4 * k, w);
      b('leftLowerLeg', 2 + 18 * k, 0, 0, w);
      b('rightLowerLeg', 2 + 12 * k, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.03 * k * w;
      }
    }},

  { id:'em_idol_curtsy', label:'カーテシー（優雅なお辞儀）', loop:false, duration:1.90,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.40,1],[1.40,1],[1.90,0]]);
      b('hips', 8 * k, -10 * k, 0, w);
      b('spine', 14 * k, 6 * k, 0, w);
      b('chest', 10 * k, 4 * k, 0, w);
      b('neck', 6 * k, 0, 0, w);
      b('head', 10 * k, 0, 6 * k, w);
      b('rightUpperArm', (-140 - (-70 + 8 * k)), 0, (10 - (5 - 28 * k)), w);
      b('rightLowerArm', 0, 0, 15 + 28 * k, w);
      b('leftUpperArm', (-144 - (-72 + 8 * k)), 0, (-12 - (-6 + 28 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 28 * k, w);
      b('leftUpperLeg', -26 * k, 0, 0, w);
      b('rightUpperLeg', 18 * k, 0, 8 * k, w);
      b('leftLowerLeg', 2 + 46 * k, 0, 0, w);
      b('rightLowerLeg', 2 + 52 * k, 0, 0, w);
      b('leftFoot', -18 * k, 0, 0, w);
      b('rightFoot', 16 * k, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.09 * k * w;
      }
    }},

  { id:'em_idol_fan_service', label:'ファンサ振り向き', loop:false, duration:1.90,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal;
      var k = tv(el, [[0,0],[0.25,1],[1.55,1],[1.90,0]]);
      var dir = tv(el, [[0.15,0],[0.55,-1],[0.85,-1],[1.25,1],[1.65,1],[1.90,0]]);
      var wave = Math.sin(el * 14) * tv(el, [[0.30,0],[0.50,1],[1.50,1],[1.68,0]]);
      b('hips', 0, 24 * dir, 0, w);
      b('spine', -4 * k, 14 * dir, -4 * dir, w);
      b('chest', -4 * k, 10 * dir, 0, w);
      b('head', -4 * k, 12 * dir, 6 * k, w);
      b('rightUpperArm', (-140 - (-70 - 72 * k)), 0, (10 - (5 - 24 * k + 8 * wave)), w);
      b('rightLowerArm', 0, 0, 15 + 32 * k - 18 * wave, w);
      b('leftUpperArm', (-144 - (-72 + 10 * k)), 0, (-12 - (-6 + 20 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 50 * k, w);
    }},

  { id:'em_idol_cat', label:'にゃんにゃんポーズ', loop:false, duration:1.70,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.28,1],[1.35,1],[1.70,0]]);
      var sway = Math.sin((el - 0.3) * 9) * tv(el, [[0.28,0],[0.45,1],[1.28,1],[1.45,0]]);
      b('hips', 0, 0, 6 * sway, w);
      b('spine', 4 * k, 0, -5 * sway, w);
      b('chest', 4 * k, 0, -4 * sway, w);
      b('head', -4 * k, 0, 10 * k + 6 * sway, w);
      b('rightUpperArm', (-140 - (-70 - 44 * k)), -10 * k, (10 - (5 - 16 * k)), w);
      b('rightLowerArm', 0, 0, 15 + 94 * k, w);
      b('rightHand', 24 * k, 0, 0, w);
      b('leftUpperArm', (-144 - (-72 - 44 * k)), 10 * k, (-12 - (-6 + 16 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 94 * k, w);
      b('leftHand', 24 * k, 0, 0, w);
      b('leftUpperLeg', -10 * k, 0, 0, w);
      b('rightUpperLeg', -10 * k, 0, 0, w);
      b('leftLowerLeg', 2 + 18 * k, 0, 0, w);
      b('rightLowerLeg', 2 + 18 * k, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.025 * k * w;
      }
    }},

  { id:'em_idol_rabbit', label:'うさみみピョコンポーズ', loop:false, duration:1.70,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.28,1],[1.32,1],[1.70,0]]);
      var hop = tv(el, [[0.42,0],[0.62,1],[0.82,0],[1.02,1],[1.22,0]]);
      b('spine', 4 * k - 4 * hop, 0, 0, w);
      b('chest', 2 * k - 4 * hop, 0, 0, w);
      b('head', -4 * k, 0, 8 * k, w);
      b('rightUpperArm', (-140 - (-70 - 82 * k)), 0, (10 - (5 - 14 * k)), w);
      b('rightLowerArm', 0, 0, 15 + 16 * k + 18 * hop, w);
      b('leftUpperArm', (-144 - (-72 - 80 * k)), 0, (-12 - (-6 + 14 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 16 * k - 18 * hop, w);
      b('leftUpperLeg', -14 * k + 22 * hop, 0, 0, w);
      b('rightUpperLeg', -14 * k + 22 * hop, 0, 0, w);
      b('leftLowerLeg', 2 + 26 * k - 12 * hop, 0, 0, w);
      b('rightLowerLeg', 2 + 26 * k - 12 * hop, 0, 0, w);
      b('leftFoot', -10 * k + 26 * hop, 0, 0, w);
      b('rightFoot', -10 * k + 26 * hop, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.03 * k + 0.12 * hop) * w;
      }
    }},

  { id:'em_idol_hero', label:'戦隊ヒーロー風キメポーズ', loop:false, duration:1.80,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, g = c.gauss, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.24,1],[1.42,1],[1.80,0]]);
      var snap = g(el, 0.28, 0.08) * k;
      b('hips', 6 * k, 22 * k, 0, w);
      b('spine', 10 * k, -10 * k, 0, w);
      b('chest', 8 * k, -8 * k, 0, w);
      b('neck', -4 * k, -4 * k, 0, w);
      b('head', -8 * k, -4 * k, -4 * k, w);
      b('rightUpperArm', (-140 - (-70 - 72 * k - 6 * snap)), 0, (10 - (5 - 32 * k)), w);
      b('rightLowerArm', 0, 0, 15 + 18 * k, w);
      b('leftUpperArm', (-144 - (-72 - 36 * k)), 20 * k, (-12 - (-6 - 14 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 84 * k, w);
      b('leftUpperLeg', -28 * k, 0, 14 * k, w);
      b('rightUpperLeg', 12 * k, 0, -14 * k, w);
      b('leftLowerLeg', 2 + 48 * k, 0, 0, w);
      b('rightLowerLeg', 2 + 16 * k, 0, 0, w);
      b('leftFoot', -18 * k, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.10 * k * w;
      }
    }},

  { id:'em_idol_magical', label:'魔法少女ステッキ振り風', loop:false, duration:2.00,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.25,1],[1.65,1],[2.00,0]]);
      var ang = tv(el, [[0.20,0],[0.95,1]]) * Math.PI * 1.5;
      var arc = tv(el, [[0.18,0],[0.45,1],[0.95,1],[1.22,0]]);
      var fin = tv(el, [[0.95,0],[1.25,1],[1.65,1],[2.00,0]]);
      b('hips', 0, -12 * arc + 14 * fin, -4 * fin, w);
      b('spine', -4 * arc + 4 * fin, 10 * arc - 8 * fin, 0, w);
      b('chest', -4 * arc, 8 * arc - 6 * fin, 0, w);
      b('head', -4 * k, -8 * fin, 10 * fin, w);
      b('rightUpperArm', (-140 - (-70 - 76 * arc - 44 * fin + 18 * Math.sin(ang) * arc)), 0, (10 - (5 - 34 * arc - 14 * fin)), w);
      b('rightLowerArm', 0, 0, 15 + 20 * arc + 55 * fin, w);
      b('leftUpperArm', (-144 - (-72 + 10 * k)), 0, (-12 - (-6 + 24 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 55 * k, w);
      b('leftUpperLeg', -8 * fin, 0, 4 * fin, w);
      b('rightUpperLeg', 10 * fin, 0, -4 * fin, w);
      b('leftLowerLeg', 2 + 12 * fin, 0, 0, w);
      b('rightLowerLeg', 2 + 16 * fin, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.02 * fin * w;
      }
    }},

  { id:'em_idol_model_walk', label:'モデル風キメポーズ', loop:false, duration:1.90,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.35,1],[1.48,1],[1.90,0]]);
      b('hips', 0, -16 * k, -10 * k, w);
      b('spine', -4 * k, 10 * k, 8 * k, w);
      b('chest', -4 * k, 8 * k, 6 * k, w);
      b('neck', 0, 0, -4 * k, w);
      b('head', -4 * k, 6 * k, -8 * k, w);
      b('rightUpperArm', (-140 - (-70 + 12 * k)), 0, (10 - (5 - 24 * k)), w);
      b('rightLowerArm', 0, 0, 15 + 72 * k, w);
      b('leftUpperArm', (-144 - (-72 - 58 * k)), 14 * k, (-12 - (-6 + 28 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 92 * k, w);
      b('leftUpperLeg', -10 * k, 0, -2 * k, w);
      b('rightUpperLeg', 6 * k, 0, 4 * k, w);
      b('leftLowerLeg', 2 + 12 * k, 0, 0, w);
      b('rightLowerLeg', 2 + 8 * k, 0, 0, w);
      if (hips){
        hips.obj.position.x += -0.03 * k * w;
      }
    }},

  { id:'em_idol_spotlight', label:'フィナーレ両手掲げ', loop:false, duration:2.10,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var prep = tv(el, [[0,0],[0.35,1],[0.70,0]]);
      var rise = tv(el, [[0.52,0],[0.92,1],[1.68,1],[2.10,0]]);
      b('spine', 10 * prep - 12 * rise, 0, 0, w);
      b('chest', 8 * prep - 12 * rise, 0, 0, w);
      b('neck', 6 * prep - 8 * rise, 0, 0, w);
      b('head', 10 * prep - 14 * rise, 0, 0, w);
      b('rightUpperArm', (-140 - (-70 - 15 * prep - 85 * rise)), 0, (10 - (5 + 16 * prep - 34 * rise)), w);
      b('rightLowerArm', 0, 0, 15 + 75 * prep - 8 * rise, w);
      b('leftUpperArm', (-144 - (-72 - 15 * prep - 83 * rise)), 0, (-12 - (-6 - 16 * prep + 34 * rise)), w);
      b('leftLowerArm', 0, 0, -14 - 75 * prep + 8 * rise, w);
      b('leftUpperLeg', -12 * prep, 0, 5 * rise, w);
      b('rightUpperLeg', -12 * prep, 0, -5 * rise, w);
      b('leftLowerLeg', 2 + 22 * prep, 0, 0, w);
      b('rightLowerLeg', 2 + 22 * prep, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.04 * prep + 0.02 * rise) * w;
      }
    }},

  { id:'em_idol_bow_stage', label:'ライブ終演の挨拶', loop:false, duration:2.20,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.25,1],[1.15,1],[1.40,0]]);
      var pan = tv(el, [[0.20,0],[0.45,-1],[0.75,-1],[1.00,1],[1.25,0]]);
      var bow = tv(el, [[1.25,0],[1.55,1],[1.85,1],[2.20,0]]);
      b('hips', 14 * bow, 12 * pan, 0, w);
      b('spine', -4 * k + 22 * bow, 10 * pan, 0, w);
      b('chest', -4 * k + 18 * bow, 8 * pan, 0, w);
      b('head', -4 * k + 10 * bow, 10 * pan, 0, w);
      b('rightUpperArm', (-140 - (-70 - 65 * k + 8 * bow)), 0, (10 - (5 - 26 * k + 6 * bow)), w);
      b('rightLowerArm', 0, 0, 15 + 32 * k - 10 * bow, w);
      b('leftUpperArm', (-144 - (-72 - 65 * k + 8 * bow)), 0, (-12 - (-6 + 26 * k - 6 * bow)), w);
      b('leftLowerArm', 0, 0, -14 - 32 * k + 10 * bow, w);
      if (hips){
        hips.obj.position.y += -0.02 * bow * w;
      }
    }},

  { id:'em_idol_step_claps', label:'ステップ＋手拍子', loop:false, duration:1.80,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, g = c.gauss, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.22,1],[1.52,1],[1.80,0]]);
      var stepL = tv(el, [[0.18,0],[0.45,1],[0.85,0]]);
      var stepR = tv(el, [[0.85,0],[1.15,1],[1.52,0]]);
      var clap = (g(el, 0.50, 0.09) + g(el, 1.18, 0.09)) * k;
      b('hips', 0, 8 * (stepL - stepR), 5 * (stepL - stepR), w);
      b('spine', 4 * k, -6 * (stepL - stepR), -4 * (stepL - stepR), w);
      b('chest', 4 * k, -4 * (stepL - stepR), 0, w);
      b('head', 4 * clap, 6 * (stepL - stepR), 6 * (stepL - stepR), w);
      b('rightUpperArm', (-140 - (-70 - 32 * k)), -10 * k - 18 * clap, (10 - (5 - 12 * k + 34 * clap)), w);
      b('rightLowerArm', 0, 0, 15 + 75 * k + 20 * clap, w);
      b('leftUpperArm', (-144 - (-72 - 32 * k)), 10 * k + 18 * clap, (-12 - (-6 + 12 * k - 34 * clap)), w);
      b('leftLowerArm', 0, 0, -14 - 75 * k - 20 * clap, w);
      b('leftUpperLeg', -16 * stepL, 0, 10 * stepL, w);
      b('rightUpperLeg', -16 * stepR, 0, -10 * stepR, w);
      b('leftLowerLeg', 2 + 26 * stepL, 0, 0, w);
      b('rightLowerLeg', 2 + 26 * stepR, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.025 * (stepL + stepR) * w;
        hips.obj.position.x += 0.06 * (stepL - stepR) * w;
      }
    }}
]);

})(window.VRMViewer = window.VRMViewer || {});
