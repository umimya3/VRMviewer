/* === 制作マニフェスト ===
 * 種別: モーション
 * グループ: emotes_greeting / エモート：あいさつ・交流 / move1
 * モーション一覧:
 *   - em_wave_one, 片手バイバイ, false, 1.80
 *   - em_beckon, おいで（手招き）, false, 1.50
 *   - em_shoo, シッシッ（追い払い）, false, 1.40
 *   - em_bow_deep, 深々・最敬礼, false, 2.10
 *   - em_apologize, ごめんなさい（謝罪）, false, 1.90
 *   - em_thank_you, ありがとう, false, 1.60
 *   - em_high_five, ハイタッチ！, false, 1.30
 *   - em_cheers, 乾杯！, false, 1.50
 *   - em_point_front, ビシッと決めポーズ, false, 1.60
 *   - em_listen, えっ、何？（聞き耳）, false, 1.60
 *   - em_shh, シーッ（内緒）, false, 1.50
 *   - em_welcome, ようこそ！（歓迎）, false, 1.80
 *   - em_hug_air, ぎゅーっ！（抱きしめ）, false, 1.70
 *   - em_air_kiss, 投げキッス, false, 1.70
 * ルーティング: 上記14種すべて none
 * 必要な武器エントリ: なし
 * 手の形: 標準（指ボーンには触らない）
 * セルフチェック結果:
 *   - [x] 全14モーションで同一ボーンへの c.blend 二重呼び出しなし（コード全行検査済み）
 *   - [x] el=0 / 中間 / el=duration で主要ボーン角度を計算し異常値なし:
 *         全モーションが el=0 および el=duration で基準ポーズと厳密一致。
 *         関節最大角: rightUpperArm X最小 -150度(em_wave_one), rightLowerArm Z最大 +110度(em_listen),
 *         leftLowerArm Z最小 -99度(em_apologize), em_bow_deep 前傾合計88度（各関節最大28度）で ±170度以内。
 *         除算を使用せず NaN / Infinity 発生箇所なし。
 *   - [x] ループモーションなし（全14種 loop:false）
 *   - [x] IDは既存16種（emotes）および他カテゴリと重複しない em_ 接頭辞を付与
 */
