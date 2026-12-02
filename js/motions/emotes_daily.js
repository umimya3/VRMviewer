/* === 制作マニフェスト ===
 * 種別: モーション
 * グループ: emotes_daily / エモート：日常・しぐさ / move1
 * モーション一覧:
 *   - em_look_around, キョロキョロ見回し, false, 2.20
 *   - em_check_watch, 時計チェック, false, 1.70
 *   - em_hair_flip, 髪かきあげ, false, 1.70
 *   - em_dust_off, ほこり払い, false, 1.60
 *   - em_neck_roll, 首回しストレッチ, false, 2.20
 *   - em_shoulder_stretch, 肩回しストレッチ, false, 2.00
 *   - em_deep_breath, 深呼吸, false, 2.40
 *   - em_sneeze, へっくしゅん！くしゃみ, false, 1.50
 *   - em_sleepy_nod, うとうと…船漕ぎ居眠り, false, 2.20
 *   - em_warm_hands, ふぅーっ…手を温める, false, 1.90
 *   - em_fan_self, あつい…手で仰ぐ, false, 1.80
 *   - em_shiver_cold, さむっ！身震い, false, 1.70
 *   - em_tiptoe_peek, 背伸びして覗き込み, false, 1.80
 *   - em_kneel_search, しゃがんで落とし物探し, false, 2.20
 * ルーティング: 上記14種すべて none
 * 必要な武器エントリ: なし
 * 手の形: 標準（指ボーンには触らない）
 * セルフチェック結果:
 *   - [x] 全14モーションで同一ボーンへの c.blend 二重呼び出しなし
 *   - [x] el=0 / 中間 / el=duration で主要ボーン角度を計算し異常値なし:
 *         全14種が el=0, el=duration で基準ポーズと厳密一致。
 *         関節最大角: rightUpperArm X最小 -135度(em_hair_flip), rightLowerArm Z最大 +119度(em_fan_self),
 *         leftLowerArm Z最小 -109度(em_shoulder_stretch), しゃがみ LowerLeg +80度(em_kneel_search) で ±170度以内。
 *         定数1.70除算(em_neck_roll)のみで NaN / Infinity 発生なし。
 *   - [x] ループモーションなし（全14種 loop:false）
 *   - [x] ID重複なし（em_ 接頭辞で一意）
 */
