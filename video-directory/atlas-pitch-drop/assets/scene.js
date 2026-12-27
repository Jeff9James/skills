


const W=+new URLSearchParams(location.search).get('w')||450,H=W*16/9,render=new D.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}),cam=new D.PerspectiveCamera(44,W/H,.025,360)
render.setSize(W,H);render.shadowMap.enabled=true;render.shadowMap.type=D.PCFShadowMap
const out=document.createElement('canvas');out.width=W;out.height=H;const c=out.getContext('2d')

const {sin,cos,PI,abs,max,min,pow}=Math,black=0x161125,iv=0xfff6da,red=0xdb3324,gold=0xffac22,teal=0x10726f,V=(...p)=>new D.Vector3(...p),up=V(0,1,0),cl=x=>min(1,max(0,x)),sm=x=>cl(x)**2*(3-2*cl(x)),mx=(a,b,p)=>a+(b-a)*p
let seed=19,rnd=()=>((seed=seed*16807%2147483647)/2147483647),t=0,s
const ball=new D.SphereGeometry(1,24,16),cube=new D.BoxGeometry(),rod=new D.CylinderGeometry(1,1,1,28),mats=new Map()
function mat(col){if(col.isMaterial)return col;if(!mats.has(col))mats.set(col,new D.MeshStandardMaterial({color:col,roughness:.65}));return mats.get(col)}
function obj(p,g,m,x,y,z,a=1,b=a,d=a){let o=g?new D.Mesh(g,mat(m)):new D.Group();p.add(o);o.position.set(x,y,z);o.scale.set(a,b,d);o.castShadow=o.receiveShadow=!!g;return o}
const group=(p,x=0,y=0,z=0,k=1)=>obj(p,null,0,x,y,z,k),O=(p,m,x,y,z,...a)=>obj(p,ball,m,x,y,z,...a),B=(p,m,x,y,z,w,h,d,r)=>r?obj(p,new RoundedBoxGeometry(w,h,d,2,r),m,x,y,z):obj(p,cube,m,x,y,z,w,h,d),C=(p,m,x,y,z,r,h)=>obj(p,rod,m,x,y,z,r,h,r)
function span(o,a,b){o.position.lerpVectors(a,b,.5);o.scale.y=a.distanceTo(b);o.quaternion.setFromUnitVectors(up,b.clone().sub(a).normalize());return o}
function line(p,m,a,b,r){return span(C(p,m,0,0,0,r,1),V(...a),V(...b))}
function edge(o,k=1.05){let b=new D.Mesh(o.geometry,new D.MeshBasicMaterial({side:D.BackSide,color:0x190e21}));o.add(b);b.scale.setScalar(k);return o}
function canvas(w,h,fn){let a=document.createElement('canvas');a.width=w;a.height=h;fn(a.getContext('2d'));let map=new D.CanvasTexture(a);map.colorSpace=D.SRGBColorSpace;return map}
function label(p,str,x,y,z,w,h,col='#fff2c6',bg='#352435'){
 let map=canvas(768,256,g=>{g.fillStyle=bg;g.fillRect(0,0,768,256);g.strokeStyle=col;g.lineWidth=6;g.strokeRect(16,16,736,224);g.font='bold 142px Arial';g.textAlign='center';g.fillStyle=col;g.fillText(str,384,178,682)})
 return obj(p,new D.PlaneGeometry(w,h),new D.MeshBasicMaterial({map}),x,y,z)}
const haze=canvas(128,128,g=>{let a=g.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,'white');a.addColorStop(.38,'#ffffff4a');a.addColorStop(1,'#ffffff00');g.fillStyle=a;g.fillRect(0,0,128,128)})
function glow(p,x,y,z,d,color=0xffb74b){let o=new D.Sprite(new D.SpriteMaterial({map:haze,blending:D.AdditiveBlending,color,depthWrite:false,opacity:.48}));p.add(o);o.position.set(x,y,z);o.scale.setScalar(d)}
function shadow(p,w,d){let o=obj(p,new D.PlaneGeometry(w,d),new D.MeshBasicMaterial({transparent:true,map:haze,color:0x1c1021,opacity:.91,depthWrite:false}),0,.009,0);o.rotation.x=-PI/2;o.castShadow=false}



let [env,oak,walnut]=await Promise.all([new HDRLoader().loadAsync('room.hdr'),...['wood','walnut'].map(n=>new D.TextureLoader().loadAsync(n+'.jpg'))])
s=new D.Scene()
env.mapping=D.EquirectangularReflectionMapping;s.environment=env;s.environmentIntensity=.54
s.environmentRotation.y=1.75
s.background=new D.Color(0xfff8d4)
for(let q of [oak,walnut]){q.wrapT=q.wrapS=D.RepeatWrapping;q.anisotropy=8;q.colorSpace=D.SRGBColorSpace}
walnut.repeat.set(2,1)
let solid=(color,roughness=.5,metalness=0,other={})=>new D.MeshStandardMaterial({color,roughness,metalness,...other})
let shiny=(color,r=.2,m=.2,extras={})=>new D.MeshPhysicalMaterial({color,metalness:m,roughness:r,clearcoat:.74,clearcoatRoughness:r*.62,...extras})
let brass=solid(0xeeba67,.236,.89),dark=solid(0x16171c,.32,.51),iron=solid(0x394141,.329,.784),silver=solid(0xc9d3d5,.193,.94)
let wood=solid(0xf9c291,.421,.02,{map:oak}),desk=solid(0xf7c6ac,.351,.04,{map:walnut,bumpMap:walnut,bumpScale:.021}),ivory=solid(0xf9e8bf),green=shiny(0x114840,.28,.42),wine=solid(0x641d12,.476,.04),cream=shiny(0xffe6bb,.165,.052)
let bright=(color,intensity=1)=>new D.MeshBasicMaterial({color:new D.Color(color).multiplyScalar(intensity)})
let plane=(p,m,x,y,z,w,h)=>obj(p,new D.PlaneGeometry(w,h),m,x,y,z)
let ring=(p,m,x,y,z,r,w,flat=true)=>{let o=obj(p,new D.TorusGeometry(r,w,12,96),m,x,y,z);if(flat)o.rotation.x=-PI/2;return o}
let tube=(p,m,pts,r)=>obj(p,new D.TubeGeometry(new D.CatmullRomCurve3(pts.map(a=>V(...a))),48,r,10),m,0,0,0)
let turn=(p,m,x,y,z,pts)=>obj(p,new D.LatheGeometry(pts.map(([x,y])=>new D.Vector2(x,y)),112),m,x,y,z)
function shade(p,x,z,w,h,y=.003,alpha=.91){
 let a=plane(p,new D.MeshBasicMaterial({map:haze,color:0x130801,transparent:true,opacity:alpha,depthWrite:false}),x,y,z,w,h)
 a.rotation.x=-PI/2;a.castShadow=false;return a
}
function texture(w,h,fn){let a=canvas(w,h,fn);a.anisotropy=8;return solid(0xffffff,.6,0,{map:a})}
function text(g,x,y,str,font,color='#281b14',w=1200){g.textAlign='center';g.textBaseline='middle';g.fillStyle=color;g.font=font;g.fillText(str,x,y,w)}
function card(p,x,y,z,w,h,title,sub){
 let m=texture(1024,256,g=>{g.fillStyle='#35231d';g.fillRect(0,0,1024,256);g.strokeStyle='#e6ce8c';g.lineWidth=4;g.strokeRect(11,11,1002,234);text(g,512,89,title,'bold 91px Georgia','#f7df99',909);text(g,512,185,sub,'51px Georgia','#f8deb3',873)})
 return plane(p,m,x,y,z,w,h)
}
let key=new D.DirectionalLight(0xffe2b5,3.46),amb=new D.HemisphereLight(0xc4e3ff,0xe7a883,.464)
key.position.set(-5,6,-2.4);key.castShadow=true;key.shadow.mapSize.set(3072,3072);Object.assign(key.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.05,far:23});key.shadow.bias=-.00008;key.shadow.normalBias=.00145;key.shadow.radius=3
s.add(key,key.target,amb)
let lamp=new D.PointLight(0xffb455,3,12,2);lamp.position.set(2.8,1.9,-.85);s.add(lamp)
let cool=new D.PointLight(0xc8eeff,3,11,2);cool.position.set(-2.62,2.42,2.5);s.add(cool)
let room=group(s)
B(room,desk,0,-.19,0,14,.38,6.6,.066)
B(room,wood,0,-.421,0,13.88,.124,6.49,.028)
B(room,0xd4b684,0,6,-11,35,24,.25)
B(room,0x1f4841,0,-1.53,-10.81,33,6.15,.29)
for(let i=-11;i<=11;i++)B(room,wood,i*1.3,-1.45,-10.6,.14,6,.12,.026)
for(let j=0;j<3;j++)B(room,wood,0,1.52-j*.143,-10.63,35,.156,.54-j*.089,.032)
let daylight=bright(0xd1efff,2.98)
function windowFrame(x,z,rot){
 let a=group(room,x,3.63,z);a.rotation.y=rot
 plane(a,daylight,0,0,0,5.86,6.33).castShadow=false
 for(let i=-2;i<=2;i++)B(a,ivory,i*1.44,0,.09,i%2?.067:.15,6.42,.224)
 for(let i=-2;i<=2;i++)B(a,ivory,0,i*1.55,.15,6,.126,.247)
 for(let i=0;i<11;i++)B(a,wood,0,3.1-i*.104,.33,6.05,.061,.158).rotation.x=.49
 B(a,wood,0,-3.26,.11,6.41,.197,.681,.044)
}
windowFrame(-4.23,-10.54,0);windowFrame(-8,0,PI/2)
let shelf=group(room,5.66,0,-9.54)
B(shelf,wood,0,2,-.48,5.41,10,.17)
for(let level=0;level<6;level++){
 let y=level*1.46-1
 B(shelf,wood,0,y,0,5.46,.151,1.34,.029)
 for(let x=-2.48;x<2.36;){
 let h=.72+rnd()*.58,w=.142+rnd()*.25
 let a=group(shelf,x+w*.5,y+.084,.11+rnd()*.14)
 B(a,[0x5e3023,0x29403c,0x312d2f,0x814a21,0x352d31][Math.floor(rnd()*5)],0,h*.5,0,w,h,.746,.024)
 for(let k of [.09,.14,.79,.89])B(a,brass,0,h*k,.376,w,.013,.008)
 x+=w+.012
 }}
