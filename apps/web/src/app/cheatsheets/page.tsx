'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Copy, 
  Check, 
  Search, 
  Star,
  Printer,
  Flame,
} from 'lucide-react';
import {
  IconFastFormula,
  IconTrussBeam,
  IconSlumpCone,
  IconSurveyingLevel,
  IconDraftingTools,
  IconMohrCircle,
  IconTopicDiscovery,
} from '@/components/ui/ArchitecturalIcons';
import { BlockMath } from 'react-katex';

interface FormulaCard {
  id: string;
  category: 'mechanics' | 'materials' | 'surveying' | 'drafting' | 'math' | 'english';
  subjectName: string;
  topicHref?: string;
  title: string;
  formula: string;
  variables: Array<{ symbol: string; meaning: string; unit: string }>;
  examFrequency: number; // 1-5
  examTips: string;
  caution: string;
  latexCopy: string;
}

const cheatsheetData: FormulaCard[] = [
  // --- Mechanics ---
  {
    id: 'm1',
    category: 'mechanics',
    subjectName: '專業（一）工程力學',
    topicHref: '/subjects/mechanics/force-equilibrium',
    title: '靜力平衡方程式 (Equilibrium Equations)',
    formula: '∑Fx = 0, ∑Fy = 0, ∑M = 0',
    variables: [
      { symbol: '∑Fx', meaning: '水平方向所有外力與反力代數和', unit: 'kN 或 N' },
      { symbol: '∑Fy', meaning: '垂直方向所有外力與反力代數和', unit: 'kN 或 N' },
      { symbol: '∑Mo', meaning: '對任一特定參考點 O 的力矩代數和', unit: 'kN·m 或 N·mm' },
    ],
    examFrequency: 5,
    examTips: '所有靜力學與桁架解題的根基。若為非平行平面力系，最多可解 3 個獨立未知反力。',
    caution: '取力矩點時，優先選擇「未知力交會最多之處」，可直接消去該點未知力一次求出另一支承反力。',
    latexCopy: '\\sum F_x = 0, \\quad \\sum F_y = 0, \\quad \\sum M_O = 0',
  },
  {
    id: 'm2',
    category: 'mechanics',
    subjectName: '專業（一）工程力學',
    topicHref: '/subjects/mechanics/stress-strain',
    title: '虎克定律與軸向桿件伸長量 (Axial Deformation)',
    formula: 'ΔL = (P · L) / (E · A)',
    variables: [
      { symbol: 'ΔL', meaning: '桿件受軸向拉伸或壓縮之變形量', unit: 'mm' },
      { symbol: 'P', meaning: '桿件承受之軸向內力', unit: 'N (牛頓)' },
      { symbol: 'L', meaning: '桿件原始長度', unit: 'mm' },
      { symbol: 'E', meaning: '材料彈性模數 (楊氏模數)', unit: 'MPa (N/mm²)' },
      { symbol: 'A', meaning: '桿件橫截面面積', unit: 'mm²' },
    ],
    examFrequency: 5,
    examTips: '統測常考「複合斷面鋼桿」或「串聯不同直徑桿件」之總變形量（逐段疊加 ΔL = ∑ (Pi·Li / Ei·Ai)）。',
    caution: '單位統一為標準大坑：必須全部轉為 N 與 mm，方可直接與 MPa (1 MPa = 1 N/mm²) 運算。',
    latexCopy: '\\Delta L = \\frac{P \\cdot L}{E \\cdot A}',
  },
  {
    id: 'm3',
    category: 'mechanics',
    subjectName: '專業（一）工程力學',
    topicHref: '/subjects/mechanics/stress-strain',
    title: '梁之最大彎曲正應力 (Flexural Stress Formula)',
    formula: 'σ_max = (M · y) / I = M / S',
    variables: [
      { symbol: 'σ', meaning: '梁截面距中性軸 y 處之彎曲正應力', unit: 'MPa (N/mm²)' },
      { symbol: 'M', meaning: '該截面承受之彎矩大小', unit: 'N·mm' },
      { symbol: 'y', meaning: '計算點至中性軸 (形心軸) 之垂直距離', unit: 'mm' },
      { symbol: 'I', meaning: '截面對中性軸之斷面二次矩 (慣性矩)', unit: 'mm⁴' },
      { symbol: 'S', meaning: '斷面模數 (Section Modulus, S = I / c)', unit: 'mm³' },
    ],
    examFrequency: 5,
    examTips: '矩形截面 b × h 之斷面模數 S = bh²/6；最大應力發生於距中性軸最遠之頂底外緣。',
    caution: '彎矩 M 題目通常給 kN·m，運算時代入公式前務必乘上 10⁶ 轉為 N·mm。',
    latexCopy: '\\sigma_{\\max} = \\frac{M \\cdot y_{\\max}}{I} = \\frac{M}{S}',
  },
  {
    id: 'm4',
    category: 'mechanics',
    subjectName: '專業（一）工程力學',
    topicHref: '/subjects/mechanics/shear-properties',
    title: '矩形梁之最大橫向剪應力 (Beam Shear Stress)',
    formula: 'τ_max = 1.5 · (V / A) = 3V / 2bh',
    variables: [
      { symbol: 'τ_max', meaning: '矩形斷面中性軸處之最大剪應力', unit: 'MPa' },
      { symbol: 'V', meaning: '該截面承受之總剪力', unit: 'N' },
      { symbol: 'A', meaning: '橫截面總面積 (b × h)', unit: 'mm²' },
      { symbol: 'V/A', meaning: '平均剪應力 τ_avg', unit: 'MPa' },
    ],
    examFrequency: 5,
    examTips: '矩形截面剪應力為拋物線分佈：上下外緣 τ = 0，中性軸處最大且恰為平均剪應力的 1.5 倍 (3/2)。圓形截面則為 4/3 ≈ 1.33 倍。',
    caution: '切勿將彎曲正應力（外緣最大、中性軸為零）與剪應力（中性軸最大、外緣為零）混淆。',
    latexCopy: '\\tau_{\\max} = 1.5 \\cdot \\frac{V}{A} = \\frac{3V}{2bh}',
  },
  {
    id: 'm5',
    category: 'mechanics',
    subjectName: '專業（一）工程力學',
    title: '尤拉長柱挫屈臨界載重 (Euler Column Buckling)',
    formula: 'P_cr = (π² · E · I) / (K · L)²',
    variables: [
      { symbol: 'P_cr', meaning: '長柱受壓發生挫屈的臨界軸力', unit: 'N' },
      { symbol: 'E', meaning: '材料彈性模數', unit: 'MPa' },
      { symbol: 'I', meaning: '截面弱軸之最小斷面二次矩 (I_min)', unit: 'mm⁴' },
      { symbol: 'K', meaning: '有效長度係數 (依兩端支承條件而定)', unit: '無單位' },
      { symbol: 'L', meaning: '柱未受支撐之實際長度', unit: 'mm' },
    ],
    examFrequency: 4,
    examTips: '有效長度係數 K：兩端鉸接 K=1.0；兩端固定 K=0.5；一端固定一端鉸接 K=0.7；一端固定一端自由 K=2.0。',
    caution: '挫屈永遠沿「慣性矩最小的弱軸」方向發生，計算必須取 I_min。',
    latexCopy: 'P_{cr} = \\frac{\\pi^2 E I}{(K L)^2}',
    topicHref: '/subjects/mechanics/structural-failures',
  },
  {
    id: 'm6',
    category: 'mechanics',
    subjectName: '專業（一）工程力學',
    topicHref: '/subjects/mechanics/plane-stress',
    title: '平面應力莫爾圓主應力與最大剪應力 (Mohr\'s Circle)',
    formula: 'σ₁,₂ = (σx+σy)/2 ± √[((σx-σy)/2)² + τxy²], τ_max = R',
    variables: [
      { symbol: 'C', meaning: '莫爾圓圓心平均正應力 (σx + σy) / 2', unit: 'MPa' },
      { symbol: 'R', meaning: '莫爾圓半徑，數值恆等於面內最大剪應力 τ_max', unit: 'MPa' },
      { symbol: 'σ₁, σ₂', meaning: '最大與最小主應力（所在主平面上剪應力為零）', unit: 'MPa' },
      { symbol: '2θp', meaning: '莫爾圓上轉角恆為實體微元轉角 θ 的 2 倍', unit: '度' },
    ],
    examFrequency: 5,
    examTips: '先畫出 X(σx, τxy) 與 Y(σy, -τxy) 兩點定出直徑與圓心 C，用 3-4-5 或 5-12-13 勾股三角形即可秒得半徑 R 與主應力。',
    caution: '單軸拉伸（σy=0, τxy=0）時最大剪應力發生於 45° 斜面，大小為 σx/2；純剪狀態主應力為 +τ 與 -τ。',
    latexCopy: '\\sigma_{1,2} = \\frac{\\sigma_x + \\sigma_y}{2} \\pm \\sqrt{\\left(\\frac{\\sigma_x - \\sigma_y}{2}\\right)^2 + \\tau_{xy}^2}, \\quad \\tau_{\\max} = R',
  },
  {
    id: 'm7',
    category: 'mechanics',
    subjectName: '專業（一）工程力學',
    topicHref: '/subjects/mechanics/centroid',
    title: '平行軸定理與基本截面慣性矩 (Parallel-Axis & Inertia)',
    formula: 'Ix = Ixc + A·d², I_rect = bh³/12, I_circle = πd⁴/64',
    variables: [
      { symbol: 'Ixc', meaning: '截面對於自身形心軸的慣性矩（恆為所有平行軸中最小）', unit: 'mm⁴ 或 cm⁴' },
      { symbol: 'A', meaning: '分塊截面積', unit: 'mm² 或 cm²' },
      { symbol: 'd', meaning: '分塊形心軸至目標參考軸（或組合形心軸）之垂直距離', unit: 'mm 或 cm' },
      { symbol: 'r = √(I/A)', meaning: '迴轉半徑（控制長柱細長比 λ = KL/r）', unit: 'mm 或 cm' },
    ],
    examFrequency: 5,
    examTips: '求 T 型或 I 型組合梁慣性矩固定兩步驟：先用 ȳ = Σ(Ai·yi)/ΣAi 定出組合形心軸，再逐塊套用 Ixc + Ai·di² 累加。',
    caution: '絕對不可從一條非形心軸（如底邊）直接跳到另一條非形心軸！必須先退回形心軸 Ixc 再平移。',
    latexCopy: 'I_x = I_{xc} + A d^2, \\quad I_{\\text{rect}} = \\frac{bh^3}{12}, \\quad I_{\\text{circle}} = \\frac{\\pi d^4}{64}',
  },
  {
    id: 'm8',
    category: 'mechanics',
    subjectName: '專業（一）工程力學',
    topicHref: '/subjects/mechanics/beam',
    title: '靜定梁典型最大剪力與彎矩速查 (Beam SFD/BMD Extremes)',
    formula: '簡支集中 PL/4 | 簡支均布 wL²/8 | 懸臂集中 PL | 懸臂均布 wL²/2',
    variables: [
      { symbol: 'V_max', meaning: '最大剪力（簡支 P/2 或 wL/2；懸臂 P 或 wL）', unit: 'kN' },
      { symbol: 'M_max', meaning: '最大彎矩（發生於剪力 V = 0 或固定端處）', unit: 'kN·m' },
      { symbol: 'dV/dx = -w', meaning: '剪力圖斜率等於載重強度；彎矩圖斜率 dM/dx = V', unit: '微分關係' },
    ],
    examFrequency: 5,
    examTips: '口訣：「載重降一次、剪力畫直線、彎矩畫拋物線；剪力過零點必出彎矩極值」。均布載重簡支梁最大彎矩 wL²/8 每年必用。',
    caution: '懸臂梁承受向下載重時全梁皆為負彎矩（頂部受拉、底部受壓），主筋應配置於梁頂部！',
    latexCopy: 'M_{\\text{SS,P}} = \\frac{PL}{4}, \\; M_{\\text{SS,w}} = \\frac{wL^2}{8}, \\; M_{\\text{CB,P}} = PL, \\; M_{\\text{CB,w}} = \\frac{wL^2}{2}',
  },

  // --- Materials ---
  {
    id: 'mat1',
    category: 'materials',
    subjectName: '專業（一）材料與試驗',
    topicHref: '/subjects/materials/concrete',
    title: '混凝土水灰比與強度法則 (Abrams Water-Cement Ratio)',
    formula: 'W/C = 水重量 / 水泥重量, fc\' ∝ 1 / (W/C)',
    variables: [
      { symbol: 'W/C', meaning: '水灰比（水膠比）', unit: '重量比 (無單位)' },
      { symbol: 'fc\'', meaning: '混凝土 28 天標準圓柱試體抗壓強度', unit: 'kgf/cm² 或 MPa' },
    ],
    examFrequency: 5,
    examTips: '水灰比是決定混凝土抗壓強度、緻密度與抗滲耐久性的第一主因。水灰比越低，硬化後強度越高。',
    caution: '現場施工為提升流動性若任意加水，水灰比飆高將造成強度劇降與乾縮龜裂。',
    latexCopy: '\\text{W/C} = \\frac{W_{\\text{water}}}{W_{\\text{cement}}}, \\quad f\'_c = \\frac{A}{B^{\\text{W/C}}}',
  },
  {
    id: 'mat2',
    category: 'materials',
    subjectName: '專業（一）材料與試驗',
    title: '骨材細度模數 (Fineness Modulus, FM)',
    formula: 'FM = ∑(各號標準篩累積留存百分率) / 100',
    variables: [
      { symbol: 'FM', meaning: '細度模數 (指數越大代表顆粒平均越粗)', unit: '無單位' },
      { symbol: '累積留存 %', meaning: '由大孔徑至小孔徑各標準篩殘留重量總和百分比', unit: '%' },
    ],
    examFrequency: 4,
    examTips: '標準細骨材（砂）之 FM 值規範通常介於 2.3 ~ 3.1 之間；粗骨材 FM 通常在 6.0 ~ 8.0 之間。',
    caution: '計算時包含 7 個標準篩（不含底盤），務必注意是「累積留存」而非各篩單獨留存。',
    latexCopy: '\\text{FM} = \\frac{\\sum (\\text{Cumulative Retained \\%})}{100}',
    topicHref: '/subjects/materials/concrete',
  },
  {
    id: 'mat3',
    category: 'materials',
    subjectName: '專業（一）材料與試驗',
    topicHref: '/subjects/materials/basic-properties',
    title: '粒料面乾內飽和 (SSD) 含水率與拌合用水修正',
    formula: '吸水率 A = (W_SSD - W_OD)/W_OD | 表面含水率 Ws = (W_wet - W_SSD)/W_SSD',
    variables: [
      { symbol: 'W_OD', meaning: '105°C 烘乾至恆重之絕乾重（計算吸水率之分母）', unit: 'g' },
      { symbol: 'W_SSD', meaning: '面乾內飽和重（混凝土配比設計標準基準重）', unit: 'g' },
      { symbol: 'W_wet', meaning: '現場濕潤粒料實測總重', unit: 'g' },
      { symbol: '有效吸水', meaning: '當現場粒料為氣乾狀態時，拌合水須額外補足其缺水量', unit: 'kg/m³' },
    ],
    examFrequency: 5,
    examTips: '工地粒料過濕（含表面水）須「減水加料」；粒料過乾（低於 SSD）須「加水減料」，才能守住設計水灰比 W/C。',
    caution: '嚴格區分分母：吸水率以烘乾重 W_OD 為分母，表面含水率（有效含水率）則以面乾內飽和重 W_SSD 為分母！',
    latexCopy: 'A = \\frac{W_{\\text{SSD}} - W_{\\text{OD}}}{W_{\\text{OD}}}, \\quad W_s = \\frac{W_{\\text{wet}} - W_{\\text{SSD}}}{W_{\\text{SSD}}}',
  },
  {
    id: 'mat4',
    category: 'materials',
    subjectName: '專業（一）材料與試驗',
    topicHref: '/subjects/materials/cement-composition',
    title: '卜特蘭水泥四大礦物 (C₃S / C₂S / C₃A / C₄AF) 特性對照',
    formula: '早強 C₃S | 晚強低熱 C₂S | 最快放熱怕硫 C₃A | 顯色助熔 C₄AF',
    variables: [
      { symbol: 'C₃S (矽酸三鈣)', meaning: '含量約 50%，主導 7~28 天早期強度，水化快、放熱次高', unit: '主力強度' },
      { symbol: 'C₂S (矽酸二鈣)', meaning: '含量約 25%，主導 28 天後晚期強度，水化熱最低（第 IV 型最多）', unit: '低熱晚強' },
      { symbol: 'C₃A (鋁酸三鈣)', meaning: '水化最快、放熱最大、最易受硫酸鹽侵蝕（第 V 型須 ≤ 5%）', unit: '放熱/抗硫瓶頸' },
      { symbol: 'C₄AF (鐵鋁酸四鈣)', meaning: '決定水泥呈灰綠色，白水泥即大幅降低氧化鐵含量', unit: '呈色助熔' },
    ],
    examFrequency: 5,
    examTips: '連結 CNS 61 五型水泥：早強第 III 型提高 C₃S；巨積低熱第 IV 型提高 C₂S；海港抗硫酸鹽第 V 型嚴限 C₃A ≤ 5%。',
    caution: '石膏 (CaSO₄·2H₂O) 係為抑制 C₃A 瞬間閃凝而添加（約 3~5%），但過量反而會造成硬化後體積膨脹龜裂。',
    latexCopy: '\\text{C}_3\\text{S (Early)} \\; | \\; \\text{C}_2\\text{S (Late/Low Heat)} \\; | \\; \\text{C}_3\\text{A (Fast/Sulfate Weak)}',
  },

  // --- Surveying ---
  {
    id: 's1',
    category: 'surveying',
    subjectName: '專業（二）測量實習',
    topicHref: '/subjects/surveying/elevation-and-leveling',
    title: '水準測量儀高法與高差法 (Leveling HI & Rise/Fall)',
    formula: 'HI = Elev_A + BS, Elev_B = HI - FS, ΔH = BS - FS',
    variables: [
      { symbol: 'HI', meaning: '視線高 (Height of Instrument)', unit: 'm' },
      { symbol: 'BS', meaning: '後視讀數 (Back Sight，加至前點高程)', unit: 'm' },
      { symbol: 'FS', meaning: '前視讀數 (Fore Sight，自視線高減去)', unit: 'm' },
      { symbol: 'ΔH', meaning: '兩測點間高程差 (前高後低或後高前低)', unit: 'm' },
    ],
    examFrequency: 5,
    examTips: '野外計算口訣：「後視加、前視減」。連續水準檢核：∑BS - ∑FS = 終點高程 - 起點高程。',
    caution: '水準尺氣泡未居中、水準儀視準軸未校正或前後視距不相等將導致累積誤差。',
    latexCopy: '\\text{HI} = \\text{Elev}_A + \\text{BS}, \\quad \\text{Elev}_B = \\text{HI} - \\text{FS}',
  },
  {
    id: 's2',
    category: 'surveying',
    subjectName: '專業（二）測量實習',
    title: '羅盤儀平差法 (Bowditch Compass Rule)',
    formula: 'Δx 改正數 = - (L_i / ∑L) · Wx, Δy 改正數 = - (L_i / ∑L) · Wy',
    variables: [
      { symbol: 'L_i', meaning: '該測線邊長（改正量依邊長比例分配）', unit: 'm' },
      { symbol: '∑L', meaning: '導線總周長', unit: 'm' },
      { symbol: 'Wx, Wy', meaning: '導線閉合差之縱橫分量', unit: 'm' },
    ],
    examFrequency: 4,
    examTips: '羅盤儀法則假設「測角與量距之精度相當」，各邊之坐標改正量與「該邊邊長佔總周長之比例」成正比。',
    caution: '改正數正負號永遠與閉合差符號相反（即 - W）。',
    latexCopy: 'C_{\\Delta x_i} = - \\frac{L_i}{\\sum L} W_x, \\quad C_{\\Delta y_i} = - \\frac{L_i}{\\sum L} W_y',
    topicHref: '/subjects/surveying/coordinate-computation',
  },
  {
    id: 's3',
    category: 'surveying',
    subjectName: '專業（二）測量實習',
    topicHref: '/subjects/surveying/indirect-distance-elevation',
    title: '傾斜視距測量與兩差改正 (Stadia & Curvature-Refraction)',
    formula: 'D = K·s·cos²α, Δh = ½·K·s·sin2α, C_cr = +0.0675·D_km²',
    variables: [
      { symbol: 'K, C', meaning: '乘常數（通常 K = 100）與加常數（內對焦望遠鏡 C = 0）', unit: '無單位 / m' },
      { symbol: 's', meaning: '水準尺上絲減下絲讀數之夾距 (U - L)', unit: 'm' },
      { symbol: 'α', meaning: '視準軸之垂直仰俯角（仰角為正、俯角為負）', unit: '度' },
      { symbol: 'C_cr', meaning: '地球曲率差與大氣折光差淨改正值（長距三角高程必加）', unit: 'm' },
    ],
    examFrequency: 5,
    examTips: '記憶鏈：斜距 S = Ks·cosα（乘一次 cosα），水平距 D = S·cosα = Ks·cos²α（乘兩次 cosα）；高差 V = ½Ks·sin2α。',
    caution: '水準測量前後視距相等時兩差自動抵銷；但單向長距離三角高程（>200 m）必須加計 +0.0675 D_km² 改正！',
    latexCopy: 'D = K s \\cos^2\\alpha, \\quad \\Delta h = \\frac{1}{2} K s \\sin 2\\alpha, \\quad C_{cr} = +0.0675\\, D_{\\text{km}}^2',
  },
  {
    id: 's4',
    category: 'surveying',
    subjectName: '專業（二）測量實習',
    topicHref: '/subjects/surveying/area-and-error',
    title: '坐標鞋帶法面積與誤差傳播定律 (Shoelace & Error Propagation)',
    formula: '2A = |Σ(Ei·Ni+1 - Ni·Ei+1)| | mz = √[Σ(∂f/∂xi · mi)²]',
    variables: [
      { symbol: 'A', meaning: '閉合多邊形基地真實面積（最後務必除以 2）', unit: 'm²' },
      { symbol: 'mz', meaning: '函數觀測量 Z 的傳播中誤差（獨立觀測方差相加）', unit: '同 Z 單位' },
      { symbol: 'm_avg', meaning: '等精度重複觀測 n 次之平均值中誤差 m₀ / √n', unit: '精度提升 √n 倍' },
    ],
    examFrequency: 5,
    examTips: '常考誤差口訣：「相加減取平方和開根號（√(m₁²+m₂²)）；乘常數 k 直接乘 k 倍；n 次平均除 √n」。坪數換算：1 坪 ≈ 3.3058 m²。',
    caution: '坐標法求面積常忘記「首點須重複列於末行」以及最後「除以 2」；單次中誤差分母為 n-1，平均值分母為 n(n-1)。',
    latexCopy: 'A = \\frac{1}{2}\\left|\\sum_{i=1}^{n}(E_i N_{i+1} - N_i E_{i+1})\\right|, \\quad m_z = \\sqrt{\\sum \\left(\\frac{\\partial f}{\\partial x_i} m_i\\right)^2}',
  },

  // --- Drafting ---
  {
    id: 'd1',
    category: 'drafting',
    subjectName: '專業（二）製圖實習',
    topicHref: '/subjects/drafting/lines-and-lettering',
    title: 'CNS 11567 建築製圖線型與線寬階層 (Line Hierarchy)',
    formula: '粗線 (0.5mm) : 中線 (0.35mm) : 細線 (0.25mm) : 極細線 (0.18mm)',
    variables: [
      { symbol: '粗實線 (0.5)', meaning: '主要結構輪廓（如剖切牆、柱、梁輪廓）、地界線', unit: 'mm' },
      { symbol: '中實線 (0.35)', meaning: '次要輪廓、門窗框、家具、樓梯踏步', unit: 'mm' },
      { symbol: '細虛線 (0.25)', meaning: '不可見輪廓線（隱藏線）、上方突出梁線', unit: 'mm' },
      { symbol: '細單點鏈線 (0.18)', meaning: '中心線、建築定位軸線 (Grid Lines)', unit: 'mm' },
    ],
    examFrequency: 5,
    examTips: '線條優先順序：實線 (可見輪廓) > 虛線 (隱藏線) > 鏈線 (中心線) > 輔助線。交會處實線不可中斷。',
    caution: '虛線與實線相交時應接觸；虛線若為實線之延長線，交界處應留微小空隙。',
    latexCopy: '\\text{Line Ratio: } 0.5\\text{mm (Heavy)} : 0.35\\text{mm (Medium)} : 0.25\\text{mm (Light)}',
  },
  {
    id: 'd2',
    category: 'drafting',
    subjectName: '專業（二）製圖實習',
    title: 'CNS ISO 建築圖紙尺寸規格 (Drawing Sheet Sizes)',
    formula: 'A0 = 841×1189mm, A1 = 594×841mm, A2 = 420×594mm, A3 = 297×420mm',
    variables: [
      { symbol: 'A0 面積', meaning: '標準正一平方公尺 (1.0 m²)', unit: 'm²' },
      { symbol: '長寬比', meaning: '長邊比短邊恆為 √2 : 1 (約 1.414 : 1)', unit: '無單位' },
    ],
    examFrequency: 5,
    examTips: '由 A0 至 A4，每次沿長邊對折即可得到下一級尺寸，長寬比例保持不變。施工圖最常採用 A1 與 A3。',
    caution: '長度尺寸記牢：A0 (841×1189) → A1 (594×841) → A2 (420×594) → A3 (297×420) → A4 (210×297)。',
    latexCopy: 'A_n : \\text{Aspect Ratio } \\sqrt{2} : 1, \\quad A_0 = 841 \\times 1189\\text{ mm}',
    topicHref: '/subjects/drafting/drafting-fundamentals',
  },
  {
    id: 'd3',
    category: 'drafting',
    subjectName: '專業（二）製圖實習',
    topicHref: '/subjects/drafting/building-codes-far',
    title: '建蔽率、容積率與比例尺平方律 (BCR, FAR & Scale Law)',
    formula: 'BCR = A_bldg / A_site | FAR = ΣA_floor / A_site | A_real = A_map · S²',
    variables: [
      { symbol: '建蔽率 BCR', meaning: '建築面積佔基地面積之最大比率（決定建築平面覆蓋率）', unit: '%' },
      { symbol: '容積率 FAR', meaning: '總樓地板面積（不含免計容積）佔基地面積比率', unit: '%' },
      { symbol: 'S (比例分母)', meaning: '如 1:200 之 S = 200；長度成 S 倍，面積成 S² 倍', unit: '倍數' },
    ],
    examFrequency: 5,
    examTips: '計算最大可建層數：先求單層最大面積 = 基地×建蔽率，再以總容積 ÷ 單層建築面積，結果「無條件捨去」得完整標準層數。',
    caution: '建築面積依《建築技術規則》以外牆「中心線」水平投影計算！若題目給外牆外緣寬度，每向須先減去一個牆厚。',
    latexCopy: '\\text{BCR} = \\frac{A_{\\text{bldg}}}{A_{\\text{site}}}, \\quad \\text{FAR} = \\frac{\\sum A_{\\text{floor}}}{A_{\\text{site}}}, \\quad A_{\\text{real}} = A_{\\text{map}} \\cdot S^2',
  },

  // --- Mathematics C ---
  {
    id: 'math1',
    category: 'math',
    subjectName: '統測共同科目 數學（C）',
    topicHref: '/subjects/math-c/vectors',
    title: '平面向量內積與夾角 (Vector Dot Product)',
    formula: 'u · v = |u| |v| cos θ = ux·vx + uy·vy',
    variables: [
      { symbol: 'u · v', meaning: '兩向量之純量積 (內積)', unit: '純量' },
      { symbol: 'θ', meaning: '兩向量之夾角 (0° ≤ θ ≤ 180°)', unit: '度或弧度' },
      { symbol: '垂直條件', meaning: 'u ⊥ v ⇔ u · v = 0', unit: '充要條件' },
    ],
    examFrequency: 5,
    examTips: '統測每年必考：利用內積求兩直線夾角或判定正交（力學力的分解與投影完全相通）。',
    caution: '內積計算結果為「數值 (純量)」，不是向量。',
    latexCopy: '\\vec{u} \\cdot \\vec{v} = |\\vec{u}||\\vec{v}| \\cos\\theta = u_x v_x + u_y v_y',
  },
  {
    id: 'math2',
    category: 'math',
    subjectName: '統測共同科目 數學（C）',
    title: '二次曲線標準式與頂點焦距 (Conic Sections)',
    formula: '拋物線: (y-k)² = 4c(x-h), 橢圓: (x-h)²/a² + (y-k)²/b² = 1',
    variables: [
      { symbol: '(h,k)', meaning: '中心點或頂點坐標', unit: '坐標' },
      { symbol: 'c', meaning: '頂點至焦點之焦距 (4c 為正焦弦長)', unit: '長度' },
      { symbol: 'a, b, c', meaning: '橢圓關係式: a² = b² + c² (長軸 2a, 焦點 2c)', unit: '長度' },
    ],
    examFrequency: 4,
    examTips: '建築拱圈、懸臂曲面最常用幾何模型。統測重點在於由方程式快速讀出對稱軸與頂點。',
    caution: '雙曲線與橢圓焦距關係式勿混淆：橢圓 a² = b² + c²，雙曲線 c² = a² + b²。',
    latexCopy: '\\frac{(x-h)^2}{a^2} + \\frac{(y-k)^2}{b^2} = 1, \\quad a^2 = b^2 + c^2',
    topicHref: '/subjects/math-c/geometry',
  },
  {
    id: 'math3',
    category: 'math',
    subjectName: '統測共同科目 數學（C）',
    topicHref: '/subjects/math-c/calculus',
    title: '多項式微積分極值、切線與圍面積 (Calculus Extrema & Area)',
    formula: 'd/dx(xⁿ) = n·xⁿ⁻¹ | ∫_a^b [f(x) - g(x)] dx',
    variables: [
      { symbol: 'f\'(x₀)', meaning: '曲線在點 x₀ 處之切線斜率（一階導數）', unit: '斜率' },
      { symbol: 'f\'\'(x₀)', meaning: '二階導數判別凹向：>0 凹向上（極小），<0 凹向下（極大）', unit: '凹向' },
      { symbol: '∫_a^b (上-下)', meaning: '兩曲線所圍面積（必先解交點並區分上下函數）', unit: '面積' },
    ],
    examFrequency: 5,
    examTips: '工程最佳化（如木梁矩形斷面抗彎最大化、無蓋水箱最大容積）一律列單變數多項式，令 f\'(x) = 0 並檢驗邊界端點值。',
    caution: '求「圖形圍成總面積」與求「定積分數值」不同：函數落在 x 軸下方時定積分為負，求總面積須分段加絕對值！',
    latexCopy: '\\frac{d}{dx}(x^n) = n x^{n-1}, \\quad \\text{Area} = \\int_a^b |f(x) - g(x)|\\,dx',
  },
  // --- English Pocket Review (東大隨身讀精華) ---
  {
    id: 'eng-1',
    category: 'english',
    subjectName: '共同科目 英語文（隨身讀）',
    topicHref: '/subjects/english/vocabulary-phrases',
    title: '統測不規則動詞三態變化大表 (Irregular Verbs Master Matrix)',
    formula: 'AAA(cost-cost-cost) | ABB(build-built-built) | ABC(choose-chose-chosen)',
    variables: [
      { symbol: 'AAA 型 (同形)', meaning: 'cost, cut, hit, hurt, let, put, set, spread', unit: '原形 = 過去式 = p.p.' },
      { symbol: 'ABB 型 (過=分)', meaning: 'build-built, buy-bought, feel-felt, leave-left, teach-taught', unit: '過去式 = p.p.' },
      { symbol: 'ABA 型 (原=分)', meaning: 'come-came-come, run-ran-run, become-became-become', unit: '原形 = p.p.' },
      { symbol: 'ABC 型 (三態皆異)', meaning: 'choose-chose-chosen, give-gave-given, see-saw-seen, take-took-taken, write-wrote-written', unit: '原形 ≠ 過去式 ≠ p.p.' },
      { symbol: '★ 統測大陷阱', meaning: 'lie-lay-lain (躺/位於) vs lay-laid-laid (放置/產卵) vs lie-lied-lied (說謊)', unit: '每年必考' },
    ],
    examFrequency: 5,
    examTips: '東大隨身讀第一章首要核心！統測文法題與克漏字每年必考動詞三態與被動語態，辨清 lie/lay、hang-hung (掛) 與 hang-hanged (絞死) 直接秒殺。',
    caution: 'lie (躺) 的現在分詞為 lying；lay (放置) 的現在分詞為 laying，拼寫切勿混淆。',
    latexCopy: '\\text{Base} \\to \\text{Past} \\to \\text{Past Participle (p.p.)}',
  },
  {
    id: 'eng-2',
    category: 'english',
    subjectName: '共同科目 英語文（隨身讀）',
    topicHref: '/subjects/english/translation-writing',
    title: '統測非選擇題 20 大黃金句型 (Top 20 Golden Sentence Patterns)',
    formula: 'It is + adj + (for sb) to V | so + adj/adv + that + S + V',
    variables: [
      { symbol: '句型 1 虛主詞', meaning: 'It is vital for engineers to inspect the structural foundation carefully.', unit: 'It is adj for sb to V' },
      { symbol: '句型 2 如此以致', meaning: 'The steel beam is so durable that it can withstand severe earthquakes.', unit: 'so...that + S + V' },
      { symbol: '句型 3 太...以致不能', meaning: 'The concrete wall is too damaged to support extra weight.', unit: 'too...to V' },
      { symbol: '句型 4 習慣用法', meaning: 'Workers are used to wearing helmets on the site. (習慣於 + V-ing)', unit: 'be used to + V-ing' },
      { symbol: '句型 5 不僅而且', meaning: 'Not only is safety essential, but quality also matters.', unit: 'Not only + 倒裝 + but also' },
    ],
    examFrequency: 5,
    examTips: '統測非選擇題 16 分（字首填空、句子重組、中譯英）命題 80% 來自這 20 組句型！整句語塊記憶，下筆無阻。',
    caution: 'used to + V (過去常...), be used to + V-ing (習慣於...), be used to + V (被用來做...)，三者意義與語態截然不同！',
    latexCopy: '\\text{It is } + \\text{Adj} + \\text{ for sb to } V',
  },
  {
    id: 'eng-3',
    category: 'english',
    subjectName: '共同科目 英語文（隨身讀）',
    topicHref: '/subjects/english/cloze-passage-structure',
    title: '統測高頻四大天王轉折語矩陣 (Transition Words Matrix)',
    formula: '因果 (therefore) | 轉折 (however) | 遞進 (furthermore) | 舉例 (for example)',
    variables: [
      { symbol: '因果關係', meaning: 'therefore, thus, consequently, as a result, accordingly', unit: '由因導果' },
      { symbol: '轉折對比', meaning: 'however, nevertheless, on the contrary, in contrast, whereas', unit: '前後反向' },
      { symbol: '遞進補充', meaning: 'furthermore, moreover, in addition, besides, additionally', unit: '同向增強' },
      { symbol: '舉例與總結', meaning: 'for example, for instance, in short, to sum up, in conclusion', unit: '具體佐證/結論' },
    ],
    examFrequency: 5,
    examTips: '統測克漏字每年必考 2-3 題篇章銜接詞！解題時先看前後兩句是「順向因果」、「逆向轉折」還是「論點遞進」，即可快速鎖定正確選項。',
    caution: 'however 與 therefore 是副詞，連接兩個獨立子句時必須用分號或句點（例：; however, ），絕不能只用逗號連接！',
    latexCopy: '\\text{S} + \\text{V}; \\; \\text{however/therefore}, \\; \\text{S} + \\text{V}.',
  },
  {
    id: 'eng-4',
    category: 'english',
    subjectName: '共同科目 英語文（隨身讀）',
    topicHref: '/subjects/english/vocabulary-phrases',
    title: '統測常考易混淆字與成對字速查 (Confusing Word Pairs)',
    formula: 'affect (動詞) vs effect (名詞) | adapt (適應) vs adopt (採納)',
    variables: [
      { symbol: 'affect vs effect', meaning: 'Bad weather affects construction. / The design has a positive effect on traffic.', unit: 'v. 影響 vs n. 效果/影響' },
      { symbol: 'adapt vs adopt', meaning: 'adapt to new regulations (適應) vs adopt a modern building method (採納)', unit: '適應 vs 採納/領養' },
      { symbol: 'sensible vs sensitive', meaning: 'a sensible decision (明智合理的) vs sensitive surveying instrument (靈敏敏感的)', unit: '明智的 vs 靈敏敏感的' },
      { symbol: 'economic vs economical', meaning: 'economic growth (總體經濟的) vs economical construction material (省錢實惠的)', unit: '經濟相關的 vs 節省實惠的' },
    ],
    examFrequency: 4,
    examTips: '統測字彙題命題委員最愛放的誘答煙霧彈！長相極相似但字義天差地遠，考前隨身讀 3 分鐘速記防失分。',
    caution: 'compliment (讚美, 中間 i) vs complement (補充/互補, 中間 e 來自 complete)。',
    latexCopy: '\\text{affect (v.) } \\neq \\text{ effect (n.)}',
  },
  {
    id: 'eng-5',
    category: 'english',
    subjectName: '共同科目 英語文（隨身讀）',
    title: '統測高頻介系詞片語與搭配詞庫 (Prepositional Collocations)',
    formula: 'depend on | look forward to + V-ing | be responsible for',
    variables: [
      { symbol: '搭配 on', meaning: 'depend on, rely on, focus on, insist on, based on', unit: '依賴/專注/基於' },
      { symbol: '搭配 in', meaning: 'participate in, succeed in, believe in, interested in', unit: '參與/成功/感興趣' },
      { symbol: '搭配 to (+ V-ing)', meaning: 'look forward to + V-ing, object to + V-ing, be dedicated to + V-ing', unit: '期待/反對/致力於' },
      { symbol: '搭配 of', meaning: 'be aware of, be proud of, be capable of, run out of', unit: '意識到/具備能力/用盡' },
      { symbol: '搭配 for', meaning: 'be responsible for, apply for, stand for, compensate for', unit: '為...負責/申請/補償' },
    ],
    examFrequency: 5,
    examTips: '統測克漏字命中率最高的題目類型！看到空格前後的動詞或介系詞，即可反射推測出固定搭配，答題速度翻倍。',
    caution: 'look forward to 中的 to 是介系詞，後面必須接動名詞 (V-ing) 或名詞，絕對不可接原形動詞！',
    latexCopy: '\\text{look forward to } + V\\text{-ing}',
    topicHref: '/subjects/english/grammar-patterns',
  },
  {
    id: 'eng-6',
    category: 'english',
    subjectName: '共同科目 英語文（隨身讀）',
    topicHref: '/subjects/english/grammar-mastery',
    title: '統測假設語氣三時態與否定倒裝句型 (Subjunctive & Inversion)',
    formula: '與現在相反: If S + were/Ved, S + would V | 倒裝: Were S..., Had S + p.p....',
    variables: [
      { symbol: '與現在事實相反', meaning: 'If I were an architect, I would design a net-zero school.', unit: 'be 動詞一律用 were' },
      { symbol: '與過去事實相反', meaning: 'If they had checked the drawing, the error would not have occurred.', unit: 'had p.p. → would have p.p.' },
      { symbol: '省略 If 倒裝', meaning: 'Were I you / Had he arrived earlier / Should it rain tomorrow', unit: '助動詞/Were 移句首' },
      { symbol: '意志動詞虛擬', meaning: 'insist / suggest / recommend / vital that S + (should) + V 原形', unit: '不隨人稱加 s' },
    ],
    examFrequency: 5,
    examTips: '看到題幹句首為 Were / Had / Should 且句尾為句點而非問號，立刻判定為「省略 If 的條件倒裝句」，依主句時態對應作答。',
    caution: 'insist/suggest 若表「堅持某客觀事實／暗示」時不用原形虛擬式，依真實時態作答；僅表「建議要求應做某事」才用原形動詞。',
    latexCopy: '\\text{Had } S + \\text{p.p.},\\; S + \\text{would have p.p.} \\; | \\; \\text{suggest that } S + (\\text{should}) + V',
  },
];

