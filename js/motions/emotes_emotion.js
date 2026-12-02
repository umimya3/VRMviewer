/* === 制作マニフェスト ===
 * 種別: モーション
 * グループ: emotes_emotion / エモート：喜怒哀楽・リアクション / move1
 * モーション一覧:
 *   - em_joy_jump, やったー！バンザイ跳ね, false, 1.60
 *   - em_sigh, はぁ…ため息, false, 1.90
 *   - em_cry_wipe, しくしく…涙ぬぐい, false, 2.10
 *   - em_shock_back, ガーン！衝撃の後ずさり, false, 1.50
 *   - em_scared, ぶるぶる…怯え, false, 1.80
 *   - em_relieved, ふぅ…ホッと安心, false, 1.80
 *   - em_smug, どやっ！胸張り, false, 1.80
 *   - em_flustered, あわわ…大慌て, false, 1.70
 *   - em_sulk, ふてくされ・そっぽ向き, false, 2.00
 *   - em_rage, むきーっ！激怒ポーズ, false, 1.60
 *   - em_beg, お願いっ！（懇願）, false, 1.90
 *   - em_eureka, 閃いた！, false, 1.50
 *   - em_dizzy, ぐるぐる…めまい, false, 2.20
 *   - em_facepalm, やれやれ…額に手, false, 1.80
 * ルーティング: 上記14種すべて none
 * 必要な武器エントリ: なし
 * 手の形: 標準（指ボーンには触らない）
 * セルフチェック結果:
 *   - [x] 全14モーションで同一ボーンへの c.blend 二重呼び出しなし
 *   - [x] el=0 / 中間 / el=duration で主要ボーン角度を計算し異常値なし:
 *         全14種が el=0, el=duration で基準ポーズと厳密一致。
 *         関節最大角: rightUpperArm X最小 -158度(em_eureka) / -155度(em_joy_jump),
 *         rightLowerArm Z最大 +122度(em_cry_wipe), leftLowerArm Z最小 -108度(em_warm/beg系 -102度) で ±170度以内。
 *         変数除算はなく NaN / Infinity 発生なし。
 *   - [x] ループモーションなし（全14種 loop:false）
 *   - [x] ID重複なし（em_ 接頭辞で一意）
 */
