import type { TopicVisualMap } from '../types';
import {
  arrow, barChart, box, circle, dim, donut, dot, flow, ground, hatchRect,
  line, lineChart, lines, path, pill, polar, polygon, polyline, rect,
  spring, svg, text, wall,
} from '../kit';

/**
 * V10.3 國文、英文、物理、化學 4 科 32 幅教學向量圖解與數據圖表
 * 涵蓋 30 個主題（physics/thermodynamics 與 chemistry/chemical-reactions 各 2 幅）；
 * 歷史、地理、公民與建築延伸另見 ./socialExt.ts（25 幅）。
 */

export const chineseVisualsV103: TopicVisualMap = {
  'classical-literature': [
    {
      concept: '讀文言文先防「古今異義」：字還在，意思換了',
      kind: 'diagram',
      title: '文言文「古今異義」詞義演變四途徑與高頻對照圖',
      caption: '字形相同但詞義已發生擴大、縮小、轉移或褒貶反轉，閱讀古文須切回古代語境，避免以今律古。',
      svg: (() => {
        let s = '';
        s += pill(102, 22, '演變類型', 'violet', 11.5);
        s += pill(264, 22, '古文原義（高頻經典例）', 'blue', 11.5);
        s += pill(458, 22, '現代通行義', 'red', 11.5);
        const rows: [string, string, string, 'blue' | 'green' | 'amber' | 'red'][] = [
          ['詞義縮小', '「妻子」妻與子女｜「金」泛指金屬', '專指太太｜專指黃金', 'blue'],
          ['詞義擴大', '「江／河」專指長江／黃河', '泛指一切大江大河', 'green'],
          ['詞義轉移', '「走」奔跑｜「涕」眼淚｜「行李」使者', '步行｜鼻涕｜出門行囊', 'amber'],
          ['褒貶反轉', '「卑鄙」出身低微（無貶義）', '品行惡劣可恥（貶義）', 'red'],
        ];
        rows.forEach(([kind, anc, mod, tone], i) => {
          const y = 42 + i * 44;
          s += box(16, y, 100, 34, kind, { tone, size: 11.5 });
          s += arrow(120, y + 17, 138, y + 17, { tone, w: 1.6, head: 6 });
          s += box(142, y, 224, 34, anc, { tone: 'blue', size: 10.5, weight: 'normal' });
          s += arrow(370, y + 17, 392, y + 17, { tone: 'red', w: 1.8, head: 7 });
          s += box(396, y, 152, 34, mod, { tone: 'red', size: 10.5, weight: 'normal' });
        });
        return svg(564, 226, s);
      })(),
      takeaways: [
        '〈桃花源記〉「率妻子邑人來此絕境」：妻子＝妻與兒女、絕境＝與世隔絕之地，切勿套用現代詞義。',
        '〈出師表〉「先帝不以臣卑鄙」是諸葛亮自謙出身微寒、見識淺陋，並非指品德敗壞。',
        '〈燭之武退秦師〉「行李之往來」指外交使者，古文單音節詞為主，切忌把雙字連讀成現代複詞。',
      ],
    },
  ],
  'modern-literature': [
    {
      concept: '題辭、挽聯與婚喪喜慶柬帖規範',
      kind: 'diagram',
      title: '題辭四大場合分類與易混建築／醫教／喪葬禁忌對照圖',
      caption: '依「新居落成、婚嫁生子、醫教祝壽、喪輓分齡」四大情境鎖定關鍵意象字，杜絕杏林與杏壇混用。',
      svg: (() => {
        let s = '';
        s += box(16, 14, 260, 82, [
          '建築落成・喬遷新居',
          '美輪美奐｜棟宇維新｜堂構增輝',
          '鶯遷喬木（遷居）｜仁宅迎祥',
          '關鍵字：輪奐、棟宇、喬遷、居室',
        ], { tone: 'blue', size: 11 });
        s += box(290, 14, 260, 82, [
          '婚嫁賀喜・生育慶賀',
          '宜室宜家｜琴瑟和鳴｜天作之合',
          '生男：弄璋之喜｜生女：弄瓦之喜',
          '嫁女：于歸之喜｜訂婚：文定厥祥',
        ], { tone: 'green', size: 11 });
        s += box(16, 108, 260, 82, [
          '醫界・教界・祝壽專用',
          '醫界（杏林）：杏林春暖、仁心仁術',
          '教界（杏壇）：春風化雨、作育英才',
          '祝壽：男松柏長青／女瑤池春永',
        ], { tone: 'amber', size: 11 });
        s += box(290, 108, 260, 82, [
          '喪葬輓辭（必辨性別年齡）',
          '男喪：道範長存、痛失老成、駕鶴西歸',
          '女喪：懿範長存、駕返瑤池、母儀足式',
          '通用：音容宛在｜年輕：英年早逝',
        ], { tone: 'violet', size: 11 });
        s += rect(16, 202, 534, 30, { tone: 'red', fill: 'red', soft: true, rx: 6, w: 1.4 });
        s += text(283, 217, '高頻防雷：杏林＝醫界 ≠ 杏壇＝教界｜弄璋＝男 ≠ 弄瓦＝女｜男用「道範」女用「懿範」', {
          tone: 'red', size: 11, weight: 'bold', anchor: 'middle', baseline: 'middle', halo: false,
        });
        return svg(566, 244, s);
      })(),
      takeaways: [
        '「美輪美奐」原典出《禮記》，專用於讚美房屋建築高大華美，不可用於服飾或飲食。',
        '「杏林」典出三國董奉種杏行醫指醫界，「杏壇」典出孔子講學處指教育界，一字之差截然不同。',
        '祝壽與喪輓須分男女：「瑤池春永」祝女壽，「駕返瑤池」弔女喪，看動詞即可辨吉凶。',
      ],
    },
  ],
  'linguistics': [
    {
      concept: '六書：四種造字法與兩種用字法',
      kind: 'diagram',
      title: '漢字六書結構樹：造字四法（象形・指事・會意・形聲）與用字二法',
      caption: '依「能否創造新字」先分造字四法與用字二法；造字再依「獨體／合體」與「是否帶聲符」四步精準判別。',
      svg: (() => {
        let s = '';
        s += box(220, 12, 130, 32, '漢字六書體系', { tone: 'ink', size: 12.5, solid: true });
        s += arrow(250, 44, 175, 68, { tone: 'blue', w: 1.8 });
        s += arrow(320, 44, 466, 68, { tone: 'violet', w: 1.8 });
        s += box(48, 70, 260, 30, '造字法則（產生新字形）', { tone: 'blue', size: 11.5 });
        s += box(374, 70, 182, 30, '用字法則（不造新字）', { tone: 'violet', size: 11.5 });
        // Sub-branches under 造字
        s += arrow(118, 100, 92, 126, { tone: 'blue', w: 1.5 });
        s += arrow(238, 100, 264, 126, { tone: 'green', w: 1.5 });
        s += pill(92, 136, '獨體為「文」', 'blue', 10.5);
        s += pill(264, 136, '合體為「字」', 'green', 10.5);
        // Four creation boxes
        s += box(14, 156, 82, 76, ['象形', '畫實物輪廓', '日・木・門'], { tone: 'blue', size: 10.5 });
        s += box(102, 156, 82, 76, ['指事', '符號示抽象', '上・本・刃'], { tone: 'amber', size: 10.5 });
        s += box(190, 156, 82, 76, ['會意', '合二形表義', '休・明・森'], { tone: 'green', size: 10.5 });
        s += box(278, 156, 88, 76, ['形聲(80%+)', '形符＋聲符', '江・磚・柱'], { tone: 'red', size: 10.5 });
        // Two usage boxes
        s += arrow(426, 100, 418, 152, { tone: 'violet', w: 1.5 });
        s += arrow(504, 100, 512, 152, { tone: 'violet', w: 1.5 });
        s += box(374, 156, 88, 76, ['轉注', '同部首互訓', '考 ↔ 老'], { tone: 'violet', size: 10.5 });
        s += box(468, 156, 88, 76, ['假借', '借同音表義', '令・長・北'], { tone: 'muted', size: 10.5 });
        return svg(570, 246, s);
      })(),
      takeaways: [
        '辨別象形與指事：「木」是象形，在木下加一橫標示樹根成「本」、刀口加一點成「刃」即指事。',
        '辨別會意與形聲：偏旁只表義不表音為會意（人倚木為「休」）；一半表義一半表音為形聲（木旁主聲為「柱」）。',
        '漢字超過八成為形聲字，而轉注與假借僅調整字義使用方式，並不創造新字形。',
      ],
    },
  ],
  'reading-comprehension': [
    {
      concept: '議論文本的骨架：論點、論據與論證方法',
      kind: 'diagram',
      title: '議論文三要素（論點・論據・論證）建築柱樑支撐結構圖',
      caption: '將議論文視為建築結構：屋頂大樑是「核心論點」、三根立柱是「多元論據」、基礎與接頭則是「論證邏輯」。',
      svg: (() => {
        let s = '';
        // Roof triangle = Thesis/Claim
        s += polygon([[44, 62], [282, 14], [520, 62]], { tone: 'blue', fill: 'blue', soft: true, w: 2 });
        s += text(282, 46, '核心論點（主張立場：作者想證明什麼？）', { tone: 'blue', size: 12.5, weight: 'bold', anchor: 'middle' });
        // Entablature beam = Sub-claims
        s += rect(56, 62, 452, 26, { tone: 'ink', fill: 'paper', w: 1.6 });
        s += text(282, 75, '分論點承載樑：正反推演・層遞推進・界定條件範圍', { tone: 'ink', size: 11, weight: 'bold', anchor: 'middle', baseline: 'middle', halo: false });
        // Three columns = Evidence types
        const cols: [number, string[], 'green' | 'amber' | 'violet'][] = [
          [76, ['事實論據柱', '史實案例', '統計數據', '現場實測'], 'green'],
          [222, ['理論論據柱', '科學定理', '經典名言', '法規條文'], 'amber'],
          [368, ['駁論補強柱', '先列反方', '指出盲點', '反證己見'], 'violet'],
        ];
        for (const [x, rows, tone] of cols) {
          s += box(x, 92, 120, 86, rows, { tone, size: 11, rx: 4 });
        }
        // Foundation = Reasoning methods
        s += hatchRect(40, 182, 484, 42, { spacing: 9, deg: 45, tone: 'muted' });
        s += rect(40, 182, 484, 42, { tone: 'ink', fill: 'paper', opacity: 0.85, w: 1.8 });
        s += text(282, 198, '論證方法基礎（如何由論據推得論點？）', { tone: 'ink', size: 11.5, weight: 'bold', anchor: 'middle', halo: false });
        s += text(282, 215, '舉例論證 ｜ 對比論證 ｜ 比喻論證 ｜ 歸納與演繹推理', { tone: 'muted', size: 11, anchor: 'middle', halo: false });
        return svg(564, 238, s);
      })(),
      takeaways: [
        '閱讀議論長文時，先在首段、末段與各段開頭鎖定「核心論點」，其餘數據案例皆屬支撐論據。',
        '分辨「舉例」與「對比」：單列正例強化說服力，並列正反對照則能突顯因果差異。',
        '若文章出現「固然…然而…」，前半段屬讓步反方觀點，後半段才是作者真正立場。',
      ],
    },
  ],
  'writing-expression': [
    {
      concept: '建築評析與空間論述作文寫作範式',
      kind: 'diagram',
      title: '建築空間評析寫作「由外而內・由實入虛」四層遞進透視圖',
      caption: '由客觀基地外觀切入，經動線機能與五感體驗，最終昇華至人文記憶與場所精神，避免空泛讚美。',
      svg: (() => {
        let s = '';
        const tiers: [number, number, number, string, string, 'blue' | 'green' | 'amber' | 'violet'][] = [
          [26, 174, 386, '第一層・形體與基地（實）', '比例尺度、立面材料（紅磚／清水模）、光影輪廓與周遭街廓關係', 'blue'],
          [50, 124, 386, '第二層・動線與機能（構）', '入口轉折、公私分區、採光遮陽與穿堂風微氣候回應', 'green'],
          [74, 74, 386, '第三層・五感與身體（感）', '腳步聲回響、粗細觸感、明暗對比與停留時的心理安全感', 'amber'],
          [98, 24, 386, '第四層・記憶與哲思（虛）', '凝聚社群互動、歷史時間層積與「場所精神」的人文價值', 'violet'],
        ];
        for (const [x, y, w, head, desc, tone] of tiers) {
          s += box(x, y, w, 42, [head, desc], { tone, size: 10.5, rx: 6 });
        }
        // Upward escalation arrow on right
        s += arrow(512, 206, 512, 34, { tone: 'red', w: 2.2, head: 9 });
        s += lines(534, 92, ['由', '實', '入', '虛', '逐', '層', '昇', '華'], { tone: 'red', size: 11, weight: 'bold', anchor: 'middle', lh: 14 });
        return svg(562, 232, s);
      })(),
      takeaways: [
        '避免只寫「這棟建築很漂亮、很壯觀」，應具體描寫光線角度、材料觸感與動線轉折。',
        '高分建築論述須兼顧「物理機能（遮陽、通風、結構）」與「人文情感（記憶、相遇、儀式感）」。',
        '善用「由遠景外觀 → 步入空間 → 細部觸碰 → 內心反思」的鏡頭移動順序，文章自然層次分明。',
      ],
    },
  ],
  'cultural-knowledge': [
    {
      concept: '傳統對聯平仄對仗與門聯粘貼規範',
      kind: 'diagram',
      title: '傳統大門春聯粘貼方位（面對大門右仄左平）與平仄對仗檢核圖',
      caption: '人站在門外面對大門：上聯貼右側（末字為仄聲三、四聲），下聯貼左側（末字為平聲一、二聲），橫批由右向左或依字序居中。',
      svg: (() => {
        let s = '';
        // Traditional roof eaves
        s += polygon([[34, 44], [160, 14], [286, 44]], { tone: 'muted', fill: 'muted', soft: true, w: 1.8 });
        // Horizontal lintel (橫批)
        s += rect(100, 48, 120, 26, { tone: 'amber', fill: 'amber', soft: true, w: 1.6, rx: 3 });
        s += text(160, 61, '橫批（屋宇維新）', { tone: 'amber', size: 11, weight: 'bold', anchor: 'middle', baseline: 'middle', halo: false });
        // Double wooden door
        s += rect(92, 82, 136, 138, { tone: 'ink', fill: 'paper', w: 2 });
        s += line(160, 82, 160, 220, { tone: 'ink', w: 1.6 });
        s += circle(146, 152, 5, { tone: 'amber', fill: 'amber', soft: true, w: 1.4 });
        s += circle(174, 152, 5, { tone: 'amber', fill: 'amber', soft: true, w: 1.4 });
        // Left strip = 下聯 (Viewer's left)
        s += rect(52, 84, 30, 132, { tone: 'blue', fill: 'blue', soft: true, w: 1.6, rx: 3 });
        s += lines(67, 102, ['下', '聯', '貼', '左', '末', '字', '平'], { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle', lh: 16, halo: false });
        // Right strip = 上聯 (Viewer's right)
        s += rect(238, 84, 30, 132, { tone: 'red', fill: 'red', soft: true, w: 1.6, rx: 3 });
        s += lines(253, 102, ['上', '聯', '貼', '右', '末', '字', '仄'], { tone: 'red', size: 11, weight: 'bold', anchor: 'middle', lh: 16, halo: false });
        s += text(160, 236, '▲ 面對大門視角（右尊左卑）', { tone: 'muted', size: 10.5, weight: 'bold', anchor: 'middle' });
        // Right explanation box
        s += box(304, 28, 250, 198, [
          '對聯格律三鐵律',
          '1. 貼法口訣：面向大門「右仄上、左平下」',
          '2. 國語四聲辨平仄：',
          '   • 平聲：一聲（陰平）、二聲（陽平）',
          '   • 仄聲：三聲（上聲）、四聲（去聲）',
          '   （及古入聲字，如「福」「百」「德」）',
          '3. 對仗原則：',
          '   字數相等・詞性相同・平仄相反',
          '   例：爆竹一聲除舊歲（歲＝四聲仄→上聯）',
          '       桃符萬戶更新春（春＝一聲平→下聯）',
        ], { tone: 'amber', size: 10.5, rx: 8 });
        return svg(568, 250, s);
      })(),
      takeaways: [
        '面對大門時右手邊貼「上聯」（末字仄聲），左手邊貼「下聯」（末字平聲），口訣「仄起平收」。',
        '分辨上下聯只看最後一字的平仄：三、四聲（及古入聲如福、吉、德）多為仄聲上聯；一、二聲為平聲下聯。',
        '題目給出四句打亂對聯時，先用「詞性對仗」配對，再用「上仄下平」決定先後順序。',
      ],
    },
  ],
};

export const englishVisualsV103: TopicVisualMap = {
  'vocabulary-phrases': [
    {
      concept: '11. 冠詞 a / an / the 與零冠詞完全判準',
      kind: 'diagram',
      title: '英文冠詞（a / an / the / Ø）四步速判決策樹',
      caption: '先判斷名詞是否「特定指向」，再看單複數與「母音／子音發音」（非拼字字母），4 步精準選對冠詞。',
      svg: (() => {
        let s = '';
        s += box(168, 12, 232, 34, '名詞是否「雙方特定／唯一／最高級」？', { tone: 'blue', size: 11.5 });
        s += arrow(220, 46, 112, 74, { tone: 'red', w: 1.8, label: 'Yes', labelPos: 'mid', labelOffset: [-18, -4] });
        s += arrow(348, 46, 420, 74, { tone: 'green', w: 1.8, label: 'No 泛指', labelPos: 'mid', labelOffset: [8, -4] });
        s += box(16, 78, 188, 68, [
          '用定冠詞 the',
          '• 唯一：the sun / the earth',
          '• 最高級・序數：the tallest',
          '• 樂器：play the piano',
        ], { tone: 'red', size: 10.5 });
        s += box(282, 78, 266, 34, '屬於「單數可數名詞」嗎？', { tone: 'green', size: 11.5 });
        s += arrow(348, 112, 286, 142, { tone: 'blue', w: 1.8, label: 'Yes', labelPos: 'mid', labelOffset: [-18, -2] });
        s += arrow(472, 112, 472, 142, { tone: 'amber', w: 1.8, label: 'No', labelPos: 'mid', labelOffset: [12, 0] });
        s += box(142, 146, 232, 78, [
          '依「開頭發音」選 a / an',
          '子音音素 → a：a university / a European',
          '母音音素 → an：an hour / an honest man',
          '縮寫看讀音：an MRI / an FBI agent',
        ], { tone: 'blue', size: 10.5 });
        s += box(386, 146, 170, 78, [
          '零冠詞 Ø（不加）',
          '• 複數／不可數泛指',
          '• 三餐：have lunch',
          '• 球類・交通：by bus',
        ], { tone: 'amber', size: 10.5 });
        return svg(568, 238, s);
      })(),
      takeaways: [
        'a 與 an 判斷依據是「音標開頭發音」而非拼字：university 讀 /ju/ 用 a，hour 的 h 不發音用 an。',
        '球類運動與三餐前不加 the（play basketball, eat dinner），演奏西洋樂器須加 the（play the violin）。',
        '抽象不可數名詞若後方加了限定片語（the water in this bottle），仍須改用定冠詞 the。',
      ],
    },
  ],
  'grammar-patterns': [
    {
      concept: '動名詞（V-ing）vs 不定詞（to V）必背清單：五組換受詞意思全變的動詞',
      kind: 'diagram',
      title: '五組受詞換成 to V（未做）與 V-ing（已做）語意全變動詞對照圖',
      caption: '以說話當下為界：V-ing 指向「已發生／原本動作」，to V 指向「尚未做／接下來目標」，五組高頻動詞一次釐清。',
      svg: (() => {
        let s = '';
        // Top timeline bar
        s += arrow(270, 26, 48, 26, { tone: 'green', w: 2.2, head: 8 });
        s += arrow(298, 26, 520, 26, { tone: 'blue', w: 2.2, head: 8 });
        s += pill(284, 26, 'NOW', 'red', 11);
        s += text(144, 16, '← 過去已做／正在做（V-ing）', { tone: 'green', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(422, 16, '未來將做／目的目標（to V）→', { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle' });
        const pairs: [string, string, string][] = [
          ['remember', '記得「曾經做過」某事', '記得「等一下要做」某事'],
          ['forget', '忘記「曾經做過」某事', '忘記「應該要做」某事'],
          ['regret', '後悔「已經做過」某事', '遺憾地「即將宣布／通知」'],
          ['stop', '停止「原本正在做」的動作', '停下來「為了去做」另一件事'],
          ['try', '「試試看」某種方法有無效果', '「努力設法」達成某個目標'],
        ];
        pairs.forEach(([v, ing, tov], i) => {
          const y = 48 + i * 38;
          s += box(16, y, 210, 30, ing, { tone: 'green', size: 10.5, weight: 'normal' });
          s += box(234, y, 100, 30, v, { tone: 'violet', size: 11.5 });
          s += box(342, y, 210, 30, tov, { tone: 'blue', size: 10.5, weight: 'normal' });
        });
        return svg(568, 246, s);
      })(),
      takeaways: [
        'I stopped to rest = 停下工作去休息；I stopped smoking = 戒掉原本抽菸的習慣。',
        'Don\'t forget to lock the door（還沒鎖，提醒去做）；I\'ll never forget meeting you（見過了，永不忘懷）。',
        'regret to tell / inform you 是商務書信「很遺憾通知您」的固定句型，切忌改成 telling。',
      ],
    },
  ],
  'conversation-daily-use': [
    {
      concept: '11. 問路指路與方位指示：介系詞與祈使句的實戰整合',
      kind: 'diagram',
      title: '英文問路指路街區平面圖（on the corner / across from / walk past）',
      caption: '將 6 組高頻指路介系詞與祈使句直接對應到街區十字路口平面，迅速分辨 across from、between 與 next to。',
      svg: (() => {
        let s = '';
        // Roads (grey bands)
        s += rect(16, 98, 356, 34, { tone: 'muted', fill: 'muted', soft: true, w: 1 });
        s += rect(176, 14, 34, 210, { tone: 'muted', fill: 'muted', soft: true, w: 1 });
        s += text(96, 119, 'Main Street', { tone: 'muted', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(292, 119, 'Main Street', { tone: 'muted', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(193, 216, 'Park Rd.', { tone: 'muted', size: 10.5, weight: 'bold', anchor: 'middle' });
        // Buildings
        s += box(28, 24, 134, 62, ['Bank', '(on the corner)'], { tone: 'blue', size: 11 });
        s += box(222, 24, 138, 62, ['Library', '(across from Bank)'], { tone: 'green', size: 11 });
        s += box(28, 144, 66, 62, ['Cafe'], { tone: 'amber', size: 10.5 });
        s += box(102, 144, 64, 62, ['Post', 'Office'], { tone: 'violet', size: 10.5 });
        s += box(222, 144, 138, 62, ['Subway Station', '(next to Park Rd.)'], { tone: 'red', size: 10.5 });
        // Walking path arrow
        s += polyline([[36, 115], [193, 115], [193, 56], [220, 56]], { tone: 'red', w: 2.4, dash: 'dash' });
        s += arrow(206, 56, 222, 56, { tone: 'red', w: 2.4, head: 7 });
        s += dot(36, 115, 5, 'red');
        s += text(36, 108, 'You', { tone: 'red', size: 10.5, weight: 'bold', anchor: 'middle' });
        // Right guide card
        s += box(384, 18, 174, 200, [
          '必背指路關鍵語',
          '• Go straight along...',
          '  直走沿著…街',
          '• Turn left / right at...',
          '  在路口左／右轉',
          '• on the corner of A & B',
          '  在 A 街與 B 街轉角',
          '• across from = opposite',
          '  在正對面（隔一條路）',
          '• between A and B',
          '  夾在兩棟建築中間',
          '• walk past = 走過不進',
        ], { tone: 'blue', size: 10.5 });
        return svg(570, 236, s);
      })(),
      takeaways: [
        'across from / opposite 表示「隔著馬路正對面」，next to / beside 表示「緊鄰隔壁」。',
        '區分 walk past（動詞＋介系詞，走經過）與 pass（直接當及物動詞，如 Pass the bank）。',
        '兩個路口距離常用 two blocks away；「在你的右手邊」固定用介系詞 on your right。',
      ],
    },
  ],
  'reading-comprehension': [
    {
      concept: '2. 上下文猜字法 (Context Clues[TTS:Context Clues])',
      kind: 'diagram',
      title: '英文閱讀五大上下文猜字線索（定義・同義・反義・舉例・因果）定位圖',
      caption: '考場遇到生字別停頓，立刻掃描前後兩句的標點與訊號詞，用五大上下文線索鎖定詞義正負與範疇。',
      svg: (() => {
        let s = '';
        // Center hub
        s += box(210, 86, 146, 52, ['生字 Unknown Word', '先定詞性＋正負語氣'], { tone: 'red', size: 11.5, solid: true });
        // 5 spokes
        s += box(16, 14, 168, 56, ['1. 定義與同位語線索', 'means / is defined as / , or', '破折號 — 或括號直接解釋'], { tone: 'blue', size: 10.5 });
        s += box(382, 14, 170, 56, ['2. 反義對比線索', 'unlike / whereas / however', 'in contrast / rather than'], { tone: 'amber', size: 10.5 });
        s += box(16, 158, 168, 56, ['3. 舉例推敲線索', 'such as / for instance', 'including / like + 具體實例'], { tone: 'green', size: 10.5 });
        s += box(382, 158, 170, 56, ['4. 因果邏輯線索', 'because / so...that / therefore', '從前因後果反推合理性質'], { tone: 'violet', size: 10.5 });
        s += pill(283, 232, '5. 構詞拆解輔助：Prefix (un-/re-/pre-) + Root + Suffix (-able/-tion)', 'ink', 10.5);
        // Arrows pointing inward
        s += arrow(184, 58, 218, 86, { tone: 'blue', w: 1.7, head: 7 });
        s += arrow(382, 58, 348, 86, { tone: 'amber', w: 1.7, head: 7 });
        s += arrow(184, 168, 218, 138, { tone: 'green', w: 1.7, head: 7 });
        s += arrow(382, 168, 348, 138, { tone: 'violet', w: 1.7, head: 7 });
        return svg(568, 252, s);
      })(),
      takeaways: [
        '英文文章常用「生字, or 淺白解釋,」的同位語結構，這裡的 or 不是「或者」，而是「換句話說」。',
        '反義訊號詞（unlike, whereas, while）前後語氣必相反，能迅速排除錯向選項。',
        '字義題切忌只看字面背過的常見義，務必將選項代回原句檢查邏輯是否通順。',
      ],
    },
  ],
  'vocabulary-professional': [
    {
      concept: '6. 工地安全與PPE詞彙 (Site Safety & PPE[TTS:Site Safety & PPE])',
      kind: 'diagram',
      title: '建築工地個人防護具（PPE）全身部位英文標註示意圖',
      caption: '由頭至腳掌握工地六大必備 Personal Protective Equipment（PPE）英文術語，對應職安規定與英文工地告示。',
      svg: (() => {
        let s = '';
        // Stylized worker figure centered at x=280
        const cx = 280;
        // Hard hat
        s += path(`M${cx - 22},52 A22,20 0 0 1 ${cx + 22},52 Z`, { tone: 'amber', fill: 'amber', soft: true, w: 2 });
        s += line(cx - 26, 52, cx + 26, 52, { tone: 'amber', w: 2.5 });
        // Head + goggles
        s += circle(cx, 66, 16, { tone: 'ink', fill: 'paper', w: 1.8 });
        s += rect(cx - 12, 60, 24, 8, { tone: 'blue', fill: 'blue', soft: true, rx: 3, w: 1.3 });
        // Torso + Hi-Vis vest + harness cross
        s += rect(cx - 24, 86, 48, 66, { tone: 'amber', fill: 'amber', soft: true, rx: 8, w: 1.8 });
        s += line(cx - 22, 118, cx + 22, 118, { tone: 'amber', w: 2.2 });
        s += line(cx - 22, 132, cx + 22, 132, { tone: 'amber', w: 2.2 });
        s += line(cx - 16, 88, cx + 16, 148, { tone: 'red', w: 1.8 });
        s += line(cx + 16, 88, cx - 16, 148, { tone: 'red', w: 1.8 });
        // Arms + gloves
        s += line(cx - 24, 94, cx - 44, 138, { tone: 'ink', w: 3 });
        s += line(cx + 24, 94, cx + 44, 138, { tone: 'ink', w: 3 });
        s += circle(cx - 46, 142, 6, { tone: 'green', fill: 'green', soft: true, w: 1.5 });
        s += circle(cx + 46, 142, 6, { tone: 'green', fill: 'green', soft: true, w: 1.5 });
        // Legs + steel-toe boots
        s += line(cx - 12, 152, cx - 14, 202, { tone: 'ink', w: 3.5 });
        s += line(cx + 12, 152, cx + 14, 202, { tone: 'ink', w: 3.5 });
        s += rect(cx - 26, 200, 20, 14, { tone: 'violet', fill: 'violet', soft: true, rx: 3, w: 1.8 });
        s += rect(cx + 6, 200, 20, 14, { tone: 'violet', fill: 'violet', soft: true, rx: 3, w: 1.8 });
        // Left callouts
        s += box(16, 22, 184, 40, ['Hard Hat / Safety Helmet', '工程安全帽（防墜落物撞擊）'], { tone: 'amber', size: 10.5 });
        s += line(200, 42, cx - 22, 46, { tone: 'amber', w: 1.4, dash: 'dash' });
        s += box(16, 94, 184, 42, ['High-Visibility Vest', '反光背心（提升機具可視性）'], { tone: 'amber', size: 10.5 });
        s += line(200, 115, cx - 24, 118, { tone: 'amber', w: 1.4, dash: 'dash' });
        s += box(16, 168, 184, 42, ['Work Gloves', '防滑／防割工程手套'], { tone: 'green', size: 10.5 });
        s += line(200, 184, cx - 46, 148, { tone: 'green', w: 1.4, dash: 'dash' });
        // Right callouts
        s += box(360, 22, 192, 42, ['Safety Goggles & Earplugs', '護目鏡（防粉塵）與防噪耳塞'], { tone: 'blue', size: 10.5 });
        s += line(360, 46, cx + 16, 64, { tone: 'blue', w: 1.4, dash: 'dash' });
        s += box(360, 94, 192, 42, ['Safety Harness', '全身式安全帶（2 m 以上高空）'], { tone: 'red', size: 10.5 });
        s += line(360, 115, cx + 16, 118, { tone: 'red', w: 1.4, dash: 'dash' });
        s += box(360, 168, 192, 42, ['Steel-Toe Boots', '鋼頭安全鞋（防砸防穿刺）'], { tone: 'violet', size: 10.5 });
        s += line(360, 196, cx + 26, 206, { tone: 'violet', w: 1.4, dash: 'dash' });
        return svg(568, 228, s);
      })(),
      takeaways: [
        'PPE 全名為 Personal Protective Equipment，工地入口常見標語「PPE Required Beyond This Point」。',
        '高空作業（高度達 2 公尺以上）須配戴 safety harness（安全帶）並鉤掛於安全母索（lifeline）。',
        '辨別安全告示三級語氣：Danger（立即致命危險）> Warning（可能重傷）> Caution（輕傷或設備損壞）。',
      ],
    },
  ],
  'grammar-clauses': [
    {
      concept: '分詞片語主動 V-ing vs 被動 p.p. 與使役／感官動詞受詞補語',
      kind: 'diagram',
      title: '使役動詞（make/have/let）與感官動詞受詞補語（V / V-ing / p.p.）結構圖',
      caption: '先判斷「受詞 O 與後面動作」的主被動關係：使役主動用原形 V、感官可接 V 或 V-ing、兩者被動一律用 p.p.！',
      svg: (() => {
        let s = '';
        // Row 1: Causative verbs
        s += box(16, 14, 144, 62, ['使役動詞', 'make / have / let', '（例外：get 接 to V）'], { tone: 'blue', size: 11 });
        s += arrow(162, 45, 192, 45, { tone: 'ink', w: 1.8, head: 7 });
        s += box(196, 27, 56, 36, '受詞 O', { tone: 'ink', size: 11 });
        s += arrow(254, 38, 294, 28, { tone: 'green', w: 1.7, head: 7 });
        s += arrow(254, 52, 294, 64, { tone: 'red', w: 1.7, head: 7 });
        s += box(298, 12, 254, 30, '主動 → 原形 V (make him stay)', { tone: 'green', size: 10.5 });
        s += box(298, 48, 254, 30, '被動 → p.p. (have the roof repaired)', { tone: 'red', size: 10.5 });
        // Row 2: Perception verbs
        s += box(16, 94, 144, 72, ['感官動詞', 'see / watch / hear', 'feel / notice'], { tone: 'violet', size: 11 });
        s += arrow(162, 130, 192, 130, { tone: 'ink', w: 1.8, head: 7 });
        s += box(196, 112, 56, 36, '受詞 O', { tone: 'ink', size: 11 });
        s += arrow(254, 118, 294, 108, { tone: 'blue', w: 1.7, head: 7 });
        s += arrow(254, 130, 294, 138, { tone: 'green', w: 1.7, head: 7 });
        s += arrow(254, 142, 294, 168, { tone: 'red', w: 1.7, head: 7 });
        s += box(298, 92, 254, 26, '主動全程 → 原形 V (saw him cross)', { tone: 'blue', size: 10.5 });
        s += box(298, 122, 254, 26, '主動進行 → V-ing (saw him crossing)', { tone: 'green', size: 10.5 });
        s += box(298, 152, 254, 26, '被動狀態 → p.p. (heard my name called)', { tone: 'red', size: 10.5 });
        // Bottom passive-voice warning
        s += rect(16, 192, 536, 34, { tone: 'amber', fill: 'amber', soft: true, rx: 6, w: 1.5 });
        s += text(284, 209, '統測高頻變形：主句改為被動語態時，原形 V 須還原 to → He was made TO work / was seen TO leave!', {
          tone: 'ink', size: 10.8, weight: 'bold', anchor: 'middle', baseline: 'middle', halo: false,
        });
        return svg(568, 238, s);
      })(),
      takeaways: [
        '「請人修理屋頂」中屋頂是被修的，故用 have the roof repaired（p.p.），絕不可寫 repair。',
        'let 的被動受詞補語必須寫 be + p.p.（如 let the work be done），與 make/have 直接接 p.p. 不同。',
        'make 與感官動詞改成被動語態（be made / be seen / be heard）後，原形動詞一律補回 to V。',
      ],
    },
  ],
  'reading-infographics': [
    {
      concept: '8. 時刻表・價目表・訂單表單判讀：數字與條件的交叉比對',
      kind: 'chart',
      title: '展覽票價與折扣條件表單交叉判讀範例（早鳥・團體・學生票比較）',
      caption: '判讀英文價目表與訂單表單切忌只抓數字，須同步核對有效期間、人數門檻與星號 (*) 不併用條件。',
      svg: barChart({
        w: 540,
        h: 248,
        horizontal: true,
        categories: ['全票 Standard', '早鳥 Early Bird', '團體 Group 10+', '學生 Student', '敬老 Senior'],
        series: [{ name: '單張票價 (NT$)', tone: 'blue', values: [300, 240, 210, 180, 150] }],
        y: { min: 0, max: 350, ticks: [0, 100, 200, 300], label: '票價 (NT$)' },
        values: true,
        valueFmt: (v) => `$${v}`,
        pad: { l: 128, r: 52, t: 20, b: 44 },
        overlay: (f) =>
          text(f.box.left + f.box.width - 4, f.box.top + 14, '*不可併用優惠・週一休館', {
            tone: 'red', size: 10.5, weight: 'bold', anchor: 'end',
          }),
      }),
      table: {
        headers: ['票種 Ticket Type', '單價 (NT$)', '適用條件與附註限制'],
        rows: [
          ['Standard 全票', '300', '一般成人現場購票（無特殊限制）'],
          ['Early Bird 早鳥', '240', '限開展前 14 天線上預購（8 折）'],
          ['Group 團體票', '210', '須滿 10 人以上同時入場（7 折）'],
          ['Student 學生票', '180', '須出示有效學生證（Valid Student ID）'],
          ['Senior 敬老票', '150', '年滿 65 歲以上（*各優惠恕不併用）'],
        ],
      },
      takeaways: [
        '計算總金額時先核對同行人數與身分資格（例如 12 名大學生買學生票 $180 比團體票 $210 更便宜）。',
        '英文時刻表與價目表常在底部以星號 (*) 藏關鍵例外：Closed on Mondays、Valid ID required、Non-refundable。',
        '題目問「最省錢方案」時，務必先確認兩項折扣是否標註「cannot be combined（不可併用）」。',
      ],
    },
  ],
  'cloze-passage-structure': [
    {
      concept: '10. 詞性轉換 (Word Form) 題：五大訊號判斷空格詞性',
      kind: 'diagram',
      title: '克漏字詞性轉換（Word Form）五大前後文訊號定位結構圖',
      caption: '四個選項字根相同、字尾不同時，不必逐字翻譯整段，直接檢查空格左右兩個詞的結構位置即刻定詞性。',
      svg: (() => {
        let s = '';
        const rows: [string, string, string, 'blue' | 'green' | 'amber' | 'violet' | 'red'][] = [
          ['名詞 (N)', '冠詞 / 所有格 / 介系詞 ＋ [ ___ ]', '-tion / -ment / -ity / -ness', 'blue'],
          ['形容詞 (Adj)', 'be・連綴動詞後｜冠詞＋[ ___ ]＋名詞', '-ive / -al / -ful / -ous / -able', 'green'],
          ['副詞 (Adv)', '修飾動詞・形容詞・[ ___ ] , 整句', '多以 -ly 結尾（注意 friendly 為形）', 'amber'],
          ['動詞 (V)', '主詞後／助動詞（will/can/to）＋[ ___ ]', '-ize / -ify / -ate / -en（核對時態）', 'violet'],
          ['分詞形容詞', '修飾事物「令人」vs 描述人「感到」', 'V-ing (exciting) vs p.p. (excited)', 'red'],
        ];
        rows.forEach(([pos, pat, suf, tone], i) => {
          const y = 14 + i * 44;
          s += box(14, y, 96, 34, pos, { tone, size: 11 });
          s += arrow(113, y + 17, 130, y + 17, { tone, w: 1.5, head: 6 });
          s += box(134, y, 232, 34, pat, { tone: 'ink', size: 10.5, weight: 'normal' });
          s += box(374, y, 180, 34, suf, { tone, size: 10.5, weight: 'normal' });
        });
        return svg(568, 240, s);
      })(),
      takeaways: [
        '名詞＋名詞（複合名詞）與形容詞＋名詞皆合法，但若空格前已有副詞（very / highly），空格必為形容詞。',
        '看到 make / find / keep + O + [ ___ ] 結構，空格為受詞補語，須填形容詞而非副詞！',
        '並非所有 -ly 字皆為副詞：friendly、lonely、lovely、costly、timely 都是形容詞。',
      ],
    },
  ],
  'grammar-mastery': [
    {
      concept: 'used to、be used to 與 get used to',
      kind: 'diagram',
      title: 'used to V（過去習慣）vs be/get used to V-ing（習慣於）與被動 be used to V 三辨圖',
      caption: '表面都長得像 used to，卻分屬三種截然不同的文法結構：先看主詞是「人或物」，再看前面有沒有 be / get。',
      svg: (() => {
        let s = '';
        // Row 1
        s += box(14, 16, 174, 58, ['used to + 原形 V', '（前面無 be / get）'], { tone: 'blue', size: 11.5 });
        s += arrow(192, 45, 214, 45, { tone: 'blue', w: 1.8, head: 7 });
        s += box(218, 16, 336, 58, [
          '過去習慣如此（現在已經不再做）',
          '例：I used to draw by hand, but now I use CAD.',
          '否定：didn\'t use to V（注意去 d）',
        ], { tone: 'blue', size: 10.5, weight: 'normal' });
        // Row 2
        s += box(14, 88, 174, 62, ['人 + be / get used to', '+ N / V-ing（to 為介系詞）'], { tone: 'green', size: 11 });
        s += arrow(192, 119, 214, 119, { tone: 'green', w: 1.8, head: 7 });
        s += box(218, 88, 336, 62, [
          '習慣於…（be 表狀態／get 表漸漸習慣）',
          '例：She is used to working on tight deadlines.',
          '同義結構：be accustomed to + V-ing',
        ], { tone: 'green', size: 10.5, weight: 'normal' });
        // Row 3
        s += box(14, 164, 174, 58, ['物 + be used to + 原形 V', '（被動語態＋不定詞目的）'], { tone: 'amber', size: 11 });
        s += arrow(192, 193, 214, 193, { tone: 'amber', w: 1.8, head: 7 });
        s += box(218, 164, 336, 58, [
          '某物「被用來」做某事（＝ be used for V-ing）',
          '例：Reinforced concrete is used to build bridges.',
          '判別關鍵：主詞為工具材料，非人！',
        ], { tone: 'amber', size: 10.5, weight: 'normal' });
        return svg(568, 236, s);
      })(),
      takeaways: [
        '主詞是「物」配 be used to 時，是單純的「被用來…」，後面必須接原形動詞 to V。',
        '主詞是「人」配 be / get used to 時，to 是介系詞，後面必接動名詞 V-ing 或名詞。',
        'similar 介系詞 to + V-ing 必背家族：look forward to、be devoted to、object to、lead to。',
      ],
    },
  ],
  'workplace-communication': [
    {
      concept: '時程與期限用語：by、until、postpone 與 reschedule',
      kind: 'diagram',
      title: '職場期限介系詞（by 截止點 vs until 持續段）與改期用語時間軸',
      caption: 'by 強調截止日前完成「單點動作」，until 強調動作「持續不斷」直到截止日；延後與提前方向亦不可混淆。',
      svg: (() => {
        let s = '';
        // Base axis Mon -> Next Tue
        s += arrow(36, 126, 536, 126, { tone: 'ink', w: 2, head: 8 });
        const days: [number, string][] = [[72, 'Mon'], [166, 'Wed'], [286, 'Fri (原定期限)'], [404, 'Mon'], [492, 'Wed']];
        for (const [x, lbl] of days) {
          s += line(x, 120, x, 132, { tone: 'ink', w: 1.4 });
          s += text(x, 146, lbl, { tone: x === 286 ? 'red' : 'muted', size: 10.5, weight: x === 286 ? 'bold' : 'normal', anchor: 'middle' });
        }
        // Vertical deadline wall at Fri (286)
        s += line(286, 22, 286, 126, { tone: 'red', w: 1.6, dash: 'dash' });
        // Track 1: by Friday (point action before Fri)
        s += box(54, 22, 218, 36, ['by Friday（截止日前完成）', 'Submit the quote by Friday.'], { tone: 'blue', size: 10.5 });
        s += dot(120, 70, 4.5, 'blue');
        s += dot(192, 70, 4.5, 'blue');
        s += dot(268, 70, 4.5, 'blue');
        s += text(192, 84, '任一時刻交件皆可（瞬間動作）', { tone: 'blue', size: 10, anchor: 'middle' });
        // Track 2: until Friday (continuous bar)
        s += line(72, 104, 284, 104, { tone: 'green', w: 6 });
        s += text(178, 98, 'until Friday（持續進行直到週五）', { tone: 'green', size: 10.5, weight: 'bold', anchor: 'middle' });
        // Reschedule arrows below axis
        s += arrow(286, 168, 174, 168, { tone: 'green', w: 2, head: 7 });
        s += box(62, 178, 184, 42, ['move up / bring forward', '提前（從週五移到週三）'], { tone: 'green', size: 10.5 });
        s += arrow(286, 168, 434, 168, { tone: 'amber', w: 2, head: 7 });
        s += box(316, 178, 224, 42, ['postpone / put off / delay', '延後（reschedule 改期・cancel 取消）'], { tone: 'amber', size: 10.5 });
        return svg(568, 234, s);
      })(),
      takeaways: [
        'finish、submit、arrive 等「瞬間完成」動詞配 by；wait、stay、work、remain 等「持續」動詞配 until。',
        'postpone（延期改天）與 cancel（完全取消不辦）語意不同，職場郵件與聽力對話題最常以此設陷阱。',
        '會議改期標準句型：Could we reschedule the meeting from Friday to next Tuesday?',
      ],
    },
  ],
  'reading-advanced': [
    {
      concept: '8. 議論文論證鏈解構：立場、論據與反駁的三層結構',
      kind: 'diagram',
      title: '英文議論文四段論證鏈（Claim → Evidence → Counterargument → Rebuttal）流向圖',
      caption: '高階議論文常見「立論 → 佐證 → 讓步反方 → 反駁強化」四段結構，抓住轉折標記詞即可秒判作者真正立場。',
      svg: (() => {
        let s = '';
        s += flow(14, 18, [
          ['1. Claim 主張', 'argue / maintain', '點出作者核心立場'],
          ['2. Evidence 論據', 'studies show / data', '引用實證數據案例'],
          ['3. Counter 反方', 'admittedly / critics', '先公平陳述反對聲'],
          ['4. Rebuttal 反駁', 'however / yet', '擊破反方回到己見'],
        ], { w: 124, h: 92, gap: 14, tones: ['blue', 'green', 'amber', 'red'], size: 10.8 });
        // Connecting arc showing Rebuttal reinforces Claim
        s += path('M490,114 Q284,158 76,114', { tone: 'red', w: 1.8, dash: 'dash' });
        s += arrow(84, 116, 74, 112, { tone: 'red', w: 1.8, head: 7 });
        s += pill(284, 146, '反駁後再度強化核心立場（作者最終觀點在此！）', 'red', 10.5);
        // Bottom Fact vs Opinion comparison
        s += box(14, 170, 260, 48, ['Fact 客觀事實', '可查證之數據、年份、測量結果（無情緒字）'], { tone: 'blue', size: 10.5 });
        s += box(292, 170, 260, 48, ['Opinion 主觀觀點', '含 should / best / unfair / likely 等價值評斷'], { tone: 'violet', size: 10.5 });
        return svg(568, 232, s);
      })(),
      takeaways: [
        '文章出現 Critics argue that... 或 Admittedly... 時，緊接的內容屬於「反方觀點」，不可誤認為作者立場。',
        '反駁段開頭的 However / Nevertheless / Yet 之後，通常蘊含主旨題與作者態度題的最終答案。',
        '區分 Fact 與 Opinion：凡出現應該（should）、最理想（ideal）或推測語氣（likely）皆歸類為觀點。',
      ],
    },
  ],
  'translation-writing': [
    {
      concept: '中譯英五大中式英文（Chinglish）矯正與萬用句型轉換表',
      kind: 'diagram',
      title: '統測中譯英五大中式英文（Chinglish）紅綠燈矯正對照圖',
      caption: '考場動筆前先避開「雙連接詞、雙動詞、very 修飾動詞、價格貴賤誤用、花費主詞錯置」五大扣分地雷。',
      svg: (() => {
        let s = '';
        s += pill(146, 20, '✗ 常見中式英文（扣分地雷）', 'red', 11);
        s += pill(422, 20, '✓ 道地英文正確結構', 'green', 11);
        const items: [string, string][] = [
          ['Although it rained, but we went.', 'Although it rained, we went. (刪 but)'],
          ['There are many people like it.', 'Many people like it. (一句一主要動詞)'],
          ['I very like this green building.', 'I like this green building very much.'],
          ['The price of steel is very cheap.', 'The price of steel is very low. (價低)'],
          ['It spent me 2 hours to draw it.', 'It took me 2 hours to draw it. (It takes)'],
        ];
        items.forEach(([bad, good], i) => {
          const y = 38 + i * 38;
          s += box(14, y, 250, 30, bad, { tone: 'red', size: 10.5, weight: 'normal' });
          s += arrow(268, y + 15, 294, y + 15, { tone: 'green', w: 1.8, head: 7 });
          s += box(298, y, 256, 30, good, { tone: 'green', size: 10.5, weight: 'normal' });
        });
        return svg(568, 238, s);
      })(),
      takeaways: [
        '英文連接詞「一個就夠」：although/though 不配 but，because 不配 so，寫完必回頭刪除多餘連接詞。',
        'There be 句型後面不可直接再接第二個原形動詞，須改用關係子句（who like）或分詞（liking）。',
        '形容「物品」用 expensive / cheap；形容「價格 price」必須用 high / low。',
      ],
    },
  ],
};

export const physicsVisualsV103: TopicVisualMap = {
  'mechanics-motion': [
    {
      concept: '鉛直上拋的對稱性',
      kind: 'chart',
      title: '鉛直上拋運動（v_0 = 20 m/s, g = 10 m/s^2）高度 h 與速度 v 隨時間對稱曲線',
      caption: '忽略空氣阻力時，鉛直上拋全程加速度恆為向下 g = −10 m/s²；上升與下降時間相等，同高度處速率相等、方向相反。',
      svg: lineChart({
        w: 540,
        h: 268,
        x: { min: 0, max: 4, ticks: [0, 1, 2, 3, 4], label: '時間 t (s)' },
        y: { min: -20, max: 25, ticks: [-20, -10, 0, 10, 20], label: '高度 h (m) / 速度 v (m/s)' },
        series: [
          { name: '高度 h(t) = 20t − 5t² (m)', tone: 'blue', markers: true, smooth: true, points: [[0, 0], [1, 15], [2, 20], [3, 15], [4, 0]] },
          { name: '速度 v(t) = 20 − 10t (m/s)', tone: 'red', markers: true, points: [[0, 20], [1, 10], [2, 0], [3, -10], [4, -20]] },
        ],
        overlay: (f) =>
          line(f.X(2), f.box.top, f.X(2), f.box.top + f.box.height, { tone: 'amber', w: 1.3, dash: 'dash' }) +
          text(f.X(2), f.Y(22.2), '最高點：v = 0，但 a = −10 m/s^2 ≠ 0', { tone: 'amber', size: 10.5, weight: 'bold', anchor: 'middle' }) +
          text(f.X(1), f.Y(-15), '上升 t_{up} = 2 s', { tone: 'blue', size: 10.5, weight: 'bold', anchor: 'middle' }) +
          text(f.X(3), f.Y(6), '下降 t_{down} = 2 s', { tone: 'red', size: 10.5, weight: 'bold', anchor: 'middle' }),
      }),
      table: {
        headers: ['時間 t (s)', '高度 h (m)', '瞬時速度 v (m/s)', '加速度 a (m/s²)'],
        rows: [
          ['0（拋出）', '0', '+20（向上）', '−10（向下）'],
          ['1（上升中）', '15', '+10（向上）', '−10（向下）'],
          ['2（最高點）', '20（最大高度）', '0（瞬間靜止）', '−10（向下）'],
          ['3（下降中）', '15（同高對稱）', '−10（向下）', '−10（向下）'],
          ['4（落地）', '0', '−20（向下）', '−10（向下）'],
        ],
      },
      takeaways: [
        '最高點速度雖為 0，但重力從未消失，加速度始終維持向下 g，並非靜力平衡！',
        '由對稱性可直接寫出：上升時間 t_up = v_0 / g、全程飛行時間 2v_0 / g、最大高度 H = v_0² / (2g)。',
        '同一高度處（如 t = 1 s 與 t = 3 s），向上與向下速率完全相同，僅速度正負方向相反。',
      ],
    },
  ],
  'work-energy': [
    {
      concept: '流體機械功率與水泵/風機定律 (Pump & Fan Affinity Laws)',
      kind: 'chart',
      title: '風機與水泵相似定律（轉速比 N/N_0 對流量 Q、揚程 H 與軸功率 P 的次方變化）',
      caption: '流量與轉速成一次正比、揚程成二次方、軸功率成三次方！變頻空調風機將轉速降為 80%，耗電立刻降至 51.2%。',
      svg: lineChart({
        w: 540,
        h: 268,
        x: { min: 0.4, max: 1.2, ticks: [0.4, 0.6, 0.8, 1.0, 1.2], label: '相對轉速比 N / N_0' },
        y: { min: 0, max: 1.8, ticks: [0, 0.5, 1.0, 1.5], label: '相對比值（基準 = 1.0）' },
        series: [
          { name: '流量比 Q/Q_0 = (N/N_0)^1', tone: 'green', markers: true, points: [[0.4, 0.4], [0.6, 0.6], [0.8, 0.8], [1.0, 1.0], [1.2, 1.2]] },
          { name: '揚程比 H/H_0 = (N/N_0)^2', tone: 'amber', markers: true, smooth: true, points: [[0.4, 0.16], [0.6, 0.36], [0.8, 0.64], [1.0, 1.0], [1.2, 1.44]] },
          { name: '軸功率比 P/P_0 = (N/N_0)^3', tone: 'red', markers: true, smooth: true, points: [[0.4, 0.064], [0.6, 0.216], [0.8, 0.512], [1.0, 1.0], [1.2, 1.728]] },
        ],
        overlay: (f) =>
          line(f.X(0.8), f.box.top, f.X(0.8), f.box.top + f.box.height, { tone: 'blue', w: 1.3, dash: 'dash' }) +
          text(f.X(0.78), f.Y(1.22), '降速至 80% → 耗電僅 51.2%！', { tone: 'red', size: 10.5, weight: 'bold', anchor: 'end' }),
      }),
      table: {
        headers: ['轉速比 N / N₀', '流量比 Q / Q₀ (1次)', '揚程比 H / H₀ (2次)', '軸功率比 P / P₀ (3次)'],
        rows: [
          ['0.50（半速）', '0.50（50%）', '0.25（25%）', '0.125（省電 87.5%）'],
          ['0.70', '0.70（70%）', '0.49（49%）', '0.343（省電 65.7%）'],
          ['0.80（降速 20%）', '0.80（80%）', '0.64（64%）', '0.512（省電 48.8%）'],
          ['1.00（額定滿載）', '1.00（100%）', '1.00（100%）', '1.000（基準）'],
          ['1.20（超速 20%）', '1.20（120%）', '1.44（144%）', '1.728（耗電暴增 73%）'],
        ],
      },
      takeaways: [
        '水泵與風機三大相似定律口訣：「流量一次、揚程二次、功率三次」（Q ∝ N、H ∝ N²、P ∝ N³）。',
        '綠建築空調冰水泵與送風機改用變頻器（VFD）取代傳統閥門節流，正是利用三次方定律大幅省電。',
        '反之若將風機超速 20%（1.2 倍），所需馬達軸功率會暴增至 1.728 倍，極易導致馬達過載跳脫。',
      ],
    },
  ],
  'thermodynamics': [
    {
      concept: '加熱曲線：為什麼溫度會停住不動',
      kind: 'chart',
      title: '1 g 冰塊從 −20°C 加熱至 120°C 水蒸氣之溫度—熱量相變加熱曲線',
      caption: '斜線段吸收「顯熱」使溫度上升，水平平台段吸收「潛熱」破壞分子間作用力以完成相變，故溫度暫停不變。',
      svg: lineChart({
        w: 540,
        h: 268,
        x: { min: 0, max: 760, ticks: [0, 100, 200, 400, 600, 740], label: '1 g 水累計吸熱量 Q (cal)' },
        y: { min: -25, max: 130, ticks: [-20, 0, 50, 100, 120], label: '溫度 T (°C)' },
        series: [
          {
            name: '1 g 水相變加熱曲線（1 atm）',
            tone: 'red',
            markers: true,
            points: [[0, -20], [10, 0], [90, 0], [190, 100], [730, 100], [740, 120]],
          },
        ],
        overlay: (f) =>
          text(f.X(50), f.Y(11), '熔化潛熱 80 cal', { tone: 'blue', size: 10.5, weight: 'bold', anchor: 'middle' }) +
          text(f.X(50), f.Y(-13), '冰水共存 (0°C)', { tone: 'blue', size: 10, anchor: 'middle' }) +
          text(f.X(148), f.Y(50), '液態水升溫', { tone: 'green', size: 10.5, weight: 'bold', anchor: 'start' }) +
          text(f.X(460), f.Y(111), '汽化潛熱 L_v = 540 cal/g（最長平台！）', { tone: 'red', size: 10.5, weight: 'bold', anchor: 'middle' }) +
          text(f.X(460), f.Y(86), '水與水蒸氣共存 (100°C)', { tone: 'red', size: 10, anchor: 'middle' }),
      }),
      table: {
        headers: ['階段區間', '物態狀態', '熱量型態與計算', '1 g 耗熱量 (cal)'],
        rows: [
          ['−20°C → 0°C', '固態冰', '顯熱 m·c_冰·ΔT (c≈0.5)', '10'],
          ['0°C 停滯段', '冰水共存', '熔化潛熱 m·L_f (80 cal/g)', '80'],
          ['0°C → 100°C', '液態水', '顯熱 m·c_水·ΔT (c=1.0)', '100'],
          ['100°C 停滯段', '水氣共存', '汽化潛熱 m·L_v (540 cal/g)', '540'],
          ['100°C → 120°C', '水蒸氣', '顯熱 m·c_氣·ΔT (c≈0.48)', '≈ 10'],
        ],
      },
      takeaways: [
        '溫度停住不升並非沒有吸熱，而是吸收的熱能全部轉成「潛熱」來克服分子引力、改變物態。',
        '水的汽化潛熱（540 cal/g）遠大於熔化潛熱（80 cal/g），因此 100°C 水蒸氣燙傷遠比 100°C 沸水嚴重。',
        '斜線段斜率越陡代表比熱越小：冰與水蒸氣比熱約為水的一半，所以升溫斜率比液態水更陡。',
      ],
    },
    {
      concept: '自然通風熱壓 (煙囪效應) 計算 (Stack Effect & Thermal Buoyancy)',
      kind: 'diagram',
      title: '建築中庭煙囪效應（Stack Effect）熱壓拔風與中性壓面剖面示意圖',
      caption: '室內熱空氣密度較小浮力上升，由高窗排氣、低窗自然引進涼風；開窗高差 Δh 與溫差 ΔT 越大，拔風越強。',
      svg: (() => {
        let s = '';
        // Ground
        s += ground(20, 344, 212);
        // Building shell with clerestory skylight
        s += polyline([[56, 212], [56, 54], [140, 54], [140, 22], [224, 22], [224, 54], [308, 54], [308, 212]], { tone: 'ink', w: 2.2 });
        // Floor slabs (left/right balconies leaving central atrium)
        s += rect(56, 114, 72, 8, { tone: 'muted', fill: 'muted', soft: true });
        s += rect(236, 114, 72, 8, { tone: 'muted', fill: 'muted', soft: true });
        s += rect(56, 164, 72, 8, { tone: 'muted', fill: 'muted', soft: true });
        s += rect(236, 164, 72, 8, { tone: 'muted', fill: 'muted', soft: true });
        // Neutral Pressure Level (NPL)
        s += line(44, 120, 320, 120, { tone: 'amber', w: 1.5, dash: 'dash' });
        s += text(314, 114, '中性壓面 NPL', { tone: 'amber', size: 10, weight: 'bold', anchor: 'end' });
        // Cool air inlets at bottom
        s += arrow(22, 188, 92, 188, { tone: 'blue', w: 2.2, head: 7 });
        s += arrow(342, 188, 272, 188, { tone: 'blue', w: 2.2, head: 7 });
        s += text(48, 178, '涼風 T_o', { tone: 'blue', size: 10.5, weight: 'bold', anchor: 'middle' });
        // Rising hot air in atrium
        s += arrow(182, 196, 182, 42, { tone: 'red', w: 2.8, head: 9 });
        s += arrow(182, 38, 124, 30, { tone: 'red', w: 2, head: 7 });
        s += arrow(182, 38, 240, 30, { tone: 'red', w: 2, head: 7 });
        s += pill(182, 150, '熱空氣上升 T_i > T_o', 'red', 10.5);
        s += text(182, 14, '頂部排氣高窗 (正壓排氣)', { tone: 'red', size: 10.5, weight: 'bold', anchor: 'middle' });
        // Vertical height dim Δh
        s += dim(328, 32, 328, 188, '高差 Δh', { offset: 14, tone: 'violet' });
        // Right formula panel
        s += box(374, 24, 182, 186, [
          '煙囪熱壓計算核心',
          'ΔP = (ρ_o − ρ_i)·g·Δh',
          '• 溫差驅動：T_i > T_o',
          '  → 室內密度 ρ_i < ρ_o',
          '• 抽風流速正比關係：',
          '  v ∝ √(Δh · ΔT)',
          '• 設計強化三策：',
          '  1. 拉大進出風口高差 Δh',
          '  2. 頂部設太陽能蓄熱煙囪',
          '  3. 確保下層進風面積足夠',
        ], { tone: 'blue', size: 10.5 });
        return svg(570, 232, s);
      })(),
      takeaways: [
        '熱壓差 ΔP 與進出風口垂直高差 Δh 及室內外溫差 ΔT 成正比，無風日也能維持自然換氣。',
        '中性壓面（NPL）以下為負壓進氣區、以上為正壓排氣區，若底部忘記留進氣口則拔風效應失效。',
        '高層建築樓梯間與電梯井同樣有強烈煙囪效應，火災時須靠防火門與排煙設計阻隔濃煙急速上竄。',
      ],
    },
  ],
  'waves-acoustics': [
    {
      concept: '樓板衝擊音 (Impact Sound Insulation) 與浮動地板機制',
      kind: 'diagram',
      title: '建築浮動地板（Floating Floor）阻隔樓板衝擊音三層斷震剖面圖',
      caption: '在表面壓層與 RC 結構板之間夾入彈性隔音墊並於牆邊設置收邊隔音條，徹底切斷腳步振動向樓下傳遞的聲橋。',
      svg: (() => {
        let s = '';
        // Left concrete wall
        s += wall(44, 26, 200, 'left');
        s += rect(20, 26, 24, 174, { tone: 'ink', fill: 'muted', soft: true, w: 1.6 });
        // RC Structural Slab
        s += hatchRect(44, 134, 302, 56, { spacing: 9, deg: 45, tone: 'muted' });
        s += rect(44, 134, 302, 56, { tone: 'ink', fill: 'none', w: 2 });
        s += text(195, 166, 'RC 結構樓板（厚 15 cm）', { tone: 'ink', size: 11.5, weight: 'bold', anchor: 'middle' });
        // Elastic isolation mat + springs
        s += rect(52, 110, 294, 24, { tone: 'green', fill: 'green', soft: true, w: 1.6 });
        for (const sx of [90, 150, 210, 270, 320]) {
          s += spring(sx, 112, sx, 132, { coils: 3, amp: 5, tone: 'green' });
        }
        // Perimeter isolation strip (critical anti-sound-bridge!)
        s += rect(44, 72, 8, 62, { tone: 'red', fill: 'red', soft: true, w: 1.6 });
        // Floating screed + wood finish
        s += rect(52, 84, 294, 26, { tone: 'blue', fill: 'blue', soft: true, w: 1.6 });
        s += text(198, 101, '水泥砂漿壓層（提供質量壓實）', { tone: 'blue', size: 10.5, weight: 'bold', anchor: 'middle', halo: false });
        s += rect(52, 72, 294, 12, { tone: 'amber', fill: 'amber', soft: true, w: 1.4 });
        // Footstep impact arrow
        s += arrow(195, 22, 195, 68, { tone: 'red', w: 2.6, head: 8, label: '腳步衝擊動能', labelPos: 'start', labelOffset: [8, 14] });
        // Perimeter strip callout
        s += arrow(82, 46, 54, 76, { tone: 'red', w: 1.5, head: 6 });
        s += text(86, 48, '牆邊隔音收邊條（禁剛性接觸！）', { tone: 'red', size: 10.5, weight: 'bold' });
        // Downstairs damped waves
        s += text(195, 212, '▼ 傳至樓下固體振動音大幅衰減（ΔL_w ≥ 17 dB）', { tone: 'green', size: 11, weight: 'bold', anchor: 'middle' });
        // Right explanation box
        s += box(364, 26, 190, 178, [
          '浮動地板設計四要點',
          '1. 質量—彈簧—質量原理：',
          '   面層質量浮於彈性墊上',
          '2. 彈性隔音墊：橡膠粒、',
          '   IXPE 或高密度岩棉',
          '3. 嚴禁「聲橋 Sound Bridge」：',
          '   牆邊與管線周圍須貼收邊條',
          '   絕不可讓砂漿黏死側牆！',
          '4. 台灣建築技術規則第46-6條：',
          '   衝擊音降噪量 ΔL_w ≥ 17 dB',
        ], { tone: 'blue', size: 10.5 });
        return svg(568, 232, s);
      })(),
      takeaways: [
        '樓板衝擊音屬於「固體傳音」，單靠加厚粉刷層效果有限，必須用彈性減震層將振動路徑切斷。',
        '施工最致命錯誤是「聲橋」：若砂漿壓層直接抵住側牆或穿樓板管線，振動會繞過隔音墊直傳樓下。',
        '依台灣建築技術規則第 46-6 條，連棟及集合住宅分戶樓板緩衝材須達表面衝擊音降低量 17 分貝以上。',
      ],
    },
  ],
  'optics': [
    {
      concept: '演色性 (CRI / Ra) 與相關色溫 (CCT) 人因照明',
      kind: 'chart',
      title: '建築空間照明色溫（CCT, K）與建議演色性（Ra）應用指標對照圖',
      caption: '色溫決定空間冷暖心理氛圍（數值越低越暖黃、越高越冷白），演色性 Ra（滿分 100）決定物體色彩真實還原度。',
      svg: barChart({
        w: 544,
        h: 256,
        horizontal: true,
        categories: ['臥室・餐飲', '住宅客廳', '教室・辦公', '製圖・檢驗', '模擬晝光'],
        series: [{ name: '建議相關色溫 CCT (K)', tone: 'amber', values: [2700, 3000, 4000, 5000, 6500] }],
        y: { min: 0, max: 7500, ticks: [0, 2000, 4000, 6000], label: '相關色溫 CCT (K)' },
        values: true,
        valueFmt: (v) => `${v}K`,
        pad: { l: 104, r: 58, t: 20, b: 44 },
        overlay: (f) =>
          text(f.box.left + f.box.width - 4, f.box.top + 14, '低 K = 暖黃放鬆 ｜ 高 K = 冷白提神', {
            tone: 'blue', size: 10.5, weight: 'bold', anchor: 'end',
          }),
      }),
      table: {
        headers: ['建築空間類型', '建議色溫 CCT (K)', '建議演色性 Ra', '空間光色與心理效果'],
        rows: [
          ['臥室・高檔餐廳', '2700 K（暖黃光）', 'Ra ≥ 80', '營造溫馨放鬆氛圍、促進褪黑激素分泌'],
          ['住宅客廳・玄關', '3000 K（暖白光）', 'Ra ≥ 80', '兼具居家暖度與基本辨識清晰度'],
          ['教室・辦公室', '4000 K（自然白）', 'Ra ≥ 80', '中性明亮不刺眼，適合長時間閱讀專注'],
          ['建築繪圖室・美術館', '5000 K（晝白色）', 'Ra ≥ 90', '高演色真實呈現建材色票與油畫色彩'],
          ['工業廠房・晝光補光', '6500 K（正午晝光）', 'Ra ≥ 80', '高對比提神，但夜間住宅使用易顯冰冷'],
        ],
      },
      takeaways: [
        '反直覺記憶點：色溫數值越低（2700 K）視覺反而越「暖黃」，數值越高（6500 K）反而越「冷白」。',
        '建築製圖室、建材挑色區與美術館須選用高演色性光源（Ra ≥ 90），避免室內外色差誤判。',
        '人因照明（HCL）隨晝夜動態調整色溫與照度：白天高色溫助專注，傍晚降色溫助睡眠。',
      ],
    },
  ],
  'electricity': [
    {
      concept: '變壓器原理與配電變壓器效率 (Transformer & Power Distribution)',
      kind: 'diagram',
      title: '理想變壓器矽鋼片鐵芯磁通耦合與高壓輸電降損（P_{loss} = I^2R）原理圖',
      caption: '利用交流電變化磁通經矽鋼片鐵芯耦合副線圈改變電壓；長距離輸電先升壓降電流，使導線熱損呈平方倍驟降。',
      svg: (() => {
        let s = '';
        // Laminated silicon steel core (hollow rect)
        s += rect(108, 36, 174, 132, { tone: 'ink', fill: 'muted', soft: true, w: 2.2, rx: 4 });
        s += rect(142, 68, 106, 68, { tone: 'ink', fill: 'paper', w: 1.8, rx: 2 });
        // Magnetic flux dashed loop
        s += rect(125, 52, 140, 100, { tone: 'amber', fill: 'none', w: 1.6, dash: 'dash', rx: 6 });
        s += arrow(180, 52, 208, 52, { tone: 'amber', w: 1.8, head: 7 });
        s += text(195, 46, '變化磁通 Φ', { tone: 'amber', size: 10.5, weight: 'bold', anchor: 'middle' });
        // Primary coil (N1 = 4 loops, left)
        for (let i = 0; i < 4; i++) {
          const y = 66 + i * 20;
          s += path(`M96,${y} C106,${y - 6} 144,${y - 6} 152,${y}`, { tone: 'blue', w: 2.4 });
        }
        s += line(52, 66, 96, 66, { tone: 'blue', w: 2 });
        s += line(52, 126, 96, 126, { tone: 'blue', w: 2 });
        s += circle(52, 96, 16, { tone: 'blue', fill: 'blue', soft: true, w: 1.6 });
        s += text(52, 100, 'AC', { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle', halo: false });
        s += text(68, 48, '主線圈 N_1', { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(68, 152, 'V_1 , I_1', { tone: 'blue', size: 11, weight: 'bold', anchor: 'middle' });
        // Secondary coil (N2 = 6 loops, right)
        for (let i = 0; i < 6; i++) {
          const y = 58 + i * 16;
          s += path(`M238,${y} C246,${y - 5} 284,${y - 5} 294,${y}`, { tone: 'red', w: 2.4 });
        }
        s += line(294, 58, 336, 58, { tone: 'red', w: 2 });
        s += line(294, 138, 336, 138, { tone: 'red', w: 2 });
        s += rect(326, 78, 20, 40, { tone: 'red', fill: 'red', soft: true, w: 1.6 });
        s += text(326, 46, '副線圈 N_2', { tone: 'red', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(326, 156, 'V_2 , I_2', { tone: 'red', size: 11, weight: 'bold', anchor: 'middle' });
        s += text(195, 188, '疊層矽鋼片：抑制渦電流鐵損', { tone: 'muted', size: 10.5, weight: 'bold', anchor: 'middle' });
        // Right formula box
        s += box(368, 24, 188, 178, [
          '理想變壓器三大定律',
          '1. 匝數與電壓電流關係：',
          '   V_1 / V_2 = N_1 / N_2 = I_2 / I_1',
          '2. 功率守恆（P_in = P_out）：',
          '   V_1·I_1 = V_2·I_2',
          '   （升壓必降流、降壓必升流）',
          '3. 僅適用交流電（AC）！',
          '   直流電磁通不變→感應為 0',
          '4. 高壓輸電降損：P_{loss} = I^2R',
          '   電壓 ×10 → 電流 1/10 → 熱損 1/100',
        ], { tone: 'blue', size: 10.5 });
        return svg(570, 218, s);
      })(),
      takeaways: [
        '變壓器依靠法拉第電磁感應運作，因此僅適用於交流電（AC）；接入穩定直流電時副線圈輸出電壓為零。',
        '電壓與匝數成正比，但電流與匝數成「反比」：升壓變壓器（N_2 > N_1）會使電流按比例縮小。',
        '超高壓輸電可將線路焦耳熱損耗 P = I²R 降至極低，進入社區前再由配電變壓器降為 220V / 110V。',
      ],
    },
  ],
};

export const chemistryVisualsV103: TopicVisualMap = {
  'matter-composition': [
    {
      concept: '建築塗料與樹脂材料之化學分類比較',
      kind: 'diagram',
      title: '建築塗料四大組成（成膜樹脂・顏料・溶劑・助劑）與水性／油性乾燥機制圖',
      caption: '成膜樹脂決定耐候與附著力、顏料提供遮蓋與色彩、溶劑調節黏度（也是 VOC 主要來源），水性漆以水代溶劑大幅減毒。',
      svg: (() => {
        let s = '';
        // Left: Donut chart of coating composition
        s += donut(136, 114, 62, [
          { label: '成膜樹脂', value: 40, tone: 'blue' },
          { label: '顏填料', value: 25, tone: 'amber' },
          { label: '溶劑/水', value: 30, tone: 'green' },
          { label: '助劑', value: 5, tone: 'violet' },
        ], { inner: 32 });
        s += text(136, 114, '塗料組成', { tone: 'ink', size: 11, weight: 'bold', anchor: 'middle', baseline: 'middle', halo: false });
        // Right: Oil-based vs Water-based comparison
        s += box(284, 18, 272, 86, [
          '油性塗料（溶劑型 Solvent-borne）',
          '• 稀釋介質：甲苯、二甲苯、松香水等有機溶劑',
          '• 乾燥過程：大量揮發 VOCs（刺鼻、易燃、傷身）',
          '• 優點：耐水耐磨強（常用於鋼構防鏽、木器面漆）',
        ], { tone: 'red', size: 10.5 });
        s += box(284, 120, 272, 86, [
          '水性乳膠漆（Water-borne Acrylic）',
          '• 稀釋介質：純水（樹脂微粒分散成乳液）',
          '• 乾燥過程：水分蒸發→樹脂球融合成連續塗膜',
          '• 優點：超低 VOC、無刺鼻味（室內綠建材首選）',
        ], { tone: 'green', size: 10.5 });
        return svg(570, 224, s);
      })(),
      takeaways: [
        '塗料四大成分中「成膜物（樹脂）」與「顏填料」留在牆面形成固體塗膜，溶劑則在乾燥階段完全揮發。',
        '油性漆的刺鼻氣味源自有機溶劑揮發（VOCs），室內裝修優先選用符合綠建材標準之水性乳膠漆。',
        '助劑（消泡劑、防霉劑、流平劑）用量雖不到 5%，卻是防止塗膜起泡、垂流與發霉的關鍵。',
      ],
    },
  ],
  'chemical-reactions': [
    {
      concept: '石膏 (CaSO₄·2H₂O) 調節凝結化學與鈣礬石 (Ettringite) 形成',
      kind: 'diagram',
      title: '石膏緩凝機制：C_3A 表面生成鈣礬石薄膜抑制閃凝微觀示意圖',
      caption: '水泥熟料磨細時必加 3–5% 石膏，使高活性 C_3A 表面包覆一層鈣礬石保護膜，防止攪拌瞬間「閃凝」報廢。',
      svg: (() => {
        let s = '';
        // Left panel: No Gypsum -> Flash Set
        s += rect(14, 14, 252, 198, { tone: 'red', fill: 'red', soft: true, rx: 8, w: 1.6 });
        s += pill(140, 34, '未加石膏 → 閃凝 (Flash Set)', 'red', 11);
        s += circle(140, 108, 30, { tone: 'red', fill: 'paper', w: 2 });
        s += text(140, 112, 'C_3A', { tone: 'red', size: 13, weight: 'bold', anchor: 'middle' });
        for (const deg of [30, 90, 150, 210, 270, 330]) {
          const [x1, y1] = polar(140, 108, 56, deg);
          const [x2, y2] = polar(140, 108, 33, deg);
          s += arrow(x1, y1, x2, y2, { tone: 'blue', w: 1.6, head: 6 });
        }
        s += text(140, 178, 'H_2O 直接劇烈接觸 C_3A', { tone: 'red', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += text(140, 196, '瞬間巨量放熱硬化・失去工作度！', { tone: 'ink', size: 10.5, anchor: 'middle' });
        // Right panel: With 3-5% Gypsum -> Ettringite barrier
        s += rect(296, 14, 258, 198, { tone: 'green', fill: 'green', soft: true, rx: 8, w: 1.6 });
        s += pill(425, 34, '添加 3–5% 石膏 → 正常緩凝', 'green', 11);
        // Ettringite barrier ring + needles
        s += circle(425, 108, 42, { tone: 'amber', fill: 'amber', soft: true, w: 2, dash: 'dash' });
        s += circle(425, 108, 28, { tone: 'green', fill: 'paper', w: 2 });
        s += text(425, 112, 'C_3A', { tone: 'green', size: 13, weight: 'bold', anchor: 'middle' });
        for (let deg = 0; deg < 360; deg += 30) {
          const [x1, y1] = polar(425, 108, 30, deg);
          const [x2, y2] = polar(425, 108, 46, deg);
          s += line(x1, y1, x2, y2, { tone: 'amber', w: 1.8 });
        }
        s += text(425, 174, '表面形成針狀「鈣礬石 (Ettringite)」保護膜', { tone: 'amber', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += text(425, 194, '減緩水分子滲入，保有充裕拌合澆置時間', { tone: 'ink', size: 10.5, anchor: 'middle' });
        return svg(568, 226, s);
      })(),
      takeaways: [
        'C_3A（鋁酸三鈣）水化速度最快、放熱最猛烈，若未加石膏調節會在數分鐘內發生不可逆「閃凝」。',
        '二水石膏（CaSO_4·2H_2O）與 C_3A 反應生成不溶性針狀鈣礬石包覆顆粒，為混凝土爭取 45 分鐘以上初凝時間。',
        '石膏亦不可過量添加，否則硬固後持續生成膨脹性鈣礬石會造成水泥體積膨脹開裂（健度不良）。',
      ],
    },
    {
      concept: '巨體積混凝土絕熱溫升 ΔT_adiab 化學計算與溫差裂縫預防',
      kind: 'chart',
      title: '巨體積混凝土中心絕熱溫升曲線：普通第 I 型水泥 vs 飛灰爐石低碳配比比較',
      caption: '巨體積基礎中心散熱困難，純第 I 型水泥 3 天內溫升可達 46°C；以 50% 爐石／飛灰取代能大幅壓低峰值防溫差裂縫。',
      svg: lineChart({
        w: 542,
        h: 268,
        x: { min: 0, max: 14, ticks: [0, 1, 3, 5, 7, 10, 14], label: '澆置後齡期 (天)' },
        y: { min: 0, max: 55, ticks: [0, 10, 20, 30, 40, 50], label: '中心溫升 ΔT (°C)' },
        series: [
          { name: '純第 I 型水泥（高水化熱）', tone: 'red', markers: true, smooth: true, points: [[0, 0], [1, 30], [3, 46], [5, 44], [7, 38], [10, 30], [14, 22]] },
          { name: '50% 爐石／飛灰取代配比', tone: 'green', markers: true, smooth: true, points: [[0, 0], [1, 13], [3, 24], [5, 26], [7, 24], [10, 20], [14, 15]] },
        ],
        overlay: (f) =>
          line(f.box.left, f.Y(20), f.box.left + f.box.width, f.Y(20), { tone: 'amber', w: 1.5, dash: 'dash' }) +
          text(f.X(13.8), f.Y(22), '內外溫差警戒基準 20°C', { tone: 'amber', size: 10.5, weight: 'bold', anchor: 'end' }) +
          text(f.X(6.2), f.Y(48.5), 'ΔT_{adiab} = Q / (ρ·c)', { tone: 'red', size: 10.5, weight: 'bold', anchor: 'start' }),
      }),
      table: {
        headers: ['齡期 (天)', '純第 I 型水泥中心溫升 (°C)', '50% 爐石／飛灰中心溫升 (°C)', '熱應力開裂風險評估'],
        rows: [
          ['0（初澆）', '0', '0', '入模溫度越低越好（可加碎冰水）'],
          ['1', '+30', '+13', '純水泥水化熱急升，表面須保溫覆蓋'],
          ['3', '+46（峰值）', '+24', '純水泥內外溫差極易突破 20°C 門檻'],
          ['7', '+38', '+24', '降溫收縮期表面受拉，最易出現溫度裂縫'],
          ['14', '+22', '+15', '爐石飛灰配比平緩降溫，大幅減裂'],
        ],
      },
      takeaways: [
        '巨體積混凝土（如筏式基礎、水壩）防裂關鍵不在「最高溫度」本身，而是控制「中心與表面溫差 ≤ 20°C」。',
        '工程四大控溫策：選用第 IV 型低熱水泥、以飛灰／爐石取代部分水泥、拌合水加碎冰降入模溫、埋設冷卻水管。',
        '絕熱溫升公式 ΔT = Q / (ρ·c) 說明水泥用量越省、每克放熱量 Q 越低，內部溫升幅度就越小。',
      ],
    },
  ],
  'acids-bases-salts': [
    {
      concept: "混凝土碳化深度擴散模型 (Fick's Diffusion Law & Carbonation Depth)",
      kind: 'chart',
      title: '混凝土碳化深度平方根定律（x = k√t）：高水灰比 vs 低水灰比 50 年演變曲線',
      caption: '大氣 CO_2 擴散入孔隙與 Ca(OH)_2 反應使鹼度下降，碳化深度隨時間平方根成長；降低水灰比可顯著延長結構壽命。',
      svg: lineChart({
        w: 542,
        h: 268,
        x: { min: 0, max: 50, ticks: [0, 10, 20, 30, 40, 50], label: '服役年限 t (年)' },
        y: { min: 0, max: 45, ticks: [0, 10, 20, 30, 40], label: '碳化深度 x (mm)' },
        series: [
          { name: 'W/C = 0.65 (k = 5.5)', tone: 'red', markers: true, smooth: true, points: [[0, 0], [5, 12.3], [10, 17.4], [20, 24.6], [30, 30.1], [50, 38.9]] },
          { name: 'W/C = 0.55 (k = 3.5)', tone: 'amber', markers: true, smooth: true, points: [[0, 0], [5, 7.8], [10, 11.1], [20, 15.7], [30, 19.2], [50, 24.7]] },
          { name: 'W/C = 0.45 (k = 2.0)', tone: 'green', markers: true, smooth: true, points: [[0, 0], [5, 4.5], [10, 6.3], [20, 8.9], [30, 11.0], [50, 14.1]] },
        ],
        overlay: (f) =>
          line(f.box.left, f.Y(30), f.box.left + f.box.width, f.Y(30), { tone: 'violet', w: 1.6, dash: 'dash' }) +
          text(f.X(2), f.Y(32), '典型鋼筋保護層 30 mm（穿透即失鈍化防鏽！）', { tone: 'violet', size: 10.5, weight: 'bold' }),
      }),
      table: {
        headers: ['服役年限 t (年)', 'W/C = 0.65 (mm)', 'W/C = 0.55 (mm)', 'W/C = 0.45 (mm)'],
        rows: [
          ['1', '5.5', '3.5', '2.0'],
          ['5', '12.3', '7.8', '4.5'],
          ['10', '17.4', '11.1', '6.3'],
          ['30', '30.1（達 30 mm 臨界）', '19.2', '11.0'],
          ['50', '38.9（鋼筋鏽蝕風險高）', '24.7（仍受保護）', '14.1（高耐久）'],
        ],
      },
      takeaways: [
        '碳化深度公式 x = k√t 顯示早期碳化較快、後期因擴散路徑變長而趨緩，但高水灰比多孔混凝土仍會提早貫穿保護層。',
        '新鮮混凝土孔隙水 pH ≈ 12.5–13 使鋼筋表面生成鈍化膜；中性化降至 pH < 9 後鈍化膜破壞，遇水氧即加速鏽蝕。',
        '現場檢驗碳化深度常用「1% 酚酞指示劑」噴灑新敲開斷面：未碳化鹼性區呈紫紅色，已碳化區呈無色。',
      ],
    },
  ],
  'redox': [
    {
      concept: '異種金屬電位差腐蝕 (Galvanic Corrosion) 與工程隔離對策',
      kind: 'diagram',
      title: '異種金屬接觸電偶腐蝕（陽極加速犧牲）與建築絕緣墊片隔離詳圖',
      caption: '活性差異大的兩種金屬直接接觸並遇雨水電解質，會組成原電池使較活潑金屬加速蝕穿，施工須以絕緣墊片套管隔開。',
      svg: (() => {
        let s = '';
        // Left: Bad direct contact
        s += rect(14, 14, 258, 204, { tone: 'red', fill: 'red', soft: true, rx: 8, w: 1.5 });
        s += pill(143, 34, '✗ 異種金屬直接接觸（電偶腐蝕）', 'red', 10.8);
        // Aluminum plate (Anode)
        s += rect(46, 120, 194, 34, { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        s += text(143, 141, '鋁帷幕板（活性較大→陽極溶解）', { tone: 'blue', size: 10.5, weight: 'bold', anchor: 'middle', halo: false });
        // Copper/SS bolt directly touching
        s += rect(126, 76, 34, 14, { tone: 'amber', fill: 'amber', soft: true, w: 1.8 });
        s += rect(134, 90, 18, 76, { tone: 'amber', fill: 'amber', soft: true, w: 1.8 });
        s += text(143, 68, '銅／不鏽鋼螺絲（陰極）', { tone: 'amber', size: 10.5, weight: 'bold', anchor: 'middle' });
        // Electron flow arrows
        s += arrow(96, 118, 128, 96, { tone: 'red', w: 1.8, head: 6 });
        s += text(78, 102, 'e^- 流失', { tone: 'red', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += text(143, 186, '雨水形成電解液迴路 → 螺孔周圍迅速腐蝕鬆脫', { tone: 'red', size: 10.2, weight: 'bold', anchor: 'middle' });
        // Right: Good insulated assembly
        s += rect(292, 14, 262, 204, { tone: 'green', fill: 'green', soft: true, rx: 8, w: 1.5 });
        s += pill(423, 34, '✓ 絕緣墊片＋套管切斷迴路', 'green', 10.8);
        // Aluminum plate
        s += rect(326, 120, 194, 34, { tone: 'blue', fill: 'blue', soft: true, w: 1.8 });
        s += text(423, 141, '鋁板（與螺栓完全電氣絕緣）', { tone: 'blue', size: 10.5, weight: 'bold', anchor: 'middle', halo: false });
        // EPDM / Nylon washer & sleeve (violet)
        s += rect(398, 112, 50, 8, { tone: 'violet', fill: 'violet', soft: false, w: 1.4 });
        s += rect(410, 120, 26, 36, { tone: 'violet', fill: 'violet', soft: true, w: 1.4 });
        // Bolt inside sleeve
        s += rect(406, 98, 34, 14, { tone: 'amber', fill: 'amber', soft: true, w: 1.8 });
        s += rect(415, 112, 16, 56, { tone: 'amber', fill: 'amber', soft: true, w: 1.8 });
        s += arrow(366, 86, 404, 112, { tone: 'violet', w: 1.6, head: 6 });
        s += text(364, 78, 'EPDM／尼龍絕緣墊片與套管', { tone: 'violet', size: 10.2, weight: 'bold', anchor: 'middle' });
        s += text(423, 186, '切斷電子傳導＋填縫隔絕雨水 → 杜絕電偶腐蝕', { tone: 'green', size: 10.2, weight: 'bold', anchor: 'middle' });
        return svg(568, 232, s);
      })(),
      takeaways: [
        '電偶腐蝕四要件：異種金屬、直接電氣接觸、電解質（雨水／濕氣）、電位差；阻斷任一條件即可防蝕。',
        '工程大忌「小陽極配大陰極」（如小面積碳鋼螺絲鎖在大片銅板上），電流集中會讓螺絲極速斷裂。',
        '鋁帷幕牆與鋼骨預埋件銜接處，規範皆要求加裝尼龍套筒、EPDM 絕緣墊片並施作防水矽利康密封。',
      ],
    },
  ],
  'organic-chemistry': [
    {
      concept: '官能基辨識：看到結構就知道類別',
      kind: 'diagram',
      title: '有機化學六大核心官能基結構式（羥・醛・酮・羧・酯・胺）速認圖譜',
      caption: '有機化合物性質由「官能基」主宰：辨認是否含 C=O 羰基、−OH 羥基或 −NH_2 胺基，即可秒分六大家族與建材應用。',
      svg: (() => {
        let s = '';
        // 2x3 grid of cards (w=172, h=96, gap=14)
        const cards: { x: number; y: number; title: string; sub: string; tone: 'blue' | 'red' | 'amber' | 'violet' | 'green' | 'ink'; draw: (cx: number, cy: number) => string }[] = [
          {
            x: 14, y: 14, title: '醇 Alcohol（羥基）', sub: '含氫鍵易溶水・酒精溶劑', tone: 'blue',
            draw: (cx, cy) =>
              text(cx - 42, cy + 4, 'R', { tone: 'ink', size: 13, weight: 'bold', anchor: 'middle' }) +
              line(cx - 32, cy, cx - 8, cy, { tone: 'ink', w: 1.8 }) +
              text(cx + 14, cy + 4, 'O—H', { tone: 'blue', size: 13, weight: 'bold', anchor: 'middle' }),
          },
          {
            x: 198, y: 14, title: '醛 Aldehyde（甲醯基）', sub: '如甲醛 HCHO（黏著劑逸散）', tone: 'red',
            draw: (cx, cy) =>
              text(cx - 44, cy + 4, 'R', { tone: 'ink', size: 13, weight: 'bold', anchor: 'middle' }) +
              line(cx - 34, cy, cx - 12, cy, { tone: 'ink', w: 1.8 }) +
              text(cx - 2, cy + 4, 'C', { tone: 'red', size: 13, weight: 'bold', anchor: 'middle' }) +
              line(cx - 5, cy - 8, cx - 5, cy - 22, { tone: 'red', w: 1.6 }) +
              line(cx + 1, cy - 8, cx + 1, cy - 22, { tone: 'red', w: 1.6 }) +
              text(cx - 2, cy - 25, 'O', { tone: 'red', size: 12, weight: 'bold', anchor: 'middle' }) +
              line(cx + 8, cy, cx + 28, cy, { tone: 'red', w: 1.8 }) +
              text(cx + 38, cy + 4, 'H', { tone: 'red', size: 13, weight: 'bold', anchor: 'middle' }),
          },
          {
            x: 382, y: 14, title: '酮 Ketone（羰基）', sub: '碳在中間・如丙酮塗料溶劑', tone: 'amber',
            draw: (cx, cy) =>
              text(cx - 44, cy + 4, 'R', { tone: 'ink', size: 13, weight: 'bold', anchor: 'middle' }) +
              line(cx - 34, cy, cx - 12, cy, { tone: 'ink', w: 1.8 }) +
              text(cx - 2, cy + 4, 'C', { tone: 'amber', size: 13, weight: 'bold', anchor: 'middle' }) +
              line(cx - 5, cy - 8, cx - 5, cy - 22, { tone: 'amber', w: 1.6 }) +
              line(cx + 1, cy - 8, cx + 1, cy - 22, { tone: 'amber', w: 1.6 }) +
              text(cx - 2, cy - 25, 'O', { tone: 'amber', size: 12, weight: 'bold', anchor: 'middle' }) +
              line(cx + 8, cy, cx + 28, cy, { tone: 'ink', w: 1.8 }) +
              text(cx + 38, cy + 4, 'R′', { tone: 'ink', size: 13, weight: 'bold', anchor: 'middle' }),
          },
          {
            x: 14, y: 126, title: '羧酸 Acid（羧基）', sub: '呈弱酸性・如乙酸（醋酸）', tone: 'violet',
            draw: (cx, cy) =>
              text(cx - 48, cy + 4, 'R', { tone: 'ink', size: 13, weight: 'bold', anchor: 'middle' }) +
              line(cx - 38, cy, cx - 16, cy, { tone: 'ink', w: 1.8 }) +
              text(cx - 6, cy + 4, 'C', { tone: 'violet', size: 13, weight: 'bold', anchor: 'middle' }) +
              line(cx - 9, cy - 8, cx - 9, cy - 22, { tone: 'violet', w: 1.6 }) +
              line(cx - 3, cy - 8, cx - 3, cy - 22, { tone: 'violet', w: 1.6 }) +
              text(cx - 6, cy - 25, 'O', { tone: 'violet', size: 12, weight: 'bold', anchor: 'middle' }) +
              line(cx + 4, cy, cx + 22, cy, { tone: 'violet', w: 1.8 }) +
              text(cx + 38, cy + 4, 'OH', { tone: 'violet', size: 13, weight: 'bold', anchor: 'middle' }),
          },
          {
            x: 198, y: 126, title: '酯 Ester（酯基）', sub: '具芳香氣味・壓克力／聚酯', tone: 'green',
            draw: (cx, cy) =>
              text(cx - 50, cy + 4, 'R', { tone: 'ink', size: 13, weight: 'bold', anchor: 'middle' }) +
              line(cx - 40, cy, cx - 18, cy, { tone: 'ink', w: 1.8 }) +
              text(cx - 8, cy + 4, 'C', { tone: 'green', size: 13, weight: 'bold', anchor: 'middle' }) +
              line(cx - 11, cy - 8, cx - 11, cy - 22, { tone: 'green', w: 1.6 }) +
              line(cx - 5, cy - 8, cx - 5, cy - 22, { tone: 'green', w: 1.6 }) +
              text(cx - 8, cy - 25, 'O', { tone: 'green', size: 12, weight: 'bold', anchor: 'middle' }) +
              line(cx + 2, cy, cx + 20, cy, { tone: 'green', w: 1.8 }) +
              text(cx + 40, cy + 4, 'O—R′', { tone: 'green', size: 12.5, weight: 'bold', anchor: 'middle' }),
          },
          {
            x: 382, y: 126, title: '胺 Amine（胺基）', sub: '呈弱鹼性・Epoxy 硬化劑', tone: 'ink',
            draw: (cx, cy) =>
              text(cx - 38, cy + 4, 'R', { tone: 'ink', size: 13, weight: 'bold', anchor: 'middle' }) +
              line(cx - 28, cy, cx - 4, cy, { tone: 'ink', w: 1.8 }) +
              text(cx + 18, cy + 4, 'NH_2', { tone: 'blue', size: 13, weight: 'bold', anchor: 'middle' }),
          },
        ];
        for (const c of cards) {
          s += rect(c.x, c.y, 172, 100, { tone: c.tone, fill: c.tone, soft: true, rx: 8, w: 1.5 });
          s += text(c.x + 86, c.y + 18, c.title, { tone: c.tone, size: 11, weight: 'bold', anchor: 'middle', halo: false });
          s += c.draw(c.x + 86, c.y + 62);
          s += text(c.x + 86, c.y + 90, c.sub, { tone: 'muted', size: 9.8, anchor: 'middle', halo: false });
        }
        return svg(568, 240, s);
      })(),
      takeaways: [
        '辨別醛與酮：兩者都有 C=O 雙鍵，C=O 位於碳鏈「末端」連著 H 為醛（−CHO），夾在兩碳之間為酮（−CO−）。',
        '辨別羧酸與酯：羧基（−COOH）末端的 H 被碳鏈 R′ 取代即成酯類（−COOR′），可由羧酸與醇進行酯化反應製得。',
        '建築高分子常結合多種官能基：例如環氧樹脂常以胺類當硬化劑，聚甲基丙烯酸甲酯（壓克力）屬酯類聚合物。',
      ],
    },
  ],
  'environmental-chemistry': [
    {
      concept: '室內空氣品質 (IAQ) 化學：甲醛 (HCHO)、苯系物與氡氣控制',
      kind: 'diagram',
      title: '室內三大化學汙染源（甲醛・苯系 TVOC・氡氣）建築分布與淨化對策剖面圖',
      caption: '依空間來源對症下藥：系統櫃黏著劑防甲醛、油漆溶劑防苯系 TVOC、地下室與花崗岩地坪防放射性氡氣積聚。',
      svg: (() => {
        let s = '';
        // Room section (Ground floor + Basement slab)
        s += rect(28, 26, 310, 128, { tone: 'ink', fill: 'paper', w: 2 });
        s += rect(28, 154, 310, 52, { tone: 'muted', fill: 'muted', soft: true, w: 1.8 });
        s += hatchRect(16, 206, 334, 18, { spacing: 8, deg: 45, tone: 'muted' });
        // Wooden cabinet (Formaldehyde source)
        s += rect(46, 86, 68, 68, { tone: 'amber', fill: 'amber', soft: true, w: 1.6 });
        s += text(80, 124, '合板木櫃', { tone: 'amber', size: 10.5, weight: 'bold', anchor: 'middle', halo: false });
        s += arrow(80, 84, 80, 52, { tone: 'red', w: 1.8, head: 7 });
        s += pill(92, 44, '甲醛 HCHO ≤0.08ppm', 'red', 9.8);
        // Painted wall + carpet (TVOC source)
        s += rect(252, 62, 76, 86, { tone: 'violet', fill: 'violet', soft: true, w: 1.5, dash: 'dash' });
        s += text(290, 108, '油漆牆面', { tone: 'violet', size: 10.5, weight: 'bold', anchor: 'middle', halo: false });
        s += arrow(250, 96, 210, 82, { tone: 'violet', w: 1.8, head: 7 });
        s += pill(224, 72, '苯系 TVOC ≤0.56ppm', 'violet', 9.8);
        // Basement / Soil Radon (Rn) rising through cracks
        s += text(182, 184, '地下室／花崗岩土壤縫隙', { tone: 'ink', size: 10.5, weight: 'bold', anchor: 'middle' });
        s += arrow(150, 208, 150, 162, { tone: 'green', w: 2, head: 7 });
        s += arrow(216, 208, 216, 162, { tone: 'green', w: 2, head: 7 });
        s += pill(182, 144, '放射性惰性氣體：氡氣 Rn', 'green', 9.8);
        // Top fresh air ventilation arrow
        s += arrow(338, 42, 294, 42, { tone: 'blue', w: 2.2, head: 7 });
        s += text(312, 34, '新風稀釋', { tone: 'blue', size: 10, weight: 'bold', anchor: 'middle' });
        // Right mitigation panel
        s += box(356, 24, 200, 198, [
          'IAQ 化學防治三階策略',
          '1. 源頭減量（最有效）：',
          '   • 木作選用 F1 低甲醛板材',
          '   • 採用水性低 VOC 綠建材漆',
          '2. 通風稀釋（關鍵手段）：',
          '   • 裝修後高換氣率吹掃',
          '   • 全熱交換器導入過濾外氣',
          '3. 地下室防氡密封：',
          '   • 封填地坪伸縮縫與管洞',
          '   • 維持地下室機械排風換氣',
        ], { tone: 'blue', size: 10.5 });
        return svg(570, 236, s);
      })(),
      takeaways: [
        '甲醛（HCHO）藏於脲醛樹脂木工黏著劑中，釋放期可長達 3–15 年，遠非只靠開窗一週即可完全清除。',
        '氡氣（Rn-222）由土壤及天然花崗岩中的鈾系衰變產生，比空氣重而易聚積在通風不良的地下室。',
        '台灣《室內空氣品質標準》規範室內甲醛 1 小時均值 ≤ 0.08 ppm、TVOC ≤ 0.56 ppm，選材與換氣須並行。',
      ],
    },
  ],
};
