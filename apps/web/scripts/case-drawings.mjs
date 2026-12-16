// Third-angle projection from the exported mesh. Run from any working directory.
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { Box3, Vector3 } from 'three';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { deflateSync, crc32 } from 'node:zlib';
import { fileURLToPath } from 'node:url';

const base=fileURLToPath(new URL('../public/cases/',import.meta.url));
const int=n=>{const b=Buffer.alloc(4); b.writeUInt32BE(n); return b};
function chunk(type,data){
  const block=Buffer.concat([Buffer.from(type),data]);
  return Buffer.concat([int(data.length),block,int(crc32(block))]);
}
function png(w,h,bytes){
  return Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),
    chunk('IHDR',Buffer.concat([int(w),int(h),Buffer.from([8,2,0,0,0])])),
    chunk('IDAT',deflateSync(bytes,{level:9})),chunk('IEND',Buffer.alloc(0))]).toString('base64');
}

// Depth buffer removes hidden lines. Creases are detected from face normals.
function projection(tris,axes,min,max){
  const [x,y,z]=axes;
  const scale=1500/Math.max(max[x]-min[x],max[y]-min[y]);
  const w=Math.ceil((max[x]-min[x])*scale)+6,h=Math.ceil((max[y]-min[y])*scale)+6;
  const depth=new Float32Array(w*h).fill(-Infinity),normals=new Array(w*h);
  for(const tri of tris){
    const [[ax,ay,az],[bx,by,bz],[cx,cy,cz]]=tri.map(p=>[(p[x]-min[x])*scale+3,(max[y]-p[y])*scale+3,p[z]*scale*(z===1?-1:1)]);
    const u=bx-ax,v=by-ay,r=cx-ax,s=cy-ay,det=u*s-v*r;
    if(Math.abs(det)<1e-6)continue;
    const normal=new Vector3(u,v,bz-az).cross(new Vector3(r,s,cz-az)).normalize().multiplyScalar(Math.sign(det));
    const right=Math.max(ax,bx,cx),bottom=Math.max(ay,by,cy);
    for(let j=Math.ceil(Math.min(ay,by,cy));j<=bottom;j++){
      for(let i=Math.ceil(Math.min(ax,bx,cx));i<=right;i++){
        const a=((i-ax)*s-(j-ay)*r)/det,b=((j-ay)*u-(i-ax)*v)/det;
        if(a< -1e-7||b< -1e-7||a+b>1.0000001)continue;
        const d=az+a*(bz-az)+b*(cz-az),idx=j*w+i;
        if(d>depth[idx]){depth[idx]=d;normals[idx]=normal}
      }
    }
  }
  const stride=w*3+1,out=Buffer.alloc(h*stride);
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    const k=j*w+i,n=normals[k];
    const edge=[k-1,k+1,k-w,k+w].some(l=>Math.abs(depth[k]-depth[l])>3||(n&&normals[l]&&n.dot(normals[l])<.94));
    const shade=n?Math.round(29*(1-n.z)):0;
    out.set(edge?[18,57,67]:n?[212-shade,233-shade,231-shade]:[255,255,255],j*stride+1+i*3);
  }
  return png(w,h,out);
}
const fmt=v=>Number(v.toFixed(2));
function sheet(tris,min,max,axes,label){
  const [x,y]=axes,a=max[x]-min[x],b=max[y]-min[y],s=800/Math.max(a,b);
  const w=a*s,h=b*s,X=114,Y=104,W=Math.max(w+192,590),H=h+250;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W*2}" height="${H*2}">
  <rect width="100%" height="100%" fill="white"/>
  <g font-family="Arial,sans-serif" font-size="20" fill="#164651">
  <text x="25" y="40" font-weight="bold">${label} · 正投影</text>
  <g transform="translate(${(W-w-192)/2} 0)">
  <image x="${X}" y="${Y}" width="${w}" height="${h}" preserveAspectRatio="none" href="data:image/png;base64,${projection(tris,axes,min,max)}"/>
  <g transform="translate(${X} ${Y})">
  <path stroke="#b34b31" fill="none" stroke-width="1.4" d="M0 -4V-44 M${w} -4V-44 M0 -27H${w} M-6 -21l12 -12 M${w-6} -21l12 -12 M-5 0H-43 M-5 ${h}H-43 M-28 0V${h} M-34 6l12 -12 M-34 ${h+6}l12 -12"/>
  <g text-anchor="middle" fill="#9f3822"><text x="${w/2}" y="-36">≈ ${fmt(a)}</text><text transform="translate(-40 ${h/2}) rotate(-90)">≈ ${fmt(b)}</text></g>
  </g></g>
  <path stroke="#164651" d="M24 ${H-86}H${W-24}"/>
  <text x="24" y="${H-53}">模型外廓估值 · m　｜　各圖獨立縮放</text>
  <text x="24" y="${H-21}" font-size="17">教學示意，含附屬量體。非實測，請勿用於施工。</text></g></svg>`;
}

function section(tris,axis,cut,x,y){
  let contents='0\nSECTION\n2\nHEADER\n9\n$INSUNITS\n70\n6\n0\nENDSEC\n0\nSECTION\n2\nENTITIES\n';
  const lines=new Set();
  for(const tri of tris){
    const pts=[];
    tri.forEach((p,i)=>{
      const q=tri[(i+1)%3];
      if((p[axis]<cut)===(q[axis]<cut))return;
      const t=(cut-p[axis])/(q[axis]-p[axis]);
      pts.push([x,y].map(j=>Number((p[j]+t*(q[j]-p[j])).toFixed(5))));
    });
    if(pts.length!==2||String(pts[0])===String(pts[1]))continue;
    const key=pts.sort().join(',');
    if(lines.has(key))continue;
    lines.add(key);
    const [[a,b],[c,d]]=pts;
    contents+=`0\nLINE\n8\nSTUDY_ONLY_METRES\n10\n${a}\n20\n${b}\n30\n0\n11\n${c}\n21\n${d}\n31\n0\n`;
  }
  if(lines.size<3)throw Error('Empty section');
  return contents+'0\nENDSEC\n0\nEOF\n';
}
for(const slug of readdirSync(base)){
  const dir=base+slug+'/';
  const buf=readFileSync(dir+'model.glb');
  const {scene}=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'');
  scene.updateMatrixWorld(true);
  const tris=[],bounds=new Box3();
  scene.traverse(o=>{
    if(!o.isMesh)return;
    const {attributes,index}=o.geometry;
    const verts=Array.from({length:attributes.position.count},(_,i)=>{
      const p=new Vector3().fromBufferAttribute(attributes.position,i).applyMatrix4(o.matrixWorld);
      const v=new Vector3(p.x,-p.z,p.y);
      bounds.expandByPoint(v);
      return v.toArray();
    });
    for(let i=0;i<index.count;i+=3)tris.push([0,1,2].map(j=>verts[index.getX(i+j)]));
  });
  const min=bounds.min.toArray(),max=bounds.max.toArray();
  for(const [name,axes,label] of [['front',[0,2,1],'01　正視圖'],['right',[1,2,0],'02　右側視圖'],['top',[0,1,2],'03　俯視圖']]){
    writeFileSync(dir+name+'.svg',sheet(tris,min,max,axes,label));
  }
  // The site midpoint in Tokyo is an open plaza. Cut the Glass Hall instead.
  const cutY=slug==='tokyo-international-forum'?0:(min[1]+max[1])/2;
  writeFileSync(dir+'section.dxf',section(tris,1,cutY,0,2));
  writeFileSync(dir+'plan.dxf',section(tris,2,min[2]+(max[2]-min[2])*.4,0,1));
  console.log(slug,tris.length,max.map((a,i)=>fmt(a-min[i])));
}