for(let d of [-1,1])B(shelf,wood,d*2.67,2,0,.17,10,1.37)
let chair=group(room,.135,0,-5.28)
for(let d of [-1,1]){
 let p=group(chair,d*1.44,.548,-.06);B(p,wood,0,.32,0,.181,4.34,.332,.075)
 O(p,brass,0,2.52,0,.112)
 B(p,wood,0,-.91,.885,.282,.209,2.054,.092)
}
B(chair,wood,0,1.53,-.043,3.04,2.551,.42,.21)
B(chair,wine,0,1.518,.102,2.68,2.197,.448,.22)
for(let i=-6;i<=6;i++)for(let j of [-1,1])O(chair,brass,i*.181,1.52+1.032*j,.29,.035)
for(let i=-5;i<=5;i++)for(let j of [-1,1])O(chair,brass,j*1.291,1.52+i*.178,.281,.034)
for(let j=0;j<3;j++)for(let i=0;i<4;i++)O(chair,0x431811,(i-1.5)*.631,j*.556+.922,.319,.051,.05,.027)
let clock=group(room,1.22,4.541,-10.51)
C(clock,wood,0,0,0,1.238,.3).rotation.x=PI/2
ring(clock,brass,0,0,.159,1.12,.047,false)
let cd=texture(1024,1024,g=>{
 g.fillStyle='#faeaca';g.fillRect(0,0,1024,1024)
 g.translate(512,512)
 for(let i=0;i<60;i++){
 let a=i*PI/30
 if(i%5===0)text(g,sin(a)*364,-cos(a)*364,i/5||12,'bold 101px Georgia')
 g.save();g.rotate(a);g.fillStyle='#281c17';g.fillRect(-4,-470,8,i%5?20:49);g.restore()
 }
 text(g,0,-166,'BRISBANE','bold 35px Georgia')
})
obj(clock,new D.CircleGeometry(1.09,88),cd,0,0,.175)
let hands=[0,1,2].map((i)=>{let g=group(clock,0,0,.235+i*.023);B(g,i==2?wine:dark,0,.249+i*.06,0,i===2?.014:.044,.741+i*.183,.018);return g})
O(clock,brass,0,0,.331,.081)
let lightStand=group(s,3.34,0,-1.03)
shade(lightStand,0,0,2.15,2)
turn(lightStand,brass,0,0,0,[[.51,0],[.52,.074],[.47,.143],[.19,.167],[.12,.239],[.054,.44],[.054,1.83],[.092,1.94]])
for(let d of [-1,1])tube(lightStand,brass,[[0,1.67,0],[.74*d,1.79,0],[.76*d,2.23,0],[.64*d,2.23,0]],.026)
let hood=shiny(0x007b47,.209,.039,{emissive:0x00663c,side:D.DoubleSide})
let shadeLamp=obj(lightStand,new D.CylinderGeometry(.445,.445,1.34,64,1,true,-1.7,3.4),hood,0,2.18,0)
shadeLamp.rotation.order="ZXY";shadeLamp.rotation.z=PI/2;shadeLamp.rotation.y=PI/2
O(lightStand,bright(0xffe194,6),0,2.085,0,.54,.118,.14);glow(lightStand,0,2.02,.14,1.87)
function books(x,z,k){
 let p=group(s,x,0,z,k);p.rotation.y=.155;shade(p,0,0,4.34,3.2)
 for(let j=0;j<4;j++){
 let b=group(p,0,j*.275,0);b.rotation.y=(rnd()-.5)*.65
 B(b,0xe4ceaa,0,.124,0,2.26,.204,1.406,.027)
 for(let y of [.019,.247])B(b,j%2?green:wine,0,y,0,2.319,.039,1.463,.014)
 B(b,j%2?green:wine,0,.133,.702,2.31,.269,.092,.042)
 for(let d of [-1,1])for(let l=0;l<2;l++)B(b,brass,(.87+l*.073)*d,.133,.749,.017,.23,.012)
 }}
books(-3.2,-1.76,1.09);books(4.3,.35,.963)


