import type { Metadata } from 'next';
import Link from 'next/link';
import StairStudio from '@/components/vocation/StairStudio';
import VocationNote from '@/components/vocation/VocationNote';
import '../final-review/final-review.css';
import './vocation.css';

export const metadata: Metadata = {
  title: '為什麼要學建築',
  description: '給高工建築科學生：動手設計一座樓梯，看懂一座教堂怎麼用到你正在學的每一科，再看從高工到開業建築師的實際路程。',
};

const LENSES = [
  { name: '工程力學', href: '/subjects/mechanics', copy: '四片曲面既是牆也是屋頂。曲面往兩個方向彎，薄薄一層就很難變形，所以室內不必立柱。' },
  { name: '材料與試驗', href: '/subjects/materials', copy: '鋼筋混凝土做出曲面，外層貼上菱形琉璃面磚擋雨、擋日曬。面磚的勾縫還要留意熱脹冷縮。' },
  { name: '測量實習', href: '/subjects/surveying', copy: '曲面上每一點的高低都不同。圖上的點要變成現場的位置，靠的就是坐標與高程。' },
  { name: '製圖實習', href: '/subjects/drafting', copy: '一張立面圖說不清一片曲面，要用一連串剖面把它切開，工地才知道每一段該做成什麼形狀。' },
  { name: '數學', href: '/subjects/math-c', copy: '這種曲面叫拋物雙曲面。直著切看到拋物線，橫著切看到雙曲線，就是你在二次曲線學的那兩條。' },
  { name: '國文與英文', href: '/subjects/chinese', copy: '為什麼光要從屋頂的縫隙落下？設計者得先把理由說清楚，別人才願意一起把它蓋出來。' },
];

const ROLES = [
  { name: '想空間的人', copy: '聽懂使用者的需要，把生活、光線、法規與預算整理成一個能蓋的方案。', link: { href: '/goals', label: '建築師' } },
  { name: '算骨架的人', copy: '確認重量、風和地震的力都有路可以走到地面。', link: { href: '/goals', label: '結構技師' } },
  { name: '把它蓋出來的人', copy: '在工地協調人、材料與時間，檢查鋼筋、模板與混凝土是不是照圖做。', link: { href: '/field-guide', label: '現場手冊' } },
  { name: '量準位置的人', copy: '把圖上的坐標放到真實的土地上，差幾公釐都要說得出原因。', link: { href: '/subjects/surveying', label: '測量實習' } },
  { name: '建模型的人', copy: '用圖面與三維模型，讓所有人在開工前就看見衝突。', link: { href: '/cad-software', label: '繪圖軟體' } },
];

const ROUTE = [
  { name: '高工建築科', copy: '學會看圖、量測、算力、認材料。你已經比多數人更早摸到真正的工具。' },
  { name: '統一入學測驗', copy: '五個考科決定你能選哪些學校。考科與採計方式每年由招生單位公告。', link: { href: '/exam-116', label: '看 116 學年度規定' } },
  { name: '大學或科大', copy: '設計課會占掉最多時間：提案、被提問、重做。選系前先核對畢業後能不能報考建築師。', link: { href: '/pathway', label: '看建築系五年在學什麼' } },
  { name: '建築師考試', copy: '共六科，每科 60 分及格，及格的科目保留三年，可以分次考完。', link: { href: '/goals', label: '看應考資格與考科' } },
  { name: '開業', copy: '取得建築師證書，並累積二年以上建築工程經驗後，才能申請開業。' },
];

const DOUBTS = [
  { q: '我不會畫畫，可以念建築嗎？', a: '可以。製圖靠的是規則與練習，不是天分。手繪能幫你想事情，但讀圖、溝通和修改的耐心更常派上用場。' },
  { q: '數學和力學不好怎麼辦？', a: '先從單位和自由體圖補起。多數力學題只用到加減乘除、三角函數和一次方程式，卡住的常是沒有把圖畫對。' },
  { q: '這一行很辛苦嗎？', a: '是。趕圖、改圖、跑工地都很花時間，考證照也常要好幾年。先知道這些再決定，會比只看漂亮照片走得久。' },
  { q: '念了之後不想當建築師呢？', a: '很正常。結構、測量、營造、室內、繪圖與工程管理，都會用到你現在學的東西。' },
];

