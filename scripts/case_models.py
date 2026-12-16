"""Blender 5.2: blender -b -t 6 -P scripts/case_models.py [-- case-slug ...]"""
import bpy, sys, math, bmesh
from math import sin, cos, pi, sqrt, exp
from mathutils import Vector as V
from pathlib import Path

root = Path(__file__).resolve().parents[1]
cases = root / 'apps/web/public/cases'
work = root / 'output/models'
work.mkdir(parents=True, exist_ok=True)
palette = dict(stone='d8cdb8', frame='faf5e8', glass='367584', dark='214251',
               timber='a45e34', gold='efa447', clay='b84531', green='71966d',
               steel='92abb1', water='62b8c1', blue='2168af')
S,F,G,D,W,A,R,L,M,U,B = palette
tau = 2*pi

def mesh(c,verts,faces):
    v,f = parts.setdefault(c, ([],[]))
    base=len(v)
    v.extend(verts)
    f.extend(tuple(i+base for i in face) for face in faces)

def loft(c,rows,caps=True,wrap=True):
    n=len(rows[0])
    faces=[]
    for i in range(len(rows)-1):
        for j in range(n if wrap else n-1):
            a=i*n+j
            b=i*n+(j+1)%n
            faces.append((a,b,b+n,a+n))
    if caps:
        faces.extend([tuple(reversed(range(n))), tuple(range(n*(len(rows)-1),n*len(rows)))])
    mesh(c,[p for r in rows for p in r],faces)

def patch(c,u,v,fn):
    loft(c,[[fn(i/u,j/v) for i in range(u+1)] for j in range(v+1)],False,False)

def rect(x,y,z,w,d):
    return [(x+i*w/2,y+j*d/2,z) for i,j in ((-1,-1),(1,-1),(1,1),(-1,1))]

def box(c,x,y,z,w,d,h,scale=1,dx=0,dy=0):
    loft(c,[rect(x,y,z,w,d),rect(x+dx,y+dy,z+h,w*scale,d*scale)])

def ring(x,y,z,a,b,n=40):
    return [(x+a*cos(t*tau/n),y+b*sin(t*tau/n),z) for t in range(n)]

def rod(c,p,q,r,n=8):
    p,q=V(p),V(q)
    axis=(q-p).normalized()
    a=axis.orthogonal().normalized()*r
    b=axis.cross(a)
    loft(c,[[v+a*cos(i*tau/n)+b*sin(i*tau/n) for i in range(n)] for v in (p,q)])

def line(c,points,r):
    for p,q in zip(points,points[1:]):
        rod(c,p,q,r)

def sphere(c,x,y,z,r):
    loft(c,[ring(x,y,z+r*sin(t),r*cos(t),r*cos(t),64) for t in [(j/32-.5)*3.14 for j in range(33)]])

def fins(c,x,y,z,w,h,count,r):
    for j in range(count+1):
        a=x+w*(j/count-.5)
        box(c,a,y,z,r,r,h)