(function(V){
"use strict";

V.registerMotions({ id:'emotes_daily', label:'エモート：日常・しぐさ', open:true, tab:'move1'}, [
  { id:'em_look_around', label:'キョロキョロ見回し', loop:false, duration:2.20,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal;
      var k = tv(el, [[0,0],[0.25,1],[1.88,1],[2.20,0]]);
      var pan = tv(el, [[0.20,0],[0.65,1],[1.05,1],[1.50,-1],[1.90,-1],[2.20,0]]);
      b('hips', 0, 10 * pan, 0, w);
      b('spine', 6 * k, 12 * pan, 0, w);
      b('chest', 4 * k, 10 * pan, 0, w);
      b('neck', 0, 12 * pan, 0, w);
      b('head', -4 * k, 20 * pan, -4 * pan, w);
      b('rightUpperArm', (-140 - (-70 - 48 * k)), -10 * k, (10 - (5 - 12 * k)), w);
      b('rightLowerArm', 0, 0, 15 + 95 * k, w);
      b('leftUpperArm', (-144 - (-72 + 10 * k)), 0, (-12 - (-6 + 18 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 52 * k, w);
    }},

  { id:'em_check_watch', label:'時計チェック', loop:false, duration:1.70,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, g = c.gauss;
      var k = tv(el, [[0,0],[0.30,1],[1.32,1],[1.70,0]]);
      var nod = g(el, 0.95, 0.16) * k;
      b('spine', 6 * k, 6 * k, 0, w);
      b('chest', 4 * k, 6 * k, 0, w);
      b('neck', 6 * k + 4 * nod, 8 * k, 0, w);
      b('head', 10 * k + 8 * nod, 12 * k, -6 * k, w);
      b('leftUpperArm', (-144 - (-72 - 30 * k)), 24 * k, (-12 - (-6 - 18 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 88 * k, w);
      b('leftHand', 0, 20 * k, 10 * k, w);
      b('rightUpperArm', (-140 - (-70 + 8 * k)), 0, (10 - (5 - 12 * k)), w);
      b('rightLowerArm', 0, 0, 15 + 24 * k, w);
    }},

  { id:'em_hair_flip', label:'髪かきあげ', loop:false, duration:1.70,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal;
      var k = tv(el, [[0,0],[0.32,1],[1.25,1],[1.70,0]]);
      var sweep = tv(el, [[0.35,0],[0.78,1],[1.20,0.9],[1.65,0]]);
      b('hips', 0, -6 * k, -5 * k, w);
      b('spine', -4 * k, 6 * k, 4 * k, w);
      b('chest', -4 * k, 6 * k, 4 * k, w);
      b('neck', -4 * k, -6 * sweep, 6 * k, w);
      b('head', -6 * k, -10 * sweep, 12 * k, w);
      b('rightUpperArm', (-140 - (-70 - 65 * k + 12 * sweep)), -15 * k, (10 - (5 - 32 * k - 18 * sweep)), w);
      b('rightLowerArm', 0, 0, 15 + 98 * k - 45 * sweep, w);
      b('leftUpperArm', (-144 - (-72 + 8 * k)), 0, (-12 - (-6 + 16 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 45 * k, w);
    }},

  { id:'em_dust_off', label:'ほこり払い', loop:false, duration:1.60,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal;
      var k = tv(el, [[0,0],[0.25,1],[1.28,1],[1.60,0]]);
      var brush = tv(el, [[0.25,0],[0.45,1],[0.62,0.15],[0.82,1],[1.05,0]]);
      b('spine', 6 * k, 8 * k, 0, w);
      b('chest', 4 * k, 6 * k, 0, w);
      b('neck', 6 * k, 10 * k, 0, w);
      b('head', 10 * k, 14 * k, -6 * k, w);
      b('rightUpperArm', (-140 - (-70 - 32 * k + 10 * brush)), -25 * k, (10 - (5 + 26 * k - 14 * brush)), w);
      b('rightLowerArm', 0, 0, 15 + 88 * k - 28 * brush, w);
      b('leftUpperArm', (-144 - (-72 + 4 * k)), 0, (-12 - (-6 - 4 * k)), w);
      b('leftLowerArm', 0, 0, -14 + 4 * k, w);
    }},

  { id:'em_neck_roll', label:'首回しストレッチ', loop:false, duration:2.20,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal;
      var k = tv(el, [[0,0],[0.28,1],[1.85,1],[2.20,0]]);
      var ang = (el - 0.25) / 1.70 * Math.PI * 2;
      var rx = Math.cos(ang) * k;
      var rz = Math.sin(ang) * k;
      b('spine', 2 * k, 0, 2 * rz, w);
      b('chest', 2 * k, 0, 2 * rz, w);
      b('neck', 10 * rx, 0, 10 * rz, w);
      b('head', 16 * rx, 4 * rz, 14 * rz, w);
      b('rightUpperArm', (-140 - (-70 + 10 * k)), 0, (10 - (5 - 18 * k)), w);
      b('rightLowerArm', 0, 0, 15 + 58 * k, w);
      b('leftUpperArm', (-144 - (-72 + 10 * k)), 0, (-12 - (-6 + 18 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 58 * k, w);
    }},

  { id:'em_shoulder_stretch', label:'肩回しストレッチ', loop:false, duration:2.00,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal;
      var k = tv(el, [[0,0],[0.25,1],[1.70,1],[2.00,0]]);
      var ang = (el - 0.20) * 7.5;
      var s = Math.sin(ang) * k;
      var c0 = Math.cos(ang) * k;
      b('spine', -4 * c0, 0, 0, w);
      b('chest', -5 * c0, 0, 0, w);
      b('head', 4 * k, 0, 0, w);
      b('rightUpperArm', (-140 - (-70 - 15 * k + 22 * s)), 0, (10 - (5 - 42 * k - 14 * c0)), w);
      b('rightLowerArm', 0, 0, 15 + 95 * k, w);
      b('leftUpperArm', (-144 - (-72 - 15 * k + 22 * s)), 0, (-12 - (-6 + 42 * k + 14 * c0)), w);
      b('leftLowerArm', 0, 0, -14 - 95 * k, w);
    }},

  { id:'em_deep_breath', label:'深呼吸', loop:false, duration:2.40,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var inhale = tv(el, [[0,0],[0.75,1],[1.10,1],[1.85,0]]);
      var exhale = tv(el, [[1.15,0],[1.65,1],[2.40,0]]);
      b('spine', -8 * inhale + 6 * exhale, 0, 0, w);
      b('chest', -10 * inhale + 5 * exhale, 0, 0, w);
      b('neck', -5 * inhale + 4 * exhale, 0, 0, w);
      b('head', -8 * inhale + 6 * exhale, 0, 0, w);
      b('rightUpperArm', (-140 - (-70 - 38 * inhale)), 20 * inhale, (10 - (5 - 46 * inhale)), w);
      b('rightLowerArm', 0, 0, 15 + 10 * inhale - 8 * exhale, w);
      b('leftUpperArm', (-144 - (-72 - 38 * inhale)), -20 * inhale, (-12 - (-6 + 46 * inhale)), w);
      b('leftLowerArm', 0, 0, -14 - 10 * inhale + 8 * exhale, w);
      if (hips){
        hips.obj.position.y += (0.02 * inhale - 0.02 * exhale) * w;
      }
    }},

  { id:'em_sneeze', label:'へっくしゅん！くしゃみ', loop:false, duration:1.50,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var build = tv(el, [[0,0],[0.35,0.6],[0.55,1],[0.70,0]]);
      var sneeze = tv(el, [[0.65,0],[0.78,1],[0.98,0.6],[1.50,0]]);
      b('spine', -12 * build + 24 * sneeze, 0, 0, w);
      b('chest', -10 * build + 18 * sneeze, 0, 0, w);
      b('neck', -8 * build + 12 * sneeze, 0, 0, w);
      b('head', -12 * build + 18 * sneeze, 0, 4 * build, w);
      b('rightUpperArm', (-140 - (-70 - 20 * build - 35 * sneeze)), -12 * sneeze, (10 - (5 - 16 * build + 16 * sneeze)), w);
      b('rightLowerArm', 0, 0, 15 + 45 * build + 80 * sneeze, w);
      b('leftUpperArm', (-144 - (-72 - 15 * build + 10 * sneeze)), 0, (-12 - (-6 + 18 * build + 20 * sneeze)), w);
      b('leftLowerArm', 0, 0, -14 - 30 * build - 20 * sneeze, w);
      b('leftUpperLeg', -16 * sneeze, 0, 0, w);
      b('rightUpperLeg', -16 * sneeze, 0, 0, w);
      b('leftLowerLeg', 2 + 30 * sneeze, 0, 0, w);
      b('rightLowerLeg', 2 + 30 * sneeze, 0, 0, w);
      if (hips){
        hips.obj.position.y += (0.015 * build - 0.05 * sneeze) * w;
      }
    }},

  { id:'em_sleepy_nod', label:'うとうと…船漕ぎ居眠り', loop:false, duration:2.20,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal;
      var droop = tv(el, [[0,0],[0.50,0.4],[1.05,1],[1.20,1.25],[1.32,0],[2.20,0]]);
      var wake = tv(el, [[1.20,0],[1.38,1],[1.75,0.4],[2.20,0]]);
      b('spine', 10 * droop - 6 * wake, 0, 0, w);
      b('chest', 8 * droop - 5 * wake, 0, 0, w);
      b('neck', 10 * droop - 4 * wake, 0, 0, w);
      b('head', 18 * droop - 8 * wake, 0, 5 * droop, w);
      b('rightUpperArm', (-140 - (-70 + 8 * droop - 12 * wake)), 0, (10 - (5 - 8 * wake)), w);
      b('rightLowerArm', 0, 0, 15 - 8 * droop + 22 * wake, w);
      b('leftUpperArm', (-144 - (-72 + 8 * droop - 12 * wake)), 0, (-12 - (-6 + 8 * wake)), w);
      b('leftLowerArm', 0, 0, -14 + 8 * droop - 22 * wake, w);
    }},

  { id:'em_warm_hands', label:'ふぅーっ…手を温める', loop:false, duration:1.90,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.30,1],[1.52,1],[1.90,0]]);
      var rub = Math.sin(el * 16) * tv(el, [[0.32,0],[0.48,1],[1.42,1],[1.58,0]]);
      b('spine', 10 * k, 0, 0, w);
      b('chest', 8 * k, 0, 0, w);
      b('neck', 4 * k, 0, 0, w);
      b('head', 8 * k, 0, 4 * k, w);
      b('rightUpperArm', (-140 - (-70 - 38 * k + 4 * rub)), -16 * k, (10 - (5 + 22 * k)), w);
      b('rightLowerArm', 0, 0, 15 + 90 * k + 6 * rub, w);
      b('leftUpperArm', (-144 - (-72 - 38 * k - 4 * rub)), 16 * k, (-12 - (-6 - 22 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 90 * k + 6 * rub, w);
      if (hips){
        hips.obj.position.y += -0.02 * k * w;
      }
    }},

  { id:'em_fan_self', label:'あつい…手で仰ぐ', loop:false, duration:1.80,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal;
      var k = tv(el, [[0,0],[0.28,1],[1.45,1],[1.80,0]]);
      var fan = Math.sin(el * 18) * tv(el, [[0.25,0],[0.42,1],[1.38,1],[1.55,0]]);
      b('spine', -4 * k, 0, 4 * k, w);
      b('chest', -4 * k, 0, 3 * k, w);
      b('head', -6 * k, 4 * k, -5 * k, w);
      b('rightUpperArm', (-140 - (-70 - 46 * k + 6 * fan)), -10 * k, (10 - (5 - 18 * k)), w);
      b('rightLowerArm', 0, 0, 15 + 88 * k + 16 * fan, w);
      b('rightHand', 0, 0, 22 * fan, w);
      b('leftUpperArm', (-144 - (-72 + 4 * k)), 0, (-12 - (-6 + 12 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 16 * k, w);
    }},

  { id:'em_shiver_cold', label:'さむっ！身震い', loop:false, duration:1.70,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.24,1],[1.35,1],[1.70,0]]);
      var sh = Math.sin(el * 42) * tv(el, [[0.25,0],[0.40,1],[1.22,1],[1.38,0]]);
      b('spine', 14 * k, 2 * sh, 0, w);
      b('chest', 10 * k, -2 * sh, 0, w);
      b('neck', 8 * k, 0, 0, w);
      b('head', 10 * k, 4 * sh, 0, w);
      b('rightUpperArm', (-140 - (-70 - 28 * k)), -24 * k, (10 - (5 + 30 * k)), w);
      b('rightLowerArm', 0, 0, 15 + 86 * k + 4 * sh, w);
      b('leftUpperArm', (-144 - (-72 - 28 * k)), 24 * k, (-12 - (-6 - 30 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 86 * k - 4 * sh, w);
      b('leftUpperLeg', -14 * k, 0, -4 * k, w);
      b('rightUpperLeg', -14 * k, 0, 4 * k, w);
      b('leftLowerLeg', 2 + 24 * k, 0, 0, w);
      b('rightLowerLeg', 2 + 24 * k, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.04 * k * w;
      }
    }},

  { id:'em_tiptoe_peek', label:'背伸びして覗き込み', loop:false, duration:1.80,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.38,1],[1.35,1],[1.80,0]]);
      b('spine', 6 * k, 0, 0, w);
      b('chest', 4 * k, 0, 0, w);
      b('neck', -4 * k, 0, 0, w);
      b('head', -6 * k, 0, 6 * k, w);
      b('rightUpperArm', (-140 - (-70 + 12 * k)), 0, (10 - (5 - 16 * k)), w);
      b('rightLowerArm', 0, 0, 15 + 15 * k, w);
      b('leftUpperArm', (-144 - (-72 + 12 * k)), 0, (-12 - (-6 + 16 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 15 * k, w);
      b('leftUpperLeg', 4 * k, 0, 0, w);
      b('rightUpperLeg', 4 * k, 0, 0, w);
      b('leftLowerLeg', 2 - 2 * k, 0, 0, w);
      b('rightLowerLeg', 2 - 2 * k, 0, 0, w);
      b('leftFoot', 32 * k, 0, 0, w);
      b('rightFoot', 32 * k, 0, 0, w);
      if (hips){
        hips.obj.position.y += 0.065 * k * w;
        hips.obj.position.z += 0.04 * k * w;
      }
    }},

  { id:'em_kneel_search', label:'しゃがんで落とし物探し', loop:false, duration:2.20,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.42,1],[1.65,1],[2.20,0]]);
      var look = Math.sin((el - 0.5) * 7) * tv(el, [[0.40,0],[0.60,1],[1.50,1],[1.70,0]]);
      b('hips', 14 * k, 0, 0, w);
      b('spine', 22 * k, 8 * look, 0, w);
      b('chest', 16 * k, 6 * look, 0, w);
      b('neck', 6 * k, 8 * look, 0, w);
      b('head', 10 * k, 14 * look, 0, w);
      b('rightUpperArm', (-140 - (-70 - 38 * k)), 0, (10 - (5 - 10 * k - 14 * look)), w);
      b('rightLowerArm', 0, 0, 15 + 18 * k, w);
      b('leftUpperArm', (-144 - (-72 - 12 * k)), 0, (-12 - (-6 + 14 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 45 * k, w);
      b('leftUpperLeg', -46 * k, 0, 6 * k, w);
      b('rightUpperLeg', -46 * k, 0, -6 * k, w);
      b('leftLowerLeg', 2 + 78 * k, 0, 0, w);
      b('rightLowerLeg', 2 + 78 * k, 0, 0, w);
      b('leftFoot', -26 * k, 0, 0, w);
      b('rightFoot', -26 * k, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.15 * k * w;
      }
    }}
]);

})(window.VRMViewer = window.VRMViewer || {});