let brassRing=ring(clock,brass,0,0,.197,1.168,.026,false)
for(let i=0;i<4;i++){let a=group(clock);a.rotation.z=(i+.5)*PI/2;O(a,brass,0,1.19,.167,.034)}
let pend=group(clock,0,-1.14,0)
C(pend,brass,0,-.52,0,.022,1.06)
O(pend,brass,0,-1.051,0,.239,.245,.056)
let stand=group(s)
let glass=new D.MeshPhysicalMaterial({color:0xdffaff,roughness:.047,metalness:.057,transparent:true,opacity:.079,clearcoat:1,clearcoatRoughness:.045,envMapIntensity:2.93,depthWrite:false,side:D.DoubleSide})
let sharp=shiny(0x95afaf,.092,.81,{transparent:true,opacity:.76,envMapIntensity:1.88})
let tar=shiny(0x070405,.061,.61,{clearcoat:1,clearcoatRoughness:.031,envMapIntensity:1.74})
let glasswork=(o)=>{o.castShadow=false;o.renderOrder=2;return o}
shade(stand,.08,0,3.51,2.77)
B(stand,green,0,.078,0,2.164,.156,1.657,.073)
B(stand,brass,0,.096,0,2.17,.013,1.662,.006)
C(stand,silver,.877,1.875,-.37,.039,3.58)
for(let y of [.21,.28,3.634])C(stand,brass,.877,y,-.37,.074,.085)
B(stand,iron,.871,2.978,-.358,.244,.21,.28,.044)
C(stand,brass,1.013,2.98,-.361,.069,.099).rotation.z=PI/2
line(stand,silver,[.87,2.98,-.37],[.29,2.98,-.131],.029)
ring(stand,iron,0,2.98,0,.381,.032)
ring(stand,brass,0,3.011,0,.401,.014)
turn(stand,tar,0,0,0,[[0,1.921],[.051,1.919],[.051,2.58],[.091,2.69],[.509,3.171],[.507,3.2],[.48,3.185],[0,3.182]])
glasswork(turn(stand,glass,0,0,0,[[.069,1.922],[.079,1.925],[.077,2.579],[.116,2.694],[.564,3.213],[.609,3.36],[.609,3.389]]))
for(let [r,y,w] of [[.072,1.92,.007],[.612,3.384,.014],[.554,3.209,.006]])glasswork(ring(stand,sharp,0,y,0,r,w))
let beaker=group(stand,0,.16,0)
shade(stand,0,0,1.76,1.58,.158)
glasswork(turn(beaker,glass,0,0,0,[[0,.011],[.476,.011],[.497,.023],[.511,.051],[.511,1.13],[.525,1.146]]))
for(let [r,y,w] of [[.517,1.145,.012],[.494,.038,.018],[.469,.011,.006]])glasswork(ring(beaker,sharp,0,y,0,r,w))
for(let i=0;i<2;i++){
 let a=group(beaker);a.rotation.y=i?-.99:1.08
 B(a,bright(0xfffce6,1.5),0,.594,.507,.007,1.041,.001).castShadow=false
}
let ticks=texture(256,1024,g=>{
 g.fillStyle='#f4eed5';for(let i=0;i<=20;i++){
 let y=914-i*41
 g.fillRect(18,y,i%4?36:94,6)
 if(! (i%4))text(g,173,y,(i/4+1)*20,'bold 47px Arial','#f4eed5')
 }
 text(g,161,27,'mL','bold 41px Arial','#f4eed5')
})
ticks.alphaTest=.43;ticks.side=D.DoubleSide
let graduate=obj(beaker,new D.CylinderGeometry(.516,.516,.937,64,1,true,.236,.478),ticks,0,.603,0);graduate.castShadow=false;graduate.renderOrder=3
let pool=group(beaker,0,.055,0)
turn(pool,tar,0,0,0,[[0,0],[.465,0],[.486,.031],[.49,.58],[.485,.638],[.463,.612],[.331,.632],[.18,.68],[.117,.693],[0,.699]])
let drop=group(stand)
let shape=new D.LatheGeometry(Array.from({length:95},(_,j)=>new D.Vector2(.12,1-j*.01)),88)
let bulb=obj(drop,shape,tar,0,0,0);bulb.frustumCulled=false
let tail=O(stand,tar,0,1.909,0,.052,.035,.052)
function viscous(length,width,neck,offset,squash,fill){
 pool.scale.y=fill
 let pts=[[0,.048*neck],[.071,.047*neck],[.25,.035*neck],[.407,.048*neck],[.56,.107*width],[.66,.147*width],[.75,.166*width],[.82,.16*width],[.893,.139*width],[.964,.089*width],[.997,.028*width],[1,0]]
 let curve=new D.CatmullRomCurve3(pts.map(([v,r])=>V(r,length*(1-v),0)))
 let att=shape.attributes.position,ii=0
 let nodes=curve.getPoints(94)
 for(let i=0;i<=88;i++){let a=2*PI*i/88
 for(let j=0;j<95;j++){
 let {x:r,y}=nodes[94-j]
 att.setXYZ(ii++,sin(a)*r*(1+1.11*squash),y*(1-squash),cos(a)*r*(1+1.11*squash))
 }}
 att.needsUpdate=true;shape.computeVertexNormals()
 drop.position.y=1.931-length-offset
}
let dcal=group(s,-1.632,.013,.44)
dcal.rotation.y=.142
B(dcal,wood,0,.078,0,1.37,.14,.779,.037)
let pages=group(dcal,0,.64,0);pages.rotation.x=-.245
B(pages,green,0,0,-.08,1.28,1.036,.084,.028)
B(pages,ivory,0,0,-.029,1.227,.94,.084,.017)
for(let j=-3;j<=3;j++)ring(pages,brass,j*.156,.455,-.04,.074,.014,false).rotation.y=PI/2
function dateFace(day,year=1979,month='APRIL'){
 return texture(864,672,g=>{
 g.fillStyle='#fff3d5';g.fillRect(0,0,864,672)
 g.fillStyle='#9c2616';g.fillRect(0,0,864,146)
 text(g,432,87,month,'bold 69px Georgia','#fff1cc')
 text(g,432,324,year,'bold 293px Georgia','#201718',780)
 g.fillStyle='#a2784b';g.fillRect(49,463,766,4)
 text(g,432,557,day,'bold 99px Georgia',day==='SUNDAY'?'#993317':'#211a15',725)
 })
}
let calFaces=[dateFace("SATURDAY"),dateFace("SUNDAY"),dateFace("MONDAY"),dateFace("BRISBANE",1988,"WORLD EXPO"),dateFace("NOVEMBER",2000,"QUEENSLAND"),dateFace("THURSDAY",2014)]
let dateBase=plane(pages,calFaces[2],0,0,.016,1.225,.94)
let leaves=[0,1].map((j)=>{let g=group(pages,0,.469,.022+j*.009);let o=plane(g,calFaces[1-j],0,-.47,0,1.22,.94);o.material.side=D.DoubleSide;return g})
shade(dcal,0,0,2.52,1.36)
let glasses=group(s,1.741,.01,1.156)
glasses.rotation.y=-.168
let note=group(glasses)
B(note,wine,0,.088,0,2.165,.164,1.423,.048)
B(note,ivory,0,.135,0,2.092,.101,1.37,.02)
let paper=texture(1536,1024,g=>{
 g.fillStyle='#fff2d3';g.fillRect(0,0,1536,1024)
 g.strokeStyle='#ae9e83';g.lineWidth=1
 for(let j=0;j<18;j++){g.beginPath();g.moveTo(33,194+j*45);g.lineTo(1498,194+j*45);g.stroke()}
 text(g,768,93,'PITCH   DROP     /     OBSERVATIONS','bold 70px Georgia')
 for(let i=0;i<8;i++)text(g,768,220+89*i,['1938','1947','1954','1962','1970','1979','1988','2000'][i]+'                       Drop   '+(i+1)+'                      Brisbane','italic 44px Georgia','#3f4649')
})
plane(note,paper,0,.189,0,2.097,1.37).rotation.x=-PI/2
let frames=group(glasses,0,.523,.408)
frames.rotation.x=-.225
for(let d of [-1,1]){
 ring(frames,brass,d*.365,0,0,.317,.016,false).scale.y=.928
 glasswork(obj(frames,new D.CircleGeometry(.309,80),glass,d*.365,0,0)).scale.y=.928
 tube(frames,brass,[[d*.675,.04,0],[d*.727,.04,-.05],[d*.79,.038,-.91],[d*.782,-.079,-1.17]],.012)
 O(frames,brass,d*.665,.045,0,.032)
}
tube(frames,brass,[[-.06,.031,0],[0,.082,0],[.06,.031,0]],.013)
shade(note,0,.313,2,.59,.195)
let plaque=group(s,1.736,.21,2.09);plaque.rotation.x=-.32;plaque.rotation.y=-.114
B(plaque,wood,0,0,0,1.78,.433,.104,.023)
B(plaque,brass,0,0,.058,1.696,.373,.012,.004)
card(plaque,0,0,.068,1.659,.347,"JOHN MAINSTONE","CUSTODIAN     1961 – 2013")


