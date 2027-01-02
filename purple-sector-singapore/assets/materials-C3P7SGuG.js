var $e=r=>{throw TypeError(r)};var gt=(r,t,c)=>t.has(r)||$e("Cannot "+c);var Qe=(r,t,c)=>t.has(r)?$e("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(r):t.set(r,c);var Pe=(r,t,c)=>(gt(r,t,"access private method"),c);import{V as Ze,n as Oe,f as xt,D as ze,g as De,i as yt,v as Ge,bf as je,aF as et,Y as ge,N as Ee,af as wt,j as bt,aH as tt,aI as qe,a0 as be,bh as At,bi as kt,aG as Mt,aQ as zt,bB as St,aS as Tt,K as Pt,am as Nt,M as Ct,aK as at,aN as xe,aP as Be,bj as Ot,bm as Et,bs as He,aW as Rt,aL as _t,aM as Ft,aO as It,bC as Lt,u as Dt,bD as Kt}from"./city-CRDJI8cc.js";import{solid as Ut,G as ae,cloudAt as Gt}from"./light-DAm-2vFs.js";import{SKY_GLSL as jt}from"./sky-AWk0nDVG.js";import{grass as qt}from"./grass-DMefLA0o.js";import{S as Je}from"./styles-DKZUbw12.js";import{t as Ht}from"./skin2-BxqzEHBY.js";import"./facades-DwcD85_y.js";const Se={32:["SLOW",2.2,3],33:["BUS/LANE",2,5],34:["LOOK/LEFT",1.5,1.5],35:["LOOK/RIGHT",1.5,1.5],36:["SCHOOL/ZONE",2.6,5],37:["40",1.6,3.6],39:["AHEAD",2.4,3],40:["HUMP",2.2,3],41:["LOOK/BOTH",1.5,1.5],42:["ERP",1.9,3.2]};["STOP","X-ING","STRIPS","FOOTPRINTS","HUMPS","TAXI","DOWN","PICK","UP","2","1","3","BAY","PIE","40","TPE","CTE","4","KPE","ONLY","MCE","CITY","CAR","TUAS","07:30 -","SLE","BKE","AYE","23:00","A'PORT","RD","S'GOON","KJE","ECP","(SLE)","PICK-UP","PARKING","NO","UPP","50","ROAD","YCK","80","T2","PARK","5","LORRY","AVE 1","T1","CAMERA","CYCLE","MOTOR","CHANGI","IN","UPPER","(AYE)","LOOK","OUT","(ECP)","BEDOK","T4","P'GGOL","60","(PIE)","SENTOSA","PAYOH","CYCLING LANE","VAN","WAY","SIMS","TOA","T3","BT","(MCE)","K'LANG","20:00","70","A'PT","90"].forEach((r,t)=>{const c=Math.max(...r.split(" LANE").map(e=>e.length));Se[48+t]=r==="FOOTPRINTS"?[r,.8,.8]:r==="CAMERA"?[r,1.5,1.9]:/^[4-9]0$/.test(r)?[r,1.6,3.6]:[r.replace(" LANE","/LANE"),Math.min(2.8,.25+.47*c),2.6]});const Ke=11,Bt=10,Yt=11,Xt=12,ot=13,Ae={0:[0,1.1,4.4],1:[1,1.7,4.4],2:[2,1.7,4.4],3:[3,1.7,4.4],4:[4,1.7,4.4],5:[5,2.1,4.4],6:[6,2.1,4.4],7:[7,1.7,4.4],8:[8,1.7,4.4],9:[9,1.7,4.4],38:[ot,1.1,1.9]};Object.entries(Se).forEach(([r,[,t,c]],e)=>{Ae[r]=[14+e,t,c]});const Ne=["asphalt","cracked","slabs","pavers","grass","turf","litter","concrete","earth","gravel"],w=256,R=8,I=128,Q=8;async function ma(r){const{renderer:t,uni:c,look:e}=r,P=e.T,m=e.tier==="high"||e.tier==="ultra",h=e.tier==="low",v=Math.min(m?8:h?2:4,t.capabilities.getMaxAnisotropy());Object.assign(c,{gC:{value:null},gN:{value:null},noise:{value:oa()},land:{value:null},road:{value:null},roadAt:{value:new Ze(0,0,1/256,0)},atlas:{value:ra(v,m?256:184)},pixel:{value:.001}}),c.skyTint||(c.skyTint={value:new Oe(1,1,1)});const d=P.tex,M=d*d,S=new Uint8Array(M*4*Ne.length),b=new Uint8Array(M*2*Ne.length),E=document.createElement("canvas"),i=E.getContext("2d",{willReadFrequently:!0}),N="./city/tex/",a=async(p,l)=>{const y=await createImageBitmap(await(await fetch(N+p+".webp")).blob());return E.width=l,E.height=d,i.imageSmoothingQuality="high",i.drawImage(y,0,0,l,d),y.close(),i.getImageData(0,0,l,d).data};S.fill(137),b.fill(128),await Promise.all(Ne.map(async(p,l)=>{try{const y=await a(p,d);for(let x=0,f=l*M*4;x<M;x++,f+=4)S[f]=y[x*4],S[f+1]=y[x*4+1],S[f+2]=y[x*4+2];const u=await a(p+"_n",d*3);(l<2||l===7)&&Vt(u,d);for(let x=0,f=l*M*2,A=l*M*4+3;x<d;x++)for(let F=0,O=x*d*12;F<d;F++,O+=4,f+=2,A+=4)b[f]=u[O],b[f+1]=u[O+d*4],S[A]=u[O+d*8]}catch(y){console.warn("surface",p,y.message)}}));const n=(p,l,y)=>{const u=new At(p,d,d,Ne.length);return Object.assign(u,{format:l,internalFormat:y,type:kt,wrapS:be,wrapT:be,minFilter:Ee,magFilter:ge,generateMipmaps:!0,anisotropy:v,needsUpdate:!0}),u};c.gC.value=n(S,qe,"SRGB8_ALPHA8"),c.gN.value=n(b,Kt,"RG8");const o=p=>{for(const[l,y]of Object.entries(c))l!=="G"&&!(l in p.uniforms)&&(p.uniforms[l]=y)};r.std=(p={},l=null,y=xt)=>{const{defines:u,...x}=p,f=new y(x);return u&&(f.defines={...f.defines,...u}),f.onBeforeCompile=A=>{o(A),Ut(f,A),l?.(A)},f.customProgramCacheKey=()=>(l?l.toString():"std")+(f.transparent?"clear":"solid"),f};const g=new Jt(r,m?20:h?0:8,m?768:384),s=m?{FINE:1,SHINE:20}:h?{PLAIN:1}:{SHINE:8};Object.assign(c,{shineAt:{value:g.at},shineOf:{value:g.of},shineN:g.n});const k=(p,l,y={})=>r.std({color:16777215,specular:16777215,shininess:10,defines:{...s,CITY_OWN_GLOW:1,...p},...y},l,Rt),z={transparent:!0,depthWrite:!1,blending:Be,blendSrc:It,blendDst:Ft,blendSrcAlpha:_t,blendDstAlpha:xe},T=k({},Ue),C=k({DECK:1},Ue,{side:ze}),D=k({KERB_STONE:1},Ue),j=k({MARK:1},ta,{...z,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4}),G=r.std({color:13617853,side:ze},p=>{p.vertexShader=`varying vec3 vSide;
`+p.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vSide = objectNormal;`),p.fragmentShader=`varying vec3 vSide;
`+p.fragmentShader.replace("#include <aomap_fragment>",`
      // No sky down here: rows of lamps along both walls, pale panels that shine with them, and a ceiling painted dark.
      { vec3 side_ = abs( normalize( vSide ) ); float run = ( side_.x > side_.z ? vAt.z : vAt.x ) / 1.9, px = fwidth( run ), top = step( .7, side_.y );
        float joint = ( 1. - smoothstep( .004, .006 + px, abs( fract( run + .5 ) - .5 ) ) ) * min( 1., .012 / px ), tone = .92 + .08 * fract( sin( floor( run ) * 12.9898 ) * 43758.5453 ) * ( 1. - smoothstep( .2, .8, px ) );
        reflectedLight.directDiffuse = diffuseColor.rgb * mix( vec3( .64, .60, .50 ) * tone * ( 1. - .6 * joint ), vec3( .085, .08, .072 ), top ); reflectedLight.indirectDiffuse = reflectedLight.directSpecular = vec3( 0. ); }`)},De);r.mats={ground:T,kerb:D,mark:j,deck:C,tunnel:G,wear:aa(),faith:Ht(r),building:r.std({color:12169894},null,De),water:r.std({color:4023408},null,De),rail:r.std({color:10133667,roughness:.42,metalness:.75,side:ze}),lampstrip:new yt({color:new Ge(5.5,4.9,3.7)})};const _=(p,l)=>{const y=new tt(l,p,p,qe);return Object.assign(y,{wrapS:be,wrapT:be,minFilter:ge,magFilter:ge,generateMipmaps:!1,needsUpdate:!0}),y},K=_(w*Q,new Uint8Array(4*(w*Q)**2)),re=_(I*Q,new Uint8Array(4*(I*Q)**2)),ee=_(w,new Uint8Array(4*w*w)),te=_(I,new Uint8Array(4*I*I));t.initTexture(K),t.initTexture(re),K.clone=()=>K,c.land.value=re,ae.cityAt.z=0;for(const p of Object.values(je))p.uniforms?.cityGlow&&(p.uniforms.cityGlow.value=K);c.cityGlow={value:K},ae.cityGlow=K;const J=new Map,ie=[],ne=[],U=(p,l)=>Y(l)*Q+Y(p),q=new WeakSet,B=new Dt,Y=p=>(p%Q+Q)%Q,L=w+2*R,V=_(w*Q,new Uint8Array(4*w*Q*w*Q*1.5)),ke=_(w,new Uint8Array(4*w*w)),de=_(I,new Uint8Array(4*I*I));V.image.height=w*Q*1.5,new Uint32Array(V.image.data.buffer).fill(2155872256,0,(w*Q)**2).fill(347387060,(w*Q)**2),t.initTexture(V),V.image.data=null,V.clone=()=>V;for(const p of Object.values(je))p.uniforms?.cityShade&&(p.uniforms.cityShade.value=V);c.cityShade={value:V},ae.cityShade=V;const ce=p=>{J.has(p)&&!ie.includes(p)&&ie.push(p)},Re=(p,l,y)=>{for(let u=-1;u<=1;u++)for(let x=-1;x<=1;x++)y(p+u,l+x,u,x)};function ct(p){const l=J.get(p);if(!l)return;const[y,u]=p.split("_").map(Number),x=ee.image.data,f=l.data;for(let A=0;A<w;A++){const F=((w-1-A+R)*L+R)*4;x.set(f.subarray(F,F+w*4),A*w*4)}Re(y,u,(A,F,O,H)=>{const pe=J.get(A+"_"+F);if(!pe||!O&&!H)return;const Z=pe.data,he=O<0?0:O>0?w-R:0,ve=O<0?R:w,W=H<0?0:H>0?w-R:0,$=H<0?R:w;for(let X=W;X<$;X++)for(let se=he;se<ve;se++){const oe=((w-1-X)*w+se)*4,le=((X-H*w+R)*L+se-O*w+R)*4;Z[le]&&(x[oe]=Math.min(255,Math.sqrt(x[oe]*x[oe]+Z[le]*Z[le])),x[oe+1]=Math.max(x[oe+1],Z[le+1])),x[oe+2]=Math.min(255,x[oe+2]+Z[le+2]*.8)}}),B.set(Y(y-29)*w,Y(29-u)*w),t.copyTextureToTexture(B,ee,K);for(let A=0,F=te.image.data;A<I;A++){const O=L*L*4+(I-1-A)*I*4;F.set(f.subarray(O,O+I*4),A*I*4)}B.set(Y(y-29)*I,Y(29-u)*I),t.copyTextureToTexture(B,te,re),ft(l.data,y,u),ae.cityAt.z=1,ne[U(y,u)]=p}const _e=(L*L+I*I)*4,Ye=_e+L*L*4,Xe=L/2;function ft(p,l,y){const u=ke.image.data,x=de.image.data;for(let f=0;f<w;f++){const A=_e+((w-1-f+R)*L+R)*4;u.set(p.subarray(A,A+w*4),f*w*4)}for(let f=0;f<I;f++){const A=Ye+((I-1-f+R/2)*Xe+R/2)*4;x.set(p.subarray(A,A+I*4),f*I*4)}Re(l,y,(f,A,F,O)=>{const H=(F||O)&&J.get(f+"_"+A)?.data;if(!H)return;const pe=F>0?w-R:0,Z=F<0?R:w,he=O>0?w-R:0,ve=O<0?R:w;for(let W=he;W<ve;W++)for(let $=pe;$<Z;$++){const X=((w-1-W)*w+$)*4,se=_e+((W-O*w+R)*L+$-F*w+R)*4,oe=(F?(F<0?R-$:$-w+R+1)/R:1)*(O?(O<0?R-W:W-w+R+1)/R:1),le=H[se]*oe,Le=u[X];if(H[se+1]>u[X+1]&&(u[X+1]=H[se+1]),le<1||(u[X]=Le+le*(1-Le/255),u[X+2]=Math.max(0,Math.min(255,u[X+2]+(H[se+2]-128)*oe)),u[X+3]=Math.max(0,Math.min(255,u[X+3]+(H[se+3]-128)*oe)),W&1||$&1))continue;const We=((I-1-W/2)*I+$/2)*4,vt=Ye+((W-O*w+R)/2*Xe+($-F*w+R)/2)*4,ut=le/(le+Le);for(let Me=0;Me<4;Me++)x[We+Me]+=(H[vt+Me]-x[We+Me])*ut}}),B.set(Y(l-29)*w,Y(29-y)*w),t.copyTextureToTexture(B,ke,V),B.set(Y(l-29)*I,Y(29-y)*I+w*Q),t.copyTextureToTexture(B,de,V)}const Fe=m?2048:1024,ye=256,Ve=new et(Fe,Fe,{minFilter:Ee,magFilter:ge,generateMipmaps:!0,depthBuffer:!1,anisotropy:v}),me=new wt(-ye/2,ye/2,ye/2,-ye/2,1,4e3),we={x:1e9,z:0,tiles:-1,wait:0};me.up.set(0,0,-1),me.layers.set(10),me.matrixAutoUpdate=!1,c.road.value=Ve.texture;function ht(){const p=r.q.has("fly")||!r.car?r.camera.position:r.car,l=r.stream?.stats.tiles??0,y=r.car&&!r.q.has("fly")?.7:0,u=p.x+y*(r.car?.vx||0),x=p.z+y*(r.car?.vz||0);if(Math.abs(u-we.x)<14&&Math.abs(x-we.z)<14&&(l===we.tiles||--we.wait>0))return;const f=ye/Fe*8,A=Math.round((u-r.anchor.x)/f)*f,F=Math.round((x-r.anchor.z)/f)*f;Object.assign(we,{x:u,z:x,tiles:l,wait:20}),me.position.set(A,3e3,F),me.quaternion.setFromAxisAngle(new Oe(1,0,0),-Math.PI/2),me.updateMatrix(),me.updateMatrixWorld(!0);const{scene:O}=r,H=O.fog,pe=t.getRenderTarget(),Z=t.getClearColor(new Ge).getHex(),he=t.getClearAlpha(),ve=t.toneMapping,W=t.shadowMap.needsUpdate;O.fog=null,t.shadowMap.needsUpdate=!1,t.toneMapping=He,t.setClearColor(0,0),t.setRenderTarget(Ve),t.clear(),t.render(O,me),t.setRenderTarget(pe),t.setClearColor(Z,he),t.toneMapping=ve,t.shadowMap.needsUpdate=W,O.fog=H,c.roadAt.value.set(A,F,1/ye,1)}const fe={x:1e9,z:0,v:1},dt={};function mt(p){const l=r.camera.position,y=l.x+30208,u=30208-l.z;let x=0,f=0,A=0;for(const[Z,he]of[[0,0],[16,0],[-16,0],[0,16],[0,-16]]){const ve=Math.floor((y+Z)/1024),W=Math.floor((u+he)/1024),$=J.get(ve+"_"+W)?.data;if(!$)return;const X=((Math.floor((u+he-W*1024)/4)+R)*L+Math.floor((y+Z-ve*1024)/4)+R)*4;x+=$[X+2]/1275,f+=$[X]/1275,!Z&&!he&&(A=$[X+3]*.75)}const F=l.y<A-2&&r.ground&&r.ground.at(l.x,l.z,1e3,dt).y>l.y+3,O=c.night.value,H=F?2.2/e.exposure:1+.9*(O>.9?.7*Math.max(0,1-f*4):x*(1-O))*Math.max(0,1-(l.y-A)/30)+.28*ae.cityCloud.w*Gt(l.x,l.y,l.z),pe=Math.abs(l.x-fe.x)+Math.abs(l.z-fe.z)>60;ae.cityAt.w=F?1:0,fe.v=pe?H:fe.v+(H-fe.v)*(1-Math.exp(-p/(H<fe.v?.5:1.1))),fe.x=l.x,fe.z=l.z,e.eyes=fe.v}const pt=m?qt(r):null;let Ie=0,Te=!0;r.on("anchor",()=>{we.x=1e9});for(const p of["place","ready","time"])r.on(p,()=>{Ie=0,Te=!0});return r.on("draw",p=>{for(const l of r.root.children)if(l.visible&&!q.has(l)&&l.name.startsWith("landmark"))q.add(l),g.add(l);else if(l.visible&&!q.has(l)&&l.name.startsWith("tile ")){q.add(l),g.add(l);const y=l.name.slice(5),[u,x]=y.split("_").map(Number);for(const f of l.children){f.name==="mark"&&(f.renderOrder=-5),f.name==="wear"&&(f.layers.set(10),f.receiveShadow=!1);const A=f.name==="ground"&&f.geometry.attributes.glow;A&&(f.geometry.deleteAttribute("glow"),J.has(y)||(J.set(y,{data:A.array}),Re(u,x,(F,O)=>ce(F+"_"+O))))}}if(J.size>90)for(const l of J.keys())r.stream.tiles.has(l)||J.delete(l);if(--Ie<0){Ie=10;const l=r.camera.position,y=Math.floor((l.x+30208)/1024),u=Math.floor((30208-l.z)/1024);for(let x=0;x<4;x++)for(let f=-x;f<=x;f++)for(let A=-x;A<=x;A++)Math.max(Math.abs(f),Math.abs(A))===x&&ne[U(y+f,u+A)]!==y+f+"_"+(u+A)&&ce(y+f+"_"+(u+A))}if(ie.length){const l=r.camera.position,y=u=>{const[x,f]=u.split("_").map(Number);return Math.max(Math.abs(x+.5-(l.x+30208)/1024),Math.abs(f+.5-(30208-l.z)/1024))};ie.sort((u,x)=>y(u)-y(x));for(let u=0;ie.length&&(u<2||Te&&y(ie[0])<1.6);u++)ct(ie.shift())}g.draw(Te),Te=!1,c.pixel.value=2*Math.tan(r.camera.getEffectiveFOV()*Math.PI/360)/innerHeight,r.stream&&(ht(),pt?.(),mt(p))}),{}}function Vt(r,t){const e=t/16,P=new Float32Array(16*16);for(const m of[0,t*4]){P.fill(0);for(let h=0;h<t;h++)for(let v=0,d=h*t*12+m;v<t;v++,d+=4)P[(h/e|0)*16+(v/e|0)]+=r[d];for(let h=0;h<16*16;h++)P[h]/=e*e;for(let h=0;h<t;h++){const v=(h+.5)/e-.5,d=Math.floor(v),M=v-d,S=(d+16)%16*16,b=(d+1)%16*16;for(let E=0,i=h*t*12+m;E<t;E++,i+=4){const N=(E+.5)/e-.5,a=Math.floor(N),n=N-a,o=(a+16)%16,g=(a+1)%16;r[i]+=127.5-(P[S+o]*(1-n)+P[S+g]*n)*(1-M)-(P[b+o]*(1-n)+P[b+g]*n)*M}}}}const Wt={shopTown:4,shopLux:3.5,shopOld:3.8,shopHdb:3.2,store:4,entry:2.5,gates:2.2,hawker:3,berth:1.8,quay:3.5,mallGlass:1.9,lobby:.9,coloArch:1.2,deck:.8,hoarding:.5,advert:6},rt=([r,t,c])=>[r,t/.84,c/.63],$t=Object.keys(Je).map(r=>{const t=Je[r],c=Wt[r]??(r.startsWith("five")?2.4:t.shops?3.4*t.lamp:0),e=Math.min(1,t.warm+.15);return c?{g:c,k:r,c:rt([1,.97-.25*e,1-.58*e])}:null}),Qt=[[1,.5,.38],[.45,.68,1],[1,.48,.75],[.5,1,.82],[1,.8,.45],[.68,.6,1]].map(rt),Ce=210;var ue,nt,st,lt;class Jt{constructor(t,c,e){Qe(this,ue);if(Object.assign(this,{city:t,all:[],stale:!0,x:1e9,z:0,wait:0,lights:c,n:{value:0},at:Array.from({length:c||1},()=>new Ze),of:Array.from({length:c||1},()=>new Oe),MAX:4e3}),!t.renderer.extensions.get("EXT_color_buffer_float")&&!t.renderer.extensions.get("EXT_color_buffer_half_float"))return;this.map=new et(e,e,{type:Mt,minFilter:ge,magFilter:ge,generateMipmaps:!1,depthBuffer:!1}),this.map.texture.clone=()=>this.map.texture;for(const M of Object.values(je))M.uniforms?.cityFront&&(M.uniforms.cityFront.value=this.map.texture);ae.cityFront=this.map.texture,t.uni.cityFront={value:this.map.texture};const P=new zt,m=this.rows=new St(new Float32Array(this.MAX*12),12,1);m.setUsage(Tt),P.setIndex([0,1,2,0,2,3]),P.setAttribute("position",new Pt(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3)),["line","tone","high"].forEach((M,S)=>P.setAttribute(M,new Nt(m,4,S*4)));const h=this.ribbon=new Ct(P,new at({depthTest:!1,depthWrite:!1,fog:!1,side:ze,transparent:!0,blending:Be,blendSrc:xe,blendDst:xe,blendSrcAlpha:xe,blendDstAlpha:xe,vertexShader:`attribute vec4 line, tone, high; varying vec2 s; varying vec4 t, h; varying float L;
        void main() { vec2 d = line.zw - line.xy; L = max( length( d ), .01 ); d /= L; s = vec2( mix( - high.z * .6, L + high.z * .6, position.x ), mix( - 2.6, high.z, position.y ) ); t = tone; h = high; gl_Position = vec4( ( line.xy + d * s.x + vec2( d.y, - d.x ) * s.y * tone.w ) * vec2( 1., - 1. ) / ${Ce}., 0., 1. ); }`,fragmentShader:`varying vec2 s; varying vec4 t, h; varying float L;
        void main() { float d = max( s.y, .7 ), dd = d * d, r = dd + .25 * ( h.x + h.y ) * ( h.x + h.y ), e = L - s.x, up = .5 * ( d / sqrt( dd + h.x * h.x ) - d / sqrt( dd + h.y * h.y ) ), ends = .5 * ( s.x / sqrt( s.x * s.x + r ) + e / sqrt( e * e + r ) );
          float shop = .78 + .34 * sin( s.x * .9 + h.w ) * sin( s.x * .37 + h.w * 2.3 ); gl_FragColor = vec4( t.rgb * ( max( 0., up * ends ) * shop * smoothstep( h.z, h.z * .45, s.y ) * smoothstep( - 2.6, - 1.8, s.y ) * smoothstep( - .6 * h.z, 0., min( s.x, e ) ) ), 1. ); }`}));h.frustumCulled=!1,this.scene=new Ot,this.scene.add(h),this.cam=new Et;const v=t.renderer,d=v.toneMapping;v.toneMapping=He,v.setRenderTarget(this.map),v.compile(this.scene,this.cam),v.setRenderTarget(null),v.toneMapping=d}add(t){this.all.push({o:t,x:t.position.x,z:t.position.z,r:t.name.startsWith("tile")?512:400,read:!1,walls:null,dots:null})}draw(t){const{city:c}=this,e=ae.cityT.y,P=c.q.has("fly")?null:c.car,m=P||c.camera.position,h=ae.cityBeam;h.w=0,this.n.value=ae.cityFrontAt.w=0;for(let i=this.all.length;i--;)this.all[i].o.parent||(this.all.splice(i,1),this.stale=!0);if(e<.05)return;const v=P&&Math.sin(P.yaw),d=P&&Math.cos(P.yaw),M=c.anchor.x,S=c.anchor.z;P&&(h.set(P.x+v*2.2-M,P.y+.62,P.z+d*2.2-S,4),ae.cityBeamTo.set(v,d,0,0));const b=this.all.filter(i=>Math.max(Math.abs(i.x-m.x),Math.abs(i.z-m.z))<i.r+Ce).sort((i,N)=>Math.hypot(i.x-m.x,i.z-m.z)-Math.hypot(N.x-m.x,N.z-m.z)),E=performance.now()+1.5;for(const i of b)if(!i.read){for(i.run||(i.run=Pe(this,ue,nt).call(this,i));!i.run.next().done&&(t||performance.now()<E););if(!t&&performance.now()>E)break}this.map&&((t||Math.hypot(m.x-this.x,m.z-this.z)>24||this.stale&&++this.wait>20)&&Pe(this,ue,st).call(this,m,b),ae.cityFrontAt.set(this.x-M,this.z-S,.5/Ce,1)),this.lights&&Pe(this,ue,lt).call(this,b,e,M,S)}}ue=new WeakSet,nt=function*(t){const c=[],e=[],P=new Map,m=[];t.o.updateMatrixWorld(!0),t.o.traverse(h=>{m.push(h)});for(const h of m){const v=h.geometry?.attributes;if(!v)continue;const d=h.matrixWorld.elements,M=this.city.anchor.x,S=this.city.anchor.z;if(h.name==="glowdot"){const o=v.iA.array,g=v.iB.array;for(let s=0;s<o.length;s+=4){const k=o[s+3],z=178*k*k*g[s+3];k>.28&&e.push(o[s]+t.x,o[s+1],o[s+2]+t.z,g[s]*z,g[s+1]*z,g[s+2]*z,1)}continue}const b=h.name==="building"&&v.aux,E=!b&&v.pbr&&v.uv&&(h.material.customProgramCacheKey?.()==="landmark2"?5:10);if(!b&&!E)continue;const i=v.position.array,N=h.geometry.index.array,a=b&&v.aux.array,n=E&&v.pbr.array;if(!(!i||!N))for(let o=0;o<N.length;o+=3){b&&o%24e3===0&&(yield);const g=N[o],s=b?$t[a[g*4]]:null,k=b&&a[g*4+3]/4;if(b?!s||k>1.5&&s.k!=="advert"&&s.k!=="mallGlass":n[g*4+2]!==E)continue;let z=g*3,T=N[o+1]*3,C=N[o+2]*3;if(Math.abs(i[z+1]-i[T+1])>.3)if(Math.abs(i[T+1]-i[C+1])<.3){const U=z;z=T,T=C,C=U}else if(Math.abs(i[C+1]-i[z+1])<.3){const U=T;T=z,z=C,C=U}else continue;const D=i[C+1]-i[z+1];if(D<.4)continue;let j=i[z],G=i[z+2],_=i[T],K=i[T+2];const re=Math.hypot(_-j,K-G);if(re<.3)continue;let ee=K-G,te=-(_-j);if(b){const U=v.normal?.array,q=v.normal?.itemSize;j+=t.x,_+=t.x,G+=t.z,K+=t.z,U&&(ee=U[g*q],te=U[g*q+2])}else{const U=(Y,L)=>[d[0]*Y+d[8]*L+d[12]+M,d[2]*Y+d[10]*L+d[14]+S];[j,G]=U(j,G),[_,K]=U(_,K);const q=v.normal.array,B=v.normal.itemSize;ee=d[0]*q[g*B]+d[8]*q[g*B+2],te=d[2]*q[g*B]+d[10]*q[g*B+2]}const J=(K-G)*ee-(_-j)*te>0?1:-1,ie=!b||s.k==="advert";let ne=b?k:0;if(ie){const U=(j+_)/2,q=(G+K)/2,B=i[z+1]+(b?0:d[13]),Y=Qt[Math.abs(Math.floor(U/23)*7+Math.floor(q/23)*3)%6].map(ce=>b?ce*.3+.75:ce),L=re*D,V=Math.hypot(ee,te)||1;if(!b){const ce=this.g||(this.g={});this.city.ground?.at(U+ee/V*4,q+te/V*4,B,ce),ne=ce.ok?Math.max(0,B-ce.y):8}if(ne>60)continue;c.push(j,G,_,K,Y[0]*6,Y[1]*6,Y[2]*6,J,Math.max(.4,ne),ne+D,34,U+q);const ke=Math.round(U/14)+"_"+Math.round(q/14),de=P.get(ke);de?(de[0]+=L,de[1]+=U*L,de[2]+=(B+D/2)*L,de[3]+=q*L):P.set(ke,[L,U*L,(B+D/2)*L,q*L,ee/V,te/V,Y])}else{const U=s.k==="mallGlass"&&D>5;c.push(j,G,_,K,s.c[0]*s.g,s.c[1]*s.g,s.c[2]*s.g,J,Math.max(.35,ne),U?ne+Math.min(D,12):ne+Math.min(D,3.3),U?24:15,(j+K)%50)}}}for(const[h,v,d,M,S,b,E]of P.values())if(h>12){const i=Math.min(h,200)*.6;e.push(v/h+S,d/h,M/h+b,E[0]*i,E[1]*i,E[2]*i,0)}t.walls=new Float32Array(c),t.dots=new Float32Array(e),t.read=this.stale=!0},st=function(t,c){const{rows:e,map:P,city:{renderer:m}}=this,h=e.array,v=Ce+20;let d=0;Object.assign(this,{stale:!1,wait:0,x:t.x,z:t.z});for(const{walls:N}of c)if(N)for(let a=0;a<N.length&&d<this.MAX;a+=12){const n=N[a]-t.x,o=N[a+1]-t.z;if(Math.abs(n)>v||Math.abs(o)>v)continue;const g=d++*12;h[g]=n,h[g+1]=o,h[g+2]=N[a+2]-t.x,h[g+3]=N[a+3]-t.z;for(let s=4;s<12;s++)h[g+s]=N[a+s]}this.ribbon.geometry.instanceCount=d,this.ribbon.visible=d>0,e.updateRange.count=d*12,e.needsUpdate=!0;const M=m.getRenderTarget(),S=m.getClearColor(new Ge).getHex(),b=m.getClearAlpha(),E=m.toneMapping,i=m.shadowMap.needsUpdate;m.shadowMap.needsUpdate=!1,m.toneMapping=He,m.setClearColor(0,0),m.setRenderTarget(P),m.clear(),m.render(this.scene,this.cam),m.setRenderTarget(M),m.setClearColor(S,b),m.toneMapping=E,m.shadowMap.needsUpdate=i},lt=function(t,c,e,P){const{city:m,at:h,of:v,lights:d}=this,M=m.camera.position,S=m.camera.getWorldDirection(this.look||(this.look=new Oe)),b=Math.hypot(S.x,S.z)||1,E=S.x/b,i=S.z/b,N=this.list||(this.list=[]);N.length=0;const a=(s,k,z,T,C,D,j,G)=>{const _=s-M.x,K=z-M.z,re=_*E+K*i,ee=Math.abs(_*i-K*E);if(re<-6||ee>re*1.3+30)return;const te=Math.hypot(re,ee*1.3);te<G&&N.push([te/G,s,k,z,T,C,D,j])};for(const{dots:s,x:k,z,r:T}of t)if(s&&Math.max(Math.abs(k-M.x),Math.abs(z-M.z))<T+150)for(let C=0;C<s.length;C+=7)a(s[C],s[C+1],s[C+2],s[C+3],s[C+4],s[C+5],s[C+6],130);m.life?.near?.(M.x+E*45,M.z+i*45,55,s=>{if(s.parked||!s.t)return;const k=Math.sin(s.yaw),z=Math.cos(s.yaw),T=((M.x-s.x)*k+(M.z-s.z)*z)/(Math.hypot(M.x-s.x,M.z-s.z)||1),C=s.hl||2;if(T>.2)a(s.x+k*C,s.y+.68,s.z+z*C,16*T,15*T,14*T,0,95);else if(T<-.2){const D=(s.brake?9:4)*-T;a(s.x-k*C,s.y+.85,s.z-z*C,D,D*.05,D*.03,0,95)}}),N.sort((s,k)=>s[0]-k[0]);const n=Math.min(1,N[d]?.[0]??1),o=Math.min(d,N.length),g=1.1*c;for(let s=0;s<o;s++){const[k,z,T,C,D,j,G,_]=N[s],K=Math.min(1,(n-k)/(.3*n)+.001);h[s].set(z-e,T,C-P,_),v[s].set(D,j,G).multiplyScalar(K*g)}this.n.value=o};const Zt=`
  precision highp sampler2DArray;
  uniform sampler2DArray gC, gN; uniform sampler2D noise, land, road, sky, atlas, twin; uniform vec2 twinOn, twinPx; uniform vec4 roadAt; uniform vec3 skyTint; uniform float skyTurn, skyLevel, pixel;
  ${jt}
  vec2 P, PX, PY;
  vec4 spots( float reps ) { float k = reps / 1024.; return textureGrad( noise, P * k, PX * k, PY * k ); }
  struct Lay { vec3 c; float h; vec2 n; };
  // One surface, reps times over a kilometre. HIGH mixes in a second, turned and larger copy, so the eye finds no repeat.
  Lay lay( float l, float reps, float other ) {
    float k = reps / 1024.; vec4 a = textureGrad( gC, vec3( P * k, l ), PX * k, PY * k ); vec2 n = textureGrad( gN, vec3( P * k, l ), PX * k, PY * k ).rg * 2. - 1.;
    #ifdef FINE
      vec2 t = floor( reps * vec2( .62, .47 ) + .5 ) / 1024.; mat2 m = mat2( t.x, t.y, - t.y, t.x ); vec3 u = vec3( m * P + .37, l ); vec2 gx = m * PX, gy = m * PY;
      vec4 b = textureGrad( gC, u, gx, gy ); vec2 q = ( textureGrad( gN, u, gx, gy ).rg * 2. - 1. ) * vec2( 1., - 1. ) * ( m / length( t ) ) * vec2( 1., - 1. );
      float w = smoothstep( .3, .7, other + ( b.a - a.a ) * .6 ); a = mix( a, b, w ); n = mix( n, q, w );
    #endif
    return Lay( a.rgb * 4., a.a, n );
  }
  Lay blend( Lay a, Lay b, float w ) { return Lay( mix( a.c, b.c, w ), mix( a.h, b.h, w ), mix( a.n, b.n, w ) ); }
  // The sky as a surface sees it in the direction r, blurred by how rough it is.
  vec3 mirror( vec3 r, float blur ) {
    r = normalize( vec3( r.x, max( r.y, .015 ), r.z ) );
    vec3 c = skyOpen( textureLod( sky, skyUv( r ), blur ).rgb ) * skyTint * skyLevel;
    return mix( c, cityAir( r ), exp( - r.y * 22. ) * .8 );
  }
  vec4 glowAt( vec2 p ) { return texture2D( cityGlow, ( p + cityAt.xy ) / 8192. ) * cityAt.z; }
  vec3 bump; float gloss, spec, film, foot, sleek; vec4 here;
  #ifdef SHINE
    uniform vec4 shineAt[ SHINE ]; uniform vec3 shineOf[ SHINE ]; uniform float shineN;
    /* What the nearest lamps, screens and car lights look like in a dry road: seen flat it mirrors a little, so each draws a long pale streak
       towards the eye. This is what makes asphalt look like asphalt at night, far more than the light that lies on it. */
    vec3 sheen( vec3 p, vec3 V, vec3 N, float s ) {
      vec3 sum = vec3( 0. ); float nv = dot( N, V );
      for ( int i = 0; i < SHINE; i ++ ) {
        if ( float( i ) >= shineN ) break;
        vec3 l = shineAt[ i ].xyz - p; float d2 = max( dot( l, l ), .5 ); l *= inversesqrt( d2 ); vec3 h = normalize( l + V ); float nl = dot( N, l ); if ( nl < .004 ) continue;
        float down = shineAt[ i ].w > 0. ? clamp( l.y * 1.3, 0., 1. ) : 1., f = 1. - clamp( dot( l, h ), 0., 1. ), f2 = f * f;      // a street lamp shines down, a car's along the road
        sum += shineOf[ i ] * ( down * nl / ( d2 * 4. * max( max( nl, nv ), .07 ) ) * ( .04 + .96 * f2 * f2 * f ) * ( s + 2. ) * .5 * pow( clamp( dot( N, h ), 0., 1. ), s ) );
      }
      return sum;
    }
  #endif
`,ea=`
  {
    vec3 to = vAt - cityEye, V = normalize( - to ), N = bump, r = reflect( - V, N ); float shut = here.b * ( 1. - smoothstep( 2., 34., vAt.y - here.a * 191.25 ) );
    #ifdef DECK
      if ( vCls.y > 2.5 && vCls.w < .5 ) shut = 1.;
    #endif
    reflectedLight.indirectDiffuse *= cityAround( vAt, normalize( vUp ), vAt.y - here.a * 191.25, vUp.y < -.3 ? .75 : 1. - .6 * here.b ) * ( 1. - .5 * foot );
    #ifdef DECK
      if ( vCls.y > 2.5 && vCls.w < .5 ) reflectedLight.indirectDiffuse *= .2;
    #endif
    // The lamps hang to one side, so the grain of the road shows in their light too.
    if ( cityT.y > .01 ) reflectedLight.directDiffuse += diffuseColor.rgb * cityLamp * cityLamps( vAt, here, N, 0. ) * cityT.y;
    // A tunnel has its own lamps. A deck knows that it is one; paint and kerbs go by how deep they lie while the eye is down there.
    #ifdef DECK
      bool deep = vCls.y > 2.5 && vCls.y < 3.5 && vCls.w < .5;
    #else
      bool deep = cityAt.w * step( vAt.y - here.a * 191.25, -2.5 ) > 0.;
    #endif
    if ( deep ) { reflectedLight.directDiffuse = diffuseColor.rgb * vec3( .55, .49, .38 ) * ( .8 + .2 * sin( vAt.x * .6 ) * sin( vAt.z * .6 ) ); reflectedLight.indirectDiffuse = reflectedLight.directSpecular = vec3( 0. ); }
    #ifdef SHINE
      if ( cityT.y > .05 && film < .9 && ! deep && dot( to, to ) < 22500. ) reflectedLight.directSpecular += sheen( vAt, V, N, sleek ) * min( spec, 1.2 ) * ( 1. - film );
    #endif
    float up = clamp( dot( N, V ), 0., 1. ), f = pow( 1. - up, 5. );
    // Dry stone mirrors only a haze of light when seen flat; a film of water mirrors the sky, a puddle the whole street.
    float dry = .22 * f * spec, still = smoothstep( .62, .98, film ), much = mix( dry, ( .02 + .98 * f ) * ( .8 + .2 * still ), film );
    if ( much > .004 ) {
      float wall = 0.;
      #ifndef PLAIN
        vec2 ahead = r.xz / max( .12, r.y ); vec4 g1 = glowAt( vAt.xz + ahead * 5. ), g2 = glowAt( vAt.xz + ahead * 13. );
        wall = clamp( max( g1.b, g2.b ) * 1.5 - .2, 0., 1. ) * smoothstep( .75, .1, r.y );
      #else
        wall = shut * .6;
      #endif
      vec3 seenThere = mirror( r, mix( 6., 1.5, film * film ) );
      seenThere = mix( seenThere, cityHaze0 * mix( .5, .32, cityT.y ) + cityLamp * .10 * cityT.y, wall );
      float twinned = 0.;
      #ifdef FINE
        // On HIGH the wet road mirrors the real street: drawn out downwards by the grain, sharp where a puddle stands.
        twinned = twinOn.x * smoothstep( .02, .2, film ) * smoothstep( .8, .3, abs( vAt.y - twinOn.y ) );
        if ( twinned > .01 ) {
          float tall = mix( .19, .004, still ) * mix( .45, 1., smoothstep( 1., 25., length( to ) ) ), jit = fract( 52.98 * fract( dot( gl_FragCoord.xy, vec2( .0671, .00584 ) ) ) );
          vec2 at = vec2( 1. - gl_FragCoord.x * twinPx.x, gl_FragCoord.y * twinPx.y ) + vec2( - N.x, N.z ) * mix( .30, .03, still ); vec4 t = vec4( 0. ); float lod = log2( max( 1., tall / twinPx.y * .28 ) );      // the weave of the looks must be finer than a pixel of the picture they look at, or it shows
          for ( int i = 0; i < 7; i ++ ) { float q = ( float( i ) + jit ) / 7. - .5; t += textureLod( twin, clamp( at + vec2( ( fract( jit * 7. + float( i ) * .37 ) - .5 ) * tall * .1, q * tall * 2. ), .002, .998 ), lod ); }
          seenThere = mix( seenThere, t.rgb / 7., twinned );
        }
      #endif
      #ifndef PLAIN
      if ( cityT.y > .05 && film > .02 ) {      // the lamps themselves, drawn out into streaks towards the eye
        vec2 dir = normalize( to.xz ); float s = 0., m = 0.;
        for ( int i = 0; i < 6; i ++ ) { float d = 3. + float( i ) * float( i ) * 1.6; vec4 q = glowAt( vAt.xz + dir * d + N.xz * d * .9 ); float h = max( 1., q.g * 191.25 - vAt.y ), meet = h / max( V.y, .03 ) ; float o = pow( q.r, 14. ); m += o; s += o * exp( - abs( log( meet / d ) ) * 1.6 ); }
        m = max( 0., 1. - m / 6. ); s *= m * m * m;      // lamps so close that their light runs together have no streak each: the whole road would shine white
        seenThere += cityLamp * s * 5. * cityT.y * ( 1. - .6 * twinned );
      }
      #endif
      if ( deep ) seenThere = vec3( .22, .20, .155 );
      reflectedLight.indirectSpecular += seenThere * much * ( 1. - .5 * shut * ( 1. - film ) );
      reflectedLight.indirectDiffuse *= 1. - .6 * much; reflectedLight.directDiffuse *= 1. - .5 * much;
    }
  }`,it=(r,t,c)=>{r.fragmentShader=t+r.fragmentShader.replace("#include <common>",`#include <common>
`+Zt).replace("#include <map_fragment>",`P = vAt.xz; PX = dFdx( P ); PY = dFdy( P ); here = glowAt( P ); film = foot = 0.; spec = 1.; gloss = 9.; sleek = 24.; bump = normalize( vUp );
`+c).replace("#include <normal_fragment_maps>","normal = normalize( ( viewMatrix * vec4( bump, 0. ) ).xyz );").replace("#include <lights_phong_fragment>",`#include <lights_phong_fragment>
material.specularShininess = gloss; material.specularColor = vec3( .04 ); material.specularStrength = spec * ( .45 + .55 * film );`).replace("#include <aomap_fragment>",ea),r.vertexShader=r.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vUp = objectNormal;`)};function Ue(r){r.vertexShader=`attribute vec4 cls; varying vec4 vCls; varying vec3 vUp;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef KERB_STONE
vCls = vec4( uv, 0., 0. );
#else
vCls = cls;
#endif`),it(r,`varying vec4 vCls; varying vec3 vUp;
`,`
    float wet = cityT.z; vec4 n1 = spots( 11. ), n2 = spots( 61. ), n3 = spots( 331. ); vec3 flat3 = bump;
    vec2 ru = ( P - roadAt.xy ) * vec2( roadAt.z, - roadAt.z ) + .5, re = abs( ru - .5 ); vec4 rd = texture2D( road, ru ) * ( 1. - smoothstep( .42, .49, max( re.x, re.y ) ) ) * roadAt.w;
    Lay A; vec3 col; float bite = 1., soak = .5, pool = 0., deep = .55;
    #ifdef KERB_STONE
      P = vCls.xy; PX = dFdx( P ); PY = dFdy( P ); A = lay( 7., 683., n2.r ); col = A.c * vec3( .27, .36, .55 );      // along the stone and round its edge
      float joint = smoothstep( .012, .004, abs( fract( vCls.x / .9 ) - .5 ) * .9 ); col *= 1. - .55 * joint;
      col *= mix( .55, 1.08, smoothstep( -.03, .10, vCls.y + ( n3.g - .5 ) * .09 ) ) * ( .85 + .3 * n2.g );      // black at the foot, rubbed at the edge
      bite = .6; soak = .35;
    #else
      float c = floor( vCls.x + .5 );
      #ifdef DECK
        if ( bump.y < .5 || c > 7.5 ) {
          // Concrete seen from the side or from below: rain has run down it for thirty years.
          vec2 q = abs( bump.y ) > .5 ? P : vec2( abs( bump.x ) > abs( bump.z ) ? P.y : P.x, vAt.y ); P = q; PX = dFdx( q ); PY = dFdy( q );
          A = lay( 7., 256., n2.r ); vec4 run = textureGrad( noise, vec2( q.x * .11, q.y * .006 ), PX * .11, PY * .11 );
          col = A.c * vec3( .27, .365, .56 ) * ( .72 + .5 * run.g ) * ( .9 + .2 * n1.r ); bite = 0.; soak = .3;
          if ( c > 8.5 ) {
            // Parapets, ramps and piers (tiles/decks.js): cast in panels, painted pale years ago, a clean coping, and creepers from the foot up.
            float down = vCls.y * .02, up = ( vCls.z - 40. ) * .05; vec2 px = vec2( length( vec2( PX.x, PY.x ) ), length( vec2( PX.y, PY.y ) ) ) + 1e-4, bay = vec2( 3., 1.5 ), at = vec2( q.x, max( down - .12, 0. ) ) / bay, f = ( .5 - abs( fract( at ) - .5 ) ) * bay, w = vec2( .012 ) + px;
            vec2 j2 = ( 1. - smoothstep( w * .5, w * 1.4, f ) ) * min( vec2( 1. ), .025 / w ) * vec2( 1., step( .9, down ) ); float tone = fract( sin( dot( floor( at ), vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ) - .5, grain = dot( A.c, vec3( .5, .9, .9 ) );
            float lip = 1. - smoothstep( .11, .11 + px.y, down ), run2 = smoothstep( .50, .80, run.g ) * smoothstep( 1.6, .10, down );
            col = vec3( .335, .325, .295 ) * mix( 1., grain, .55 ) * ( .88 + .2 * n1.r ) * ( 1. + .10 * tone ); col = mix( col, vec3( .115, .118, .098 ) * ( .8 + .4 * n2.r ), .62 * run2 * ( 1. - lip ) );
            col *= 1. - .30 * smoothstep( .35, .78, n2.g * .6 + n3.r * .4 ) * smoothstep( .45, .95, down ); col = mix( col, vec3( .40, .39, .36 ) * ( .8 + .28 * n2.g ), lip ); col *= 1. - .6 * max( j2.x, j2.y );
            if ( vCls.z < 250. ) {
              vec2 m = vec2( q.x, vAt.y ); float grow = textureLod( noise, vec2( floor( q.x / 46. ) * .137, .31 ), 2. ).g, top = ( textureLod( noise, vec2( q.x * .021, .77 ), 1. ).r - .30 ) * 9. * smoothstep( .36, .62, grow ) + ( n3.g - .5 ) * .8 + ( n2.b - .5 ) * 1.4;
              float leaf = smoothstep( -.12, .12, top - up ); if ( leaf > .01 ) { Lay g = lay( 4., 300., n2.g ); col = mix( col, g.c * vec3( .050, .082, .046 ) * ( .6 + .9 * n3.r ), leaf ); A.n = mix( A.n, g.n * 2.2, leaf ); A.h = mix( A.h, g.h, leaf ); bite = leaf * 1.2; }
            }
          } else if ( vCls.w > .5 ) {
            // The side of a canal or a quay (tiles/water.js): cast bays or courses of stone, a coping, and slime as high as the water comes.
            float over = vCls.z * .05 - .5, below = vCls.y * .05; vec2 px = vec2( length( vec2( PX.x, PY.x ) ), length( vec2( PX.y, PY.y ) ) ) + 1e-4;
            vec2 bay = vCls.w > 1.5 ? vec2( 1.15, .48 ) : vec2( 6., 40. ), b = vec2( q.x, below ) / bay; b.x += .5 * mod( floor( b.y ), 2. ); vec2 f = ( .5 - abs( fract( b ) - .5 ) ) * bay, w = vec2( .014 ) + px; vec2 j2 = ( 1. - smoothstep( w * .5, w * 1.3, f ) ) * min( vec2( 1. ), .03 / w );
            float joint = max( j2.x, j2.y ), tone = fract( sin( dot( floor( b ), vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ) - .5;
            if ( vCls.w > 1.5 ) col = mix( col, A.c * vec3( .30, .37, .50 ) * ( .8 + .4 * n2.r ), .6 ) * ( 1. + .34 * tone * ( 1. - smoothstep( .3, 1.2, px.x ) ) );
            col *= 1. - .6 * joint; float lip = 1. - smoothstep( .30, .30 + px.y, below ); col = mix( col * ( 1. - .45 * smoothstep( .62, .30, below ) ), A.c * vec3( .31, .40, .59 ) * ( .85 + .3 * n2.g ), lip );
            col = mix( col, vec3( .022, .028, .015 ) * ( .7 + .6 * n3.r ), .86 * smoothstep( .95, .10, over + ( n2.g - .5 ) * .5 + ( run.g - .5 ) * .5 ) );
          }
        } else
      #else
        if ( c > 7.5 ) { A = lay( 7., 341., n2.r ); col = A.c * vec3( .26, .35, .53 ); } else
      #endif
      if ( c < 1.5 ) {
        A = lay( 0., 512., n2.g );
        float old = smoothstep( .66, .80, n1.g + .16 * c + ( n3.r - .5 ) * .10 );
        #ifndef PLAIN
          if ( old > .01 ) { Lay B = lay( 1., 341., n2.b ); A = blend( A, B, old * .6 ); }
        #endif
        #ifdef DECK
          float lanes = rd.a;
        #else
          float lanes = rd.g;
        #endif
        vec3 tar = mix( vec3( .068, .070, .073 ), vec3( .079, .079, .077 ), clamp( .5 * c + old * .6 + ( n1.r - .5 ) * .8, 0., 1. ) );
        col = mix( vec3( dot( A.c, vec3( .3, .59, .11 ) ) ), A.c, .35 - .32 * old ) * tar * ( .9 + .2 * n2.r );
        float edge = rd.b, patch_ = smoothstep( .30, .36, edge ), seam = smoothstep( .03, .10, edge ) * ( 1. - patch_ );
        col = mix( col, col * mix( .62, 1.18, smoothstep( .38, 1., edge ) ), patch_ ); col *= 1. - .5 * seam;
        float worn = lanes * ( .75 + .5 * n2.b ) * ( 1. - .5 * patch_ ); col *= 1. - .2 * worn; bite = 1. - .45 * worn;
        // Tyres polish a road, but what is smoother here is also darker: seen flat towards a low sun both mirror about the same, or every lane would be a bright and a dark rib.
        spec = .8 + .1 * worn; gloss = 9. + 2. * worn; sleek = 50. + 20. * worn;
        float dirt = smoothstep( .62, 1., rd.r + ( n3.b - .5 ) * .5 + ( n2.r - .5 ) * .25 ); col = mix( col, vec3( .070, .060, .046 ) * ( .7 + .8 * n3.r ), .62 * dirt ); spec *= 1. - .7 * dirt;
        float drip = smoothstep( .76, .92, n3.a + ( A.h - .5 ) * .12 ) * smoothstep( .58, .85, n2.a ); col *= 1. - .26 * drip; spec += drip;
        soak = .62; pool = smoothstep( .57, .74, n2.g * .5 + n1.b * .3 + rd.r * .36 + worn * .14 - ( A.h - .5 ) * .3 );
      } else if ( c < 2.5 ) {
        // The council's grey slabs, and in parts of the town the small interlocking blocks.
        vec4 lot = textureLod( noise, ( floor( P / 32. ) + .5 ) * 32. * 37. / 1024., 2. ); float kind = step( .56, lot.b );      // laid lot by lot, so the change is a straight joint
        if ( kind < .5 ) { A = lay( 2., 569., 0. ); col = A.c * vec3( .26, .31, .385 ); } else { A = lay( 3., 569., 0. ); col = A.c * mix( vec3( .20, .235, .27 ), vec3( .185, .263, .354 ), step( .5, lot.a ) ); }
        col *= ( .8 + .4 * n2.g ) * ( 1. - .25 * smoothstep( .6, 1., rd.r ) * n3.b ); soak = .5; pool = smoothstep( .72, .85, n2.g * .6 + n1.b * .4 ) * .8;
      } else if ( c > 3.5 && c < 4.5 ) {
        A = lay( 3., 455., 0. ); col = A.c * vec3( .22, .30, .40 ) * ( .85 + .3 * n1.g ); soak = .4; pool = smoothstep( .7, .82, n2.g * .6 + n1.b * .4 );
      } else if ( c > 6.5 ) {
        A = lay( 9., 410., n2.r ); col = A.c * vec3( .16, .17, .215 ) * ( .8 + .4 * n1.g ); soak = .5;
      } else {
        // Open ground. The survey says what is there every 8 m; how the edge runs comes from the noise and from which stands higher.
        vec2 lp = ( P + ( textureLod( noise, P / 64., 3. ).rg - .5 ) * 4. + ( n3.rg - .5 ) * .3 + cityAt.xy ) / 8192.; vec4 L;      // long waves only: short ones would fold the edge into spikes
        #ifdef PLAIN
          L = texture2D( land, lp );
        #else      // four looks close together round off the steps of the survey
          const vec2 o_ = vec2( .3, -.3 ) / 1024.; L = .25 * ( texture2D( land, lp + o_.xx ) + texture2D( land, lp + o_.xy ) + texture2D( land, lp + o_.yx ) + texture2D( land, lp + o_.yy ) );
        #endif
        float wood = L.r, hard = L.g, bare = L.b, odd = L.a, pitch = odd * step( hard + bare, .5 );
        Lay g = lay( 4., 512., n2.b ); float thin = smoothstep( .52, .72, n1.r + ( n2.a - .5 ) * .5 ) * ( 1. - pitch ), stripes = step( .5, fract( ( P.x * .8 + P.y * .6 ) / 10. ) );
        #ifndef PLAIN
          if ( thin > .01 || pitch > .01 ) { Lay t = lay( 5., 410., n2.r ); g = blend( g, t, max( thin * .8, pitch ) ); }
        #endif
        vec3 leaf = mix( vec3( .078, .086, .095 ), vec3( .118, .101, .125 ), clamp( n1.g * 1.3 - .3 + ( n2.r - .5 ) * .7, 0., 1. ) ); leaf = mix( leaf, vec3( .088, .094, .10 ) * ( .95 + .10 * stripes ), pitch );
        A = g; col = mix( vec3( dot( g.c, vec3( .3, .59, .11 ) ) ), g.c, .86 ) * leaf * ( .78 + .44 * n2.g ); bite = 1.25; spec = .35; soak = .2; deep = 1.5 * ( 1. - max( hard, bare ) ) + .5 * max( hard, bare );
        if ( wood > .02 ) { Lay b = lay( 6., 445., n2.g ); float w = smoothstep( .32, .68, wood + ( b.h - g.h ) * .3 + ( n2.b - .5 ) * .5 ); A = blend( A, b, w ); col = mix( col, b.c * vec3( .058, .066, .085 ) * ( .7 + .5 * n2.r ), w ); }
        if ( bare > .02 ) { Lay b = lay( 8., 495., n2.r ); float w = smoothstep( .35, .65, bare + ( b.h - A.h ) * .35 + ( n2.a - .5 ) * .3 ); A = blend( A, b, w ); col = mix( col, b.c * mix( vec3( .150, .165, .20 ), vec3( .30, .46, .68 ), odd ) * ( .85 + .3 * n1.g ), w ); }
        if ( hard > .02 ) { Lay b = lay( 7., 341., n2.r ); float w = smoothstep( .44, .56, hard + ( b.h - A.h ) * .12 ); vec2 gap = abs( fract( P / 4.0 ) - .5 ) * 4.0; float cut = smoothstep( .012, .03, 2. - max( gap.x, gap.y ) );
          A = blend( A, b, w ); col = mix( col, b.c * mix( vec3( .215, .285, .42 ), vec3( .175, .235, .355 ), odd ) * ( .78 + .44 * n1.g ) * ( .88 + .24 * n2.g ) * ( .72 + .28 * cut ), w ); spec = mix( spec, 1., w ); bite = mix( bite, .7, w ); soak = mix( soak, .45, w ); pool = w * smoothstep( .66, .8, n2.g * .6 + n1.b * .4 ); }
      }
    #endif
    #if ! defined( KERB_STONE ) && ! defined( DECK )
      if ( c > 1.5 ) { foot = rd.b; col *= 1. - .18 * foot * ( .6 + .8 * n3.g ); }      // at the foot of a wall: splashed, and half the sky is hidden
    #endif
    // Rain: stone goes dark, hollows fill, and the skin of water hides the grain.
    film = wet * mix( .78, 1., pool ) * step( .3, flat3.y ) * ( soak > .25 ? 1. : .12 ); col *= mix( 1., .5, wet * soak * ( .75 + .25 * pool ) ); gloss = mix( gloss, 220., film * film ); spec = mix( spec, 1.6, film );
    float level = bite * ( 1. - .55 * film ) * ( 1. - pool * wet * .97 ); vec3 rip = vec3( 0. );
    if ( abs( flat3.y ) > .5 ) bump = normalize( flat3 + vec3( A.n.x, 0., - A.n.y ) * level * .85 ); else bump = normalize( flat3 + vec3( abs( flat3.x ) > abs( flat3.z ) ? 0. : A.n.x, A.n.y, abs( flat3.x ) > abs( flat3.z ) ? A.n.x : 0. ) * level * .6 );
    col *= max( .15, 1. + deep * ( .76 * A.h - .38 ) );      // hollows between the stones are dark
    diffuseColor.rgb = max( col, vec3( .004 ) );`)}function ta(r){r.vertexShader=`attribute vec4 sty, dir; varying vec4 vSty; varying vec3 vUp; uniform float pixel;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    vSty = vec4( sty.x, sty.y * .01, 1., sty.w );
    if ( sty.w < .5 ) {      // never thinner than a pixel and a half: it gets fainter instead
      float half_ = sty.y * .01, need = .75 * pixel * length( ( modelMatrix * vec4( position, 1. ) ).xyz - cityEye ), wide = max( half_, need );
      transformed += dir.xyz * 1.6076 * ( wide - half_ ) * ( sty.z > .5 ? 1. : -1. ); vSty.z = half_ / wide;
    }`),r.vertexShader=r.vertexShader.replace("#include <uv_pars_vertex>","varying vec2 vRun;").replace("#include <uv_vertex>","vRun = uv;").replace("#include <beginnormal_vertex>",`vec3 objectNormal = vec3( 0., 1., 0. );
vUp = objectNormal;`),it(r,`varying vec4 vSty; varying vec2 vRun; varying vec3 vUp;
`,`
    float k = floor( vSty.x + .5 ), w = vSty.y, a = 1.; vec4 n2 = spots( 61. ), n3 = spots( 331. ); vec3 col = vec3( .62, .62, .59 ); float metal = 0.;
    vec2 fw = fwidth( vRun ); float pa = max( fw.y, 1e-4 ) * .75, pl = max( fw.x, 1e-4 ) * .75;
    if ( vSty.w < .5 ) {
      float u = vRun.x, v = vRun.y, d = abs( v ), on = 2., off = 0.;
      if ( k == 1. || k == 24. ) off = 4.; else if ( k == 2. ) off = 2.; else if ( k == 9. ) { on = .6; off = .3; } else if ( k == 16. ) on = off = .5;
      else if ( k == 18. ) { on = 4.; off = 2.; } else if ( k == 19. ) off = 10.; else if ( k == 20. || k == 22. || k == 23. || k == 26. ) on = off = 1.; else if ( k == 21. ) { on = 1.; off = 3.; }
      a = smoothstep( w + pa * .2, w - pa, d );
      if ( k == 3. || k == 5. ) a *= mix( smoothstep( .05 - pa, .05 + pa, d ), .7, smoothstep( .03, .12, pa ) );
      if ( k == 9. ) a *= mix( smoothstep( .10 - pa, .10 + pa, d ), .7, smoothstep( .05, .2, pa ) );
      if ( k == 6. || k == 7. ) { float z = ( abs( fract( u / 2. ) * 2. - 1. ) * 2. - 1. ) * .16; a = mix( smoothstep( .07 + pa, .07 - pa, abs( v - z ) ), .32, smoothstep( .06, .2, pa ) ); }
      if ( k == 25. ) { float z = ( abs( fract( u / 2. ) * 2. - 1. ) * 2. - 1. ) * .13, e = min( abs( v - z - .11 ), abs( v - z + .11 ) ); a = mix( smoothstep( .05 + pa, .05 - pa, e ), .33, smoothstep( .05, .18, pa ) ); }
      if ( off > 0. ) { float t = on + off, m = on * .5 - abs( mod( u - on * .5 + t * .5, t ) - t * .5 ); a *= mix( smoothstep( - pl, pl, m ), on / t, smoothstep( t * .25, t * .6, pl ) ); }
      a *= vSty.z;
    } else if ( vSty.w > 1.5 ) {
      vec4 t = texture2D( atlas, vRun ); a = t.a; if ( abs( k - ${Ae[42][0]}. ) < .5 ) col = mix( vec3( .012, .085, .38 ), col, t.r );      // the blue oval before an ERP charge
      if ( k > 9.5 && k < 12.5 ) { metal = 1.; col = vec3( t.r * t.r * .16 ); spec = 2.2; gloss = 26.; bump = normalize( vec3( ( t.g - .5 ) * 1.1, 1., ( t.b - .5 ) * 1.1 ) ); }
    } else if ( k == 13. || k == 12. || k == 14. ) a = .97;
    if ( ( k > 3.5 && k < 6.5 || k == 10. || k == 12. || k == 22. || k == 23. && vRun.y > 0. || k == 25. || k == 26. ) && vSty.w < 1.5 ) col = vec3( .66, .40, .035 );
    if ( ( k == 11. || k == 23. && vRun.y <= 0. ) && vSty.w < 1.5 ) col = vec3( .34, .06, .035 );
    if ( metal < .5 ) {
      // Thick paint on stones: the tops wear through first, and tyres leave it grey.
      vec4 q = textureGrad( gC, vec3( P * .5, 0. ), PX * .5, PY * .5 ); vec2 n = textureGrad( gN, vec3( P * .5, 0. ), PX * .5, PY * .5 ).rg * 2. - 1.; float wear = smoothstep( .35, .8, n2.g * .75 + n3.r * .35 );
      a *= 1. - .75 * smoothstep( .5, .85, q.a * .75 + wear * .45 - .12 ); a *= .93; col *= ( .74 + .3 * n2.r ) * ( .86 + .2 * n3.b ) * mix( 1., .55 + 2. * q.g, .35 ); bump = normalize( vec3( n.x * .45, 1., - n.y * .45 ) ); gloss = 14.; sleek = 46.;
    }
    film = cityT.z * .35; col *= 1. - .25 * cityT.z; gloss = mix( gloss, 90., film );
    diffuseColor = vec4( col, a ); if ( a < .012 ) discard;`)}function aa(){return new at({side:ze,depthTest:!1,depthWrite:!1,fog:!1,transparent:!0,blending:Be,blendEquation:Lt,blendSrc:xe,blendDst:xe,vertexShader:"attribute vec4 what; varying vec2 at; varying vec3 k; void main() { at = uv; k = vec3( what.x, what.y / 255., what.z / 255. ); gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }",fragmentShader:`varying vec2 at; varying vec3 k;
      void main() {
        vec4 o = vec4( 0. );
        if ( k.x < .5 ) o.r = pow( 1. - clamp( at.x, 0., 1. ), 1.4 ) * step( .01, k.y + 1. );
        else if ( k.x < 1.5 ) { float f = fract( at.x ) - .5, t = abs( abs( f ) - .25 ) / .085, v = max( exp( - t * t ), .42 * exp( - f * f / .006 ) ) * k.y; if ( k.z > .5 ) o.a = v; else o.g = v; }
        else if ( k.x < 2.5 ) o.b = k.y * mix( .4, 1., k.z );
        else o.b = k.y * pow( 1. - clamp( at.x, 0., 1. ), 2.2 );
        gl_FragColor = o;
      }`})}function oa(){const t=new Uint8Array(262144),c=new Float32Array(256*256);let e=11;const P=()=>(e=e*16807%2147483647)/2147483647;for(let h=0;h<4;h++){c.fill(0);for(let S=0,b=8,E=1;S<5;S++,b*=2,E*=.55){const i=Float32Array.from({length:b*b},P),N=b/256;for(let a=0;a<256;a++){const n=a*N,o=n|0,g=n-o,s=g*g*(3-2*g),k=o*b,z=(o+1)%b*b;for(let T=0;T<256;T++){const C=T*N,D=C|0,j=C-D,G=j*j*(3-2*j),_=(D+1)%b;c[a*256+T]+=E*((i[k+D]*(1-G)+i[k+_]*G)*(1-s)+(i[z+D]*(1-G)+i[z+_]*G)*s)}}}const v=Float32Array.from(c).sort(),d=v[256*256*.01|0],M=v[256*256*.99|0];for(let S=0;S<256*256;S++)t[S*4+h]=Math.max(0,Math.min(255,(c[S]-d)/(M-d)*255))}const m=new tt(t,256,256,qe);return Object.assign(m,{wrapS:be,wrapT:be,minFilter:Ee,magFilter:ge,generateMipmaps:!0,anisotropy:4,needsUpdate:!0}),m}function ra(r,t){const c=document.createElement("canvas");c.width=c.height=Ke*t;const e=c.getContext("2d"),P=new Map(Object.values(Ae).map(a=>[a[0],a])),m=(a,n,o,g)=>{const s=a%Ke,k=Math.floor(a/Ke);e.save(),e.beginPath(),e.rect(s*t+2,k*t+2,t-4,t-4),e.clip(),e.translate((s+.5)*t,(k+.5)*t),e.scale(t/n*.94,t/o*.94),e.fillStyle=e.strokeStyle="#fff",g(n/2,o/2),e.restore()},h=(...a)=>{e.beginPath();for(let n=0;n<a.length;n+=2)e.lineTo(a[n],a[n+1]);e.closePath(),e.fill()},v=a=>(n,o)=>{const g=a&6,s=a===3||a===2?.35*n:a===5||a===4?-.35*n:0;e.fillRect(s-.075,a&1?-o*.4:-o*.15,.15,o*1.4-(a&1?0:o*.25)),a&1&&h(s,-o,s+.3,-o*.32,s-.3,-o*.32);for(const k of[-1,1])if(g&(k<0?2:4)){const z=k*n,T=a&1?o*.06:-o*.32;h(s-k*.075,T+o*.42,s-k*.075,T+o*.18,z-k*.5,T-o*.09,z-k*.5,T-o*.3,z,T+o*.02,z-k*.5,T+o*.34,z-k*.5,T+o*.13,s+k*.075,T+o*.42)}},d=(a,n)=>{e.lineWidth=.16,e.beginPath(),e.moveTo(-a*.55,n),e.lineTo(-a*.55,-n*.45),e.bezierCurveTo(-a*.55,-n*1.02,a*.5,-n*1.02,a*.5,-n*.45),e.lineTo(a*.5,-n*.1),e.stroke(),h(a*.5,n*.5,a*.5+.32,-n*.12,a*.5-.32,-n*.12)},M=a=>(n,o)=>{h(a*-.45,o,a*-.29,o,a*.45,-o*.3,a*.3,-o*.38),h(a*.68,-o,a*.78,-o*.18,a*.05,-o*.42)},S=(...a)=>(n,o)=>{e.textAlign="center",e.textBaseline="middle";const g=2*o/a.length;a.forEach((s,k)=>{e.save(),e.translate(0,-o+g*(k+.5)),e.font='900 100px "Arial Narrow", "Helvetica Neue", Arial, sans-serif';const z=e.measureText(s).width;e.scale(2*n*.95/z,g*.86/74),e.fillText(s,0,4),e.restore()})},b={0:v(1),1:v(2),2:v(4),3:v(3),4:v(5),5:v(6),6:v(7),7:d,8:M(-1),9:M(1),[ot]:(a,n)=>{e.lineWidth=.07;for(const o of[-.52,.52])e.beginPath(),e.ellipse(0,o*n*1.05,a*.36,n*.36,0,0,7),e.stroke();e.beginPath(),e.moveTo(0,n*.54),e.lineTo(-a*.3,0),e.lineTo(a*.22,-.05),e.lineTo(0,n*.54),e.moveTo(a*.22,-.05),e.lineTo(0,-n*.54),e.lineTo(a*.3,-n*.3),e.stroke()}};for(const[a,[n]]of Object.entries(Se))b[Ae[a][0]]=S(...n.split("/"));b[Ae[42][0]]=(a,n)=>{e.fillStyle="#000",e.beginPath(),e.ellipse(0,0,a*.97,n*.97,0,0,7),e.fill(),e.fillStyle="#fff",S("ERP")(a*.8,n*.42)};const E=a=>b[Ae[Object.keys(Se).find(n=>Se[n][0]===a)][0]]=a==="CAMERA"?(n,o)=>{e.fillRect(-n*.9,-o*.35,n*1.8,o*.95),e.fillRect(-n*.45,-o*.62,n*.9,o*.3),e.globalCompositeOperation="destination-out",e.beginPath(),e.ellipse(0,o*.12,n*.5,o*.36,0,0,7),e.fill(),e.globalCompositeOperation="source-over",e.beginPath(),e.ellipse(0,o*.12,n*.3,o*.21,0,0,7),e.fill()}:(n,o)=>{for(const g of[-1,1])e.beginPath(),e.ellipse(g*n*.45,-o*.3,n*.3,o*.55,g*.08,0,7),e.fill(),e.beginPath(),e.ellipse(g*n*.4,o*.62,n*.22,o*.26,0,0,7),e.fill()};E("CAMERA"),E("FOOTPRINTS");for(const[a,n]of Object.entries(b)){const[,o,g]=P.get(+a);m(+a,o,g,n)}const i=(a,n=128,o=128)=>`rgb(${a},${n},${o})`;m(Bt,1,1,()=>{e.fillStyle=i(70),e.beginPath(),e.arc(0,0,.5,0,7),e.fill(),e.fillStyle=i(20),e.beginPath(),e.arc(0,0,.445,0,7),e.fill(),e.fillStyle=i(150),e.beginPath(),e.arc(0,0,.43,0,7),e.fill();for(let a=-7;a<=7;a++)for(let n=-7;n<=7;n++)if(Math.hypot(n,a)<7.4){const o=n+a&1;e.fillStyle=i(o?215:95,o?150:105,o?110:145),e.fillRect(n*.056-.02,a*.056-.02,.04,.04)}e.fillStyle=i(30),e.fillRect(-.3,-.03,.09,.06),e.fillRect(.21,-.03,.09,.06)}),m(Yt,1,1,()=>{e.fillStyle=i(120),e.fillRect(-.5,-.5,1,1),e.fillStyle=i(22),e.fillRect(-.46,-.46,.92,.92),e.fillStyle=i(135),e.fillRect(-.45,-.45,.445,.9),e.fillRect(.005,-.45,.445,.9);for(let a=0;a<14;a++)for(let n=0;n<14;n++){const o=n+a&1;e.fillStyle=i(o?205:105,o?148:110,128),e.save(),e.translate(-.42+n*.0646,-.42+a*.0646),e.rotate(o?.8:-.8),e.fillRect(-.024,-.008,.048,.016),e.restore()}}),m(Xt,1,1,()=>{e.fillStyle=i(150),e.fillRect(-.5,-.5,1,1),e.fillStyle=i(8),e.fillRect(-.4,-.45,.8,.9),e.fillStyle=i(165);for(let a=0;a<11;a++)e.fillRect(-.4,-.44+a*.085,.8,.035);e.fillRect(-.03,-.45,.06,.9)});const N=new bt(c);return Object.assign(N,{minFilter:Ee,generateMipmaps:!0,anisotropy:r}),N}export{ma as create};