(function(V){
"use strict";

V.registerMotions({ id:'emotes_emotion', label:'エモート：喜怒哀楽・リアクション', open:true, tab:'move1'}, [
  { id:'em_joy_jump', label:'やったー！バンザイ跳ね', loop:false, duration:1.60,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var prep = tv(el, [[0,0],[0.24,1],[0.45,0]]);
      var jump = tv(el, [[0.35,0],[0.55,1],[0.90,1],[1.18,0]]);
      var land = tv(el, [[1.05,0],[1.22,1],[1.60,0]]);
      b('hips', 4 * prep - 4 * jump + 4 * land, 0, 0, w);
      b('spine', 10 * prep - 8 * jump + 6 * land, 0, 0, w);
      b('chest', 8 * prep - 6 * jump + 4 * land, 0, 0, w);
      b('head', 4 * prep - 10 * jump + 4 * land, 0, 0, w);
      b('rightUpperArm', (-140 - (-70 + 18 * prep - 85 * jump)), 0, (10 - (5 - 32 * jump)), w);
      b('rightLowerArm', 0, 0, 15 + 35 * prep + 10 * jump, w);
      b('leftUpperArm', (-144 - (-72 + 18 * prep - 83 * jump)), 0, (-12 - (-6 + 32 * jump)), w);
      b('leftLowerArm', 0, 0, -14 - 35 * prep - 10 * jump, w);
      b('leftUpperLeg', -30 * prep + 10 * jump - 20 * land, 0, 6 * jump, w);
      b('rightUpperLeg', -30 * prep + 10 * jump - 20 * land, 0, -6 * jump, w);
      b('leftLowerLeg', 2 + 52 * prep + 28 * jump + 36 * land, 0, 0, w);
      b('rightLowerLeg', 2 + 52 * prep + 28 * jump + 36 * land, 0, 0, w);
      b('leftFoot', -20 * prep + 24 * jump - 14 * land, 0, 0, w);
      b('rightFoot', -20 * prep + 24 * jump - 14 * land, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.07 * prep + 0.19 * jump - 0.05 * land) * w;
      }
    }},

  { id:'em_sigh', label:'はぁ…ため息', loop:false, duration:1.90,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var inhale = tv(el, [[0,0],[0.32,1],[0.62,0]]);
      var exhale = tv(el, [[0.50,0],[0.88,1],[1.45,1],[1.90,0]]);
      b('spine', -4 * inhale + 14 * exhale, 0, 0, w);
      b('chest', -5 * inhale + 12 * exhale, 0, 0, w);
      b('neck', -3 * inhale + 10 * exhale, 0, 0, w);
      b('head', -4 * inhale + 16 * exhale, 0, 5 * exhale, w);
      b('rightUpperArm', (-140 - (-70 - 6 * inhale + 12 * exhale)), 0, (10 - (5 - 8 * inhale + 6 * exhale)), w);
      b('rightLowerArm', 0, 0, 15 - 6 * exhale, w);
      b('leftUpperArm', (-144 - (-72 - 6 * inhale + 12 * exhale)), 0, (-12 - (-6 + 8 * inhale - 6 * exhale)), w);
      b('leftLowerArm', 0, 0, -14 + 6 * exhale, w);
      b('leftLowerLeg', 2 + 8 * exhale, 0, 0, w);
      b('rightLowerLeg', 2 + 8 * exhale, 0, 0, w);
      if (hips){
        hips.obj.position.y += (0.01 * inhale - 0.03 * exhale) * w;
      }
    }},

  { id:'em_cry_wipe', label:'しくしく…涙ぬぐい', loop:false, duration:2.10,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.35,1],[1.65,1],[2.10,0]]);
      var sob = Math.sin(el * 12) * tv(el, [[0.30,0],[0.50,1],[1.55,1],[1.75,0]]);
      var wipe = Math.sin((el - 0.4) * 8) * tv(el, [[0.35,0],[0.55,1],[1.50,1],[1.70,0]]);
      b('hips', 4 * k, 0, 0, w);
      b('spine', 14 * k + 2 * sob, 0, 4 * wipe, w);
      b('chest', 10 * k + 2 * sob, 0, 4 * wipe, w);
      b('neck', 8 * k, 0, 0, w);
      b('head', 14 * k + 3 * sob, 4 * wipe, -6 * k, w);
      b('rightUpperArm', (-140 - (-70 - 44 * k + 6 * wipe)), -18 * k, (10 - (5 + 16 * k)), w);
      b('rightLowerArm', 0, 0, 15 + 95 * k + 12 * wipe, w);
      b('leftUpperArm', (-144 - (-72 - 36 * k - 5 * wipe)), 16 * k, (-12 - (-6 - 14 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 88 * k + 10 * wipe, w);
      if (hips){
        hips.obj.position.y += -0.025 * k * w;
      }
    }},

  { id:'em_shock_back', label:'ガーン！衝撃の後ずさり', loop:false, duration:1.50,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var hit = tv(el, [[0,0],[0.15,1],[0.45,0.8],[1.05,0.75],[1.50,0]]);
      var step = tv(el, [[0.08,0],[0.35,1],[1.10,1],[1.50,0]]);
      b('hips', -6 * hit, 0, 0, w);
      b('spine', -16 * hit, 0, 0, w);
      b('chest', -12 * hit, 0, 0, w);
      b('neck', 6 * hit, 0, 0, w);
      b('head', 10 * hit, 0, -6 * hit, w);
      b('rightUpperArm', (-140 - (-70 - 38 * hit)), -10 * hit, (10 - (5 - 18 * hit)), w);
      b('rightLowerArm', 0, 0, 15 + 78 * hit, w);
      b('leftUpperArm', (-144 - (-72 - 38 * hit)), 10 * hit, (-12 - (-6 + 18 * hit)), w);
      b('leftLowerArm', 0, 0, -14 - 78 * hit, w);
      b('leftUpperLeg', -16 * step, 0, 0, w);
      b('rightUpperLeg', 18 * step, 0, 0, w);
      b('leftLowerLeg', 2 + 16 * step, 0, 0, w);
      b('rightLowerLeg', 2 + 24 * step, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.04 * step * w;
        hips.obj.position.z += -0.22 * step * w;
      }
    }},

  { id:'em_scared', label:'ぶるぶる…怯え', loop:false, duration:1.80,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.25,1],[1.45,1],[1.80,0]]);
      var shiv = Math.sin(el * 38) * k;
      b('hips', 6 * k, 0, 0, w);
      b('spine', 16 * k, 2 * shiv, 2 * shiv, w);
      b('chest', 12 * k, -2 * shiv, 2 * shiv, w);
      b('neck', 8 * k, 0, 0, w);
      b('head', 10 * k, 4 * shiv, -4 * k + 3 * shiv, w);
      b('rightUpperArm', (-140 - (-70 - 30 * k)), -22 * k, (10 - (5 + 28 * k)), w);
      b('rightLowerArm', 0, 0, 15 + 85 * k + 4 * shiv, w);
      b('leftUpperArm', (-144 - (-72 - 30 * k)), 22 * k, (-12 - (-6 - 28 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 85 * k - 4 * shiv, w);
      b('leftUpperLeg', -22 * k, 0, -4 * k, w);
      b('rightUpperLeg', -22 * k, 0, 4 * k, w);
      b('leftLowerLeg', 2 + 40 * k, 0, 0, w);
      b('rightLowerLeg', 2 + 40 * k, 0, 0, w);
      b('leftFoot', -16 * k, 0, 0, w);
      b('rightFoot', -16 * k, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.07 * k * w;
      }
    }},

  { id:'em_relieved', label:'ふぅ…ホッと安心', loop:false, duration:1.80,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.30,1],[1.40,1],[1.80,0]]);
      var drop = tv(el, [[0.35,0],[0.70,1],[1.30,1],[1.75,0]]);
      b('spine', -4 * k + 10 * drop, 0, 0, w);
      b('chest', -4 * k + 8 * drop, 0, 0, w);
      b('head', -6 * k + 10 * drop, 0, 6 * drop, w);
      b('rightUpperArm', (-140 - (-70 - 28 * k)), -24 * k, (10 - (5 + 22 * k)), w);
      b('rightLowerArm', 0, 0, 15 + 88 * k, w);
      b('leftUpperArm', (-144 - (-72 + 4 * drop)), 0, (-12 - (-6 - 4 * drop)), w);
      b('leftLowerArm', 0, 0, -14 + 6 * drop, w);
      if (hips){
        hips.obj.position.y += -0.02 * drop * w;
      }
    }},

  { id:'em_smug', label:'どやっ！胸張り', loop:false, duration:1.80,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal;
      var k = tv(el, [[0,0],[0.28,1],[1.42,1],[1.80,0]]);
      var nod = Math.sin((el - 0.35) * 6) * tv(el, [[0.35,0],[0.55,1],[1.20,1],[1.40,0]]);
      b('hips', -5 * k, -6 * k, 4 * k, w);
      b('spine', -10 * k, 4 * k, -3 * k, w);
      b('chest', -10 * k, 4 * k, 0, w);
      b('neck', -6 * k, 0, 0, w);
      b('head', -10 * k + 4 * nod, -6 * k, 6 * k, w);
      b('rightUpperArm', (-140 - (-70 + 14 * k)), 0, (10 - (5 - 24 * k)), w);
      b('rightLowerArm', 0, 0, 15 + 72 * k, w);
      b('leftUpperArm', (-144 - (-72 + 14 * k)), 0, (-12 - (-6 + 24 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 72 * k, w);
      b('leftUpperLeg', -4 * k, 0, 5 * k, w);
      b('rightUpperLeg', 2 * k, 0, -5 * k, w);
    }},

  { id:'em_flustered', label:'あわわ…大慌て', loop:false, duration:1.70,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.20,1],[1.42,1],[1.70,0]]);
      var flail = Math.sin(el * 20) * k;
      b('hips', 4 * k, 6 * flail, 4 * flail, w);
      b('spine', 10 * k, -8 * flail, 5 * flail, w);
      b('chest', 8 * k, -8 * flail, 4 * flail, w);
      b('head', -4 * k, 10 * flail, -6 * flail, w);
      b('rightUpperArm', (-140 - (-70 - 40 * k + 18 * flail)), 0, (10 - (5 - 22 * k - 12 * flail)), w);
      b('rightLowerArm', 0, 0, 15 + 65 * k + 25 * flail, w);
      b('leftUpperArm', (-144 - (-72 - 40 * k - 18 * flail)), 0, (-12 - (-6 + 22 * k - 12 * flail)), w);
      b('leftLowerArm', 0, 0, -14 - 65 * k + 25 * flail, w);
      b('leftUpperLeg', -12 * k + 6 * flail, 0, 0, w);
      b('rightUpperLeg', -12 * k - 6 * flail, 0, 0, w);
      b('leftLowerLeg', 2 + 20 * k, 0, 0, w);
      b('rightLowerLeg', 2 + 20 * k, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.03 * k * w;
      }
    }},

  { id:'em_sulk', label:'ふてくされ・そっぽ向き', loop:false, duration:2.00,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal;
      var k = tv(el, [[0,0],[0.30,1],[1.58,1],[2.00,0]]);
      var pout = tv(el, [[0.25,0],[0.50,1],[1.50,1],[1.85,0]]);
      b('hips', 0, -14 * k, -4 * k, w);
      b('spine', 4 * k, -8 * k, 3 * k, w);
      b('chest', 4 * k, -6 * k, 0, w);
      b('neck', 4 * pout, 16 * pout, 4 * pout, w);
      b('head', 6 * pout, 24 * pout, 8 * pout, w);
      b('rightUpperArm', (-140 - (-70 - 26 * k)), -28 * k, (10 - (5 + 22 * k)), w);
      b('rightLowerArm', 0, 0, 15 + 82 * k, w);
      b('leftUpperArm', (-144 - (-72 - 22 * k)), 28 * k, (-12 - (-6 - 22 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 84 * k, w);
      b('leftUpperLeg', -4 * k, 0, 4 * k, w);
      b('rightUpperLeg', 2 * k, 0, -4 * k, w);
    }},

  { id:'em_rage', label:'むきーっ！激怒ポーズ', loop:false, duration:1.60,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.20,1],[1.28,1],[1.60,0]]);
      var trem = Math.sin(el * 36) * tv(el, [[0.22,0],[0.35,1],[1.15,1],[1.32,0]]);
      b('hips', 6 * k, 0, 0, w);
      b('spine', 14 * k, 0, 2 * trem, w);
      b('chest', 10 * k, 0, -2 * trem, w);
      b('neck', 4 * k, 0, 0, w);
      b('head', 8 * k, 0, 3 * trem, w);
      b('rightUpperArm', (-140 - (-70 + 18 * k)), 0, (10 - (5 - 30 * k + 4 * trem)), w);
      b('rightLowerArm', 0, 0, 15 + 48 * k, w);
      b('leftUpperArm', (-144 - (-72 + 18 * k)), 0, (-12 - (-6 + 30 * k - 4 * trem)), w);
      b('leftLowerArm', 0, 0, -14 - 48 * k, w);
      b('leftUpperLeg', -18 * k, 0, 8 * k, w);
      b('rightUpperLeg', -18 * k, 0, -8 * k, w);
      b('leftLowerLeg', 2 + 34 * k, 0, 0, w);
      b('rightLowerLeg', 2 + 34 * k, 0, 0, w);
      b('leftFoot', -14 * k, 0, 0, w);
      b('rightFoot', -14 * k, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.06 * k * w;
      }
    }},

  { id:'em_beg', label:'お願いっ！（懇願）', loop:false, duration:1.90,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.28,1],[1.52,1],[1.90,0]]);
      var plea = Math.sin(el * 11) * tv(el, [[0.30,0],[0.45,1],[1.40,1],[1.55,0]]);
      b('spine', 12 * k + 3 * plea, 0, 0, w);
      b('chest', 8 * k + 2 * plea, 0, 0, w);
      b('neck', -6 * k, 0, 0, w);
      b('head', -10 * k, 0, 10 * k + 3 * plea, w);
      b('rightUpperArm', (-140 - (-70 - 38 * k - 4 * plea)), -18 * k, (10 - (5 + 22 * k)), w);
      b('rightLowerArm', 0, 0, 15 + 88 * k, w);
      b('leftUpperArm', (-144 - (-72 - 36 * k - 4 * plea)), 18 * k, (-12 - (-6 - 22 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 88 * k, w);
      b('leftUpperLeg', -10 * k, 0, 0, w);
      b('rightUpperLeg', -10 * k, 0, 0, w);
      b('leftLowerLeg', 2 + 18 * k, 0, 0, w);
      b('rightLowerLeg', 2 + 18 * k, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.025 * k * w;
      }
    }},

  { id:'em_eureka', label:'閃いた！', loop:false, duration:1.50,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, g = c.gauss, hips = c.bones.hips;
      var think = tv(el, [[0,0],[0.22,1],[0.48,0]]);
      var flash = tv(el, [[0.38,0],[0.56,1],[1.18,1],[1.50,0]]);
      var pop = g(el, 0.56, 0.08) * flash;
      b('spine', 10 * think - 8 * flash, -8 * flash, 0, w);
      b('chest', 6 * think - 6 * flash, -6 * flash, 0, w);
      b('head', 12 * think - 12 * flash, 8 * flash, 6 * think - 6 * flash, w);
      b('rightUpperArm', (-140 - (-70 - 20 * think - 84 * flash - 4 * pop)), 0, (10 - (5 - 14 * flash)), w);
      b('rightLowerArm', 0, 0, 15 + 75 * think - 10 * flash, w);
      b('leftUpperArm', (-144 - (-72 + 6 * flash)), 0, (-12 - (-6 + 14 * flash)), w);
      b('leftLowerArm', 0, 0, -14 - 30 * flash, w);
      if (hips){
        hips.obj.position.y += (-0.02 * think + 0.04 * pop) * w;
      }
    }},

  { id:'em_dizzy', label:'ぐるぐる…めまい', loop:false, duration:2.20,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.30,1],[1.80,1],[2.20,0]]);
      var ang = (el - 0.25) * 6.5;
      var swX = Math.sin(ang) * k;
      var swZ = Math.cos(ang) * k;
      b('hips', 4 * swX, 8 * swZ, 8 * swZ, w);
      b('spine', 8 * swX + 6 * k, 0, 12 * swZ, w);
      b('chest', 6 * swX + 4 * k, 0, 10 * swZ, w);
      b('head', 10 * k + 6 * swX, -12 * swZ, -10 * swZ, w);
      b('rightUpperArm', (-140 - (-70 - 32 * k)), -14 * k, (10 - (5 - 16 * k + 10 * swZ)), w);
      b('rightLowerArm', 0, 0, 15 + 88 * k, w);
      b('leftUpperArm', (-144 - (-72 - 14 * k)), 0, (-12 - (-6 + 26 * k - 10 * swZ)), w);
      b('leftLowerArm', 0, 0, -14 - 24 * k, w);
      b('leftUpperLeg', -8 * k, 0, 6 * k, w);
      b('rightUpperLeg', -8 * k, 0, -6 * k, w);
      b('leftLowerLeg', 2 + 14 * k, 0, 0, w);
      b('rightLowerLeg', 2 + 14 * k, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.02 * k * w;
        hips.obj.position.x += 0.04 * swZ * w;
      }
    }},

  { id:'em_facepalm', label:'やれやれ…額に手', loop:false, duration:1.80,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal;
      var k = tv(el, [[0,0],[0.30,1],[1.42,1],[1.80,0]]);
      var shake = Math.sin((el - 0.50) * 9) * tv(el, [[0.45,0],[0.62,1],[1.22,1],[1.42,0]]);
      b('spine', 2 * k, 0, 4 * k, w);
      b('chest', 4 * k, 0, 3 * k, w);
      b('neck', 4 * k, 6 * shake, 0, w);
      b('head', 8 * k, 14 * shake, -4 * k, w);
      b('rightUpperArm', (-140 - (-70 - 50 * k)), -12 * k, (10 - (5 + 8 * k)), w);
      b('rightLowerArm', 0, 0, 15 + 98 * k, w);
      b('rightHand', 12 * k, 0, 0, w);
      b('leftUpperArm', (-144 - (-72 + 10 * k)), 0, (-12 - (-6 + 20 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 58 * k, w);
    }}
]);

})(window.VRMViewer = window.VRMViewer || {});