tar.onBeforeCompile=(p)=>{
 p.fragmentShader=p.fragmentShader.replace('#include <opaque_fragment>',`
 vec3 ref=normalize(inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix));
 float k=dot(ref,normalize(vec3(-.85,.46,.5)));
 float pane=smoothstep(.927,.948,k)*smoothstep(.015,.046,abs(ref.y-.424))*smoothstep(.01,.04,abs(ref.z-.471));
 float box=smoothstep(.955,.961,dot(ref,normalize(vec3(.807,.457,.623))));
 outgoingLight+=vec3(.92,.97,1.)*(pane*1.08+pow(max(0.,k),32.)*.101)+vec3(1.,.758,.548)*box*.687;
 #include <opaque_fragment>
 `)
}
let mug=group(s,1.76,0,.6)
shade(mug,0,0,2.41,2.41)
turn(mug,cream,0,0,0,[[0,.02],[.293,.02],[.37,.041],[.68,.094],[.741,.148],[.745,.176],[.62,.186],[.38,.11],[0,.091]])
turn(mug,cream,0,0,0,[[0,.094],[.285,.094],[.304,.132],[.274,.165],[.332,.196],[.426,.28],[.483,.398],[.521,.573],[.528,.751],[.517,.775],[.491,.774],[.484,.755],[.474,.579],[.442,.426],[.382,.299],[.272,.218],[0,.218]])
tube(mug,cream,[[.476,.631,0],[.743,.668,0],[.817,.565,0],[.723,.392,0],[.418,.327,0]],.047)
for(let [r,y] of [[.731,.18],[.518,.768],[.516,.681],[.514,.645],[.311,.14]])ring(mug,brass,0,y,0,r,.008)
let tea=shiny(0x7c3105,.184,.11)
let liquid=C(mug,tea,0,.46,0,.485,.024)
let pours=group(mug)
let stream=tube(pours,tea,[[0,.25,0],[.017,.75,.015],[.176,1.41,0],[.579,1.99,0],[1.14,2.39,0]],.031)
let ripples=Array.from({length:4},()=>ring(mug,tea,0,0,0,.307,.011))
let steam=[]
for(let j=0;j<27;j++){let m=new D.SpriteMaterial({map:haze,opacity:.12,color:0xfff9ef,transparent:true,depthWrite:false,blending:D.AdditiveBlending})
 let o=new D.Sprite(m);mug.add(o);steam.push(o)}
function pour(){
 let f=E(15.45,17.36)
 liquid.position.y=.291+.39*f;liquid.scale.x=liquid.scale.z=.376+.097*f
 pours.visible=t>15.2&&t<17.58;stream.scale.x=.59;stream.scale.y=1-.774*E(17.25,17.59);stream.scale.z=1-E(17.21,17.59)
 for(let [j,r] of ripples.entries()){
 let a=(j/4+t*1.53)%1
 r.position.y=liquid.position.y+.011;r.scale.setScalar(.037+1.32*a);r.scale.z*=.89
 r.visible=t<17.64&&a>.02&&a<.93
 }
 for(let [j,o] of steam.entries()){
 let a=(j/27+.76*t)%1;o.position.set(.101*sin(7*a+j*.103)-.093,.667+a*1.644,.101*cos(5*a+t))
 o.material.opacity=.053*sin(PI*a);o.scale.set(.441+a*.5,.614,1)
 }}
