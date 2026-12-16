'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { references } from './caseReferences';

const drawings = [
  ['axon.webp', '立體圖'], ['front.svg', '正視圖'], ['right.svg', '右側視圖'], ['top.svg', '俯視圖'],
];
const button = 'rounded-lg border border-(--color-concrete-300) px-3 py-2 text-sm font-bold hover:underline';

function OrbitModel({ src }: { src: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [message, setMessage] = useState('模型載入中…');

  useEffect(() => {
    const el = host.current!;
    let ended = false;
    let dispose = () => {};
    async function load() {
      const [T, { GLTFLoader }, { OrbitControls }] = await Promise.all([
        import('three'), import('three/examples/jsm/loaders/GLTFLoader.js'),
        import('three/examples/jsm/controls/OrbitControls.js'),
      ]);
      if (ended) return;
      const { scene } = await new GLTFLoader().loadAsync(src);
      const release = () => scene.traverse(obj => {
        if (obj instanceof T.Mesh) {
          obj.geometry.dispose();
          [obj.material].flat().forEach(material => material.dispose());
        }
      });
      if (ended) return release();
      dispose = release;
      const renderer = new T.WebGLRenderer({ antialias: true });
      renderer.setClearColor(0xf3f2ed);
      renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
      el.appendChild(renderer.domElement);
      const sphere = new T.Box3().setFromObject(scene).getBoundingSphere(new T.Sphere());
      const r = sphere.radius;
      const camera = new T.OrthographicCamera(-r,r,r,-r,.01,r*12);
      const direction = src.includes('cctv-headquarters') ? new T.Vector3(-.93,.46,1) : new T.Vector3(.58,.66,1);
      camera.position.copy(sphere.center).addScaledVector(direction.normalize(),r*4);
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.target.copy(sphere.center);
      controls.minZoom = .4;
      controls.maxZoom = 16;
      controls.enablePan = false;
      controls.update();
      const sun = new T.DirectionalLight(0xfff5de, 2.1);
      sun.position.set(-4,8,5);
      scene.add(sun, new T.HemisphereLight(0xffffff,0xd8e2ee,1.85));
      const draw = () => renderer.render(scene,camera);
      const resize = new ResizeObserver(() => {
        const { clientWidth: w, clientHeight: h } = el;
        if (!w || !h) return;
        const scale = 1.06*r/Math.min(w,h);
        Object.assign(camera, { left:-w*scale, right:w*scale, top:h*scale, bottom:-h*scale });
        camera.updateProjectionMatrix();
        renderer.setSize(w,h);
        draw();
      });
      resize.observe(el);
      controls.addEventListener('change',draw);
      dispose = () => {
        resize.disconnect();
        controls.dispose();
        release();
        renderer.dispose();
        renderer.domElement.remove();
      };
      setMessage('');
    }
    load().catch(() => {
      if (!ended) setMessage('無法顯示互動模型。請切換至立體圖或下載 GLB。');
    });
    return () => { ended = true; dispose(); };
  }, [src]);

  return <>
    <div className="absolute inset-0" ref={host} />
    {message && <p role="status" className="absolute inset-0 grid place-items-center p-6 text-slate-800">{message}</p>}
  </>;
}

export default function CaseModel({ photo, title }: { photo: string; title: string }) {
  const [view, select] = useState(0);
  const ref = references[photo.split('/')[2]];
  const dir = (process.env.NEXT_PUBLIC_BASE_PATH ?? '') + photo.slice(0,photo.lastIndexOf('/')+1);
  const drawing = drawings[view];
  if (!ref) return null;

  return <section className="mt-8 border-t border-(--color-concrete-300) pt-6" aria-label="建築模型與三視圖">
    <h2 className="font-serif text-2xl font-bold sm:text-3xl">從立體模型讀三視圖</h2>
    <p className="mt-3 leading-7">{ref.note}</p>
    <div className="my-4 flex flex-wrap gap-2">
      {[...drawings.map(d => d[1]), '旋轉模型'].map((name,i) =>
        <button type="button" key={name} aria-pressed={view===i} onClick={() => select(i)}
          className={button+(view===i?' bg-[#135755] text-white':'')}>{name}</button>)}
    </div>
    <div className="relative h-[clamp(310px,60vw,590px)] overflow-hidden rounded-xl border border-(--color-concrete-300) bg-white">
      {drawing ? <a href={dir+drawing[0]} target="_blank" rel="noopener noreferrer" aria-label={'放大'+drawing[1]}>
        <Image unoptimized fill className="object-contain" src={dir+drawing[0]} alt={title+' · '+drawing[1]} />
      </a> : <OrbitModel src={dir+'model.glb'} />}
    </div>
    <p className="my-3 text-sm text-(--color-ink-650)">{drawing ? '點圖可放大。正面以模型前方為準，三視圖採第三角法，各圖獨立縮放。' : '拖曳旋轉，滾輪或雙指縮放。切回立體圖再開啟可重設視角。'}</p>
    <div className="flex flex-wrap gap-2">
      <a className={button} href={dir+'model.glb'} download>下載模型 GLB</a>
      <a className={button} href={dir+'plan.dxf'} download>水平切面 DXF</a>
      <a className={button} href={dir+'section.dxf'} download>縱向切面 DXF</a>
      {drawing && <a className={button} href={dir+drawing[0]} download>下載{drawing[1]}</a>}
    </div>
    <p className="mt-4 text-sm leading-6 text-(--color-ink-650)">
      DXF 單位為公尺。水平切面從模型底部往上取總高 40%，縱向切面通過{photo.includes('tokyo-international-forum') ? '玻璃廳長軸' : '前後深度中點'}，與正視面平行。線條只表示模型與剖切面相交的位置。
      模型依照片與公開資料推估，尺寸含附屬量體，僅供教學，不能作為施工依據。
      <a className="ml-1 underline" href={ref.url} target="_blank" rel="noopener noreferrer">查閱{ref.source}資料 ↗</a>
    </p>
  </section>;
}