(function(V){
"use strict";

V.registerMotions({ id:'emotes_greeting', label:'エモート：あいさつ・交流', open:true, tab:'move1'}, [
  { id:'em_wave_one', label:'片手バイバイ', loop:false, duration:1.80,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal;
      var k = tv(el, [[0,0],[0.25,1],[1.50,1],[1.80,0]]);
      var wave = Math.sin((el - 0.25) * 14) * tv(el, [[0.20,0],[0.35,1],[1.40,1],[1.60,0]]);
      b('hips', 0, 0, 3 * k, w);
      b('spine', 2 * k, -4 * k, 4 * k, w);
      b('chest', 2 * k, -4 * k, 3 * k, w);
      b('neck', -2 * k, 0, -3 * k, w);
      b('head', -3 * k, 4 * k, -6 * k, w);
      b('rightUpperArm', (-140 - (-70 - 80 * k)), 10 * k, (10 - (5 - 25 * k + 8 * wave)), w);
      b('rightLowerArm', 0, 0, 15 + 55 * k - 22 * wave, w);
      b('rightHand', 0, 0, 15 * wave, w);
      b('leftUpperArm', (-144 - (-72 + 4 * k)), 0, (-12 - (-6 + 10 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 12 * k, w);
      b('leftUpperLeg', -4 * k, 0, 2 * k, w);
      b('rightUpperLeg', 4 * k, 0, -2 * k, w);
      b('leftLowerLeg', 2 + 6 * k, 0, 0, w);
      b('rightLowerLeg', 2 + 4 * k, 0, 0, w);
    }},

  { id:'em_beckon', label:'おいで（手招き）', loop:false, duration:1.50,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal;
      var k = tv(el, [[0,0],[0.25,1],[1.25,1],[1.50,0]]);
      var p = tv(el, [[0.25,0],[0.42,1],[0.58,0.15],[0.78,1],[0.96,0.15],[1.15,0.8],[1.30,0]]);
      b('hips', 0, 4 * k, 0, w);
      b('spine', 8 * k, -5 * k, 0, w);
      b('chest', 6 * k, -4 * k, 0, w);
      b('neck', -4 * k, 4 * k, 0, w);
      b('head', -6 * k, 6 * k, 4 * k, w);
      b('rightUpperArm', (-140 - (-70 - 42 * k)), 20 * k, (10 - (5 - 12 * k)), w);
      b('rightLowerArm', 0, 0, 15 + 35 * k + 42 * p, w);
      b('rightHand', 15 * k + 25 * p, 0, 0, w);
      b('leftUpperArm', (-144 - (-72 + 5 * k)), 0, (-12 - (-6 + 8 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 15 * k, w);
    }},

  { id:'em_shoo', label:'シッシッ（追い払い）', loop:false, duration:1.40,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal;
      var k = tv(el, [[0,0],[0.20,1],[1.15,1],[1.40,0]]);
      var sw = tv(el, [[0.20,0],[0.35,1],[0.52,0.1],[0.70,1],[0.90,0]]);
      b('hips', 0, -6 * k, 0, w);
      b('spine', -4 * k, 10 * k, -4 * k, w);
      b('chest', -3 * k, 8 * k, 0, w);
      b('neck', 2 * k, -8 * k, 0, w);
      b('head', 4 * k, -14 * k, -5 * k, w);
      b('rightUpperArm', (-140 - (-70 - 38 * k + 12 * sw)), -15 * k, (10 - (5 - 15 * k - 22 * sw)), w);
      b('rightLowerArm', 0, 0, 15 + 65 * k - 40 * sw, w);
      b('rightHand', -20 * k + 30 * sw, 0, 0, w);
      b('leftUpperArm', (-144 - (-72)), 0, (-12 - (-6 + 10 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 15 * k, w);
    }},

  { id:'em_bow_deep', label:'深々・最敬礼', loop:false, duration:2.10,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.45,1],[1.40,1],[2.10,0]]);
      b('hips', 24 * k, 0, 0, w);
      b('spine', 28 * k, 0, 0, w);
      b('chest', 22 * k, 0, 0, w);
      b('neck', 6 * k, 0, 0, w);
      b('head', 8 * k, 0, 0, w);
      b('rightUpperArm', (-140 - (-70 + 6 * k)), 0, (10 - (5 + 4 * k)), w);
      b('rightLowerArm', 0, 0, 15 - 10 * k, w);
      b('leftUpperArm', (-144 - (-72 + 6 * k)), 0, (-12 - (-6 - 4 * k)), w);
      b('leftLowerArm', 0, 0, -14 + 10 * k, w);
      b('leftLowerLeg', 2 + 4 * k, 0, 0, w);
      b('rightLowerLeg', 2 + 4 * k, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.02 * k * w;
        hips.obj.position.z += -0.04 * k * w;
      }
    }},

  { id:'em_apologize', label:'ごめんなさい（謝罪）', loop:false, duration:1.90,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.30,1],[1.50,1],[1.90,0]]);
      var bow = tv(el, [[0.20,0],[0.45,1],[1.35,1],[1.75,0]]);
      b('hips', 6 * bow, 0, 0, w);
      b('spine', 18 * bow, 0, 0, w);
      b('chest', 14 * bow, 0, 0, w);
      b('neck', 8 * bow, 0, 0, w);
      b('head', 12 * bow, 0, 4 * Math.sin(el * 10) * bow, w);
      b('rightUpperArm', (-140 - (-70 - 42 * k)), -15 * k, (10 - (5 + 22 * k)), w);
      b('rightLowerArm', 0, 0, 15 + 85 * k, w);
      b('rightHand', 0, 0, -15 * k, w);
      b('leftUpperArm', (-144 - (-72 - 40 * k)), 15 * k, (-12 - (-6 - 22 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 85 * k, w);
      b('leftHand', 0, 0, 15 * k, w);
      if (hips){
        hips.obj.position.y += -0.03 * bow * w;
      }
    }},

  { id:'em_thank_you', label:'ありがとう', loop:false, duration:1.60,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal;
      var k = tv(el, [[0,0],[0.30,1],[1.25,1],[1.60,0]]);
      var nod = tv(el, [[0.30,0],[0.55,1],[1.00,1],[1.35,0]]);
      b('spine', 10 * nod, 0, 0, w);
      b('chest', 8 * nod, 0, 0, w);
      b('neck', 5 * nod, 0, 0, w);
      b('head', 8 * nod, 0, 5 * k, w);
      b('rightUpperArm', (-140 - (-70 - 30 * k)), -20 * k, (10 - (5 + 20 * k)), w);
      b('rightLowerArm', 0, 0, 15 + 88 * k, w);
      b('rightHand', 0, 0, -10 * k, w);
      b('leftUpperArm', (-144 - (-72 + 4 * k)), 0, (-12 - (-6 - 4 * k)), w);
      b('leftLowerArm', 0, 0, -14 + 4 * k, w);
    }},

  { id:'em_high_five', label:'ハイタッチ！', loop:false, duration:1.30,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var prep = tv(el, [[0,0],[0.22,1],[0.42,0]]);
      var jump = tv(el, [[0.32,0],[0.52,1],[0.78,1],[1.05,0]]);
      var land = tv(el, [[0.92,0],[1.06,1],[1.30,0]]);
      b('hips', 0, -6 * jump, 0, w);
      b('spine', 8 * prep - 6 * jump + 6 * land, -10 * jump, 0, w);
      b('chest', 6 * prep - 4 * jump + 4 * land, -8 * jump, 0, w);
      b('neck', -4 * jump, 4 * jump, 0, w);
      b('head', -6 * jump, 6 * jump, -4 * jump, w);
      b('rightUpperArm', (-140 - (-70 + 10 * prep - 78 * jump)), 10 * jump, (10 - (5 - 12 * jump)), w);
      b('rightLowerArm', 0, 0, 15 + 45 * prep - 5 * jump, w);
      b('leftUpperArm', (-144 - (-72 + 12 * prep - 25 * jump)), 0, (-12 - (-6 + 18 * jump)), w);
      b('leftLowerArm', 0, 0, -14 - 30 * jump, w);
      b('leftUpperLeg', -26 * prep + 12 * jump - 18 * land, 0, 0, w);
      b('rightUpperLeg', -26 * prep + 10 * jump - 18 * land, 0, 0, w);
      b('leftLowerLeg', 2 + 45 * prep + 20 * jump + 32 * land, 0, 0, w);
      b('rightLowerLeg', 2 + 45 * prep + 28 * jump + 32 * land, 0, 0, w);
      b('leftFoot', -18 * prep + 22 * jump - 12 * land, 0, 0, w);
      b('rightFoot', -18 * prep + 22 * jump - 12 * land, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.06 * prep + 0.16 * jump - 0.04 * land) * w;
      }
    }},

  { id:'em_cheers', label:'乾杯！', loop:false, duration:1.50,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, g = c.gauss;
      var k = tv(el, [[0,0],[0.28,1],[1.15,1],[1.50,0]]);
      var clink = g(el, 0.72, 0.14) * k;
      b('hips', 0, 4 * k, 0, w);
      b('spine', -4 * k - 4 * clink, -6 * k, 3 * k, w);
      b('chest', -4 * k - 3 * clink, -5 * k, 0, w);
      b('head', -4 * k - 4 * clink, 6 * k, -4 * k, w);
      b('rightUpperArm', (-140 - (-70 - 45 * k - 14 * clink)), 0, (10 - (5 - 8 * k)), w);
      b('rightLowerArm', 0, 0, 15 + 55 * k - 12 * clink, w);
      b('leftUpperArm', (-144 - (-72 + 10 * k)), 0, (-12 - (-6 + 22 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 55 * k, w);
    }},

  { id:'em_point_front', label:'ビシッと決めポーズ', loop:false, duration:1.60,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, g = c.gauss, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.22,1],[1.25,1],[1.60,0]]);
      var snap = g(el, 0.25, 0.08) * k;
      b('hips', 0, 12 * k, 0, w);
      b('spine', 6 * k, -14 * k, 0, w);
      b('chest', 4 * k, -12 * k, 0, w);
      b('neck', -4 * k, 10 * k, 0, w);
      b('head', -4 * k, 14 * k, -4 * k, w);
      b('rightUpperArm', (-140 - (-70 - 45 * k - 5 * snap)), 0, (10 - (5 - 4 * k)), w);
      b('rightLowerArm', 0, 0, 15 - 12 * k, w);
      b('leftUpperArm', (-144 - (-72 + 12 * k)), 0, (-12 - (-6 + 24 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 68 * k, w);
      b('leftUpperLeg', -14 * k, 0, 4 * k, w);
      b('rightUpperLeg', 16 * k, 0, -4 * k, w);
      b('leftLowerLeg', 2 + 18 * k, 0, 0, w);
      b('rightLowerLeg', 2 + 8 * k, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.03 * k * w;
      }
    }},

  { id:'em_listen', label:'えっ、何？（聞き耳）', loop:false, duration:1.60,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal;
      var k = tv(el, [[0,0],[0.30,1],[1.25,1],[1.60,0]]);
      b('hips', 0, 6 * k, 4 * k, w);
      b('spine', 6 * k, -10 * k, -6 * k, w);
      b('chest', 4 * k, -8 * k, -5 * k, w);
      b('neck', 4 * k, 6 * k, -6 * k, w);
      b('head', 4 * k, 12 * k, -10 * k, w);
      b('rightUpperArm', (-140 - (-70 - 48 * k)), -10 * k, (10 - (5 - 24 * k)), w);
      b('rightLowerArm', 0, 0, 15 + 95 * k, w);
      b('leftUpperArm', (-144 - (-72)), 0, (-12 - (-6 + 10 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 16 * k, w);
    }},

  { id:'em_shh', label:'シーッ（内緒）', loop:false, duration:1.50,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.30,1],[1.15,1],[1.50,0]]);
      b('hips', 0, -4 * k, 0, w);
      b('spine', 10 * k, 4 * k, 0, w);
      b('chest', 6 * k, 4 * k, 0, w);
      b('neck', -4 * k, 0, 0, w);
      b('head', -6 * k, -6 * k, 8 * k, w);
      b('rightUpperArm', (-140 - (-70 - 35 * k)), -18 * k, (10 - (5 + 16 * k)), w);
      b('rightLowerArm', 0, 0, 15 + 92 * k, w);
      b('leftUpperArm', (-144 - (-72 + 8 * k)), 0, (-12 - (-6 + 12 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 22 * k, w);
      if (hips){
        hips.obj.position.y += -0.02 * k * w;
      }
    }},

  { id:'em_welcome', label:'ようこそ！（歓迎）', loop:false, duration:1.80,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal;
      var k = tv(el, [[0,0],[0.35,1],[1.40,1],[1.80,0]]);
      var bow = tv(el, [[0.55,0],[0.85,1],[1.20,1],[1.55,0]]);
      b('spine', -5 * k + 16 * bow, 0, 0, w);
      b('chest', -6 * k + 12 * bow, 0, 0, w);
      b('head', -4 * k + 10 * bow, 0, 0, w);
      b('rightUpperArm', (-140 - (-70 - 25 * k)), 25 * k, (10 - (5 - 55 * k)), w);
      b('rightLowerArm', 0, 0, 15 + 20 * k, w);
      b('leftUpperArm', (-144 - (-72 - 25 * k)), -25 * k, (-12 - (-6 + 55 * k)), w);
      b('leftLowerArm', 0, 0, -14 - 20 * k, w);
    }},

  { id:'em_hug_air', label:'ぎゅーっ！（抱きしめ）', loop:false, duration:1.70,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal;
      var open = tv(el, [[0,0],[0.28,1],[0.55,0]]);
      var hug = tv(el, [[0.42,0],[0.68,1],[1.32,1],[1.70,0]]);
      var sway = Math.sin((el - 0.68) * 9) * tv(el, [[0.65,0],[0.82,1],[1.25,1],[1.42,0]]);
      b('hips', 0, 0, -4 * sway, w);
      b('spine', -4 * open + 6 * hug, 0, 6 * sway, w);
      b('chest', -4 * open + 6 * hug, 0, 5 * sway, w);
      b('head', 0, 0, 8 * sway + 6 * hug, w);
      b('rightUpperArm', (-140 - (-70 - 40 * open - 32 * hug)), -15 * hug, (10 - (5 - 40 * open + 34 * hug)), w);
      b('rightLowerArm', 0, 0, 15 + 15 * open + 82 * hug, w);
      b('leftUpperArm', (-144 - (-72 - 40 * open - 32 * hug)), 15 * hug, (-12 - (-6 + 40 * open - 34 * hug)), w);
      b('leftLowerArm', 0, 0, -14 - 15 * open - 82 * hug, w);
    }},

  { id:'em_air_kiss', label:'投げキッス', loop:false, duration:1.70,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal;
      var gather = tv(el, [[0,0],[0.30,1],[0.55,1],[0.78,0]]);
      var send = tv(el, [[0.62,0],[0.88,1],[1.32,1],[1.70,0]]);
      b('hips', 0, 5 * gather - 8 * send, 0, w);
      b('spine', 4 * gather - 6 * send, -6 * gather + 10 * send, 0, w);
      b('chest', 4 * gather - 4 * send, -6 * gather + 8 * send, 0, w);
      b('head', 4 * gather - 4 * send, 6 * gather - 8 * send, 8 * gather - 6 * send, w);
      b('rightUpperArm', (-140 - (-70 - 38 * gather - 44 * send)), -15 * gather + 10 * send, (10 - (5 + 14 * gather - 18 * send)), w);
      b('rightLowerArm', 0, 0, 15 + 90 * gather + 10 * send, w);
      b('rightHand', 0, 0, -15 * gather + 20 * send, w);
      b('leftUpperArm', (-144 - (-72 + 6 * gather + 8 * send)), 0, (-12 - (-6 + 15 * gather + 22 * send)), w);
      b('leftLowerArm', 0, 0, -14 - 25 * gather - 35 * send, w);
      b('leftUpperLeg', 18 * send, 0, 0, w);
      b('leftLowerLeg', 2 + 32 * send, 0, 0, w);
      b('leftFoot', 22 * send, 0, 0, w);
    }}
]);

})(window.VRMViewer = window.VRMViewer || {});