export default function VocationPage() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  return (
    <div className="fr-page">
      <header className="vo-hero">
        <div>
          <h1 className="fr-title"><span className="vo-phrase">你每天走的樓梯，</span><span className="vo-phrase">是有人一級一級</span><span className="vo-phrase">想出來的</span></h1>
          <p className="fr-lede">
            建築是替別人的生活做決定：門開哪一邊、光從哪裡來、地震時往哪裡跑。你在高工學的每一科，都是做這些決定的工具。
          </p>
          <div className="fr-hero-actions">
            <a className="fr-btn" href="#stair">現在就設計一座樓梯</a>
            <Link className="fr-btn fr-btn-quiet" href="/final-review">開始統測總複習</Link>
          </div>
        </div>
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${basePath}/cases/beitou-library/photo.jpg`} alt="臺北市立圖書館北投分館的木構造外觀" />
          <figcaption>臺北市立圖書館北投分館。深出簷擋掉日曬，屋頂留住雨水。<Link href="/cases/beitou-library">看它怎麼做到</Link></figcaption>
        </figure>
      </header>

      <section id="stair" className="fr-section" aria-labelledby="vo-stair">
        <div className="fr-section-head"><h2 id="vo-stair">先做一次設計</h2></div>
        <div className="vo-body">
          <p>一層樓高 3 公尺，樓梯要做幾級？太陡會摔，太緩又占空間。拉動下面的滑桿，找出一座好走的樓梯。</p>
        </div>
        <StairStudio />
        <p className="fr-note" style={{ marginTop: '1rem' }}>
          尺寸下限依建築技術規則建築設計施工編第 33 條第四款（級高 20 cm 以下、級深 21 cm 以上），學校、醫院等用途另有更嚴的規定。
          「兩倍級高加級深約 60–65 cm」是常用的舒適經驗式，不是法規。
          <a href="https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070115&flno=33" target="_blank" rel="noopener noreferrer">看條文</a>
        </p>
      </section>

      <section className="fr-section" aria-labelledby="vo-case">
        <div className="fr-section-head"><h2 id="vo-case">一座教堂，用到你的每一科</h2></div>
        <div className="vo-case">
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${basePath}/cases/luce-memorial-chapel/photo.jpg`} alt="東海大學路思義教堂" loading="lazy" />
            <figcaption>東海大學路思義教堂，1963 年落成，貝聿銘與陳其寬設計。<Link href="/cases/luce-memorial-chapel">讀完整案例</Link></figcaption>
          </figure>
          <dl className="vo-lens">
            {LENSES.map((l) => <div key={l.name}><dt><Link href={l.href}>{l.name}</Link></dt><dd>{l.copy}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="fr-section" aria-labelledby="vo-roles">
        <div className="fr-section-head"><h2 id="vo-roles">一棟房子需要很多種人</h2><p>想想哪一種最像你</p></div>
        <dl className="vo-lens">
          {ROLES.map((r) => <div key={r.name}><dt>{r.name}</dt><dd>{r.copy} <Link href={r.link.href}>{r.link.label}</Link></dd></div>)}
        </dl>
      </section>

      <section className="fr-section" aria-labelledby="vo-route">
        <div className="fr-section-head"><h2 id="vo-route">從現在到開業，中間有哪些關卡</h2></div>
        <ol className="vo-route">
          {ROUTE.map((r) => (
            <li key={r.name}><b>{r.name}</b><span>{r.copy} {r.link ? <Link href={r.link.href}>{r.link.label}</Link> : null}</span></li>
          ))}
        </ol>
      </section>

      <section className="fr-section" aria-labelledby="vo-doubts">
        <div className="fr-section-head"><h2 id="vo-doubts">你可能正在擔心</h2></div>
        {DOUBTS.map((d) => (
          <details key={d.q} className="fr-concept"><summary><span>{d.q}</span></summary><div className="fr-concept-body">{d.a}</div></details>
        ))}
      </section>

      <section className="fr-section" aria-labelledby="vo-tasks">
        <div className="fr-section-head"><h2 id="vo-tasks">這週去看、去量、去問</h2><p>做完一件就勾起來</p></div>
        <VocationNote />
      </section>

      <nav className="fr-pager" aria-label="接下來">
        <Link href="/cases"><small>想看更多建築</small>台灣與世界案例</Link>
        <Link href="/final-review"><small>準備好了</small>統測總複習講義</Link>
      </nav>
    </div>
  );
}