def model(k):
    if k=='taipei-101':
        box(S,-46,0,0,80,94,27)
        for z in range(4,29,4): box(G,-46,0,z,81,95,1.6)
        box(G,0,0,0,84,84,124,.72)
        for i in range(30):
            w=85-.78*i
            box(D,0,0,4*i,w,w,.7)
        for j in range(8):
            z=124+j*39
            box(G,0,0,z,56,56,36,1.19)
            for i in range(9):
                w=57+i*1.34
                box(D,0,0,z+i*4.45,w,w,.75)
            for x,y,_ in rect(0,0,0,56,56):
                rod(M,(x,y,z),(x*1.21,y*1.21,z+37),1.7)
                box(M,x*1.18,y*1.18,z+35,5,5,5,.5)
            box(M,0,0,z+36,64,64,3,.89)
        for z,w,h in [(436,38,13),(449,25,11),(460,14,12),(472,6,36)]:
            box(M,0,0,z,w,w,h,.6)
        for d in (-1,1):
            rod(A,(0,d*30,115),(0,d*34,115),9,32)
            rod(A,(d*30,0,115),(d*34,0,115),9,32)
    elif k=='tpac':
        box(G,0,0,0,53.5,53.5,57)
        for i in range(11): box(M,0,0,5*i+5,54,54,.55)
        for s in (-1,1):
            fins(D,0,27*s,0,53,56,18,.38)
            box(F,43*s,0,10,33,41,24 if s<0 else 29)
            for j in range(11): box(S,s*(27+j*3),-20.6,10,.22,.35,24 if s<0 else 29)
            rod(S,(s*10,-43,0),(s*3,-38,17),1.3)
            for y in (-16,16):rod(M,(s*53,y,0),(s*49,y,11),1)
        sphere(S,0,-32,32,18)
        for i in range(-7,8):
            r=sqrt(18.05**2-(i*2.25)**2)
            line(M,ring(0,-32,32+i*2.25,r,r,48),.07)
    elif k=='church-of-light':
        box(S,0,0,0,6.28,18,.22)
        box(S,0,0,6,6.28,18,.25)
        for s in (-1,1):
            for z,h in [(0,3.64),(3.8,2.2)]:
                box(S,s*1.61,-8.9,z,3.05,.22,h)
            box(S,3.025*s,-1.5,0,.23,15,6)
            box(S,3.025*s,8.6,0,.23,.8,6)
            for i in range(1,8): box(M,s*3.145,-1.5,.75*i,.012,15,.012)
            for j in range(9):
                box(W,s*1.53,-4.8+j*.97,.22,2.15,.44,.48)
        box(S,0,8.9,0,6.28,.2,6)
        box(S,-4,4,.02,.2,4.6,5.95,1,0,0)
        for a,b in [(-4,-2),(-.7,4.5)]:
            loft(S,[[ (x,5+x*.268+y,z) for x,y in [(a,-.11),(b,-.11),(b,.11),(a,.11)]] for z in (0,6)])
    elif k=='luce-memorial-chapel':
        for s in (-1,1):
            for side in (-1,1):
                def shell(u,t):
                    return (s*(.25+(9+u*2)*(1-t)**1.85), side*(.36+u*(14.765-t*3)),t*(16+side*1.5+u*1.7))
                patch(A,12,26,shell)
                for j in range(13):line(W if j in (0,12) else S,[shell(j/12,i/20) for i in range(21)],.15 if j in (0,12) else .028)
                for j in range(1,20):line(W,[shell(0,j/20),shell(1,j/20)],.018)
                patch(G,1,24,lambda u,t:(shell(1,t)[0]*u,*shell(1,t)[1:]))
                for j in range(12):
                    x,y,z=shell(1,j/12)
                    rod(D,(0,y,z),(x,y,z),.065)
        box(S,0,0,-.24,23,31,.24)
        rod(D,(0,-12,15.9),(0,-12,18.3),.07)
        rod(D,(-.66,-12,17.55),(.66,-12,17.55),.07)
    elif k=='sendai-mediatheque':
        for j in range(8):box(S,0,0,j*5.2,50,50,.43)
        for x,y,r in [(-17,-17,3),(17,17,4),(-18,17,3.6),(17,-16,3.5),(0,0,2),(7,12,1.4),(-8,-10,1.6),(3,-17,1.7),(-17,0,1.3),(17,2,1.5),(-7,8,1.9),(-1,19,1.5),(9,-5,1.3)]:
            def pt(i,j):
                t=i*pi/4+j*.27
                return (x+sin(j*.6)+r*cos(t),y+r*sin(t),j*5.2)
            for j in range(7):
                for i in range(8):
                    rod(G,pt(i,j),pt(i,j+1),.14)
                    rod(M,pt(i,j),pt(i-1,j+1),.08)
        for s in (-1,1):fins(M,0,25*s,0,50,36.5,18,.12)
        box(G,0,24.9,0,50,.12,36.4)
    elif k=='shanghai-tower':
        def floor(t,extra):
            def pt(a):
                r=(59-29*t)*(1+.087*cos(3*a))+extra
                return (r*cos(a+t*tau/3),r*sin(a+t*tau/3),t*632)
            return [pt(i*tau/48) for i in range(48)]
        loft(G,[floor(i/144,0) for i in range(145)])
        for i in range(1,144):
            loft(M if i%16 else D,[floor(i/144,.7),floor((i+(.2 if i%16 else 1))/144,.7)])
        for i in range(0,48,4):line(M,[floor(j/40,.55)[i] for j in range(41)],.5)
    elif k=='danjiang-bridge':
        box(M,0,0,29,920,44,5)
        for s in (-1,1):
            box(F,0,s*21,34,920,.6,1.6)
            line(S,[(-90,23*s,0),(-90,s*22,39),(-88,6*s,86),(-80,0,147),(-72,0,200)],5)
            for i in range(1,20):
                x=-90+i*(22 if s==1 else -14)
                for y in (-19,19):rod(F,(x,y,34),(-88+i*.83,0,83+i*6),.49)
        for x in (-451,-366,360,451):box(S,x,0,0,12,23,29,1.32)
        box(D,-90,0,-4,36,62,8)

    elif k=='centre-pompidou':
        box(G,0,0,0,166,48,41)
        for z in range(0,43,7):
            box(F,0,0,z,166,59,.44)
            for s in (-1,1):
                line(M,[(-83+i*166/56,s*28,z-1.7*(i%2)) for i in range(57)],.16)
        for j in range(15):
            x=-83+j*166/14
            for s in (-1,1):
                rod(F,(x,s*28,0),(x,s*28,43),.52)
                if j%2:rod([B,L,A][j%3],(x,30,0),(x,30,45),1.5)
                if j<14:
                    for z in (0,14,28):
                        for a in (0,14):rod(M,(x,s*29,z+a),(x+166/14,s*29,z+14-a),.17)
        for i in range(6):
            x=-75+i*25
            rod(R,(x,-32,i*7+1.7),(x+19,-32,i*7+8.7),1.8,24)
            rod(M,(x+19,-32,i*7+8.7),(x+25,-32,i*7+8.7),1.9,24)
            for j in range(7):
                p=x+j*3
                rod(F,(p,-32,i*7+1.7+j*21/19),(p+.24,-32,i*7+1.79+j*21/19),1.88,24)
    elif k=='cctv-headquarters':
        for s in (-1,1):
            x,y=-50*s,40*s
            h=234 if s==1 else 210
            dx,dy=24,-24
            box(G,x,y,0,50,50,h,1,dx,dy)
            for j in range(42):
                box(M,x+dx*j/42,y+dy*j/42,j*h/42,50.5,50.5,.48)
            for i in range(4):
                def point(t,f):
                    row=rect(x+dx*t,y+dy*t,h*t,51,51)
                    return V(row[i]).lerp(V(row[(i+1)%4]),f)
                for j in range(12):
                    for m in range(3):
                        for a in (0,1): rod(D,point(j/12,(m+a)/3),point((j+1)/12,(m+1-a)/3),.62)
        for x,y,z,w,d,h in [(-50,0,.04,50,81,33),(0,-40,.08,100,50,33),(24,16,167,100,50,66.9),(74,-24,167.1,50,81,42.8)]:
            box(G,x,y,z,w,d,h)
            for j in range(1,int(h/4)):box(M,x,y,z+j*4,w+.6,d+.6,.46)
    elif k=='fallingwater':
        for i in range(5):
            box(W,-2+i*.4,1+i*.8,i*.7,14-i,10-i,.76)
        box(U,0,-3,.06,13,9,.08)
        for i in range(13):box(U,-4+i*.48,-4-i*.02,0,.44,.22,3.34)
        for x,y,w,d,h in [(1,2,4,4,13.6),(-6,2,2,3,9.6),(7,3,3,4,8)]:
            box(W,x,y,0,w,d,h)
            for j in range(int(h*4)):box(S,x,y,j*.25,w+.08,d+.08,.043)
        for x,y,z,w,d in [(0,0,3.4,23,12),(-3,-2,6.6,12,15),(6,2,6.6,9,9),(0,2,9.8,12,8)]:
            box(F,x,y,z,w,d,.48)
            for s in (-1,1):box(S,x+s*(w/2-.1),y,z,.22,d,1.04)
            box(S,x,y-d/2,z,w,.2,1.04)
            box(G,x,y+1,z+.49,w*.74,d*.56,2.35)
            fins(R,x,y+1-d*.28,z+.5,w*.74,2.35,12,.083)
            box(F,x,y+1,z+2.84,w*.81,d*.65,.31)
    elif k=='forbidden-city':
        def palace(x,y,w,d,h):
            box(S,x,y,0,w*1.19,d*1.35,h*.21,.97)
            box(R,x,y,h*.21,w,d,h*.42)
            fins(W,x,y-d*.54,h*.21,w,h*.42,8,w*.022)
            for j in range(2 if h>24 else 1):
                z=h*(.58+j*.21)
                loft(A,[rect(x,y,z,w*1.24,d*1.33),rect(x,y,z+h*.08,w*.97,d*.94),rect(x,y,z+h*.33,w*.72,d*.045)])
                box(W,x,y,z+h*.33,w*.76,d*.045,h*.045)
        for s in (-1,1):
            box(R,371*s,0,0,11,961,10)
            box(R,0,475*s,0,753,11,10)
            for t in (-1,1):palace(s*363,t*467,29,28,28)
            for j in range(9):
                y=-385+95*j
                for x in (185,291):
                    palace(s*x,y,64,26,17)
                    for a in (-1,1):palace(s*x+a*39,y-32,14,48,10)
                palace(s*114,y,18,72,14)
        for y,w,h in [(-465,113,35),(-312,95,24),(-145,78,36),(-66,30,26),(0,68,29),(105,59,24),(180,67,30),(248,32,23),(310,62,26),(460,54,27)]:
            palace(0,y,w,38,h)
    elif k=='tokyo-international-forum':
        for x,w,h in [(-77,48,45),(-23,49,41),(26,40,36),(74,43,49)]:
            box(M,x,61,0,w,44,h)
            for j in range(4,int(h),5):box(D,x,61,j,w+.65,45,.9)
        def rib(x):return 16*(1-(x/103.5)**2)
        for s in (-1,1):
            path=[(-103.5+i*207/40,s*rib(-103.5+i*207/40),60) for i in range(41)]
            line(F,path,.74)
            patch(G,40,1,lambda u,v:((u-.5)*207,s*rib((u-.5)*207)*.99,v*60))
            for x in range(-100,101,5):
                y=s*rib(x)
                rod(M,(x,y,0),(x,y,60),.26)
                rod(F,(x,0,49),(x,y,60),.42)
        rod(F,(-103,0,49),(103,0,49),1)
        for x in (-65,65):rod(S,(x,0,0),(x,0,50),2)
    elif k=='beitou-library':
        for j in range(3):
            z=j*3.65
            box(W,0,0,z,35,15,.34)
            box(G,0,0,z+.34,31,11,3.32)
            for s in (-1,1):
                fins(W,0,s*5.6,z,31,3.65,22,.19)
                fins(W,0,s*7.35,z,35,1.2,40,.11)
                for h in (.6,1,1.2,3,3.3): box(W,0,s*7.4,z+h,35,.18,.12)
        for s in (-1,1):
            for x in range(-16,17,4):box(W,x,s*6.7,0,.27,.27,12.6+x*.08)
        for i in range(2):
            x=-8+i*16
            for c,z in [(W,12),(L,12.25)]:
                loft(c,[[ (a,b,h+a*.08) for a,b,h in rect(x*1.2,0,z+t,19.2,17)] for t in (0,.24)])
        for x in range(-16,18,2):box(W,x,0,11.6+x*.08,.2,17,.5)
    elif k=='national-library-public-information':
        def contour(z,e):
            pts=[]
            for j in range(96):
                a=tau*j/96
                x=(54+e)*math.copysign(abs(cos(a))**.35,cos(a))
                y=(26+e)*math.copysign(abs(sin(a))**.45,sin(a))
                pts.append((x,y+4*sin(x*.06+z*.09),z))
            return pts
        box(S,0,3,0,78,39,6)
        for x in range(-48,49,8):rod(M,(x,-23,0),(x,-23,7),.53)
        for j in range(4):
            z=6+j*5
            loft(G,[contour(z,0),contour(z+5,0)])
            loft(F,[[(x,y,h+1.25*sin(x*.06+j)) for x,y,h in contour(z+t,1)] for t in (0,2.6)])
        loft(F,[contour(25.8,1),contour(27,1)])

    elif k=='taichung-national-theater':
        box(G,0,0,0,94,68,36)
        for j in range(7):box(D,0,0,j*6,94.4,68.4,.32)
        for s in (-1,1):
            fins(M,0,34.3*s,0,94,36,38,.19)
            for j in range(29):box(M,47.3*s,-34+j*2.42,0,.19,.19,36)
            for side,count,w,d in [(False,4,96,35),(True,3,70,48)]:
                for i in range(count+1):
                    def curve(u,t):
                        f=(1+cos(t*tau+i*pi))*.5
                        a=(i/count-.5)*w+(u-.5)*(5+16*f)+sin(t*tau)*1.5
                        a=max(-w/2,min(w/2,a))
                        b=s*(d+2*(1-f)*sin(u*pi))
                        return (b,a,t*36) if side else (a,b,t*36)
                    patch(F,10,36,curve)
        for x,y,r in [(-32,16,6),(0,5,9),(31,-8,5),(-19,-22,4),(23,22,4)]:
            loft(F,[ring(x,y,z,a,a) for z,a in [(36,r*1.5),(37,r*1.18),(39,r),(41,r*1.04)]],False)
            rod(G,(x,y,36),(x,y,39.8),r,32)
    elif k=='kaohsiung-main-station':
        def edge(a,t,z):
            f=1+.13*cos(5*a)+.08*sin(3*a)
            return (cos(a)*(26+t*(100*f-26)),sin(a)*(19+t*(76*f-19)),z+2*t*sin(4*a))
        for a,b,c in [(0,.08,F),(.08,.78,L),(.78,1,S)]:
            patch(c,144,6,lambda u,v:edge(u*tau,a+(b-a)*v,18))
        patch(W,144,8,lambda u,v:edge(u*tau,v,15))
        for t in (0,1):patch(F,144,1,lambda u,v:edge(u*tau,t,15+3*v))
        for j in range(16):
            x,y,_=edge(j*pi/8,.49,0)
            rod(M,(x,y,0),(x,y,9),1.25)
            for s in (-1,1):
                for d in (-1,1):rod(S,(x,y,8),(x+s*6,y+d*6,17),.69)
        for j in range(6):
            patch(S,80,1,lambda u,v:edge(u*tau,(j+v)*.025,-6+j))
        rod(G,(0,0,-7),(0,0,-6),25)
        box(S,0,-78,0,38,14,8)
        box(W,0,-78,8,42,17,5,.36)
        fins(F,0,-86,0,33,8,10,.9)
    elif k=='921-earthquake-museum':
        for s in (-1,1):
            box(L,0,s*16,-1,166,32,1 if s<0 else 3.6)
        for y in range(-26,27,3):
            z=2.6 if y>0 else 0
            box(R,0,y,z,162,2.9,.08)
        def arc(t):return 13*sin(t*pi*.82)-4
        for i in range(40):
            x=-80+4*i
            y=arc(i/40)
            a=11+3*sin(pi*i/40)
            def rib(u,v):
                return (x+u*4,arc((i+u)/40)+v*22-11,a-5*(2*v-1)**2)
            patch(M,1,16,rib)
            line(F,[rib(0,j/16) for j in range(17)],.18)
            for s in (-1,1):rod(S,(x,y+s*10,0),(x,y+s*11,a-5),.19)
        for j in range(3):
            box(S,22,24,2.6+j*3,76,12,.48,1)
            for x in range(-14,60,4):rod(M,(x,18,2.6+j*3),(x+1,18,5.6+j*3),.28)
        box(S,22,24,11.6,76,12,.48)
    elif k=='sydney-opera-house':
        box(W,0,0,0,113,159,9)
        for i in range(18):box(S,0,-92+i*.74,0,93,.84,(i+1)*.5)
        for x,y,w in [(-25,0,1),(24,7,.82),(34,-56,.39)]:
            box(D,x,y,9,36*w,104*w,11*w,.88)
            for j,(a,h,d) in enumerate([(-61,32,1),(-35,52,1),(-4,60,1),(63,42,-1)]):
                def sail(u,t):
                    angle=(u-.5)*.93
                    r=75
                    length=math.asin(h*w/r)*t
                    width=r*sin(length)*sin(angle)
                    rise=r*sin(length)*cos(angle)
                    run=r*(1-cos(length))
                    return (x+width,y+a*w+d*(run*cos(.47)+rise*sin(.47)),9+rise*cos(.47)-run*sin(.47))
                patch(F,32,20,sail)
                for i in range(0,33,4):line(S,[sail(i/32,t/16) for t in range(17)],.24)
                def glazing(u,t):
                    px,py,pz=sail(u,1)
                    return (px,py-d*(1-t)*h*w*.16,9+(pz-9)*t)
                patch(G,32,1,glazing)
                for i in range(17):rod(D,glazing(i/16,0),glazing(i/16,1),.2)
                for side in (0,1):
                    patch(S,20,1,lambda u,t:V(sail(side,u)).lerp(V(glazing(side,u)),1-t))
    else:
        raise ValueError(k)