let monitor=group(s,-2.4,0,-.58)
monitor.rotation.y=.29
shade(monitor,0,0,4,3)
let plastic=solid(0xe6d8b5,.47,.068)
B(monitor,plastic,0,.164,.025,1.77,.29,1.3,.093)
B(monitor,plastic,0,1.265,-.419,2.395,1.994,1.97,.164)
B(monitor,plastic,0,1.269,.548,2.544,2.121,.658,.132)
B(monitor,dark,0,1.346,.855,2.19,1.633,.135,.066)
for(let i=0;i<16;i++)B(monitor,dark,-1.01+i*.048,.384,.88,.023,.099,.015,.005)
B(monitor,iron,.89,.381,.879,.25,.102,.046,.023)
let tiny=group(monitor,0,2.356,.414)
C(tiny,dark,0,0,0,.306,.094)
O(tiny,silver,0,.286,0,.346,.335,.328)
for(let [m,z,r] of [[dark,.231,.262],[silver,.287,.225],[dark,.333,.192],[brass,.351,.146],[dark,.363,.127]])C(tiny,m,0,.29,z,r,.052).rotation.x=PI/2
let lens=shiny(0x0c1929,.081,.6)
O(tiny,lens,0,.288,.385,.123,.123,.052)
O(tiny,bright(0xcaffff),-.029,.348,.43,.014)
let led=bright(0xf52611,4)
O(tiny,led,.23,.407,.248,.024)
O(monitor,led,.632,.38,.887,.029)
tube(monitor,dark,[[0,2.55,.35],[.36,2.44,-.31],[.413,2.31,-1.29],[.481,.2,-1.74]],.024)
const tv=new D.WebGLRenderTarget(768,576)
const eye=new D.PerspectiveCamera(33,4/3,.028,95)
const shaderTV=new D.ShaderMaterial({uniforms:{src:{value:tv.texture},time:{value:0}},vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
 varying vec2 v;uniform float time;uniform sampler2D src;
 void main(){
 vec2 d=v-.5;vec2 u=d*(1.+.089*dot(d,d))+.5;
 float cut=smoothstep(21.49,21.585,time);float st=sin(v.y*811.)*.11;
 float streak=exp(-abs(d.y)*155.)*smoothstep(21.49,21.57,time)*(1.-smoothstep(21.58,21.774,time));
 vec3 sig=texture2D(src,u).rgb;
 float amp=dot(sig,vec3(.3,.61,.09))*1.29;
 vec3 rgb=vec3(.018,.029,.036)+vec3(.471,.897,1.)*(amp+.012)*(.9+st)*(1.-cut)*(1.-dot(d,d))+vec3(3.)*streak;
 gl_FragColor=vec4(rgb,1.);}`})
let screen=plane(monitor,shaderTV,0,1.345,.927,2.027,1.46)
let rec=texture(512,128,g=>{g.fillStyle='#fa1606';g.beginPath();g.arc(57,67,26,0,7);g.fill();text(g,261,67,'REC','bold 96px Arial','white')})
rec.alphaTest=.51;rec.emissiveMap=rec.map;rec.emissive.set(0xffffff)
let badge=plane(monitor,rec,-.718,1.954,.932,.399,.1)
let tc=texture(1024,128,g=>text(g,512,63,'NOV   2000','bold 103px Courier New','white'));tc.alphaTest=.59;tc.emissiveMap=tc.map;tc.emissive.set(0xaaaaaa)
let stamp=plane(monitor,tc,.654,.732,.931,.631,.082)
function live(){
 let f=1-E(21.49,21.58);shaderTV.uniforms.time.value=t;badge.visible=f>.25&&sin(11*t)>.06;stamp.visible=f>.33;led.color.setRGB(f*4,.027,.005)
 monitor.visible=false;eye.position.set(-1.92,1.62,.784);eye.lookAt(0,1.52,0);render.setRenderTarget(tv);render.render(s,eye);render.setRenderTarget(null);monitor.visible=true
}
let dust=new D.BufferGeometry(),pts=[]
for(let i=0;i<780;i++)pts.push(12*rnd()-6,6*rnd()-.5,8*rnd()-6)
dust.setAttribute('position',new D.Float32BufferAttribute(pts,3))
let motes=new D.Points(dust,new D.PointsMaterial({size:.016,color:0xffe6bc,map:haze,transparent:true,depthWrite:false,opacity:.394,blending:D.AdditiveBlending}));s.add(motes)

await document.fonts.load('900 60px M')
let lines=[[0,"A physicist"],[.76,"waited"],[1.07,"52 years",1],[2.10,"to see"],[2.403,"this drop"],[2.82,"fall."],[3.402,"He never",1],[4.08,"did."],[4.77,"It’s called"],[5.29,"pitch.",1],[5.83,"It flows"],[6.27,"so slowly,"],[7.1,"one drip"],[7.61,"can take"],[8,"a decade.",1],[8.79,"In 1979,",1],[10.32,"he checked"],[10.856,"on Saturday."],[11.655,"Still there."],[12.61,"Monday morning?"],[13.788,"Gone.",1],[14.68,"Nine years",1],[15.22,"later,"],[15.882,"he stepped out"],[16.606,"for a cup"],[16.936,"of tea.",1],[17.75,"It fell"],[18.22,"again.",1],[19.08,"So they aimed"],[19.61,"a camera"],[20.07,"at it."],[20.921,"The power"],[21.496,"went out.",1],[22.25,"In 2014,",1],[23.184,"the next drop"],[24.06,"finally"],[24.58,"touched down."],[25.62,"He’d died"],[26.8,"just"],[27.28,"eight months",1],[28.06,"earlier."],[28.75,""]]
function titles(){
 let [a,v,y]=lines.findLast(x=>t>=x[0])
 c.save();c.scale(W/720,W/720);let u=cl((t-a)*13),k=.954+.046*sm(u)+.039*sin(u*PI)
 c.translate(360,t<3.22?980:t>=8.7&&t<10.56||t>=12.09&&t<13.43||t>=14.48&&t<15.59?1023:t>=25.61?178:t>17.845&&t<18.892?996:922);c.scale(k,k)
 c.font='900 60px M';c.lineJoin='round';c.textAlign='center';c.textBaseline='middle';c.strokeStyle='#160f0c';c.lineWidth=9;c.shadowBlur=W*.015;c.shadowOffsetY=4;c.shadowColor='#100905fa'
 c.strokeText(v,0,0,620);c.shadowColor='transparent';c.fillStyle=y?'#ffd34d':'#fffdfa';c.fillText(v,0,0,620)
 c.restore()
}

const pkg=await loadHumanPackage('human',{fetch:u=>fetch(asset(u)).then(r=>r.arrayBuffer())})
const dr=new HumanAvatar(pkg)
await dr.setConfig({gender:1,caucasian:.86,asian:.14,african:0,age:.54,muscle:.4,weight:.52,skin:'middleage_caucasian_male',hair:'short04',eyes:'brownlight',clothes:['male_elegantsuit01','shoes03']})
let guy=dr.group;s.add(guy)
const pos=o=>o.getWorldPosition(V())
const S=6.36,bn={},rest={},bind={},loc={},qworld=b=>b.getWorldQuaternion(new D.Quaternion()),Q=(x=0,y=0,z=0)=>new D.Quaternion().setFromEuler(new D.Euler(x,y,z,'YXZ'))
for(let b of dr.bones){
 let k=b.name.split(':')[1];bn[k]=b;rest[k]=pos(b);bind[k]=qworld(b);loc[k]=b.quaternion.clone()
}
const hairs=[]
guy.traverse(o=>{
 if(!o.isMesh)return
 o.frustumCulled=false;o.castShadow=!o.name.includes('tips')&&!o.name.includes('eyelash');o.receiveShadow=true
 let m=o.material
 if(o.name.startsWith('hair'))hairs.push(m)
 if(o.name.startsWith('eyes'))m.roughness=.24
 if(o.name=='body'){m.roughness=.6;m.color.set(0xffefe5)}
 if(o.name.includes('elegantsuit')){
 let tex=m.map.image
 let cloth=canvas(tex.width,tex.height,g=>{
 g.drawImage(tex,0,0)
 let d=g.getImageData(0,0,tex.width,tex.height)
 for(let j=0;j<d.data.length;j+=4){
 let x=(j/4%tex.width)/tex.width,y=Math.floor(j/4/tex.width)/tex.height
 let k=d.data[j]
 if(y>.47&&x<.654)continue
 let f=cl((k-7)/33)**1.8
 let tie=x>.35&&x<.423&&y<.19&&d.data[j+2]>k+7
 let a=tie?k*1.05:k<8?87+k*2:103+108*f+12*(rnd()-.5)
 d.data[j]=a;d.data[j+1]=a*(tie?.51:.985);d.data[j+2]=a*(tie?.33:.95)
 }
 g.putImageData(d,0,0)})
 cloth.flipY=m.map.flipY;cloth.anisotropy=8;m.map=cloth;m.roughness=.88
 }
})
let dermis=guy.getObjectByName('body').material
let young=dermis.map, old=await new D.TextureLoader().loadAsync('human/skins/old_caucasian_male_2k.webp')
old.flipY=young.flipY;old.colorSpace=young.colorSpace
dermis.bumpScale=.00106
let gaze={value:new D.Vector2()}
guy.getObjectByName('eyes-high-poly').material.onBeforeCompile=p=>{
 p.uniforms.gaze=gaze;p.vertexShader="uniform vec2 gaze;\n"+p.vertexShader.replace("#include <begin_vertex>",`
 #include <begin_vertex>
 vec3 pivot=vec3(sign(position.x)*.0293,1.6056,.129);
 vec3 vEye=transformed-pivot;
 float a=gaze.x-sign(pivot.x)*.045,b=gaze.y;
 vEye.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*vEye.xz;
 vEye.yz=mat2(cos(b),sin(b),-sin(b),cos(b))*vEye.yz;
 transformed=pivot+vEye;
 `)
}

let spec=group(bn.Head)
spec.position.copy(V(0,1.601,.155).sub(rest.Head).applyQuaternion(bind.Head.clone().invert()))
spec.quaternion.copy(bind.Head).invert()
let horn=shiny(0x381d10,.24,.24),coating=shiny(0xabb9c8,.08,.51,{transparent:true,opacity:.111,depthWrite:false,envMapIntensity:2.4})
for(let d of [-1,1]){
 let a=group(spec,.033*d,0,-.002);a.rotation.y=d*.109
 let rim=ring(a,horn,0,0,0,.0262,.00185,false);rim.scale.y=.91
 ring(a,brass,0,0,.001,.0248,.00065,false).scale.y=.91
 O(a,coating,0,0,0,.026,.0238,.003).castShadow=false
 B(spec,horn,.061*d,.006,-.006,.012,.006,.006,.001)
 O(spec,brass,.062*d,.006,-.0025,.002,.0008,.0008)
 tube(spec,horn,[[.064*d,.006,-.004],[.07*d,.005,-.034],[.079*d,.003,-.106],[.075*d,-.016,-.128]],.0022)
}
tube(spec,brass,[[-.008,.005,0],[0,.009,.003],[.008,.005,0]],.0015)
const put=(key,q)=>{let b=bn[key];b.quaternion.copy(qworld(b.parent).invert().multiply(q).multiply(bind[key]))}
const delta=(k,j)=>rest[j].clone().sub(rest[k])
const unit=v=>v.clone().normalize()
function axes(a,b){
 let x=unit(a),z=unit(x.clone().cross(b)),y=z.clone().cross(x)
 return new D.Quaternion().setFromRotationMatrix(new D.Matrix4().makeBasis(x,y,z))}
function arms(side,target,pole,fwd,thumb,curl,straight=0){
 let A=side+'Arm',B=side+'ForeArm',C=side+'Hand',v=pos(bn[A]),r=target.clone().sub(v),dir=unit(r)
 let l=delta(A,B).length()*S,h=delta(B,C).length()*S,d=Math.min(r.length(),l+h-.006),along=(l*l-h*h+d*d)/(2*d)
 let tang=pole.clone().addScaledVector(dir,-dir.dot(pole)).normalize()
 let e=dir.clone().multiplyScalar(along).addScaledVector(tang,Math.sqrt(max(0,l*l-along*along)))
 let start=axes(delta(C,C+'Middle1'),delta(C+'Pinky1',C+'Index1')),end=axes(fwd,thumb),q=end.clone().multiply(start.invert())
 let elbow=unit(dir.clone().multiplyScalar(d).sub(e))
 let align=(a,b)=>new D.Quaternion().setFromUnitVectors(unit(a),unit(b))
 let q1=align(delta(A,B),e),q2=align(delta(B,C),elbow)
 let follow=align(delta(B,C).applyQuaternion(q),elbow).multiply(q)
 put(A,q1);put(B,q2.slerp(follow,.57));put(C,q)
 let ax=V(0,1,0).applyQuaternion(end)
 let dirSign=side=='Left'?-1:1
 for(let [i,name] of ['Index','Middle','Ring','Pinky'].entries()){
 let w=curl*(i==0?1-straight:1+i*.08)
 for(let j=1;j<4;j++)put(C+name+j,new D.Quaternion().setFromAxisAngle(ax,dirSign*w*[0,.63,1.53,2.14][j]).multiply(q))
 }
 let tq=new D.Quaternion().setFromAxisAngle(unit(fwd),-dirSign*curl*.37).multiply(q)
 put(C+'Thumb1',tq)
}
let softbox=new D.PointLight(0xffe1c0,8,10,2);s.add(softbox)
let bounce=new D.PointLight(0xb4dbff,6,9,2);s.add(bounce)
let sip=group(s)
for(let j of [2,3,5,6,7,8])sip.add(mug.children[j].clone())
let teaSurface=C(sip,tea,0,.568,0,.466,.015)
const brn=new D.Color(0x321d14),ash=new D.Color(0xe4e0d6)
guy.scale.setScalar(S)
function act(){
 let depart=t>=9.89&&t<12.098,drink=t>=16.35&&t<17.847,inspect=t>=18.89&&t<20.168,react=t>=14.48&&t<15.59
 let wait=t>=2.104&&t<4.71,aging=t>=7.44&&t<8.7
 tiny.rotation.y=inspect?-.59+.637*E(19.01,19.53)-.047*E(19.53,19.74):0;chair.visible=true;let on=wait||aging||depart||drink||inspect||react
 guy.visible=softbox.visible=bounce.visible=on; sip.visible=drink;frames.visible=t>=22.23;glasses.visible=!drink&&!inspect&&t<15.59||t>=22.23
 if(!on)return
 let tired=E(2.69,3.96),grey=wait?0:aging?.03+.25*E(7.44,8.7):depart?.21:inspect?.99:.6
 hairs.forEach(m=>m.color.copy(brn).lerp(ash,grey**1.39))
 dermis.map=dermis.bumpMap=react||drink||inspect?old:young;dermis.color.set(inspect||react||drink?0xfff3e9:0xffe3d6);
 let nod=sin(t*4.44),br=sin(t*3.16)
 let lift=E(10.57,11.28),turn=E(10.9,11.66),walk=E(11.267,12.29),step=sin(12*t),go=E(11.06,11.53)
 let tilt=E(16.358,17.114)-E(17.398,18.045),away=E(17.21,17.96)
 let shock=E(14.6,14.94),settle=E(14.94,15.56),focus=E(18.97,19.64)
 let X=.35,Y=-1.605,Z=-4.06,lean=.37,side=.14,yaw=0,pitch=.22,look=-.22,roll=.045
 if(drink)chair.visible=false;else chair.visible=true
 if(wait){
 side=.036+.149*tired;lean=.441-.195*tired;pitch=.112-.008*tired+.086*E(3.67,4.56);look=-.182-.107*tired+.079*E(3.7,4.34);roll=-.253*tired
 }else if(aging){side=.207-.174*E(7.59,8.41);lean=.235+.22*E(7.75,8.6);pitch=.12+.115*sin(4.9*(t-7.44));roll=-.23+.29*E(7.66,8.59)
 }else if(depart){
 let peer=E(9.87,10.57),returning=E(11,11.38)-E(11.38,11.81)
 X=.27+5.94*walk;Y+=1.63*lift+.087*go*step;Z-=1.021*lift
 lean=.37+.2*peer-.502*lift;side=.065+.064*peer-.14*lift
 yaw=1.738*turn+.083*step*go;pitch=.127+.026*peer+.199*lift-.244*turn;look=-.281-.18*peer+2.51*E(11.04,11.9)-.341*returning;roll=-.12*sin(5*(t-9.89))*(1-lift)
 chair.position.z=-4.97-1.53*lift
 }else if(react){
 X=.37;side=.12;lean=.48-.39*shock+.082*settle;pitch=.324-.067*shock+.082*settle;roll=-.05-.118*settle;look=-.267+.067*shock
 }else if(drink){
 X=.31+.24*away;Y=-.26+.08*br;Z=-5.12;lean=.065;side=.014;yaw=.66+.784*away;pitch=.194-.42*tilt;look=.866+.432*away;roll=.03-.06*tilt
 }else if(inspect){
 X=-1.03;Y=-.51;Z=-3.96;lean=.341+.155*focus;side=-.135;yaw=-.23;look=-.414+.247*focus;pitch=.24-.099*focus;roll=.151+.176*focus
 }
 lean+=br*.012;pitch+=.017*nod;look+=.015*br;Y+=.018*br
 guy.position.set(X,Y-rest.Hips.y*S,Z)
 guy.rotation.y=yaw
 for(let k of Object.keys(bn))bn[k].quaternion.copy(loc[k])
 let body=Q(lean,yaw,-side)
 put('Spine',Q(.46*lean,yaw,-.38*side));put('Spine1',Q(.84*lean,yaw,-.76*side));put('Spine2',body)
 let hq=Q(pitch,look,roll)
 put('Neck',body.clone().slerp(hq,.52));put('Head',hq)
 let head=pos(bn.Head),at=(x,y,z)=>V(x,y,z).applyQuaternion(hq).add(head),eyes=at(0,.573,.779)
 let gt=inspect?V(-2.26,2.7,.11):drink?V(1.3,.74,-1.5):V(0,react?.379:1.44,0)
 let dir=unit(gt.sub(eyes)).applyQuaternion(hq.clone().invert())
 let att=drink?.16:depart?1-E(11.18,11.57):1
 gaze.value.set(mx(-.207,.22,cl(.5+dir.x*1.96))*att+.035*sin(t*4.1),mx(-.105,.236,cl(.31-dir.y*2.61))*att+.018*nod)
 let sleepy=wait?tired:aging?1-E(7.68,8.39):0,surprise=react?shock-.59*settle:0
 let blink=0
 for(let a of [2.63,3.7,4.39,7.56,8.12,10.49,11.14,15.22,16.95,17.55,19.17,19.98])blink=max(blink,E(a-.062,a)-E(a,a+.119))
 let expr=(name,w)=>dr.setExpression(name,cl(w))
 for(let d of ['Left','Right']){
 expr('eyeBlink'+d,blink+.156*sleepy+.195*tilt*drink);expr('eyeWide'+d,.078+.65*surprise);expr('eyeSquint'+d,.23+.38*(inspect||depart?1:0))
 expr('browDown'+d,(depart||inspect?.68:.12)+.28*sleepy)
 expr('browInnerUp'+d,.48*sleepy+.7*surprise)
 expr('browOuterUp'+d,.9*surprise+.21*(d=='Left'?1:0))
 }
 expr('jawOpen',.008+.162*surprise+.012*sleepy);expr('mouthFrown',.37*sleepy+.32*inspect);expr('mouthPucker',drink?.64*tilt:0)
 let chin=at(.437,-.346,.208)
 let palm=V(1.01,.193,-1.94),right=V(-.84,.216,-2.05)
 let leftPole=V(.47,-1,.08),rightPole=V(-.52,-1,.16),lf=V(-.55,.035,1),lt=V(-1,0,-.55),rf=V(.74,.003,1),rt=V(1,.045,-.74),lc=.14,rc=.122
 if(wait||aging){
 let k=wait?E(2.279,3.18):1-E(7.771,8.49)
 palm.lerp(chin,k);palm.z+=.42*sin(PI*k);palm.x+=.42*sin(PI*k)
 lf.lerp(V(-.046,1,.35),k);lt.lerp(V(-.27,.12,-1),k);lc+=.476*k
 }else if(depart||drink){
 let k=drink?1:E(10.933,11.56)
 let rel=(a,b,c)=>V(a,b,c).applyQuaternion(Q(0,yaw)).add(V(X,Y,Z))
 palm.lerp(rel(1.405,-.245,.263+.79*step),k);right.lerp(rel(-1.464,-.245,.213-.79*step),k)
 if(depart){
 let lim=E(10.94,11.206)*(1-E(11.34,11.68))
 right.y+=.43*lim;palm.y+=.293*lim
 right.z-=.55*lim;palm.z-=.21*lim
 }
 lf.lerp(V(.29,-1,-.18),k);lt.lerp(V(.8,.14,-.48),k)
 rf.lerp(V(.14,-1,.25),k);rt.lerp(V(.8,.14,-.48),k)
 if(drink){
 let cupQ=hq.clone().multiply(Q(-.231*tilt,0,0))
 sip.quaternion.copy(cupQ);sip.scale.setScalar(.811)
 sip.position.copy(at(.036,-1.12+1.243*tilt,1.65-.302*tilt)).sub(V(0,.617,0).applyQuaternion(cupQ))
 palm=V(1.083,.183,-.283).applyQuaternion(cupQ).add(sip.position)
 lf=V(-.39,.256,.95).applyQuaternion(cupQ);lt=V(-.25,1,-.15).applyQuaternion(cupQ);lc=.953
 }
 }else if(inspect){
 let release=E(19.52,19.96)
 right=V(-2.71+.081*focus,3.057+.128*(1-focus)+.21*sin(PI*release),-.853-.88*release);rf=V(.5,-.103,.93);rt=V(.84,-.31,-.39);rc=.57-.33*release
 rightPole=V(-1,-.36,.66)
 }
 arms('Left',palm,leftPole,lf,lt,lc,drink?.19:.59);arms('Right',right,rightPole,rf,rt,rc,.45)
 softbox.position.copy(eyes).add(V(-2.02,1.79,2.76));softbox.intensity=inspect?5:8
 amb.intensity*=.7;s.environmentIntensity*=.76;key.position.z=-.41
 if(wait||aging)key.position.x=-3.2
 if(aging){let flash=sin((t-7.44)*PI/1.26)**2;key.position.x+=flash*6.76;daylight.color.multiplyScalar(1-.81*flash);key.intensity*=1-.59*flash}
 bounce.position.copy(head).add(V(2.4,1.4,-.95));bounce.intensity=7
 return {eyes,head,wait,aging,depart,drink,inspect,react}
}

function actorCam({eyes:e,head:h,wait,aging,depart,drink,inspect,react}){
 let x=e.x,y=e.y,z=e.z
 if(aging){
 let k=F(7.44,8.7)
 aim([-.68-.756*k,1.49+.79*k,1.53+.48*k],[x,y-.344,z],39,.019,-.025+.041*k,[x,y,z])
 }else if(wait){
 let u=wait?F(2.104,4.71):F(7.44,8.7)
 let k=wait?E(2.29,3.32):1
 aim([1.49+1.52*k+.12*u,1.67+.59*k,3.54-.94*k-.56*u],[.087+(x-.12)*k,1.44+(y-1.97)*k,-2.39*k],32+4*k,.022,0,[x*k,1.38+(y-1.38)*k,z*k])
 }else if(depart){
 let k=E(10.46,11.98),back=E(11.55,12.025)
 aim([3.87-1.62*k,2.09+.19*k,2.77+2.99*k],[mx(min(1.55,x*.81),.208,k*k),mx(y*.7,1.69,k),mx(z*.78,-1.137,k)],40+1.25*k,.015,-.018,[x*(1-back),mx(y,1.512,back),z*(1-back)])
 }else if(react){
 let k=F(14.48,15.59)
 aim([-.97+.43*k,1.29+.43*k,1.11+.61*k],[x,y-.31,z],32,.023,0,[x,y,z])
 }else if(drink){
 let k=F(16.35,17.847);lightStand.visible=false
 aim([2.92+.27*k,3.75+.31*k,.85-.94*k],[x+.18,y-.563,z],39,.011,0,[x,y,z])
 }else{
 let k=F(18.89,20.168)
 aim([-.64-.48*k,2.78+.22*k,4.74-1.28*k],[-1.963,2.63,-1.1],37,.018,0,[x,y,z].map((v,i)=>mx(v,[-2.2,2.65,0][i],E(19.23,19.95))))
 }
}
const rt=new D.WebGLRenderTarget(W,H,{type:D.HalfFloatType,samples:4,depthTexture:new D.DepthTexture(W,H,D.UnsignedIntType)})
const post=new D.Scene(),orth=new D.OrthographicCamera(-1,1,1,-1,0,2)
let uniforms={frame:{value:rt.texture},depth:{value:rt.depthTexture},focal:{value:1},rad:{value:.023},clockT:{value:0},gain:{value:1}}
let lensFx=new D.ShaderMaterial({uniforms,vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
 varying vec2 v;
 uniform sampler2D frame,depth;uniform float focal,rad,clockT,gain;
 float coc(vec2 uv){
 float q=texture2D(depth,uv).x;
 float dist=.025*360./(360.-q*(360.-.025));
 return clamp((1.-focal/dist)*rad,-.018,.018);}
 float hash(vec2 a){return fract(52.982*fract(dot(a,vec2(.06711056,.00583715))));}
 vec3 film(vec3 a){a*=gain;return clamp((a*(2.51*a+.03))/(a*(2.43*a+.59)+.14),0.,1.);}
 void main(){
 float blur=coc(v);float size=min(.018,abs(blur));vec3 base=texture2D(frame,v).rgb;
 vec3 col=min(base,vec3(4.));float tot=1.;
 float a=hash(gl_FragCoord.xy)*6.283;
 vec2 dir=vec2(cos(a),sin(a));mat2 rot=mat2(-.737369,.67549,-.67549,-.737369);
 if(size>.00027){
 for(int i=0;i<98;i++){
 dir=rot*dir;float q=sqrt((float(i)+.65)/98.);vec2 uv=v+vec2(1.77778,1.)*dir*q*size;
 float f=coc(uv);float w=blur>0.?smoothstep(.00001,.00057,f):1.;
 vec3 tex=min(texture2D(frame,uv).rgb,vec3(3.1));
 col+=tex*w;tot+=w;
 }}
 col/=tot;
 vec2 p=v-.5;
 col*=1.-.81*dot(p,p);
 vec3 rgb=pow(film(col),vec3(.4545));
 rgb=rgb*vec3(1.026,1.,.986)+vec3(.004,.009,.017);
 rgb+=.018*(hash(gl_FragCoord.yx+fract(clockT)*57.)-.5);
 gl_FragColor=vec4(rgb,1.);}
 `})