export default function CheatsheetsPage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredCards = cheatsheetData.filter((item) => {
    let matchesCat = true;
    if (activeCategory === 'five-star') {
      matchesCat = item.examFrequency === 5;
    } else if (activeCategory !== 'all') {
      matchesCat = item.category === activeCategory;
    }

    const q = searchQuery.toLowerCase().trim();
    const matchesSearch = 
      !q || 
      item.title.toLowerCase().includes(q) || 
      item.formula.toLowerCase().includes(q) ||
      item.examTips.toLowerCase().includes(q) ||
      item.subjectName.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const handleCopyLatex = async (latex: string, id: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(latex);
      }
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 space-y-10">
      {/* Header */}
      <header className="space-y-4 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 dark:border-amber-900/80 bg-amber-50/80 dark:bg-amber-950/40 px-3.5 py-1 text-xs font-mono font-bold text-amber-700 dark:text-amber-300">
          <IconFastFormula className="size-4 text-amber-600 dark:text-amber-400" />
          Arch V10.3 統測考點高頻速查指南（共 {cheatsheetData.length} 張公式卡）
        </div>
        <h1 className="font-serif text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
          考前衝刺必備：全科目高頻公式卡與圖例大全
        </h1>
        <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
          精選歷屆統測出題率最高之核心公式、變數物理量綱、記憶口訣與常犯陷阱警示。
          支援一鍵複製標準 LaTeX 算式。
        </p>
      </header>

      {/* Filter & Search Bar */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
          {/* Categories */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 text-xs font-mono mobile-scroll">
            {[
              { id: 'all', label: '全部公式卡', icon: IconFastFormula },
              { id: 'five-star', label: '考前10分鐘必背 (5星)', highlight: true, icon: Flame },
              { id: 'mechanics', label: '專業（一）力學', icon: IconTrussBeam },
              { id: 'materials', label: '專業（一）材料', icon: IconSlumpCone },
              { id: 'surveying', label: '專業（二）測量', icon: IconSurveyingLevel },
              { id: 'drafting', label: '專業（二）製圖', icon: IconDraftingTools },
              { id: 'math', label: '數學（C）', icon: IconMohrCircle },
              { id: 'english', label: '統測英文隨身讀', icon: IconTopicDiscovery },
            ].map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-bold transition-all shrink-0 cursor-pointer ${
                    activeCategory === cat.id
                      ? cat.id === 'five-star'
                        ? 'bg-red-600 text-white shadow-sm'
                        : cat.id === 'english'
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'bg-amber-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {Icon && <Icon className="size-3.5" />}
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Action Row: Search & Print */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => window.print()}
              className="print:hidden rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 px-3.5 py-2 text-xs font-mono font-bold text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 transition-colors flex items-center gap-1.5 cursor-pointer shrink-0 shadow-xs"
              title="以 A4 紙本卡片格式列印整份速查手冊"
            >
              <Printer className="size-3.5 text-slate-600 dark:text-slate-300" />
              <span>列印速查手冊 (A4)</span>
            </button>

            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="搜尋公式、關鍵字或考點..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-mono placeholder:text-slate-400 focus:outline-blue-600"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Formula Cards Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {filteredCards.map((card) => (
          <article
            key={card.id}
            className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 shadow-xs hover:shadow-md transition-all space-y-5 flex flex-col justify-between"
          >
            <div className="space-y-4">
              {/* Card Meta & Star Rating */}
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1 text-[11px] font-mono font-bold text-slate-600 dark:text-slate-400">
                  {card.subjectName}
                </span>
                <div className="flex items-center gap-1 text-amber-500" title={`出題頻率：${card.examFrequency} 顆星`}>
                  {Array.from({ length: card.examFrequency }).map((_, i) => (
                    <Star key={i} className="size-3.5 fill-current" />
                  ))}
                </div>
              </div>

              {/* Title & Formula Display Box */}
              <div>
                <h3 className="font-serif text-lg font-bold text-slate-950 dark:text-white">
                  {card.title}
                </h3>
                <div className="mt-3 rounded-2xl bg-amber-50/60 dark:bg-amber-950/30 p-4 border border-amber-200/80 dark:border-amber-900/50 flex items-center justify-between gap-3">
                  <div className="overflow-x-auto py-1 flex-1 text-slate-900 dark:text-amber-100 text-sm sm:text-base">
                    <BlockMath
                      math={card.latexCopy || card.formula}
                      renderError={() => (
                        <code className="font-mono text-sm sm:text-base font-bold text-amber-950 dark:text-amber-200 tracking-wide">
                          {card.formula}
                        </code>
                      )}
                    />
                  </div>
                  <button
                    onClick={() => handleCopyLatex(card.latexCopy, card.id)}
                    className="shrink-0 p-2 rounded-lg bg-white/80 dark:bg-slate-900/80 hover:bg-white text-slate-700 dark:text-slate-300 border border-amber-300 dark:border-amber-800 transition-colors cursor-pointer"
                    title="複製 LaTeX 算式"
                    aria-label={`複製 ${card.title} 的 LaTeX 算式`}
                  >
                    {copiedId === card.id ? (
                      <Check className="size-4 text-emerald-600" />
                    ) : (
                      <Copy className="size-4 text-slate-500" />
                    )}
                  </button>
                </div>
              </div>

              {/* Variables breakdown */}
              <div className="space-y-2 text-xs font-mono">
                <span className="text-slate-400 text-[11px] font-bold block">符號物理意義與 SI 單位量綱：</span>
                <div className="grid gap-1.5 bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-100 dark:border-slate-800/80">
                  {card.variables.map((v) => (
                    <div key={v.symbol} className="flex justify-between items-start gap-2">
                      <strong className="text-blue-600 dark:text-blue-400 shrink-0">{v.symbol}</strong>
                      <span className="text-slate-600 dark:text-slate-300 flex-1">{v.meaning}</span>
                      <span className="text-slate-400 shrink-0">[{v.unit}]</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Exam Tips & Pitfalls */}
              <div className="space-y-2 text-xs">
                <div className="p-3 rounded-xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/40 text-slate-700 dark:text-slate-300">
                  <strong className="text-blue-800 dark:text-blue-300 font-mono block mb-1">🎯 統測實戰精要：</strong>
                  <p className="font-sans leading-relaxed">{card.examTips}</p>
                </div>
                <div className="p-3 rounded-xl bg-rose-50/60 dark:bg-rose-950/30 border border-rose-100 dark:border-rose-900/40 text-slate-700 dark:text-slate-300">
                  <strong className="text-rose-800 dark:text-rose-300 font-mono block mb-1">⚠️ 考生易錯陷阱：</strong>
                  <p className="font-sans leading-relaxed">{card.caution}</p>
                </div>
              </div>
            </div>

            {/* Link to full lesson */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs font-mono">
              <span className="text-slate-400">完整章節推導詳解</span>
              <Link
                href={
                  card.topicHref ??
                  `/subjects/${card.category === 'english' ? 'english' : card.category === 'mechanics' ? 'mechanics' : card.category === 'materials' ? 'materials' : card.category === 'surveying' ? 'surveying' : card.category === 'math' ? 'math-c' : 'drafting'}`
                }
                className="text-blue-600 dark:text-blue-400 font-bold hover:underline inline-flex items-center gap-1"
              >
                {card.topicHref ? '直達對應專章 →' : '進入章節學習 →'}
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* Footer Navigation */}
      <section className="rounded-3xl bg-slate-950 text-white p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center sm:text-left">
          <h3 className="font-serif text-2xl font-bold">隨時帶著走，全站支援離線使用</h3>
          <p className="text-slate-400 text-sm max-w-lg">
            Arch 採本機優先設計，免登入、無廣告，公式卡與模擬器隨時隨地為您助攻。
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/practice"
            className="inline-flex items-center gap-2 rounded-xl bg-amber-600 hover:bg-amber-500 px-5 py-3 font-mono text-xs font-bold text-white transition-colors"
          >
            進入歷屆統測模擬練習 →
          </Link>
        </div>
      </section>
    </div>
  );
}