def generate(k):
    global parts
    parts={}
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene=bpy.context.scene
    model(k)
    verts=[]
    for name,(v,f) in parts.items():
        verts.extend(v)
        data=bpy.data.meshes.new(name)
        data.from_pydata(v,[],f)
        data.validate()
        bm=bmesh.new()
        bm.from_mesh(data)
        bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces))
        bm.to_mesh(data)
        bm.free()
        obj=bpy.data.objects.new(name,data)
        scene.collection.objects.link(obj)
        mat=bpy.data.materials.new(name)
        mat.diffuse_color=[(i/255)**2.2 for i in bytes.fromhex(palette[name])]+[1]
        mat.use_nodes=True
        shader=mat.node_tree.nodes.get('Principled BSDF')
        shader.inputs['Base Color'].default_value=mat.diffuse_color
        shader.inputs['Roughness'].default_value=.35 if name==G else .72
        mat.use_backface_culling=False
        data.materials.append(mat)
    dest=cases/k
    bpy.ops.export_scene.gltf(filepath=str(dest/'model.glb'),export_format='GLB',export_yup=True)
    scene.render.engine='CYCLES'
    scene.cycles.samples=5
    scene.cycles.max_bounces=2
    scene.cycles.use_denoising=True
    scene.world=bpy.data.worlds.new('Studio')
    scene.world.use_nodes=True
    scene.world.node_tree.nodes.get('Background').inputs[0].default_value=(.86,.91,1,1)
    scene.view_settings.view_transform='AgX'
    scene.render.resolution_x=1280
    scene.render.resolution_y=960
    scene.render.resolution_percentage=100
    scene.render.image_settings.file_format='WEBP'
    scene.render.image_settings.quality=92
    scene.render.filepath=str(dest/'axon.webp')
    bpy.ops.object.light_add(type='SUN',location=(0,0,100))
    sun=bpy.context.object
    sun.data.energy=2.35
    sun.data.angle=.28
    sun.rotation_euler=(.62,-.68,-.15)
    bpy.ops.object.camera_add()
    cam=bpy.context.object
    scene.camera=cam
    cam.data.type='ORTHO'
    cam.data.clip_end=20000
    direction=V((.58,-1,.66 if k not in ['forbidden-city','kaohsiung-main-station','921-earthquake-museum'] else 1.35)).normalized()
    if k=='cctv-headquarters':
        direction=V((-.93,-1,.46)).normalized()
    if k=='sydney-opera-house':
        direction=V((1,-.55,.62)).normalized()
    if k=='sendai-mediatheque':
        direction=V((.4,-1,.21)).normalized()
    rot=(-direction).to_track_quat('-Z','Y')
    cam.rotation_euler=rot.to_euler()
    coords=[rot.inverted()@V(p) for p in verts]
    lo,hi=[V([op(a) for a in zip(*coords)]) for op in (min,max)]
    span=max(hi.x-lo.x,(hi.y-lo.y)*4/3)*1.14
    cam.data.ortho_scale=span
    cam.location=rot@((hi+lo)/2)+direction*span*3
    bpy.ops.wm.save_as_mainfile(filepath=str(work/(k+'.blend')),compress=True)
    bpy.ops.mesh.primitive_plane_add(size=span*12,location=(0,0,min(p[2] for p in verts)-.01))
    ground=bpy.data.materials.new('Ground')
    ground.use_nodes=True
    ground.node_tree.nodes.get('Principled BSDF').inputs[0].default_value=(.95,.925,.87,1)
    bpy.context.object.data.materials.append(ground)
    bpy.ops.render.render(write_still=True)

for case in (sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else sorted(p.name for p in cases.iterdir() if p.is_dir())):
    generate(case)