plane(post,lensFx,0,0,-1,2,2)
const E=(a,b)=>sm((t-a)/(b-a)),F=(a,b)=>cl((t-a)/(b-a))
function aim(from,to,deg=31,aperture=.018,roll=0,focus=to){
 cam.position.set(...from);cam.lookAt(...to);cam.fov=deg;cam.rotateZ(roll);cam.updateProjectionMatrix();cam.updateMatrixWorld()
 uniforms.focal.value=cam.position.distanceTo(V(...focus));uniforms.rad.value=aperture
}
function shot(){
 let late=t>=22.23,fall=t<14.48?E(13.513,13.847):t<18.89?E(18.013,18.31):0
 pend.rotation.z=.329*sin(t*6.13);graduate.visible=!late;let stage=t<8.7?0:t<14.48?1:t<18.89?2:t<22.23?3:4
 let dusk=stage==1?E(11.34,12.01)*(1-E(12.04,12.77)):stage===3?.67+.33*E(21.49,21.66):late?.225:.037
 let sun=.94-.93*dusk
 key.intensity=3.48*sun;amb.intensity=.49-.33*dusk;lamp.intensity=(2.43+2*dusk)*(1-E(21.49,21.59)+E(22.23,22.48));cool.intensity=2.03-.99*dusk
 key.position.x=-5+2.55*sin(.54*t);key.position.z=-2.51+.41*sin(2*t)
 daylight.color.setRGB(2.77*sun,3.43*sun,4.61*sun+.056)
 s.environmentIntensity=.59*sun+.055
 uniforms.gain.value=.86*(1-.91*E(21.55,21.83)*(1-E(22.12,22.52)))
 uniforms.clockT.value=t;lightStand.visible=stage!==3;
 motes.position.set(.332*sin(t*.7),.18*sin(t),.075*t)
 chair.rotation.y=-.06+.16*sin(t*.25)+E(11.5,12.67)*.32
 chair.position.z=-4.77-.654*E(11.18,12.53)
 hands.forEach((o,i)=>o.rotation.z=-(.34+i*2.13+t*[.117,1.4,4.52][i]+[2.28,27.36,39.82][i]*E(1,2.21)+(i+1)*4.71*E(11.85,13.05)))
 dcal.visible=stage===1||stage===2||late
 dateBase.material=calFaces[stage===1?2:stage===2?3:5]
 for(let [i,a] of leaves.entries()){
 let k=E(12.425-.318*i,12.776-.318*i);a.rotation.x=-2.978*k;a.visible=stage===1&&k<.98}
 mug.visible=stage===2;monitor.visible=stage===3
 glasses.visible=stage!==2;plaque.visible=late
 if(mug.visible)pour()
 let grow=E(5.52,8.619),stretch=E(23.08,24.95)
 let length=stage===0?(t<4.71?.47+.135*E(0,3.21):.078+.579*grow):late?.629+.371*stretch:.588+.096*E(9.93,12)
 let fill=late?1.088:stage==3?.82:stage==2?.564+.17*E(18.26,18.64):.332+.155*E(13.81,14.19)
 let offset=fall*fall*(stage===2?1.161:1.411)
 let cond=fall*fall
 let squish=.58*sm((fall-.85)/.15)
 viscous(length,stage==0&&t>=4.71?.311+.699*grow:1-.126*stretch,1-.987*sm(fall*5),offset,squish,fill)
 let acting=act();if(stage===3)live();if(acting)actorCam(acting);else if(t>1.07&&t<2.104){
 let u=F(1.07,2.104)
 aim([.36+u*1.31,4.973-u*.652,-4.71+1.08*u],[1.21,4.439,-10.22],33,.014,.091-.159*u)
 }else if(t<3.22){
 let u=E(-.34,3.85),a=.71-1.54*u,d=1.95+.93*u
 aim([d*sin(a),1.658+.446*u,d*cos(a)],[0,1.396-.048*u,0],27,.039,.048-.094*u,[0,1.52,.114])
 }else if(t<4.71){
 let u=F(3.22,4.71)
 aim([-.87+.91*u,1.98+.147*u,7.67+1.75*u],[.24,1.65,0],33,.016,-.019)
 }else if(t<6.47){
 let u=E(4.52,6.67)
 aim([1.13-u*2.23,4.606-2.11*u,3.24],[0,3.15-.685*u,0],39,.022,.036)
 }else if(t<8.7){
 let u=F(6.47,8.7)
 aim([-.976+u*1.4,1.609,2.542-.661*u],[0,1.55-.224*u,0],31,.026,0,[0,1.481,.12])
 }else if(t<10.56||t>=12.098&&t<13.43){
 let u=t<12?E(8.49,10.77):E(11.97,13.65)
 aim([-1.567+.621*u,1.338-.302*u,4.09+.19*u],[-1.578,.784,.46],36,.028,0,[-1.63,.653,.43])
 }else if(t<12.47){
 let u=F(10.56,12.47)
 aim([-1.67+.716*u,1.382+.33*u,3.28],[0,1.284,0],34,.031,.033-.063*u,[0,1.45,.098])
 }else if(t<14.48){
 let u=E(13.45,14.03)
 aim([.584-.57*u,1.541+.73*u,2.92-.723*u],[0,1.226-.728*u,0],36,.021)
 }else if(t<15.59){
 let u=F(14.48,15.59)
 aim([-1.81+.86*u,1.45,4.64],[-1.633+.22*u,.84,.4],37,.022)
 }else if(t<17.847){
 let u=E(15.54,17.893)
 aim([2.685-2.21*u,3.142-1.705*u,2.824+.723*u],[1.773,.613,.647],37,.029,-.034,[1.76,.62,.61])
 }else if(t<18.89){
 let u=E(17.935,18.613)
 aim([1.18-.387*u,1.46+.577*u,3.19],[0,1.294-.633*u,0],32,.023,.039)
 }else if(t<20.168){
 let u=E(18.79,20.29)
 aim([-.21-1.34*u,2.644+.426*u,3.362-1.23*u],[-2.4,2.575,-.11],31,.025,-.051+.049*u,[-2.16,2.65,.13])
 }else if(t<22.23){
 let u=F(20.168,22.23)
 aim([-.324-1.595*u,2.12-.569*u,6.043-.679*u],[-2.139,1.389,.291],42,.018)
 }else if(t<25.613){
 let u=E(22.15,25.38)
 aim([-1.28+1.91*u,1.856-.883*u,3.06-1.526*u],[0,1.219-.223*u,0],32,.027,.035-.042*u,[0,1.139,.068])
 }else{
 let u=E(25.4,29.93)
 aim([2.196-1.29*u,1.389+1.393*u,7.046+5.622*u],[1.739-.82*u,.531+1.103*u,1.647-1.43*u],37,.021-.008*u,0,[1.776-.31*u,.417+.64*u,2.06-.345*u])
 }
 render.setRenderTarget(rt);render.render(s,cam);render.setRenderTarget(null);render.render(post,orth)
 c.drawImage(render.domElement,0,0)
}

let blend=canvas(W,H,()=>{}).image,ctx=blend.getContext('2d')
let quality=+new URLSearchParams(location.search).get('multi')||1
let cuts=[0,1.07,2.104,4.71,6.47,7.44,8.7,9.89,12.098,13.43,14.48,15.59,16.35,17.847,18.89,20.168,22.23,25.613,30]
window.draw=(time,capture=true)=>{
 let i=cuts.findIndex(a=>time<a)
 let n=quality==1?1:i==2?8:(time>=12.08&&time<=12.8||time>13.5&&time<13.88||time>18&&time<18.34)?5:quality
 for(let j=0;j<n;j++){
 t=max(cuts[i-1],min(cuts[i]-.00001,time+(.5-(j+.5)/n)*.011))
 shot()
 if(n>1){ctx.globalAlpha=1/(1+j);ctx.drawImage(out,0,0)}
 }
 if(n>1)c.drawImage(blend,0,0)
 t=time;titles()
 if(t>29.075){c.fillStyle='rgba(9,6,4,'+E(29.075,29.766)+')';c.fillRect(0,0,W,H)}
 if(!capture)return;return out.toDataURL('image/jpeg',.964).split(',')[1]
}
document.body.appendChild(out);window.ready=true
