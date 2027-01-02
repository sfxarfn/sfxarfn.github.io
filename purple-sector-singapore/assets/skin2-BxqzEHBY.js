import{j as Z,f as ce,aX as ne,D as $,aY as fe}from"./city-CRDJI8cc.js";import{SUNLIT as de}from"./facades-DwcD85_y.js";import{solid as he}from"./light-DAm-2vFs.js";import{T as ve,M as me,a as pe}from"./styles-DKZUbw12.js";const O=512,E=256,ee=8,R=(o,e,t)=>o+(e-o)*t,H=o=>o<0?0:o>1?1:o,c=(o,e,t)=>{const a=H((t-o)/(e-o));return a*a*(3-2*a)},x=Math.hypot,{sin:k,cos:C,abs:h,exp:M,max:D,min:xe,PI:B}=Math,f=(o,e,t)=>[R(o[0],e[0],t),R(o[1],e[1],t),R(o[2],e[2],t)],w=(o,e,t)=>[o[0]+e[0]*t,o[1]+e[1]*t,o[2]+e[2]*t],y=(o,e)=>[o[0]*e,o[1]*e,o[2]*e],n=o=>[(o>>16&255)/255,(o>>8&255)/255,(o&255)/255],z=(o,e)=>{const t=k(o*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},A=(o,e)=>{const t=Math.floor(o),a=Math.floor(e),i=o-t,r=e-a,l=i*i*(3-2*i),s=r*r*(3-2*r);return R(R(z(t,a),z(t+1,a),l),R(z(t,a+1),z(t+1,a+1),l),s)},N=(o,e,t,a,i,r,l)=>{const s=h(o-t)-i+l,p=h(e-a)-r+l;return x(D(s,0),D(p,0))+xe(D(s,p),0)-l},I=1/E,m=o=>c(I,-I,o),ue=[(o,e)=>{let a=f(n(16757338),n(15753562),c(.34,.58,e));a=f(a,n(3812462),c(.5,1,e));const i=x(o-1.36,e-.43),r=c(.52,.8,A(o*2.2,e*11+3)*.6+A(o*5,e*23)*.4)*c(.42,.6,e);a=w(a,[1,.7,.35],M(-i*6)*.9),a=f(a,[1,.93,.7],m(i-.1)),a=f(a,n(16752752),r*.55);const l=.34+.07*A(o*3+7,1)*c(.2,.9,o)*c(1.2,.55,o)+.02*A(o*14,2)*c(.3,.6,o)*c(1.15,.8,o);if(e<l&&(a=f(n(5909077),n(10504792),c(.34,l,e))),e<.34){const s=.34-e,p=A(o*(9-s*12),s*90)*.6+A(o*21,s*170)*.4;a=f(n(14708828),n(2564956),c(0,.3,s)),a=f(a,[1,.8,.5],H(c(.05+s*.5,0,h(o-1.36))*c(.38,.6,p))),a=y(a,.86+.28*p)}return a},(o,e)=>{let t=f(n(15848390),n(14524311),c(.9,.1,e));t=w(t,[1,.95,.9],.32*M(-x((o-1.3)*1.1,e-.62)*3.2));const a=m(e>.52?x(o-1.36,e-.52)-.36:h(o-1.36)-.36);t=f(t,n(13203311),a*.55*c(.05,.3,e)),e<.2&&(t=f(n(15054250),n(13604235),c(.2,0,e)));const i=x((o-1.36)/.44,(e-.165)/.05);h(o-1.36)<.44&&e<.165&&e>.06&&(t=y(n(16180442),.62+.38*c(1.75,1.05,o))),t=f(t,n(16510694),m((i-1)*.05)),t=y(t,1-.4*c(.3,0,x((o-1.43)/.9,(e-.165)*4.2))*(e<.21?1:0));const l=N(o,e,1.36,.4,.145,.225,.035),s=(o-1.36)/.145,p=c(.5,.498,e);if(l<0){let d=f([1,.96,.93],n(15770730),p*.85);d=y(d,.78+.3*c(-1,.2,s)-.25*c(.5,1,s)),d=w(d,[1,1,1],.5*c(.06,.02,h(s+.72))+.25*c(.03,.01,h(s-.8)));const u=N(o,e,1.36,.37,.075,.07,.005);d=f(d,[.99,.96,.92],m(u)),d=f(d,n(9067076),m(h(u+.012)-.002)),t=f(t,d,m(l))}const v=N(o,e,1.36,.69,.07,.062,.01),g=(o-1.36)/.07;return f(t,y(n(15251818),.55+.7*c(-.9,-.35,g)*c(.2,-.3,g)+.45*c(.3,.7,g)*c(1,.8,g)),m(v))},(o,e)=>{const t=o-1.42,a=e-.5,i=x(t,a),r=Math.atan2(a,t);let l=f(n(1317412),n(2898508),M(-i*1.9));const s=h(t)<.235-.05*h(a)?1:0,p=.55+.45*h(k(e*62));s&&h(a)>.3&&(l=y([.62,.65,.7],p*(.35+.65*c(.22,.02,h(t+.05))+.3*c(.03,0,h(h(t)-.09))))),l=f(l,y([.8,.83,.87],.32+.68*(.5+.5*k(r*4+.6))**2),m(i-.395)),l=f(l,y([.05,.06,.08],1),m(h(i-.352)-.004));const v=w(n(928856),[.25,.5,.9],.38*(.5+.5*C(r*2-1.2))**3*c(0,.3,i));l=f(l,v,m(i-.345)),l=f(l,[.9,.93,.96],m(N(o,e,1.67,.5,.035,.022,.004)));const g=(r/B*6%1+1.5)%1-.5,d=(r/B*30%1+1.5)%1-.5;i>.27&&i<.325&&h(g)*i*B/6<.009?l=[.96,.97,1]:i>.31&&i<.328&&h(d)*i*B/30<.002&&(l=[.75,.8,.85]);const u=(P,_,L)=>{const q=k(P),T=C(P),S=t*q+a*T,F=h(t*T-a*q);return m(D(F-L*(1-S/_*.55),D(S-_,-S-.05)))};return l=f(l,[0,0,0],.4*D(u(-1.03,.2,.013),u(.99,.29,.011))),l=f(l,[.97,.98,1],u(-1.05,.19,.013)),l=f(l,[.97,.98,1],u(.97,.285,.011)),l=f(l,n(16738876),u(3.6,.31,.0035)),l=f(l,[.9,.92,.95],m(i-.018)),w(l,[1,1,1],.1*c(.3,-.3,t+a*.6)*m(i-.345))},(o,e)=>{const t=A(o*1.3+5,e*1.1)*1.5,a=o*5.2+e*2.1+t*2.6+.8*k(e*3.4+o*1.7),i=o*11-e*4+t*5,r=.5+.5*k(a),l=.5+.5*k(i);let s=f(n(4852524),n(13904476),r**1.3);return s=w(s,[1,.62,.66],.6*r**9+.12*l**4),y(s,.8+.25*A(o*90,e*90)*.3-.25*c(.5,0,r)*l)},(o,e)=>{let t=f(n(16761415),n(15229980),c(1,0,e)*.8+.2*x(o-1.3,e-.5));const a=.84,i=.2+.05*e,r=(o-1.38)/i;t=w(t,[1,.9,.6],.25*M(-x(o-1.38,e-.5)*2.6));const l=(o-1.47-(e-.8)*.22)/.012;if(e>.6&&e<.99&&h(l)<1&&(t=y([.95,.97,.95],.6+.4*c(1,-.6,l))),h(r)<1&&e>.09&&e<a){let v=f(n(9056010),n(15239710),c(.1,.8,e)*.7+.3*c(1,0,h(r)));if(e<.74)for(const[L,q,T,S]of[[-.4,.66,.075,.5],[.35,.62,.07,-.3],[0,.5,.08,.9],[-.35,.36,.07,.2],[.42,.4,.06,.7]]){const F=o-1.38-L*.22,X=e-q,K=F*C(S)+X*k(S),J=X*C(S)-F*k(S),Q=N(K,J,0,0,T,T,.018);Q<0&&(v=w(y(v,.8),[1,.88,.62],.26+.5*c(-.016,-.002,Q)*(K+J>0?1:.3)))}else v=f(v,[1,.97,.9],.72);const g=x(o-1.25,e-.76);v=w(v,[1,1,1],.55*c(.07,.02,h(r+.74))+.2*c(.05,.01,h(r-.84)));const d=Math.floor(o*42),u=Math.floor(e*42),P=x(o*42-d-.3-.4*z(d,u),e*42-u-.3-.4*z(u,d+9)),_=.1+.26*z(d+3,u);z(d,u+5)>.45&&P<_&&(v=w(y(v,.84),[1,1,1],.55*c(.5,0,x(o*42-d-.22-.4*z(d,u),e*42-u-.42-.4*z(u,d+9))/_))),t=f(t,v,c(1,.97,h(r))),g<0&&(t=[1,1,1])}const s=x(o-1.2,e-.84),p=Math.atan2(e-.84,o-1.2);return s<.13&&(t=n(16238888),s<.117&&(t=n(16774080)),s<.108&&h((p/B*4%1+1)%1-.5)<.44&&(t=f(n(16506970),n(16038690),s/.108))),e<.09?y(t,.78):t},(o,e)=>{let t=f(n(724252),n(1774656),c(0,1,e));for(const[s,p,v,g]of[[.9,.2,2.4,[.95,.2,.6]],[1.9,.75,2.1,[.15,.5,1]],[.3,1,2.6,[.4,.15,.9]]])t=w(t,g,.55*M(-x(o-s,e-p)*v*1.4));const a=.2,i=(o-1.4)*C(a)+(e-.5)*k(a),r=(e-.5)*C(a)-(o-1.4)*k(a),l=N(i,r,0,0,.2,.41,.05);if(t=y(t,1-.5*c(.1,0,N(i-.03,r+.03,0,0,.2,.41,.05))),l<I){let s=f(n(2896720),n(9147320),H(.5+i*1.4+r*.7));s=w(s,[1,1,1],.35*c(.03,0,h(i+r*.35-.03))),s=f(s,[.85,.88,1],c(-.012,-.003,l));const p=N(i,r,-.07,.24,.105,.135,.035);s=f(s,n(1711926),m(p));for(const[v,g]of[[-.07,.31],[-.07,.18]]){const d=x(i-v,r-g);s=f(s,[.7,.74,.85],m(d-.056)),s=f(s,[.02,.02,.05],m(d-.049)),s=w(s,[.3,.45,1],.8*c(.04,.01,x(i-v+.012,r-g-.012))*m(d-.049)),s=f(s,[1,1,1],m(x(i-v+.018,r-g-.02)-.007))}s=f(s,[1,.97,.85],m(x(i-.07,r-.31)-.014)),t=f(t,s,m(l))}return t},(o,e)=>{let t=f(n(793139),n(3956623),c(.35,.55,e));t=f(t,n(15178354),c(.75,.5,e)*c(.44,.52,e)*.75);const a=Math.floor(o*13),i=.47+.09*z(a,3)*c(1.9,.7,o);if(e>.42&&e<i){t=n(1385278);const l=o*78,s=e*64;z(Math.floor(l),Math.floor(s))>.6&&l%1>.3&&s%1>.4&&(t=n(16766874))}e<.46&&(t=f(n(1054500),n(2305086),c(.1,.46,e)));const r=.46-e;if(r>0){const l=r/.46;for(let s=0;s<11;s++){const p=s<6,v=p?.2+s*.07:-.1-(s-6)*.08,g=1.02+.34*(1-l)**2+v*l*2.3,d=h(o-g)/(.003+.016*l);t=w(t,p?[1,.16,.1]:[1,.93,.78],(.95*M(-d*d)+.18*M(-d*.5))*c(0,.12,l))}}return t},(o,e)=>{let t=n(14884910);const a=((o*1.1+e*.62)*1.55%1+1)%1;t=f(t,n(12849695),c(.495,.505,a)*.8*c(0,.12,o)*c(2,1.88,o));const i=x(o-1.62,e-.5),r=Math.atan2(e-.5,o-1.62),l=.29+.018*c(-.3,.3,k(r*18));return t=y(t,1-.3*c(.05,0,x(o-1.635,e-.475)-l)),f(t,n(16765471),m(i-l))}],j='Georgia, "Times New Roman", "Liberation Serif", serif',b='"Helvetica Neue", Arial, "Liberation Sans", sans-serif',oe=[[["FLY AWAY",44,92,62,300,"#fff","bold",b],["Two for one to the islands",46,128,24,290,"#ffe9cf","",b]],[["Petal",52,122,82,220,"#8a3a3c","italic",j],["THE NEW PERFUME",56,160,20,210,"#8a4a46","bold",b]],[["EVERY SECOND",40,116,36,204,"#fff","",j],["WATCHES MADE TO LAST",41,146,16,200,"#a9bdd6","bold",b]],[["NEW SEASON",256,132,66,420,"#fff","bold",j,"c"],["WOMEN   MEN   CHILDREN   LEVEL 2",256,170,20,400,"#ffd9e2","bold",b,"c"]],[["ICE COLD",38,116,62,230,"#fff","bold",b],["LEMON TEA",40,160,38,226,"#7a2408","bold",b]],[["See in the dark",36,116,42,250,"#fff","bold",b],["The new camera phone",38,150,22,240,"#c4c9ff","",b]],[["GO ELECTRIC",36,78,54,320,"#fff","bold",b],["Book a test drive today",38,108,22,280,"#ffe0c4","",b]],[["SALE",36,166,128,290,"#fff","bold",b],["THIS WEEKEND ONLY",40,206,24,280,"#ffd21f","bold",b],["UP TO",415,100,22,90,"#b0101c","bold",b,"c"],["70%",415,146,52,118,"#b0101c","bold",b,"c"],["OFF",415,174,26,90,"#b0101c","bold",b,"c"]]];function te(o,e,t=0,a=E){for(let i=t,r=0;i<a;i++)for(let l=0;l<O;l++,r+=4){const s=ue[o]((l+.5)/E,1-(i+.5)/E);e[r]=s[0]*255,e[r+1]=s[1]*255,e[r+2]=s[2]*255,e[r+3]=255}return e}function ae(){const o=document.createElement("canvas"),e=o.getContext("2d"),t=16;o.width=O*2,o.height=E*4,e.fillStyle="#101218",e.fillRect(0,0,o.width,o.height);const a=new Z(o);a.flipY=!1,a.anisotropy=4;const i=(r,l)=>{const s=r%2*O,p=(r>>1)*E;if(l<E){const v=e.createImageData(O,t);te(r,v.data,l,l+t),e.putImageData(v,s,p+l),setTimeout(i,8,r,l+t);return}for(const[v,g,d,u,P,_,L,q,T]of oe[r])e.font=`${L} ${u}px ${q}`,e.fillStyle=_,e.textAlign=T?"center":"left",e.fillText(v,s+g,p+d,P);a.needsUpdate=!0,r+1<ee&&setTimeout(i,8,r+1,0)};return setTimeout(i,0,0,0),a}const _e=Object.freeze(Object.defineProperty({__proto__:null,AD_H:E,AD_W:O,COUNT:ee,WORDS:oe,adverts:ae,paint:te},Symbol.toStringTag,{value:"Module"})),le="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789&-@.,'/!+:()",ie=[722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,556,556,556,556,556,556,556,556,556,556,722,333,975,278,278,238,278,333,584,333,333,333],Te=Object.freeze(Object.defineProperty({__proto__:null,CHARS:le,WIDE:ie},Symbol.toStringTag,{value:"Module"}));function ge(){const o=document.createElement("canvas"),e=o.getContext("2d"),t=64;o.width=1024,o.height=256,e.fillStyle="#000",e.fillRect(0,0,1024,256),e.fillStyle="#fff",e.font='bold 62px "Helvetica Neue", Arial, "Liberation Sans", sans-serif',e.textBaseline="alphabetic",e.textAlign="center",[...le].forEach((i,r)=>{const l=e.measureText(i).width||1,s=ie[r]/1e3*62;if(i==="'"){e.fillRect((r%16+.5)*t-5,(r>>4)*t+9,10,19);return}e.save(),e.translate((r%16+.5)*t,(r>>4)*t+54),e.scale(Math.min(1,60/Math.max(s,1))*s/l,1),e.fillText(i,0,0),e.restore()});const a=new Z(o);return a.flipY=!1,a.anisotropy=4,a}const U=o=>Object.keys(ve).indexOf(o)+".",G=(o,e)=>`const float ${o}[${e.length}] = float[${e.length}](${e.map(U)});`;let W=null,Y=null,be=null,ye=null;const se=(o,e)=>({uNight:o.uni.night,uClock:e,uAnchor:o.uni.anchor,uFont:{value:be||(be=ge())},uAds:{value:ye||(ye=ae())},uShop:{value:o.shops||null}});function V(o,e,t){const a=new ce({color:16777215,...e});return Object.assign(a.defines,t),a.extensions={derivatives:!0},a.onBeforeCompile=i=>{he(a,i),Object.assign(i.uniforms,o),i.vertexShader=`attribute vec4 tint, pbr, fac, lit; varying vec4 vA, vP, vF, vB; varying vec3 vWN, vWP; varying vec2 vU;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vA = tint; vP = pbr * vec4(1., 1., 255., 255.); vF = fac * vec4(15.9375, 15.9375, 1., 1.); vB = lit; vU = uv; vWN = mat3(modelMatrix) * normal; vWP = (modelMatrix * vec4(position, 1.)).xyz;
      #ifdef USE_INSTANCING
        vWN = mat3(modelMatrix) * mat3(instanceMatrix) * normal; vWP = (modelMatrix * instanceMatrix * vec4(position, 1.)).xyz;
      #endif`),i.fragmentShader=Se+i.fragmentShader.replace("#include <color_fragment>","landmark(diffuseColor);").replace("#include <roughnessmap_fragment>","float roughnessFactor = lRough;").replace("#include <metalnessmap_fragment>","float metalnessFactor = lMetal;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = normalize(normal + (viewMatrix * vec4(lBend, 0.)).xyz);`).replace("#include <emissivemap_fragment>",`totalEmissiveRadiance = lEmit;
#ifdef CLEAR
diffuseColor.a = mix(diffuseColor.a, 1., .8 * lGlass * pow(max(0., 1. - abs(dot(normal, normalize(vViewPosition)))), 4.));
#endif`).replace("void main() {",de+`
void main() {`).replace("#include <lights_fragment_begin>",`vec3 lPaint = material.diffuseColor;
#if NUM_DIR_LIGHTS > 0
material.diffuseColor *= mix(sunOn(directionalLights[0].color, lPaint) / max(directionalLights[0].color, vec3(1e-3)), vec3(.08), lGlass);      // strong paint keeps its colour in low sun, and a pane does not turn to sand in it: glass shows the sun as a flash or not at all
#endif
#include <lights_fragment_begin>
material.diffuseColor = lPaint;`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
        material.specularColor = mix(material.specularColor, vec3(.17, .185, .19) * mix(vec3(1.), lTint * 1.5 + .35, .6), lGlass * (1. - metalnessFactor));`).replace("#include <aomap_fragment>",`if (lGlass > .05) { vec3 e = normalize(vWP - cameraPosition), r = reflect(e, normalize(lN + lBend)); reflectedLight.indirectSpecular *= (1. - town(r)) * street(r, vU.y) * mix(1.7, 1., uNight) * (1. - .5 * pow(clamp(1. + dot(e, lN), 0., 1.), 3.)); }
reflectedLight.indirectDiffuse *= mix(1. + .38 * (1. - uNight), 1., clamp(lN.y, 0., 1.));
#include <aomap_fragment>`)},a.customProgramCacheKey=()=>"landmark2",a}const we=o=>V(se(o,{value:0}));function ke(o){const e=new ne({depthPacking:fe,side:$});return e.onBeforeCompile=t=>{t.uniforms.uFont=o.uFont,t.vertexShader=`attribute vec4 pbr; varying vec3 vT;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vT = vec3(uv, pbr.z * 255.);`),t.fragmentShader=`uniform sampler2D uFont; varying vec3 vT;
`+t.fragmentShader.replace("#include <map_fragment>","if (abs(vT.z - 12.) < .5 && texture2D(uFont, vT.xy).r < .5) discard;")},e.customProgramCacheKey=()=>"landmark2 shadow",e}function re(o,e){if(!W){const t=se(o,e);W={solid:V(t),two:V(t,{side:$},{TWO:""}),clear:V(t,{side:$,transparent:!0,depthWrite:!1},{TWO:"",CLEAR:""})},Y=ke(t)}return{solid2:W.solid,two2:W.two,clear2:W.clear,sheet:Y}}function ze(o,e){const t=e.landmarks.mats;re(e,e.landmarks.uni.uClock);for(const a of Object.values(o))for(const i of a.children)for(const r in W)if(i.material===t[r]){i.material=W[r],r==="two"&&(i.customDepthMaterial=Y);break}return null}const Se=`
varying vec4 vA, vP, vF, vB; varying vec3 vWN, vWP; varying vec2 vU;
uniform float uNight, uClock; uniform vec2 uAnchor; uniform sampler2D uFont, uAds; uniform mediump sampler2DArray uShop; vec2 lDx, lDy;
float lRough, lMetal, lGlass; vec3 lEmit, lBend, lN, lTint;
float h1(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h1(i), h1(i + vec2(1., 0.)), f.x), mix(h1(i + vec2(0., 1.)), h1(i + vec2(1., 1.)), f.x), f.y); }
/* Share of a pixel w wide that a stripe covering lo..hi of every unit takes up. */
float per(float x, float lo, float hi, float w) { float a = x - w * .5, b = x + w * .5, d = hi - lo; return clamp(((floor(b) - floor(a)) * d + clamp(fract(b) - lo, 0., d) - clamp(fract(a) - lo, 0., d)) / w, 0., 1.); }
vec3 lin(vec3 c) { return c * c * (c * .305306 + .682171) + c * .012523; }
/* What a window mirrors above the street: the blocks opposite. 1 where a building hides the sky. */
float town(vec3 r) {
  if (r.y > .62 || r.y < -.05) return 0.; vec2 p = (vWP.xz + uAnchor + r.xz / max(.2, length(r.xz)) * 140.) / 32.; float a = h1(floor(p)), b = h1(floor(p * .5 + 7.)), up = max(a * .3, b * .5 - .14) + .03;      // rows of windows tell a mirrored block from a grey slope
  return smoothstep(up + .012, up - .012, r.y) * (.34 + .34 * h1(floor(p) + 3.) + .26 * per(r.y * 46., 0., .45, .15));
}
/* Lower down a pane mirrors the trees of the pavement and, below the horizon, a dark road: how much of the sky they leave. high: metres above the street. */
vec3 street(vec3 r, float high) {
  float az = atan(r.z, r.x) * 5.4, leaf = vn(vec2(az * 6., r.y * 30.)), tree = (4. + 9. * vn(vec2(az * 1.3, 3.)) - high) / 24. + (leaf - .5) * .14;
  return mix(mix(vec3(1.), vec3(.11, .16, .075) * (.5 + 1.1 * leaf), smoothstep(.015, -.015, r.y - tree)), vec3(.2, .2, .19), smoothstep(-.02, -.06, r.y + max(0., high) / 24.));
}
/* Colour and brightness of a room with its lights on. */
vec3 room(vec2 id, float share, float seed, float cool) {
  float r = h1(id + seed * 1.7), t = h1(id + 9.1), on = step(r, share) * smoothstep(.2 + .4 * t, .4 + .4 * t, uNight), k = fract(h1(vec2(seed, 2.2)) + (h1(id.yx + 4.3) - .5) * .3);   // one building mostly has one kind of lamp
  return on * mix(mix(vec3(1., .66, .36), vec3(1., .9, .74), k), vec3(.78, .91, 1.), step(1. - cool, k)) * (.45 + .55 * h1(id + 2.7));
}
/* Offices light whole floors or none: the lamps of a floor and how much of it is on. id: part of about 9 m and floor; w: floors in a pixel, from very far only the dark and the lit parts of the tower are left. */
vec4 floors(vec2 id, float seed, float share, float w) {
  float k = fract(h1(vec2(seed, 2.2)) + (h1(vec2(id.y, seed + 3.)) - .5) * .5), part = h1(vec2(floor(id.y / 6.), seed + 9.)), on = step(h1(vec2(id.y * 1.37, seed + 4.)), share) * step(.12, h1(id * 1.3 + seed));
  return vec4(mix(vec3(1., .86, .66), vec3(.86, .95, 1.), step(.5, k)), mix(.07 + .85 * on, share * (.16 + 1.8 * part * part), smoothstep(.5, 1.3, w)));
}
/* What the look meets behind a pane. p = the spot on the glass in metres from the lower left corner of a room (box: its width and height); d = the look: right, up, inwards.
   rgb = paint, a = the light on it (the lamps themselves are far above 1). shop: 0 an office, 1 the shops of a mall, 2 to 5 halls that fill their storey (office lobby, hotel, cable cars, food court), 6 restaurants, 7 shops under flats.
   id.x counts the rooms along the wall: twenty-four shops before one comes again. */
${G("MALL",me)}
${G("TOWN",pe)}
${G("HALL",["reception","hotelhall","cablehall","foodcourt"])}
${G("EAT","dining restaurant dining cafe".split(" "))}
vec4 behind(vec2 p, vec2 box, float deep, vec3 d, vec2 id, float shop) {
  d.z = max(d.z, .06); vec2 s = step(vec2(0.), d.xy); d.xy += (s * 2. - 1.) * 1e-3;
  vec2 a = (s * box - p) / d.xy; float e = deep / d.z, t = min(min(a.x, a.y), e), r = h1(id + 2.9), up; vec3 h = vec3(p, 0.) + d * t; vec2 w = t == e ? h.xy : h.zy, k; up = clamp(h.y / box.y, 0., 1.);
  if (t == a.y) {
    if (s.y < .5) return vec4(mix(vec3(.24, .2, .16), vec3(.4, .39, .37), step(.5, r)), .75);
    k = abs(fract(vec2(h.x / 1.5, h.z / 2.1)) - .5); return vec4(vec3(.62), .7 + 3. * smoothstep(.3, .24, k.x) * smoothstep(.36, .3, k.y));
  }
  if (shop > .5) {      // the shops of world/facades.js: the back wall of a trade, along the sides too, and what stands in the window before it
    float who = shop < 1.5 ? MALL[int(mod(id.x * 7. + id.y * 5. + .1, 24.))] : shop > 6.5 ? TOWN[int(mod(id.x * 5. + id.y * 3. + .1, 16.))] : shop > 5.5 ? EAT[int(mod(id.x + .1, 4.))] : shop > 4.5 && mod(id.x, 2.) > .5 ? ${U("canteen")} : HALL[int(shop) - 2], tall = shop > 1.5 && shop < 5.5 ? box.y : min(box.y, 3.9); vec2 g = vec2(box.x, tall), gx = lDx / g, gy = lDy / g, o = p + d.xy * (.5 / d.z);
    vec3 b = w.y > tall ? vec3(.2) : textureGrad(uShop, vec3(clamp(vec2(t == e ? h.x / box.x : fract(h.z / box.x), w.y / tall), .004, .996), who * 2.), gx, gy).rgb; float a_ = .75 + .35 * up - .25 * h.z / deep;
    if (o.x > 0. && o.x < box.x && o.y > 0. && o.y < tall && h.z > .5) { vec4 i = textureGrad(uShop, vec3(clamp(o / g, .004, .996), who * 2. + 1.), gx, gy); b = mix(b, i.rgb, i.a); a_ = mix(a_, 1., i.a); }
    return vec4(b * 1.5, a_);
  }
  vec3 c = mix(vec3(.48, .46, .42), .34 + .22 * cos(6.2832 * (r + vec3(0., .33, .67))), .2); k = floor(w * vec2(1.3, 2.2) + r * 7.); float n = h1(k + id), m = h1(vec2(floor(w.x * 1.7 + r * 5.), 4.) + id);
  c *= mix(.42, 1., smoothstep(-.05, .05, w.y - .7 - .9 * m * step(.45, m)));      // desks, chairs, heads
  return vec4(c, (.5 + .6 * up) * (1. - .4 * h.z / deep));
}
/* The hall of an office tower or a big hotel: one tall room along the whole front, stone at the back with a desk, lifts or a green wall in it, lamps in the ceiling, a few people on a polished floor.
   p = along the wall and up, both from the start of the glass; d as above. */
vec4 hall(vec2 p, float high, vec3 d, float seed) {
  d.z = max(d.z, .06); d.y += (step(0., d.y) * 2. - 1.) * 1e-3; float deep = 8., e = deep / d.z, r = h1(vec2(seed, 5.5)), t = min(((d.y > 0. ? high : 0.) - p.y) / d.y, e); vec3 h = vec3(p, 0.) + d * t, stone = r < .3 ? vec3(.72, .68, .6) : r < .5 ? vec3(.5, .51, .52) : r < .7 ? vec3(.62, .55, .46) : r < .85 ? vec3(.3, .28, .27) : vec3(.74, .74, .72), c; float a;
  #define WHO(x) (h1(vec2(floor((x) / 9.), seed)) < .36 ? ${U("lobby0")} : h1(vec2(floor((x) / 9.), seed)) < .62 ? ${U("lobby1")} : h1(vec2(floor((x) / 9.), seed)) < .74 ? ${U("lobby2")} : ${U("lobby3")})
  vec2 k = vec2(9., 4.5), gx = lDx / k, gy = lDy / k;
  if (t < e) {
    if (d.y < 0.) { vec2 j = abs(fract(h.xz / 1.2) - .5); c = stone * .55 * (1. - .15 * step(.488, max(j.x, j.y))) + .16 * smoothstep(3., 0., h.z); a = .8; }
    else { vec2 j = abs(fract(vec2(h.x / 2.4, h.z / 2. + .2)) - .5) * vec2(2.4, 2.); c = vec3(.8); a = .62 + 3.4 * smoothstep(.17, .1, length(j)) + .9 * smoothstep(.25, .05, abs(h.z - 6.9)); }
  } else {
    float w = WHO(h.x), v = h.y / 4.5; vec2 j = abs(fract(vec2(h.x / 2.25, h.y / 1.5)) - .5); c = stone * (1. - .22 * step(.49, max(j.x, j.y))) * (.94 + .1 * h1(floor(vec2(h.x / 2.25, h.y / 1.5)) + seed)); a = .66 + .4 * smoothstep(high - 3.5, high, h.y) + .2 * smoothstep(3., 0., h.y);
    if (v < 1. && w < ${U("lobby3")} - .5) c = mix(c, textureGrad(uShop, vec3(clamp(vec2(fract(h.x / 9.), v), .004, .996), w * 2.), gx, gy).rgb * mix(vec3(1.), stone * 1.5, w < ${U("lobby0")} + .5 ? .7 : 0.), smoothstep(1., .97, v));
  }
  vec2 o = p + d.xy * (1.4 / d.z); if (t * d.z > 1.4 && o.y > 0. && o.y < 4.5) { vec4 i = textureGrad(uShop, vec3(clamp(vec2(fract(o.x / 9.), o.y / 4.5), .004, .996), WHO(o.x) * 2. + 1.), gx, gy); c = mix(c, i.rgb, i.a); a = mix(a, .85, i.a); }
  return vec4(c, a);
}
/* Advert k at p on a wall of S metres: the whole of it always shows, and its plain margin goes on to the edge of the wall. go: it comes slowly nearer. */
vec3 advert(float k, vec2 p, vec2 S, float go) {
  float s = min(S.x / 1.88, S.y) * (1. + .05 * go), n = mod(k, 8.); vec2 q = (p - S * .5) / s * vec2(.5, 1.) + .5, at = vec2(mod(n, 2.), floor(n * .5)), r = vec2(.25, -.25) / s; q = clamp(q, vec2(.004, .008), vec2(.996, .992));
  return textureGrad(uAds, (at + vec2(q.x, 1. - q.y)) * vec2(.5, .25), lDx * r, lDy * r).rgb;
}
void landmark(inout vec4 outColour) {
  float kind = floor(vP.z + .5), seed = floor(vP.w + .5), share = floor(vB.a * 255. + .5) / 255., f = vF.z, g = vF.w; vec2 size = max(vF.xy, vec2(.02));
  vec3 A = lin(vA.rgb), B = lin(vB.rgb), N = normalize(vWN + vec3(0., 1e-5, 0.)), V = normalize(vWP - cameraPosition);
#ifdef TWO
  if (!gl_FrontFacing) N = -N;
#endif
  vec3 T = abs(N.y) > .95 ? vec3(1., 0., 0.) : normalize(vec3(N.z, 0., -N.x)), U = cross(N, T), col = A; lN = N; lTint = A; lDx = dFdx(vU); lDy = dFdy(vU);
  vec2 px = max(fwidth(vU), vec2(1e-4)), q = vU / size, w = px / size, id = floor(q); float far = smoothstep(.25, 1.1, max(w.x, w.y)), flood = vA.a, dusk = smoothstep(.2, .7, uNight);
  lRough = vP.x; lMetal = vP.y; lGlass = 0.; lEmit = vec3(0.); lBend = vec3(0.);
  float dirt = vn(vec2(vU.x * .9, vU.y * .11) + seed) * .6 + vn(vU * .23 + seed) * .4, dist = length(vWP - cameraPosition);
#ifdef CLEAR
  outColour.a = vA.a; flood = 0.;
#endif
  if (kind < .5) {                                   // stone, concrete, render, metal: joints and weather
    col *= 1. - share * .5 * (dirt - .35) - .07 * share * vn(vU * 5.) * (1. - smoothstep(20., 90., dist)); lRough = clamp(lRough + .12 * (dirt - .5), .05, 1.);
    vec2 z = vec2(vF.x > .05 ? per(q.x, 0., min(.5, .02 / size.x), w.x) : 0., vF.y > .05 ? per(q.y, 0., min(.5, .02 / size.y), w.y) : 0.); col *= (1. - .5 * max(z.x, z.y)) * (1. + (vF.x + vF.y > .1 ? .12 * (h1(id + seed) - .5) * (1. - far) : 0.));
  } else if (kind < 1.5) {                           // curtain wall: f of each floor is slab, g mullion width (1 = 2.56 m; .5 more = a hall behind it, one cell high), B mullions
    float big = step(.505, g), bar = (g - .5 * big) * 2.56, tall = mix(size.y, 3.2, big), mu = 1. - (1. - per(q.x + bar / size.x * .5, 0., min(.6, bar / size.x), w.x)) * (1. - per(vU.y / tall + bar / tall * .4, 0., min(.6, bar * .8 / tall), px.y / tall)), sp = per(q.y, 0., f, w.y), rn = h1(id + seed), y = fract(q.y);
    float sell = step(.97, share) * (1. - big) * (256. - floor(share * 255. + .5)), wide = sell > 1.5 && sell < 5.5 ? max(2., floor(size.y * 2. / size.x + .5)) : 3.; vec2 cell = vec2(floor(q.x / wide), id.y); vec4 fl = floors(vec2(floor(vU.x / 9.), id.y), seed, share, w.y); float busy = share > .79 ? share : fl.a, bl = step(.78, h1(cell + 5.)) * step(1. - h1(cell + 6.) * .8, y) * (1. - far);
    float shop = step(.97, share) * (1. - big), close = mix(1. - far, 1., big) * (1. - smoothstep(110., 260., dist)) * step(abs(N.y), .6); vec4 b = vec4(.62, .62, .62, .5 + 1.4 * smoothstep(.45, 1., y));
    if (big > .5) { bl = 0.; if (close > .01) b = mix(b, hall(vU, size.y, vec3(dot(V, T), dot(V, U), -dot(V, N)), seed), close); }
    else if (close > .01) b = mix(b, behind(vec2(fract(q.x / wide) * wide * size.x, max(0., y - f) * size.y), vec2(wide * size.x, (1. - f) * size.y), 5.5 + 2. * shop, vec3(dot(V, T), dot(V, U), -dot(V, N)), cell + vec2(seed * shop, 0.), sell), close);
    col = mix(mix(A * mix(.16 + .1 * rn, .21, far), b.rgb * (.35 + A) * (.2 + .2 * max(shop, big)) * min(b.a, 1.), close * (.55 + .3 * max(shop, big))) + vec3(.3, .29, .27) * bl * .3, A * .4 + .01, sp); lGlass = (1. - mu) * (1. - .25 * sp);
    lBend = ((T * (h1(id + 1.3) - .5) + U * (h1(id + 7.7) - .5)) * .014 + T * sin(fract(q.x) * 6.2832) * .004) * (1. - far) * lGlass;
    vec3 on = room(cell, busy, seed, .5) * .75; if (shop > .5) on = mix(vec3(1., .82, .6), vec3(.95, .97, 1.), h1(cell + 6.6)) * (.55 + .5 * h1(cell + 1.7)) * mix(.7, .8, uNight);   // shops keep their lamps on by day
    if (big > .5) on = vec3(1., .9, .76) * mix(.34, .62, uNight);
    lEmit = mix(on * b.rgb * b.a * mix(1., .35, bl), (share > .79 ? vec3(1., .88, .7) : fl.rgb) * busy * .5 * mix(dusk, 1., shop * .1), far) * (1. - sp) * (1. - mu) * .62;
    col = mix(col, B, mu); lRough = mix(lRough, .45, mu); lMetal *= mu;
  } else if (kind < 4.5) {                           // walls with windows set back in them: f wide, g high. 3 round heads, 4 shutters
    float deep = .3 * (1. - smoothstep(60., 220., dist)), full = step(.985, f); vec2 lo = vec2(.5 - f * .5, (1. - g) * .42), hi = vec2(.5 + f * .5, lo.y + g), d = vec2(dot(V, T), dot(V, U)) / max(.22, -dot(V, N)), c = q - id, e = (vU + d * deep) / size - id;
    float open = (full > .5 ? 1. : per(q.x, lo.x, hi.x, w.x)) * per(q.y, lo.y, hi.y, w.y), in1 = step(lo.y, e.y) * step(e.y, hi.y) * (full > .5 ? 1. : step(lo.x, e.x) * step(e.x, hi.x));
    if (kind > 2.5 && f < .985) {
      float r = f * .5 * size.x, top = hi.y * size.y - r; vec2 m = (c - vec2(.5, 0.)) * size - vec2(0., top); open *= mix(m.y > 0. ? clamp(.5 - (length(m) - r) / max(px.x, px.y), 0., 1.) : 1., .9, far);
      m = (e - vec2(.5, 0.)) * size - vec2(0., top); if (m.y > 0. && length(m) > r) in1 = 0.;
    }
    in1 = mix(in1, 1., far); float y = clamp((e.y - lo.y) / g, 0., 1.), x = full > .5 ? fract(e.x) : (e.x - lo.x) / f, rn = h1(id + seed); vec3 pane;
    col = A * (1. - .16 * (dirt - .4) - .05 * vn(vU * 4.) * (1. - smoothstep(20., 90., dist)));
    if (kind > 3.5) { float sl = per(e.y * size.y / .09, 0., .6, px.y / .09); pane = B * (.55 + .5 * sl) * (.45 + .55 * step(.03, abs(x - .5)));
      if (seed > 250.) {      // the leaves stand open: glass in the middle, a coloured leaf on either side (rainbowAt in kit-2.js)
        float leaf = step(.235, abs(x - .5)), up = step(2.5, id.y), s = mix(.55, .78, up); vec3 r = mix(vec3(1.), clamp(abs(mod(fract(id.x * .053 + id.y * .035) * 6. + vec3(0., 4., 2.), 6.) - 3.) - 1., 0., 1.), s) * mix(.84, .78, up); in1 = mix(in1, 1., leaf);
        pane = mix(B * (.35 + .4 * h1(id + seed)), lin(r) * (.6 + .45 * sl), leaf); lGlass = (1. - leaf) * open * .7; lEmit = room(id, share, seed, 0.) * open * (1. - leaf) * .5; }
      else lEmit = room(id, share, seed, 0.) * open * in1 * (1. - sl) * .4;
      lRough = mix(lRough, .7, open); }
    else {
      float n = max(1., floor((full > .5 ? 1. : f) * size.x / 1.1 + .5)), W = full > .5 ? size.x : f * size.x, fr = (1. - (1. - per(x * n, 0., min(.5, .06 / W * n), max(1e-3, w.x / (full > .5 ? 1. : f) * n))) * (1. - per(y + .001, 0., .06 / (g * size.y), max(1e-3, w.y / g)))) * (1. - far);
      float cu = step(.7, h1(id + 3.3)) * step(1. - h1(id + 8.2) * .7, y); pane = mix(B * (.25 + .3 * rn), vec3(.42, .4, .36), cu * .6 * (1. - far * .5)) * (.4 + .6 * smoothstep(1., .7, y));
      float close = (1. - far) * (1. - smoothstep(60., 170., dist)); vec4 b = vec4(.62, .62, .62, .7 + 1.1 * y); vec2 hole = vec2(W, g * size.y);
      if (close > .01) b = mix(b, behind(vec2(x, y) * hole + vec2(.7, .8), hole + vec2(1.4, 1.3), 4.2, vec3(dot(V, T), dot(V, U), -dot(V, N)), id, 0.), close); pane += b.rgb * min(b.a, 1.) * .07 * close * (1. - cu);
      lGlass = open * in1 * (1. - fr) * .8; lRough = mix(lRough, .12, lGlass); lMetal *= 1. - open; lBend = (T * (h1(id + 1.3) - .5) + U * (h1(id + 7.7) - .5)) * .016 * lGlass * (1. - far);
      lEmit = mix(room(id, share, seed, .12) * mix(b.rgb * b.a * 1.35, vec3(.62, .56, .46), cu), vec3(1., .82, .58) * share * .5 * dusk * mix(2. * step(.5, h1(floor(id / vec2(3., 1.)) + seed)), .3 + 1.4 * h1(floor(id / vec2(9., 5.)) + seed), smoothstep(.6, 1.6, max(w.x / 3., w.y))), far) * lGlass * .7; pane = mix(pane, A * .4 + .22, fr);
    }
    col = mix(col, mix(A * .42, pane, in1), open);
  } else if (kind < 5.5) {                           // LED wall: one advert after another, each as large as the wall (kit-2.js packs its size in eighths), f its brightness
    vec2 S = g > .5 ? size * 8. : vec2(20., 10.), p = g > .5 ? vU : mod(vU, S), n = max(vec2(1.), floor(vec2(S.x / S.y, S.y / S.x * 1.6) / 2.4 + .5)), i = min(floor(p / S * n), n - 1.); S /= n; p -= i * S;      // a very long or tall one shows several
    float t = uClock / 9. + seed * 1.37 + .31 * (i.x + i.y), k = floor(t) + 3. * (i.x + i.y), go = fract(t); vec3 c = advert(k, p, S, go);
    if (go > .93) c = mix(c, advert(k + 1., p, S, 0.), step(p.x / S.x, (go - .93) / .07));
    float seam = 1. - .1 * max(per(vU.x / .96, 0., .03, px.x / .96), per(vU.y / .96, 0., .03, px.y / .96)), dots = mix(.4 + 2.4 * per(vU.x / .05, 0., .5, px.x / .05) * per(vU.y / .05, 0., .5, px.y / .05), 1., smoothstep(.15, .6, px.x / .05)); col = vec3(.015); lEmit = lin(c) * seam * dots * mix(1., .46, uNight) * f; lGlass = .25;
  } else if (kind < 6.5) {                           // lamps; seen from below a white ceiling with round lights let into it
    float down = step(N.y, -.6), pw = max(px.x, px.y), spot = down * (1. - smoothstep(.13 - pw, .13 + pw, length(fract(vWP.xz / 3.2) * 3.2 - 1.6))) * (1. - smoothstep(.2, .6, pw));
    col = mix(A, vec3(.86), down * .8) * .75; lEmit = A * f * 2. * (1. - down * .2 + spot * 3.) * smoothstep(.15, .5, uNight);
  } else if (kind < 7.5) {                           // roof tiles: round ridges running down the slope
    float s = sin(q.x * 6.2832), k = 1. - smoothstep(.2, .7, w.x); col *= (1. + .22 * s * k) * (1. - .35 * per(q.y, 0., .16, w.y)) * (.86 + .28 * h1(id + seed) * (1. - far) + .16 * (dirt - .3)); lBend = normalize(cross(vec3(0., 1., 0.), N) + vec3(1e-4, 0., 0.)) * cos(q.x * 6.2832) * .5 * k;
  } else if (kind < 8.5) {                           // leaves
    float a = vn(vWP.xz * 1.9 + vWP.y * 1.3), b = vn(vWP.zy * 5.5 + vWP.x * 3.1), k = 1. - smoothstep(60., 260., dist), d = vn(vWP.xy * 9. + vWP.z * 6.7), e = abs(dot(N, V)); if (f > .5 && dist < 260. && mix(.5, d * .7 + b * .3, k) > .3 + 1.5 * e) discard;
    col = mix(A * .85, B * vec3(.5, .56, .6), smoothstep(.25, .8, a * .5 + b * .3 + d * .2)) * (.32 + .55 * mix(.5, b, k) + .5 * mix(.5, d, k)); lBend = (vec3(a + d, b + d, vn(vWP.xy * 4.3) + d) - 1.) * .9 * k;
  } else if (kind < 9.5) {                           // bars, louvres, mesh: f covered by A, B behind
    float x = vF.x > .05 ? per(q.x, 0., f, w.x) : 0., y = vF.y > .05 ? per(q.y, 0., f, w.y) : 0., c = 1. - (1. - x) * (1. - y), sh = vF.y > .05 ? mix(.5 + .5 * smoothstep(0., f, fract(q.y)), .78, far) : mix(.7 + .3 * smoothstep(0., f, fract(q.x)), .85, far); col = mix(B * .6, A * sh, c) * (1. - .2 * (dirt - .4)); float some = share < .34 && abs(vWN.y) < .5 ? mix(step(h1(floor(vU / vec2(5.6, 4.)) + seed), share), share, smoothstep(.5, 1.6, max(px.x / 5.6, px.y / 4.))) : share; lEmit = vec3(1., .85, .62) * some * (1. - c) * dusk;      // a wall of blades has rooms behind it, some lit and some not
    if (seed > 240.) { float g1 = vn(vU * vec2(.55, .2) + seed) * .62 + vn(vU * vec2(2.6, 1.3)) * .38, g2 = vn(vU * 7.), up = fract(vU.y / 14.), k = smoothstep(.0, .08, g1 + .2 * g2 - .5 - .28 * up); col = mix(col, vec3(.045, .085, .02) * (.5 + 1.3 * g2) + vec3(.03, .035, 0.) * g1, k); lRough = mix(lRough, .9, k); lMetal *= 1. - k; lBend += (vec3(g2, vn(vU * 6. + 4.), g1) - .5) * k; }
  } else if (kind < 10.5) {                          // honeycomb over glass
    vec2 p = vU / size.x, r = vec2(1., 1.7320508), a = mod(p, r) - r * .5, b = mod(p - r * .5, r) - r * .5, c = dot(a, a) < dot(b, b) ? a : b, hid = floor((p - c) * 7. + .5); c = abs(c); float e = .5 - max(dot(c, vec2(.5, .8660254)), c.x), ww = max(px.x, px.y) / size.x, fr = mix(1. - smoothstep(f * .5 - ww * .7, f * .5 + ww * .7, e), f * 1.9, smoothstep(.5, 1.6, ww));
    float mu = per(vU.y / size.y, 0., .16, px.y / size.y); col = mix(A * .22 * (.8 + .4 * h1(hid + seed)), A * .45, mu); lGlass = 1. - fr; vec2 rid = g > 0. ? vec2(floor(vU.x / 5.4), floor(vU.y / size.y)) : hid; lEmit = mix(room(rid, share, seed, .3) * (g > 0. ? .5 + .8 * fract(vU.y / size.y) : 1.), vec3(1., .86, .66) * share * .5 * dusk, far) * (1. - fr) * (1. - mu) * .4;      // a folded skin hangs in front of whole rooms
    col = mix(col, B * mix(.5 + .5 * smoothstep(0., f * .5, e), .85, far), fr); lRough = mix(lRough, .45, fr); lMetal *= fr; lBend = (T * (h1(hid) - .5) + U * (h1(hid + 7.) - .5)) * .016 * (1. - fr);
    if (g > 0.) { vec2 d = dot(a, a) < dot(b, b) ? a : b; float s = floor(atan(d.y, d.x + 1e-5) / 2.0944 + 1.5), k = 1. - far; lBend = (T * cos(s * 2.0944 + .5) + U * sin(s * 2.0944 + .5)) * g * .5 * (1. - fr) * k; col *= mix(1., .7 + .3 * s, (1. - fr) * k); }      // each cell is folded: three panes that lean their own way
  } else if (kind < 11.5) {                          // falling water
    float a = vn(vec2(vU.x * 2.2, vU.y * .35 + uClock * 5.)), b = vn(vec2(vU.x * 7., vU.y * .8 + uClock * 8.)); col = A * (.5 + .6 * a * b + .3 * a); lEmit = col * (.03 + .4 * uNight * vec3(.5, .7, 1.));
#ifdef CLEAR
    outColour.a *= smoothstep(.1, .8, a * .6 + b * .6);
#endif
  } else if (kind > 13.5) {                          // free-shaped openings: a bent, tilted round shape in every cell, rim and glass behind it
    float deep = .5 * (1. - smoothstep(80., 260., dist)), ww = max(px.x, px.y); vec2 d = vec2(dot(V, T), dot(V, U)) / max(.22, -dot(V, N)); float o[2]; vec2 rel, r2; float rn = h1(id + seed), big = step(share < .5 ? .5 : .16, h1(id + seed + 5.1));
    for (int i = 0; i < 2; i++) { vec2 e = vU + d * deep * float(i), c = (id + .5) * size; rel = e - c - size * vec2(h1(id + 1.7) - .5, h1(id + 4.4) - .5) * vec2(1. - f, 1. - g) * .9; float t = (h1(id + 8.3) - .5) * .7; rel = mat2(cos(t), sin(t), -sin(t), cos(t)) * rel; r2 = size * .5 * vec2(f * (.62 + .38 * h1(id + 3.1)), g * (.6 + .4 * h1(id + 6.6)));
      rel.y += .12 * size.y * sin(rel.x / size.x * 5. + rn * 6.); vec2 k = abs(rel) / r2; o[i] = (pow(pow(k.x, 2.6) + pow(k.y, 2.6), 1. / 2.6) - 1.) * min(r2.x, r2.y); }
    float open = clamp(.5 - o[0] / ww, 0., 1.) * big, in1 = clamp(.5 - o[1] / ww, 0., 1.), rim = smoothstep(.5, .1, abs(o[0])) * (1. - far); col = A * (1. - .14 * (dirt - .4) - .04 * vn(vU * 4.)) * (1. + .1 * rim);
    vec4 b = behind(mod(vU, size), size, 5., vec3(dot(V, T), dot(V, U), -dot(V, N)), id, 0.); float mu = per(vU.x / 2.2, 0., .04, px.x / 2.2); vec3 pane = mix(B * (.25 + .2 * rn) + b.rgb * min(b.a, 1.) * .1, A * .3, mu); lGlass = open * in1 * (1. - mu) * .8; lRough = mix(lRough, .12, lGlass);
    lEmit = mix(room(id, share, seed, .1) * b.rgb * b.a * 1.2, vec3(1., .84, .62) * share * .4 * dusk, far) * lGlass * .8; col = mix(col, mix(A * .5, pane, in1), open);
  } else if (kind > 12.5) {                          // containers: a colour each, ribbed steel, a dark gap round every one
    float r = h1(id + seed * 3.1), s = h1(id.yx + 5.7), gap = 1. - (1. - per(q.x, 0., .4 / size.x, w.x)) * (1. - per(q.y, 0., .06 / size.y, w.y)), k = 1. - smoothstep(.3, .9, max(px.x, px.y) / .28);
    col = r < .16 ? vec3(.02, .12, .33) : r < .3 ? vec3(.33, .045, .03) : r < .42 ? vec3(.55, .16, .025) : r < .52 ? vec3(.02, .16, .1) : r < .62 ? vec3(.32, .5, .58) : r < .7 ? vec3(.42, .03, .16) : r < .8 ? vec3(.5) : r < .9 ? vec3(.19, .2, .21) : vec3(.16, .06, .035);
    col = mix(col * (.7 + .5 * s) * (1. - .35 * (dirt - .3)), vec3(.13, .125, .12), far * .45); col *= (1. + .16 * sin(vU.x * 22.4) * k) * (1. - .85 * gap); lBend = T * cos(vU.x * 22.4) * .4 * k * (1. - gap);
  } else {                                           // lettering
#ifdef TWO
    float k = texture2D(uFont, vU).r; if (k < .5) discard; col = A; lEmit = A * mix(.04, f, dusk) * 1.4;
#endif
  }
  flood *= .45 + .75 * (max(0., dot(N, vec3(.6, -.7, .39))) + max(0., dot(N, vec3(-.6, -.53, -.6))));      // two rows of lamps, so that carving still has a lit and a dark side
  lEmit += col * vec3(1., .74, .45) * flood * .62 * dusk * (.16 + .84 * exp(-max(0., vU.y) * .075) * mix(.72 + .28 * cos(vU.x * .9), .72, far));   // floodlights along the foot of the wall
  if (!(dot(col, vec3(1.)) + dot(lEmit, vec3(1.)) + dot(abs(lBend), vec3(1.)) < 1e4)) { col = vec3(.2); lEmit = lBend = vec3(0.); }   // one bad pixel would spread over the whole picture through the glow
  outColour.rgb = col;
}
`,Me=Object.freeze(Object.defineProperty({__proto__:null,dress:ze,extra:re,tileSkin:we},Symbol.toStringTag,{value:"Module"}));export{Me as _,Te as a,_e as b,ze as d,re as e,we as t};
