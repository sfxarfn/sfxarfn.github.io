import{V as te,f as oe,S as ae,g as ie,T as se,N as U,v as re,aH as $,aI as I,a0 as J,Y as Q,bg as ne,j as le,a6 as ce,bh as he,bi as fe,a2 as de}from"./city-CRDJI8cc.js";import{T as Y,A as me,S as pe}from"./styles-DKZUbw12.js";import{solid as xe}from"./light-DAm-2vFs.js";import{SKY_GLSL as ye}from"./sky-AWk0nDVG.js";const V=16,Z=Object.keys(Y),ve=m=>new re(m).convertSRGBToLinear();function ge(m){const p=e=>{const r=m.indexOf(e);if(r<0)throw new Error("facade: no picture called "+e);return r},v=Object.values(pe),n=new Float32Array(v.length*V*4),d=(e,r,l)=>n.set(l,(r*v.length+e)*4),h=e=>{const r=e.filter(l=>m.includes(l));return r.length||!e.length?r:[p(e[0])]};v.forEach((e,r)=>{e={...e,pic:h(e.pic),back:h(e.back)};const l=f=>Array.from({length:8},(s,t)=>f.length?p(f[t%f.length]):0),i=l(e.pic),a=l(e.back);d(r,0,[e.pic.length,e.back.length,e.mark,e.pic.some(f=>/^(shopUp|nyonya|new2|worship|gable)/.test(f))?1:0]),d(r,1,e.hole),d(r,2,[e.deep,e.on,e.rail,e.railTop]),d(r,3,[e.arch,e.by,e.lit,e.warm]),d(r,4,[e.lamp,e.day,e.room,e.shine]),d(r,5,e.sign?[e.sign[0],e.sign[1],e.tongue,1]:[0,0,0,0]),d(r,6,i.slice(0,4)),d(r,7,i.slice(4)),d(r,8,a.slice(0,4)),d(r,9,a.slice(4));const w=e.shops?e.shops.split(" "):[],L=Array.from({length:16},(f,s)=>w.length?Z.indexOf(w[s%w.length]):0);if(L.includes(-1))throw new Error("facade: no such trade in "+e.shops);[10,11,14,15].forEach((f,s)=>d(r,f,L.slice(s*4,s*4+4))),d(r,12,[e.front,e.life,e.wash,e.tilt]),d(r,13,[w.length?e.far:0,e.through,e.shut,e.each])});const o=new $(n,v.length,V,I,ne);return o.needsUpdate=!0,o}function we(m=256){const p=new Uint8Array(m*m*4);let v=9;const n=()=>(v=v*16807%2147483647)/2147483647,d=(l,i)=>{const a=Float32Array.from({length:l*i},n);return(w,L)=>{const f=w*l/m,s=L*i/m,t=Math.floor(f),z=Math.floor(s),k=f-t,y=s-z,_=k*k*(3-2*k),B=y*y*(3-2*y),u=(S,q)=>a[q%i*l+S%l];return(u(t,z)*(1-_)+u(t+1,z)*_)*(1-B)+(u(t,z+1)*(1-_)+u(t+1,z+1)*_)*B}},h=[d(8,8),d(16,16),d(32,32),d(64,64)],o=[d(64,4),d(128,6),d(32,3)],e=[d(4,4),d(8,8),d(16,16)];for(let l=0,i=0;l<m;l++)for(let a=0;a<m;a++)p[i++]=255*(h[0](a,l)*.4+h[1](a,l)*.3+h[2](a,l)*.2+h[3](a,l)*.1),p[i++]=255*(o[0](a,l)*.4+o[1](a,l)*.35+o[2](a,l)*.25),p[i++]=255*n(),p[i++]=255*(e[0](a,l)*.5+e[1](a,l)*.3+e[2](a,l)*.2);const r=new $(p,m,m,I);return r.wrapS=r.wrapT=J,r.minFilter=U,r.magFilter=Q,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}async function ue(m,p){const v=await(await fetch(m+"facade.json")).json(),n=async g=>createImageBitmap(await(await fetch(m+g)).blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),[d,h,o,e,r]=await Promise.all(["color.webp","mask.webp","glyph.webp","shops.webp","shops2.webp"].map(n)),l=v.layers.length,{cols:i,rows:a,cell:w,mask:L,gap:f}=v,s={low:128,medium:256,high:384,ultra:512}[p.tier]||256,t=Math.min(s,256),z=new Uint8Array(s*s*4*l),k=new Uint8Array(t*t*4*l),y=new Float32Array(t*t),_=(g,T=g)=>{const R=document.createElement("canvas");R.width=g,R.height=T;const C=R.getContext("2d",{willReadFrequently:!0});return C.imageSmoothingQuality="high",(M,b,N,K)=>(C.drawImage(M,b,N,K,K*T/g,0,0,g,T),C.getImageData(0,0,g,T).data)},B=_(s),u=_(t);for(let g=0;g<l;g++){const T=g%i,R=Math.floor(g/i),C=g*s*s*4,M=g*t*t*4,b=c=>[h,T*(L+2*f)+f,(c*a+R)*(L+2*f)+f,L],[N,K]=v.size[g];let H=B(d,T*(w+2*f)+f,R*(w+2*f)+f,w);for(let c=0;c<s;c++)for(let x=0,A=c*s*4,G=C+(s-1-c)*s*4;x<s;x++,A+=4,G+=4)z[G]=H[A],z[G+1]=H[A+1],z[G+2]=H[A+2];H=B(...b(2));for(let c=0;c<s;c++)for(let x=0,A=c*s*4,G=C+(s-1-c)*s*4+3;x<s;x++,A+=4,G+=4)z[G]=H[A];H=u(...b(1));for(let c=0;c<t;c++)for(let x=0;x<t;x++)y[(t-1-c)*t+x]=H[(c*t+x)*4]/255-.5;H=u(...b(0));const P=(c,x)=>Math.max(0,Math.min(255,127.5+60*c/x));for(let c=0;c<t;c++)for(let x=0;x<t;x++){const A=c*t+x,G=M+A*4;k[G]=H[((t-1-c)*t+x)*4],k[G+1]=P(y[c*t+(x+1)%t]-y[c*t+(x+t-1)%t],2*N/t),k[G+2]=P(y[(c+1)%t*t+x]-y[(c+t-1)%t*t+x],2*K/t),k[G+3]=(y[A]+.5)*255}g%12===11&&await new Promise(c=>setTimeout(c))}const{names:S,first:q,cols:F,wide:O}=v.shops,E={low:256,medium:384,high:512,ultra:512}[p.tier]||384,D=E/2,W=new Uint8Array(E*D*8*Z.length),ee=_(E,D);for(const[g,T]of Z.entries()){const R=S.indexOf(T);if(R<0)throw new Error("facade: no shop called "+T);const C=R>=q,M=C?R-q:R,b=N=>ee(C?r:e,M%F*O,(Math.floor(M/F)*3+N)*O/2,O);for(const[N,K]of[[1,0],[0,1],[2,1]]){const H=b(N);for(let P=0,c=0;P<D;P++)for(let x=0,A=((g*2+K)*D+D-1-P)*E*4;x<E;x++,c+=4,A+=4){if(N===2){W[A+3]=H[c];continue}W[A]=H[c],W[A+1]=H[c+1],W[A+2]=H[c+2],W[A+3]=255}}g%8===7&&await new Promise(N=>setTimeout(N))}const j=(g,T,R,C=T,M=l)=>{const b=new he(g,T,C,M);return b.format=I,b.type=fe,R&&(b.internalFormat=R),b.minFilter=U,b.magFilter=Q,b.wrapS=b.wrapT=C===T?J:de,b.generateMipmaps=!0,b.anisotropy=p.tier==="low"?2:p.tier==="ultra"?16:8,b.unpackAlignment=4,b.needsUpdate=!0,b},X=new se(o);return X.flipY=!1,X.generateMipmaps=!0,X.minFilter=U,X.anisotropy=8,X.needsUpdate=!0,{layers:v.layers,color:j(z,s,"SRGB8_ALPHA8"),mask:j(k,t),shops:j(W,E,"SRGB8_ALPHA8",D,Z.length*2),letters:X}}function be(m){const p=m.tier==="low"?1024:2048,v=document.createElement("canvas"),n=p/4,d=p*(m.tier==="medium"?1.5:2),h=d/Z.length;v.width=p,v.height=d;const o=v.getContext("2d",{willReadFrequently:!0}),e=(f,s)=>"bold "+f+"px "+(s?'Georgia, "Times New Roman", "Liberation Serif", "Noto Serif", serif':'Arial, Helvetica, "Liberation Sans", "Noto Sans", "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", "WenQuanYi Zen Hei", sans-serif'),r=f=>(o.clearRect(0,0,40,40),o.font=e(28),o.fillText(f,4,30),o.getImageData(0,0,40,40).data.join()),l=["","͸"].map(r),i={},a=f=>{var t;const s=f.codePointAt(0);return s<592?!0:i[t=s>>8>77?"han":s>>7]??(i[t]=!l.includes(r(f[0])))};o.textBaseline="middle";const w=(f,s,t,z,k,y)=>{o.font=e(z,y);const _=Math.min(1,k/(o.measureText(f).width||1));o.save(),o.translate(s,t),o.scale(Math.max(_,.6),1),_<.6&&(o.font=e(z*_/.6,y)),o.fillText(f,0,0),o.restore()};Z.forEach((f,s)=>{for(let t=0;t<4;t++){const z=Y[f].boards;if(!z.length)return;let[k,y,_,B]=z[t%z.length];y&&!a(y)&&(y="");const u=t*n,S=s*h,q=(t*3+s)%4,F=/[a-z]/.test(k)||(t+s)%5===0;o.save(),o.beginPath(),o.rect(u,S,n,h),o.clip();const O=o.createLinearGradient(0,S,0,S+h);o.fillStyle=_,o.fillRect(u,S,n,h),O.addColorStop(0,"rgba(255,255,255,.10)"),O.addColorStop(1,"rgba(0,0,0,.16)"),o.fillStyle=O,o.fillRect(u,S,n,h),o.fillStyle=B,o.strokeStyle=B,o.lineWidth=h*.035,q===1?o.strokeRect(u+n*.012,S+h*.1,n*.976,h*.8):q===2&&o.fillRect(u,S+h*.88,n,h*.05);const E=y&&y.codePointAt(0)>=592,D=S+h*.5;o.textAlign="center",y?E&&q%2===0?(w(y,u+n*.2,D,h*.66,n*.32),w(k,u+n*.67,D,h*.44,n*.56,F)):E?(w(k,u+n*.36,D,h*.46,n*.62,F),w(y,u+n*.84,D,h*.6,n*.26)):(w(k,u+n/2,S+h*.39,h*.5,n*.9,F),w(y,u+n/2,S+h*.76,h*.24,n*.8)):w(k,u+n/2,D,h*.6,n*.8,F),o.restore()}});const L=new le(v);return L.encoding=ce,L.minFilter=U,L.anisotropy=m.tier==="low"?2:8,L}const ze=`
vec3 sunOn( vec3 sun, vec3 paint ) {
  float hi = max( max( paint.r, max( paint.g, paint.b ) ), .004 ), k = min( 1., ( 1. - min( paint.r, min( paint.g, paint.b ) ) / hi ) * 1.7 ), w = dot( sun, vec3( .3, .59, .11 ) );
  return mix( sun, mix( vec3( w ), sun, .4 ) * pow( paint / hi, vec3( .6 ) ), k ) * mix( .76, 1., smoothstep( .16, .5, citySun.y ) );
}`,ke=`
attribute vec4 cel, aux, tint; varying vec4 fCel, fAux, fTint; varying vec3 fAt, fN;
`,Ae=`
precision highp sampler2DArray;
uniform sampler2DArray fcColor, fcMask, fcShop; uniform sampler2D fcStyle, fcNoise, fcBoard, sky; uniform vec4 fcTrade[ TRADES ]; uniform float skyTurn, skyLevel; uniform vec3 fcAccent[ 32 ];
varying vec4 fCel, fAux, fTint; varying vec3 fAt, fN;
${ye}${ze}
// What the light needs to know about the pixel, worked out by facade().
vec3 oCol, oN, oGlow, oMirror; float oRough, oGlass, oSun, oSky, oShine;
float fHash( vec2 p ) { p = fract( p * vec2( .1031, .1030 ) ); p += dot( p, p.yx + 33.33 ); return fract( ( p.x + p.y ) * p.y * 43.7 ); }
#define ROW( r ) texelFetch( fcStyle, ivec2( st, r ), 0 )
float pick( int st, int row, float k ) { vec4 v = texelFetch( fcStyle, ivec2( st, row + ( k > 3.5 ? 1 : 0 ) ), 0 ); int i = int( mod( k, 4. ) + .5 ); return i == 0 ? v.x : i == 1 ? v.y : i == 2 ? v.z : v.w; }
vec3 paint( vec4 c, vec3 wall, vec3 second, float two ) { return c.rgb * ( two > .5 ? ( c.a > .5 ? mix( second, wall, c.a * 2. - 1. ) : mix( vec3( 1. ), second, c.a * 2. ) ) : mix( vec3( 1. ), wall, c.a ) ); }

vec3 lampColour( float w ) { return mix( vec3( .80, .93, 1. ), w > .5 ? vec3( 1., .62, .29 ) : vec3( 1., .82, .60 ), w > .5 ? 1. : w * 2. ); }

// The light behind a window at night: its colour, and in w how strong. Families: every room its own lamp, warm, white in the kitchen, blue
// from the television. Offices: whole floors or nothing, each floor with its own lamps, and here and there somebody who stayed.
// far: 1 when a window is smaller than a pixel, then all of them give what they give together.
vec4 lamps( vec2 bay, float seed, float share, float warm, float life, float far ) {
  float h = fHash( bay + seed * 3.7 ), k = fHash( bay.yx * 1.7 + seed ), c = fHash( bay * 2.3 + 5. + seed * .11 );
  if ( life > 1.5 && life < 2.5 ) {
    float on = step( fHash( vec2( floor( ( bay.x + seed ) / 6. ), bay.y * 2.1 + seed ) ), fHash( vec2( bay.y * 1.37 + .5, seed * .61 ) ) < share * 1.05 ? .94 : .09 ); c = fHash( vec2( bay.y * .73 + 3., seed ) ) + ( warm - .15 ) * .5;
    float band = fHash( vec2( floor( bay.y / 5. ) * 3.1 + seed, seed * .37 ) );      // from very far the floors run together, but not the dark and the lit parts of a tower
    return vec4( mix( c < .42 ? vec3( .86, .95, 1. ) : c < .84 ? vec3( 1., .95, .85 ) : vec3( 1., .80, .56 ), vec3( 1., .94, .85 ), far ), mix( on * ( .8 + .3 * k ), share * ( .30 + 1.5 * band * band ), far ) );
  }
  if ( life > .5 && life < 1.5 ) return vec4( mix( c > .94 ? vec3( .42, .58, 1. ) : c < warm * .55 ? vec3( 1., .70, .38 ) : c < warm * .85 ? vec3( 1., .86, .66 ) : vec3( .90, .97, 1. ), vec3( 1., .82, .62 ), far ), mix( step( h, share * .95 ) * ( .4 + .65 * k ) * ( c > .94 ? .6 : 1. ), share * .68, far ) );
  return vec4( lampColour( clamp( warm + ( c - .5 ) * .5, 0., 1. ) ), mix( step( h, share ) * ( .35 + .8 * k * k ), share * .6, far ) );
}

// The street the glass looks at: towers of every height at every distance, the sky over them, the road below. y: how high we are.
vec3 mirrored( vec3 r, float seed, float y, float night ) {
  float az = atan( r.z, r.x ) * 5.4 + seed * .21, i = floor( az ), f = az - i, h = fHash( vec2( i, seed * .17 ) ), off = 28. + 90. * fHash( vec2( i, seed * .3 + 2. ) ), top = ( 10. + 130. * h * h - y ) / off, foot = - y / off;
  vec3 up = min( skyOpen( textureLod( sky, skyUv( normalize( vec3( r.x, max( r.y, .05 ), r.z ) ) ), 1.5 ).rgb ) * skyLevel, vec3( 1.1 ) ) * ( .62 + .38 * night );      // the picture itself is glaring at the horizon, and tinted glass takes a third of any sky
  up = mix( up, cityAir( r ), exp( - max( r.y, 0. ) * 14. ) * .92 );
  float wall = ( 1. - smoothstep( top - .012, top + .012, r.y ) ) * smoothstep( 0., .02, f ) * smoothstep( 1., .97, f );
  float open_ = .30 + .5 * fHash( vec2( i, 3. ) ), sunny = step( .5, fHash( vec2( i, 9. ) ) ); vec3 light = hemisphereLights[ 0 ].skyColor, sheet = light * open_ * .62 + directionalLights[ 0 ].color * .07 * sunny;
  float floors = ( r.y - foot ) * off / 3.6, bays = f * off * .19 / 3.4, wf = fwidth( floors ), wb = fwidth( bays ), g = mix( smoothstep( .35 - wf, .35 + wf, fract( floors ) ) * smoothstep( .25 - wb, .25 + wb, fract( bays ) ), .49, smoothstep( .25, .8, max( wf, wb ) ) ), on = step( .8, fHash( vec2( floor( floors ), floor( bays ) + i * 13. ) ) );
  sheet = mix( sheet, light * .16, g * .34 ) + lampColour( .5 ) * g * mix( on, .38, smoothstep( .12, .4, max( wf, wb ) ) ) * .13 * night;
  vec3 road = light * vec3( .20, .20, .19 ) + directionalLights[ 0 ].color * .05 + cityLamp * .10 * night;
  vec3 c = mix( mix( up, road, smoothstep( .01, -.02, r.y ) ), mix( sheet, cityAir( r ), .1 ), wall * smoothstep( foot - .02, foot, r.y ) );
  float leaf = texture2D( fcNoise, vec2( az * .16 + seed * .13, r.y * 1.1 ) ).r, tree = ( 5. + 9. * texture2D( fcNoise, vec2( az * .045, seed * .07 ) ).a - y ) / 24. + ( leaf - .5 ) * .16;      // the trees of the pavement stand before the houses over there
  return mix( c, light * vec3( .07, .105, .045 ) * ( .5 + 1.1 * leaf ), smoothstep( .012, -.012, r.y - tree ) * smoothstep( -.03 - y / 24., .01 - y / 24., r.y ) * .92 );
}

// Into a box behind the wall: where the ray stops, at once if it starts outside, as above a hung ceiling. at: metres in the bay (x, y) and into the wall (z). side: 0 back, 1 sides, 2 ceiling, 3 floor.
vec4 into( vec2 q, vec3 rd, vec4 box, float deep ) {
  float tz = deep / rd.z, tx = rd.x > 0. ? ( box.z - q.x ) / rd.x : ( box.x - q.x ) / min( rd.x, -1e-4 ), ty = rd.y > 0. ? ( box.w - q.y ) / rd.y : ( box.y - q.y ) / min( rd.y, -1e-4 );
  float t = max( 0., min( tz, min( tx, ty ) ) ); return vec4( q + rd.xy * t, rd.z * t, t == tz ? 0. : t == tx ? 1. : rd.y > 0. ? 2. : 3. );
}

// A shop, a lobby, the galleries of a mall. The eye comes through the pane at p (metres in the bay) and sees the back wall, the same shelves
// along the sides, the ceiling with its lamps, and on the way what stands behind the window. way: metres gone. lamp: light that falls on what is seen.
float trader( int st, float k ) { return pick( st, k > 7.5 ? 14 : 10, mod( k, 8. ) ); }
#define WHO( b ) trader( st, mod( ( b ) * 5. + ( Z.w > .5 ? 0. : floor( seed * .37 ) ), 16. ) )
vec3 room( int st, float seed, vec2 p, vec3 rd, float wide, float high, float bayX, vec4 Z, float front, vec2 gx, vec2 gy, float far, out float way, out float lamp ) {
  float tall = front > 4.5 && front < 5.5 ? high : 3.2; vec4 r = into( p, rd, Z.y > .5 ? vec4( -1e3, 0., 1e3, high ) : vec4( 0., 0., wide, high ), Z.x ); way = r.z;
  float on = Z.y > .5 ? floor( r.x / wide ) : 0., z = 1. + r.z / max( far, 1. ), who = WHO( bayX + on ); vec4 trade = fcTrade[ int( who ) ]; vec3 c; lamp = .62 + .45 * clamp( r.y / high, 0., 1. ); vec2 gk = vec2( 1. / wide, 1. / tall );
  if ( r.w < 1.5 ) {
    vec2 g = r.w < .5 ? vec2( r.x / wide - on, r.y / tall ) : vec2( fract( rd.x < 0. ? r.z / 6. + .17 : .83 - r.z / 6. ), r.y / tall ), s = r.w < .5 ? vec2( z ) : vec2( z * clamp( rd.z / max( abs( rd.x ), .05 ), .2, 4. ) * wide / 6., z );
    c = textureGrad( fcShop, vec3( clamp( g, .004, .996 ), who * 2. ), gx * gk * s, gy * gk * s ).rgb; if ( r.w > .5 ) lamp *= .8;
    if ( Z.y > .5 && front > 4.5 && front < 5.5 && Z.x > 6.2 && Z.x < 6.8 ) { float h = fHash( vec2( seed, 17. ) ); c *= h < .22 ? vec3( .9 ) : h < .42 ? vec3( .66, .76, .84 ) : h < .6 ? vec3( 1., 1.06, 1.14 ) : h < .8 ? vec3( .40, .39, .40 ) : vec3( .62, .42, .30 ); }      // every lobby has its own stone
  } else if ( r.w < 2.5 ) {
    vec2 g = vec2( fract( r.x / 1.5 ), fract( r.z / 1.3 + .1 ) ) - .5; float w = length( gx ) * z * 2.5, on_ = smoothstep( .15 + w, .15, abs( g.x ) * ( trade.y > .55 ? 1.6 : .42 ) ) * smoothstep( .15 + w, .15, abs( g.y ) * ( trade.y > .55 ? 1.6 : 1.5 ) ); c = vec3( .55 ); lamp = .7 + on_ * 3.2;
  } else { vec2 g = abs( fract( r.xz / .6 ) - .5 ); c = vec3( trade.z ) * ( .9 + .1 * smoothstep( .47, .45, max( g.x, g.y ) ) ) * .7; lamp = .8; }
  float t = .42 / rd.z; vec2 f = p + rd.xy * t; on = floor( f.x / wide );
  if ( r.z > .5 && f.y > 0. && f.y < min( high, tall ) && ( Z.y > .5 || on == 0. ) ) { who = WHO( bayX + on ); vec4 o = textureGrad( fcShop, vec3( clamp( vec2( f.x / wide - on, f.y / tall ), .004, .996 ), who * 2. + 1. ), gx * gk, gy * gk ); c = mix( c, o.rgb, o.a ); lamp = mix( lamp, .95, o.a ); if ( o.a > .5 ) way = .42; }
  return c;
}
// How the shop meets the street. rgb: the frame, in w how much of the pixel it covers. glazed: 1 behind glass.
vec4 shopFront( float kind, vec2 p, float wide, float high, float w, float seed, vec3 second, out float glazed ) {
  glazed = kind < 1.5 || ( kind > 5.5 && kind < 6.5 ) ? 0. : 1.; float b = 0.; vec3 c = vec3( .05, .052, .055 );
  #define BAR( d, half_ ) smoothstep( ( half_ ) + w, ( half_ ) - w * .3, d )
  if ( kind < 1.5 ) { b = smoothstep( high - .34 - w, high - .34 + w, p.y ); c = vec3( .30, .31, .30 ) * ( .8 + .3 * fract( p.y * 9. ) ); b = max( b, BAR( min( p.x, wide - p.x ), .07 ) ); }
  else if ( kind < 2.5 ) { float s = wide / 4.; b = max( BAR( abs( fract( p.x / s + .5 ) - .5 ) * s, .028 ), max( BAR( abs( p.y - 2.3 ), .03 ), BAR( p.y, .1 ) ) ); b = max( b, BAR( abs( p.x - s * 2. - .12 ), .018 ) * step( abs( p.y - 1.1 ), .22 ) ); c = fHash( vec2( seed, 31. ) ) < .5 ? vec3( .32, .33, .33 ) : vec3( .05 ); }
  else if ( kind < 3.5 ) { float s = wide / 5.; b = max( BAR( abs( fract( p.x / s + .5 ) - .5 ) * s, .045 ), max( BAR( abs( p.y - 2.2 ), .05 ), abs( p.x - wide * .5 ) > s * .5 ? BAR( p.y, .6 ) : BAR( p.y, .22 ) ) ); b = max( b, p.y > 2.2 ? BAR( abs( fract( p.x / s * 2. + .5 ) - .5 ) * s * .5, .02 ) : 0. ); c = mix( vec3( .11, .055, .03 ), second * .7, step( .5, fHash( vec2( seed, 33. ) ) ) ) * ( p.y < .6 ? .75 + .35 * smoothstep( .2, .24, abs( fract( p.x / s ) - .5 ) ) : 1. ); }
  else if ( kind < 4.5 ) { float s = wide / 3.; b = max( BAR( abs( fract( p.x / s + .5 ) - .5 ) * s, .008 ), BAR( p.y, .07 ) ); b = max( b, max( BAR( abs( abs( p.x - wide * .5 ) - .1 ), .016 ) * step( abs( p.y - 1.15 ), .35 ), BAR( min( p.x, wide - p.x ), .06 ) ) ); c = vec3( .16, .165, .17 ); }
  else if ( kind < 5.5 ) { b = max( BAR( abs( fract( p.x / 1.5 + .5 ) - .5 ) * 1.5, .028 ), BAR( abs( fract( ( p.y - 2.5 ) / 1.9 + .5 ) - .5 ) * 1.9, .025 ) ); c = vec3( .20, .205, .21 ); }
  else if ( kind > 6.5 ) { b = max( BAR( min( p.x, wide - p.x ), .42 ), max( BAR( high - p.y, .3 ), BAR( p.y, .16 ) ) ); float line = BAR( abs( min( min( p.x, wide - p.x ) - .42, high - p.y - .3 ) ), .02 ); c = mix( vec3( .045, .04, .036 ), vec3( .55, .38, .15 ), line ); b = max( b, max( line, BAR( abs( abs( p.x - wide * .5 ) - .9 ), .02 ) ) ); }
  return vec4( c, b );
}

// A deck of a car park through its opening: columns behind the parapet, cars nose in on both sides of the aisle, each in its own paint, tubes
// along the ceiling and the daylight of the far side. hit: where the eye would stop if the deck were empty. lit: how much of the sky gets there.
float slab( vec3 o, vec3 i, vec3 a, vec3 b, out vec3 n ) { vec3 u = ( a - o ) * i, v = ( b - o ) * i, lo = min( u, v ), hi = max( u, v ); float t = max( lo.x, max( lo.y, lo.z ) ); n = - sign( i ) * step( vec3( t ), lo ); return t > 0. && t < min( hi.x, min( hi.y, hi.z ) ) ? t : 1e3; }
#define PARK 14.
vec3 parked( vec2 q, vec3 rd, inout vec4 hit, vec2 size, vec2 id, float px, out vec3 n, out float lit, out float shine ) {
  rd += vec3( 1e-4 ); vec3 o = vec3( q, 0. ), i = 1. / rd, m, c; bool car = false; float t = hit.z / rd.z, u, w = px * 1.5 * ( 1. + hit.z * .05 ); shine = 0.; n = hit.w < .5 ? vec3( 0., 0., -1. ) : vec3( 0., hit.w < 2.5 ? -1. : 1., 0. );
  if ( hit.w < .5 ) { c = vec3( .42, .41, .39 ); shine = - smoothstep( 1.1 - w, 1.1 + w, hit.y ) * smoothstep( size.y - .4 + w, size.y - .4 - w, hit.y ); }
  else if ( hit.w < 2.5 ) { float beam = abs( fract( hit.x / size.x + .5 ) - .5 ) * size.x; c = vec3( .60, .59, .56 ) * ( .72 + .28 * smoothstep( .2, .3, beam ) ); shine = smoothstep( .7 + w, .7 - w, abs( fract( hit.x / size.x ) - .5 ) * size.x ) * smoothstep( .07 + w, .07 - w * .5, min( abs( hit.z - 3.6 ), abs( hit.z - 10. ) ) ) / ( 1. + w * 6. ); }
  else c = vec3( .26, .255, .245 );
  float e = floor( ( q.x + rd.x * i.z * .6 ) / size.x + .5 ) * size.x; u = slab( o, i, vec3( e - .24, 0., .35 ), vec3( e + .24, 9., .95 ), m ); if ( u < t ) { t = u; n = m; c = vec3( .56, .55, .52 ); shine = 0.; }
  if ( q.y + rd.y * i.z * .8 < 1.5 ) for ( int j = 0; j < 2; j ++ ) {
    float z = j == 0 ? .9 : 8.9, k = floor( ( q.x + rd.x * i.z * ( z + 1.2 ) ) / 2.5 ), h = fHash( vec2( k * 1.3 + float( j ) * 31., id.y * 7.7 + id.x ) ), x = ( k + .5 ) * 2.5; if ( h > .8 ) continue; h = fract( h * 17. ); float big = step( .6, fract( h * 7. ) ) * .2;
    vec3 coat = h < .3 ? vec3( .78 ) : h < .5 ? vec3( .42, .43, .44 ) : h < .68 ? vec3( .035 ) : h < .78 ? vec3( .42, .035, .03 ) : h < .88 ? vec3( .05, .11, .30 ) : h < .95 ? vec3( .13, .15, .16 ) : vec3( .45, .40, .28 );
    u = slab( o, i, vec3( x - .87, .28, z ), vec3( x + .87, .98, z + 4.3 ), m ); if ( u < t ) { car = true; t = u; n = m; shine = 0.; float y = o.y + rd.y * u, s = abs( o.x + rd.x * u - x ); c = m.z < 0. ? mix( coat, vec3( .03 ), step( abs( y - .5 ), .1 ) * step( s, .5 ) ) + vec3( .5 ) * step( abs( y - .68 ), .07 ) * step( .56, s ) : coat; }
    vec3 o2 = o - vec3( 0., 0., ( o.y - .94 ) * 1.1 ), r2 = rd - vec3( 0., 0., rd.y * 1.1 ); u = slab( o2, 1. / r2, vec3( x - .71, .94, z + 1. ), vec3( x + .71, 1.50 + big, z + 3.2 + big * 3. ), m );      // the cabin: a box pushed over, so that the windscreen leans
    if ( u < t ) { car = true; t = u; n = m; float y = o.y + rd.y * u, s = abs( o.x + rd.x * u - x ), p = o2.z + r2.z * u - z - 1.; c = m.y > 0. || y > 1.43 + big || m.z < 0. && s > .64 || m.x != 0. && ( p < .1 || p > 2. + big * 3. || abs( p - 1.05 ) < .05 ) ? coat : vec3( .05, .065, .07 ) + .12 * smoothstep( 1., 1.5, y ); shine = 0.; }
  }
  if ( car ) c *= 1.7;      // they stand in the light of the opening, the ceiling does not
  hit.xyz = o + rd * t; lit = .09 + .40 * exp( - hit.z * .38 ) + .22 * exp( ( hit.z - PARK ) * .38 ); return c;
}

float wires( float u, float w, float px ) { float d = .5 - abs( fract( u ) - .5 ); return mix( clamp( ( w - d ) / px + .5, 0., 1. ), 2. * w, smoothstep( .15, .5, px ) ); }
/* A shop that is closed. The roller door is painted by whoever rents the place and has a notice pasted on; old houses also have boards in the colour of the house, and a folding iron gate before a dark room. p in metres */
vec3 closedShop( vec2 p, float wide, float high, float h, float px, vec3 second, float house ) {
  float k = fract( h * 7. ), a = fract( h * 31. ), b = fract( h * 113. ), dirt = texture2D( fcNoise, p * .09 + h ).r, drip = texture2D( fcNoise, vec2( p.x * .3 + h, p.y * .05 ) ).g, x = p.x - wide * .5; vec3 c;
  if ( k < .2 ) {
    float u = p.x * 4.2, v = p.y * 2.7; c = mix( vec3( .020, .022, .024 ), vec3( .075, .066, .052 ), smoothstep( high, 0., p.y ) * ( .4 + dirt ) );
    c = mix( c, ( a < .5 ? vec3( .44, .45, .43 ) : a < .8 ? vec3( .16, .27, .22 ) : vec3( .50, .46, .36 ) ) * ( .75 + .4 * dirt ), max( max( wires( u + v, .045, px * 5. ), wires( u - v, .045, px * 5. ) ), max( wires( u * .5, .035, px * 2.1 ), smoothstep( .1, .04, p.y ) ) ) );
  } else if ( k < .42 && house > .5 ) {
    float board = wires( p.x / .3, .035, px * 3.4 ), rail = max( step( abs( p.y - .28 ), .07 ), step( abs( p.y - high * .52 ), .07 ) ); c = second * ( .78 + .2 * fHash( vec2( floor( p.x / .3 ), h ) ) ) * ( 1. - .55 * board ); c = mix( c, second * .82, rail ); c *= 1. - .6 * step( abs( x ), .012 + px * .5 );
  } else {
    c = a < .3 ? vec3( .36, .37, .36 ) : a < .42 ? vec3( .17, .25, .35 ) : a < .54 ? vec3( .46, .42, .31 ) : a < .64 ? vec3( .13, .26, .20 ) : a < .72 ? vec3( .30, .10, .07 ) : a < .8 ? vec3( .10, .17, .36 ) : a < .88 ? vec3( .42, .30, .10 ) : mix( second, vec3( .3 ), .35 );
    float leaf = wide > 4.4 ? abs( x ) : 9., mid = wide > 4.4 ? ( abs( x ) - wide * .22 ) : x; c *= .74 + .46 * mix( fract( p.y / .1 ), .5, smoothstep( .02, .06, px ) ); c = mix( c, vec3( .30, .30, .29 ), step( leaf, .05 ) );
    c *= 1. - .5 * step( p.y, .1 ); c = mix( c, vec3( .06 ), step( abs( mid ), .09 ) * step( abs( p.y - .55 ), .05 ) );
    vec2 n = abs( vec2( x - ( b - .5 ) * wide * .5, p.y - 1.45 ) ), n2 = abs( vec2( x - ( b - .5 ) * wide * .5 - .36, p.y - 1.36 ) ); if ( b > .35 && n.x < .15 && n.y < .21 ) c = vec3( .74, .73, .68 ) * ( n.y < .12 ? .62 + .3 * mix( step( .5, fract( p.y * 24. ) ), .5, smoothstep( .01, .03, px ) ) : 1. ); if ( b > .7 && n2.x < .14 && n2.y < .2 ) c = b > .85 ? vec3( .62, .44, .05 ) : vec3( .50, .06, .05 );
    c = mix( c, vec3( .17, .10, .055 ), .55 * smoothstep( .56, .8, drip ) * smoothstep( .3, .9, a + b * .4 ) );
  }
  return c * ( 1. - .45 * smoothstep( .7, .0, p.y ) * ( .4 + dirt ) );
}

void facade() {
  int st = int( fAux.x + .5 ); float seed = floor( fAux.y + .5 ), night = cityT.y, above = fAux.w * .25, open_ = fAux.z / 255.;
  vec4 A = ROW( 0 ), H = ROW( 1 ), D = ROW( 2 ), L = ROW( 3 ), E = ROW( 4 ), X = ROW( 12 ), Z = ROW( 13 );
  vec3 N = normalize( fN ), T = abs( N.y ) > .99 ? vec3( 1., 0., 0. ) : normalize( vec3( N.z, 0., - N.x ) ), B = cross( N, T );
  vec3 eye = fAt - cityEye; float far = length( eye ); eye /= far;
  vec3 rd = vec3( dot( eye, T ), dot( eye, B ), max( .02, - dot( eye, N ) ) ), s = vec3( dot( citySun, T ), dot( citySun, B ), dot( citySun, N ) );
  vec2 uv = fCel.xy / 128., size = fCel.zw / 64., bay = floor( uv ), f = uv - bay, dx = dFdx( uv ), dy = dFdy( uv ), q = f * size;
  vec2 fw = max( abs( dx ), abs( dy ) ) * size; float px = max( fw.x, fw.y );
  float mark_ = floor( fTint.a * 255. + .5 ); if ( mark_ > 63.5 ) { mark_ -= 64.; L.z = 0.; E.x = 0.; E.y = 0.; X.z = 0.; Z.z = 9.; }      // closed: no window lit, no lamp, no shop light
  vec3 wall = fTint.rgb * fTint.rgb, second = fcAccent[ int( mod( mark_, 32. ) ) ]; bool brief = mark_ > 31.5;
  float h = fHash( bay + seed ), k = L.y < .5 || L.y > 2.5 ? floor( h * A.x ) : mod( seed, A.x );
  float column = mod( bay.x + floor( seed * .37 ), 8. );
  if ( L.y > .5 && L.y < 1.5 ) { float c = column < 4. ? column : 7. - column; c = c < .5 ? 0. : c < 1.5 ? 2. : c < 2.5 ? 1. : 3.; k = c * 2. + step( mod( c, 2. ) > .5 ? .68 : .5, h ); }          // washing hangs from one kitchen in three
  if ( A.z > .5 && brief ) second = wall;
  else if ( A.z > .5 && fHash( vec2( seed, 7. ) ) < .6 && mod( bay.x + seed, 6. + floor( mod( seed, 4. ) ) ) < 1. ) wall = mix( wall, second, .85 );

  float layer = pick( st, 6, k ), sheltered = 0., wet = 1., turn = L.y > 2.5 && fHash( bay * 1.7 + seed + 2. ) < .5 ? - 1. : 1.;      // some bays are hung the other way round
  vec2 tx = vec2( turn < 0. ? 1. - f.x : f.x, f.y ), tdx = dx * vec2( turn, 1. ), tdy = dy * vec2( turn, 1. );
  vec4 c = textureGrad( fcColor, vec3( tx, layer ), tdx, tdy ), m = textureGrad( fcMask, vec3( tx, layer ), tdx, tdy );
  vec3 col = paint( c, wall, second, A.w ); vec2 slope = ( m.yz * 255. - 127.5 ) / 60. * vec2( turn, 1. );
  oN = normalize( N - T * slope.x * .8 - B * slope.y * .8 ); oGlow = vec3( 0. ); oSun = 1.; oSky = open_; oGlass = m.x; oRough = .85; oShine = .04; oMirror = vec3( 0. );
  float painted = c.a, glassy = m.x, inHole = 0., tiny = smoothstep( .3, .8, px / min( size.x, size.y ) ), low = mix( .4, 1.25, clamp( f.y * 1.5 - .3, 0., 1. ) ); vec4 on = lamps( bay, seed, L.z, L.w, X.y, tiny );

  // Relief throws a shadow: a few steps from here towards the sun.
  #ifdef FC_FINE
  if ( px < .03 && s.z > .05 ) {
    float z0 = m.w; vec2 step_ = s.xy / s.z * .09; float hide = 0.;
    for ( int i = 1; i <= 4; i ++ ) { float t = float( i ), z = textureGrad( fcMask, vec3( tx + step_ * vec2( turn, 1. ) * t / size, layer ), tdx, tdy ).w; hide = max( hide, smoothstep( .01, .05, z - z0 - t * .09 ) ); }
    oSun *= 1. - hide * smoothstep( .03, .018, px );
  }
  #endif

  /* ---- an opening ---- */
  if ( D.x > 0. ) {
    vec4 hole = vec4( H.x, H.y, size.x - H.z, size.y - H.w ); float rise = L.x > .5 && fHash( vec2( seed, 3. ) ) < .55 ? .62 : 0., bow = ( q.x - size.x * .5 ) / ( ( hole.z - hole.x ) * .5 ), top = hole.w - rise * bow * bow;
    vec2 in_ = smoothstep( vec2( -.5 ), vec2( .5 ), vec2( min( q.x - hole.x, hole.z - q.x ), min( q.y - hole.y, top - q.y ) ) / max( fw, vec2( .002 ) ) ); inHole = in_.x * in_.y; if ( D.y > .5 && H.x < .01 ) inHole = in_.y;
    if ( inHole > 0. ) {
      float near_ = Z.x > 0. ? 1. : D.x > 4. ? smoothstep( .32, .16, px ) : smoothstep( .14, .07, px ), deep = D.x > 4. ? PARK : D.x, thick = .32; vec3 dc = col, dn = oN, dg = vec3( 0. ); float dsun, dsky, dglass = m.x, face = 0., paneZ = 0., ray = 0., lane = .3, tube = 0.; vec4 bar = vec4( 0. );
      vec4 hit = vec4( q, deep * .85, 0. ); vec2 at = bay;
      if ( near_ > 0. ) {
        vec4 a = into( q, rd, vec4( hole.xy, hole.z, top ), D.y > .5 && H.x < .01 ? 1e3 : thick );
        if ( D.y > .5 && H.x < .01 ) a = into( q, rd, vec4( -1e3, hole.y, 1e3, hole.w ), .12 );
        else if ( D.y < .5 ) a = into( q, rd, vec4( hole.xyz, top ), deep );
        if ( a.w < .5 && D.y > .5 ) { hit = into( q, rd, vec4( -1e3, 0., 1e3, size.y - .08 ), deep ); } else { hit = a; }
        face = hit.w; float go = floor( hit.x / size.x ); at.x += D.y > .5 && Z.x <= 0. ? go : 0.;      // through an arch one sees the goods of the board above it, also from the side
        vec2 g = vec2( hit.x - ( D.y > .5 ? go * size.x : 0. ), hit.y ) / size; float b = fHash( at + seed * 1.3 + 11. );
        if ( D.x > 4. ) { vec3 n_; dc = parked( q, rd, hit, size, vec2( seed, bay.y ), px, n_, lane, tube ); dn = T * n_.x + B * n_.y - N * n_.z; dglass = 0.; face = 3.; }
        else if ( face < .5 && Z.x > 0. ) {      // through the shop front
          vec2 p = vec2( g.x * size.x, hit.y ); float who = WHO( at.x ), high = min( hole.w, size.y - .2 ), kind = X.x > .5 ? X.x : fcTrade[ int( who ) ].x; if ( D.y > .5 ) high = min( high, 3.3 ); paneZ = hit.z;
          if ( fHash( vec2( at.x * 1.7, seed + 41. ) ) < Z.z * ( 1. + 1.8 * night ) ) { dc = closedShop( p, size.x, high, fHash( vec2( seed + 3., at.x + 9. ) ), px, second, Z.w ); dglass = 0.; E.x *= .5; E.y = 0.; L.z = 0.; }
          else {
            float way, lamp; dc = room( st, seed, p, rd, size.x, high, at.x, Z, kind, dx * size, dy * size, far, way, lamp ); hit.z += way; bar = shopFront( kind, p, size.x, high, px * ( 1. + paneZ / far ) * .5 + .002, seed + at.x, second, dglass ); dn = N; ray = 1.; vec4 tr = fcTrade[ int( who ) ];
            dg = dc * lampColour( tr.y ) * lamp * ( E.y * .62 * hemisphereLights[ 0 ].skyColor.g * ( 1. - night ) + night * .62 * E.x ) * ( 1. - bar.w ); dc *= .5;
          }
        } else if ( face < .5 ) {
          float bl = pick( st, 8, floor( b * min( A.y, 8. ) ) ); float z = 1. + hit.z / max( far, 1. );
          vec4 bc = textureGrad( fcColor, vec3( g, bl ), dx * z, dy * z ), bm = textureGrad( fcMask, vec3( g, bl ), dx * z, dy * z ); dc = paint( bc, wall, second, 0. ); dglass = bm.x; vec2 sl = ( bm.yz * 255. - 127.5 ) / 60.; dn = normalize( N - T * sl.x * .7 - B * sl.y * .7 );
        } else { dc = face < 1.5 ? wall * .92 : face < 2.5 ? vec3( .72, .72, .69 ) : vec3( .30, .285, .27 ) * ( .8 + .4 * texture2D( fcNoise, vec2( fAt.x + fAt.z, hit.z ) * .5 ).b ); if ( face > 2.5 && hit.z < .15 ) dc = wall * .95; dn = face < 1.5 ? ( rd.x > 0. ? -T : T ) : face < 2.5 ? -B : B; dglass = 0.; }
      }
      // The sun, back out through the opening.
      float d = ray > .5 ? mix( hit.z, paneZ, bar.w ) : hit.z; vec2 ex = hit.xy + s.xy * ( d / max( s.z, .02 ) ); float soft = max( px, .02 + d * .02 ); vec4 hb = hole;
      float gx = ex.x - floor( ex.x / size.x ) * size.x, bw = ( gx - size.x * .5 ) / ( ( hole.z - hole.x ) * .5 );
      dsun = s.z < .02 ? 0. : smoothstep( -soft, soft, ex.y - hb.y ) * smoothstep( -soft, soft, hb.w - rise * bw * bw - ex.y ) * ( H.x < .01 ? 1. : D.y > .5 ? smoothstep( -soft, soft, min( gx - hb.x, hb.z - gx ) ) : smoothstep( -soft, soft, min( ex.x - hb.x, hb.z - ex.x ) ) );
      if ( d < .02 ) dsun = 1.;
      dsky = .16 + .62 * exp( - d * .62 ) * ( .45 + .55 * smoothstep( size.y, 0., hit.y ) ); if ( face > 1.5 && face < 2.5 ) dsky *= .8; if ( D.x > 4. ) { dsky = lane; col = mix( col, vec3( .30, .295, .28 ), inHole ); }
      // Its own lamps: a strip on every other ceiling, falling off down the walls.
      vec2 lc = vec2( ( floor( hit.x / size.x * .5 ) + .5 ) * size.x * 2., size.y - .2 ) - hit.xy; float fall = 1. / ( 1. + dot( lc, lc ) * .32 + ( d - deep * .5 ) * ( d - deep * .5 ) * .25 ); if ( D.x > 4. ) fall = .10 + .09 * hit.y / size.y;
      vec3 tone = lampColour( L.w ); float shopOn = step( fHash( at + seed * .7 ), L.z + .001 );
      if ( D.x > 4. ) { vec3 sky_ = hemisphereLights[ 0 ].skyColor; tone = vec3( .93, .97, 1. ); dg += dc * tone * sky_.g * ( .08 + .48 * lane ) * ( 1. - night ) + tone * max( tube, 0. ) * ( .9 * night + 1.2 * sky_.g ); dg = mix( dg, sky_ * mix( vec3( .10, .125, .07 ), vec3( .60 ), smoothstep( 1.5, 2., hit.y + .9 * texture2D( fcNoise, vec2( hit.x * .03, seed * .1 ) ).r - .4 ) ), max( - tube, 0. ) ); dc *= 1. - max( - tube, 0. ); }      // its lamps never go out, and the sunlit street throws light up at the ceilings, which a light from the sky alone leaves black
      if ( ray < .5 ) {
      dg += dc * tone * E.x * night * .55 * fall; if ( L.z > .6 && D.y < .5 || E.y > .3 ) dg += dc * tone * shopOn * ( E.y * .42 * hemisphereLights[ 0 ].skyColor.g * ( 1. - night ) + night * .75 * E.x ) * ( .55 + .6 * hit.y / size.y );
      if ( face < .5 && E.y < .3 ) { vec4 w = lamps( at, seed, L.z, L.w, X.y, tiny ); dg += w.rgb * dglass * ( .25 + dc * 2.2 ) * w.w * night * .42 * ( .55 + .6 * hit.y / size.y ); }
      } else { dc = mix( dc, bar.rgb, bar.w ); dg += dc * tone * E.x * night * .12 * bar.w; }
      float dshine = .05, dg_ = ray > .5 ? dglass * ( 1. - bar.w ) : dglass * .8; if ( ray > .5 ) dshine = E.w; vec3 rail = vec3( 0. ); float railK = 0.;
      if ( D.z > .5 && D.z < 1.5 && q.y < hole.y + D.w ) { railK = .32; rail = vec3( .32, .40, .38 ) * ( .8 + .2 * smoothstep( hole.y, hole.y + D.w, q.y ) ); dg_ = max( dg_, .75 ); dn = N; if ( q.y > hole.y + D.w - .06 ) { railK = 1.; rail = vec3( .55, .56, .56 ); dg_ = 0.; } dsun = mix( dsun, 1., railK * .8 ); dsky = mix( dsky, 1., railK * .8 ); }
      dc = mix( dc, rail, railK );
      if ( near_ < 1. ) { dc = mix( col, dc, near_ ); dg = mix( col * tone * E.x * night * .4 + col * ( E.y * .3 * hemisphereLights[ 0 ].skyColor.g * ( 1. - night ) + ( E.y > .3 ? night * .6 : 0. ) ) + on.rgb * m.x * on.w * night * .3, dg, near_ ); dsky = mix( mix( dsky, 1., .55 ), dsky, near_ ); dn = normalize( mix( N, dn, near_ ) ); }
      col = mix( col, dc, inHole ); oGlow += dg * inHole; oSun = mix( oSun, dsun, inHole ); oSky *= mix( 1., dsky, inHole ); oGlass = mix( oGlass, dg_, inHole ); oN = normalize( mix( oN, dn, step( .5, inHole ) ) ); oShine = dshine; painted *= 1. - inHole; glassy = 0.; sheltered = inHole;
    }
  }

  /* ---- glass in the wall ---- */
  if ( glassy > .02 && D.x <= 0. ) {
    oShine = E.w; float day_ = 1. - night;
    vec3 warmth = on.rgb;
    if ( E.z > 0. ) {      // offices and halls: a room behind the glass, three bays wide
      vec2 room = vec2( floor( ( bay.x + floor( seed * .3 ) ) / 3. ), bay.y ); float lights = on.w; vec3 inner = vec3( .34, .33, .31 ) * ( .6 + .9 * f.y ), plainly = inner;
      #ifdef FC_ROOM
      if ( px < .45 ) {
        float x0 = - mod( bay.x + floor( seed * .3 ), 3. ) * size.x; vec4 hit = into( q, rd, vec4( x0, 0., x0 + size.x * 3., size.y - .75 ), E.z ); float w = fHash( room + 3.3 );
        vec2 g = hit.w > 1.5 ? vec2( hit.x, hit.z ) : hit.xy; inner = hit.w < .5 ? mix( vec3( .42, .40, .37 ), vec3( .30, .34, .38 ), w ) * ( .75 + .35 * step( .5, fract( hit.x * .37 + w ) ) ) : hit.w < 1.5 ? vec3( .40, .39, .37 ) : hit.w < 2.5 ? vec3( .55 ) : vec3( .13, .13, .14 );
        if ( hit.w < 1.5 && hit.y < 1.25 ) inner *= .45 + .3 * step( .5, fract( hit.x * .8 + hit.z ) );                       // desks and backs of chairs
        float panel = hit.w > 1.5 && hit.w < 2.5 ? smoothstep( .32 + px * .5, .26 - px * .5, abs( fract( hit.x / 1.5 ) - .5 ) ) * smoothstep( .40 + px * .5, .34 - px * .8, abs( fract( hit.z / 2.4 ) - .5 ) ) : 0.;
        inner = inner * ( .45 + .55 * exp( - hit.z * .25 ) ) * ( 1. + lights * .4 ) + panel * vec3( 1.6 ) * ( .25 + lights );
        float blind = fHash( bay + 21. + seed ); if ( blind < .3 && q.y > size.y * ( .35 + blind * 1.7 ) ) inner = vec3( .55, .54, .5 ) * ( .85 + .15 * step( .5, fract( q.y * 9. ) ) );
        inner = mix( inner, plainly, smoothstep( .2, .45, px ) );
      }
      #endif
      vec3 pane = inner * mix( vec3( 1. ), wall * 1.6, .6 ); oGlow += pane * glassy * ( warmth * ( lights * night * .95 * ( .5 + .7 * f.y ) + night * .035 + lights * day_ * .10 * hemisphereLights[ 0 ].skyColor.g ) + hemisphereLights[ 0 ].skyColor * .15 * open_ );
      col = mix( col, pane * .03, glassy ); oMirror = mix( vec3( 1. ), wall * 1.5, .75 );
    } else {
      // A lit room fills its window: wall and ceiling bright, the furniture dark before them, the curtains glowing. A stair in one column of the tower is never dark.
      float drawn = clamp( ( .9 - m.x ) * 3., 0., 1. ), b = fHash( bay * 1.9 + seed + 8. ), stair = X.y < 1.5 && L.y > 2.5 && mod( bay.x + floor( seed * .53 ), 11. ) < 1. ? 1. : 0.; on = mix( on, vec4( .90, .97, 1., .5 ), stair );
      vec3 inner = mix( vec3( .80, .77, .72 ), vec3( .62, .66, .62 ), b ) * ( .5 + .65 * smoothstep( .2, .95, f.y ) ) * ( 1. - .55 * step( f.y, .30 + .22 * fHash( vec2( floor( f.x * 6. ), b * 9. ) ) ) * smoothstep( .3, .12, px ) );
      oGlow += on.rgb * mix( inner, vec3( .38 ) + col * 1.7, drawn ) * smoothstep( .1, .5, m.x ) * on.w * night * .5;
      oMirror = vec3( 1. );
    }
    // No two panes hang quite true.
    vec2 pn = bay * 2. + floor( f * 2. ); if ( X.w > 2. ) { vec2 o = floor( uv + .5 ), i = bay + .5; pn = length( ( uv - o ) * size ) < length( ( uv - i ) * size ) ? o * 2. : i * 2.; pn = pn * 2. + step( pn * .5, uv ); }      // the facets follow the honeycomb
    float a = fHash( pn + seed ), b = fHash( pn.yx + seed + 4. ); vec2 wob = vec2( texture2D( fcNoise, uv * .11 ).a, texture2D( fcNoise, uv * .09 + .37 ).a ) - .5;
    vec3 gn = normalize( N + ( T * ( a - .5 ) + B * ( b - .5 ) ) * .010 * X.w + ( T * wob.x + B * wob.y ) * .024 ); oN = normalize( mix( oN, gn, glassy ) ); painted *= 1. - glassy;
  }

  /* ---- signboards ---- */
  vec4 G = ROW( 5 ); G.xy += min( 0., size.y - .06 - G.y );      // under a low ceiling the board hangs lower, it is not cut off
  if ( G.w > .5 && q.y > G.x && q.y < G.y ) {
    float sh = fHash( bay * 1.9 + seed * 1.1 ), edge_ = ( .07 + .1 * step( .7, fract( sh * 17. ) ) ) * size.x, y = ( q.y - G.x ) / ( G.y - G.x ), who = WHO( bay.x );
    if ( fcTrade[ int( who ) ].w > .5 && q.x > edge_ && q.x < size.x - edge_ ) {
      float wide = size.x - 2. * edge_; vec2 g = vec2( ( G.z > .5 && fcTrade[ int( who ) ].w > 4.5 ? ( G.z > 1.5 ? 1. + floor( sh * 2. ) : 3. * floor( sh * 2. ) ) : floor( sh * 4. ) ) + clamp( ( q.x - edge_ ) / wide, .012, .988 ), float( TRADES ) - 1. - who + clamp( y, .05, .95 ) ) / vec2( 4., float( TRADES ) ), k_ = vec2( size.x / wide / 4., size.y / ( G.y - G.x ) / float( TRADES ) ); vec3 sc = textureGrad( fcBoard, g, dx * k_, dy * k_ ).rgb; float shut = step( fHash( vec2( bay.x * 1.7, seed + 41. ) ), Z.z * ( 1. + 1.8 * night ) );
      col = sc * .9; oGlow = sc * ( 1. - shut ) * ( night * .4 + E.y * .12 * ( 1. - night ) * hemisphereLights[ 0 ].skyColor.g ); oSun = 1.; oSky = open_ * .95; oGlass = .15; oShine = .05; oN = N; painted = 0.;
    }
  }

  /* ---- weather ---- */
  if ( sheltered < .5 ) {
    float along = uv.x * size.x; vec4 n1 = texture2D( fcNoise, vec2( along, abs( N.y ) > .5 ? uv.y * size.y : fAt.y ) / 32. + seed * .37 ), n2 = texture2D( fcNoise, vec2( along / 8. + seed * .13, fAt.y / 64. ) );
    float up_ = abs( N.y ); float age = fHash( vec2( seed, 5. ) );
    col *= 1. - painted * ( 1.1 - .6 * wall.g ) * ( .16 * ( n1.r - .35 ) + ( .03 + .13 * age ) * ( 1. - up_ ) * smoothstep( .52, .85, n2.g ) );
    float old = painted * ( 1. - up_ ) * smoothstep( .25, 1., age ); if ( size.y > 2. ) col *= 1. - .30 * old * smoothstep( .42, .72, n2.g ) * smoothstep( .3, 1., f.y );      // the water that stands on a ledge runs down the wall under it
    col *= mix( vec3( 1. ), vec3( .50, .56, .38 ), .75 * old * smoothstep( 1.2, .1, above + ( n1.r - .5 ) * 2.4 ) );      // and its foot goes green
    col *= mix( vec3( .60, .57, .52 ), vec3( 1. ), clamp( smoothstep( -.1, 1.3, above + ( n1.r - .5 ) * 1.3 ) + up_, 0., 1. ) * .85 + .15 );      // splashed by the rain
    oSky *= mix( .62, 1., clamp( smoothstep( 0., 3.5, above ) + up_, 0., 1. ) ) * mix( 1. + .38 * ( 1. - night ), 1., up_ );      // and the bright street throws light back at the walls by day: white stays white in the shade
  }
  if ( E.x > .5 && D.x <= 0. ) {      // under a block at night: a lamp every few metres
    vec2 g = ( fract( fAt.xz / 6.4 ) - .5 ) * 6.4; float d2 = dot( g, g ); oGlow += col * lampColour( .2 ) * E.x * night * ( .04 + .24 / ( 1. + d2 * .7 ) ) * ( N.y < -.5 ? 1. : N.y < .5 ? .3 : 1. );
    if ( N.y < -.5 ) oGlow += vec3( 1.4 ) * night * smoothstep( .16, .10, abs( g.x ) ) * smoothstep( .65, .6, abs( g.y ) );
  }
  oGlow += col * vec3( 1., .86, .70 ) * night * ( 1. - oGlass ) * ( 1. - sheltered ) * open_ * ( .034 + .03 * exp( - above * .05 ) );      // a town's own glow: no wall in it is ever black
  if ( X.z > 0. ) oGlow += col * mix( lampColour( L.w ), vec3( 1., .93, .8 ), .5 ) * X.z * night * .55 * ( size.y > 1. && X.z > .7 ? exp( - f.y * 1.7 ) : ( .35 + .8 / ( 1. + above * .12 ) ) ) * ( 1. - sheltered ) * ( 1. - glassy );      // lamps at the foot of the wall
  if ( E.y > .3 && D.x <= 0. ) oGlow += col * ( night * .9 + .10 * hemisphereLights[ 0 ].skyColor.g );      // screens and posters
  oCol = col; oRough = mix( oRough, .07, oGlass );
}
`;async function He(m){const{Q:p,uni:v}=m,n=await ue("./city/tex/facade/",p),d=Object.values(Y).map(i=>new te(i.front,i.warm,i.floor,i.split?5:i.boards.length)),h={fcColor:{value:n.color},fcMask:{value:n.mask},fcShop:{value:n.shops},fcBoard:{value:be(p)},fcTrade:{value:d},fcStyle:{value:ge(n.layers)},fcNoise:{value:we()},fcAccent:{value:me.map(ve)},sky:v.sky,skyTurn:v.skyTurn,skyLevel:v.skyLevel},o=new oe({roughness:1,metalness:0});o.name="building";const e=(i,a,w)=>{if(!i.includes(a))throw new Error("facade: three has changed its "+a);return i.replace(a,w)},r=e(ae.lights_fragment_begin,"getDirectionalDirectLightIrradiance( directionalLight, geometry, directLight );",`getDirectionalDirectLightIrradiance( directionalLight, geometry, directLight );
directLight.color = mix( sunOn( directLight.color, oCol ), directLight.color, oGlass ) * oSun;`);o.onBeforeCompile=i=>{Object.assign(i.uniforms,h),i.vertexShader=ke+e(i.vertexShader,"#include <begin_vertex>",`#include <begin_vertex>
fCel = cel; fAux = aux; fTint = tint; fN = normal; fAt = ( modelMatrix * vec4( position, 1. ) ).xyz;`);let a=i.fragmentShader;a=e(a,"void main() {",Ae+`void main() {
facade();`),a=e(a,"#include <map_fragment>","diffuseColor.rgb = oCol;"),a=e(a,"#include <roughnessmap_fragment>","float roughnessFactor = oRough;"),a=e(a,"#include <normal_fragment_begin>","vec3 normal = normalize( ( viewMatrix * vec4( oN, 0. ) ).xyz ), geometryNormal = normal;"),a=e(a,"#include <emissivemap_fragment>","totalEmissiveRadiance = oGlow;"),a=e(a,"#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.specularColor = mix( vec3( .03 ), vec3( oShine ) * ( oMirror == vec3( 0. ) ? vec3( 1. ) : oMirror ), oGlass ); material.specularRoughness = max( oRough, .0525 );`),a=e(a,"#include <lights_fragment_begin>",r),a=e(a,"#include <lights_fragment_maps>","{ vec3 e = normalize( fAt - cityEye ), r = reflect( e, oN ); radiance += oGlass > .05 ? mix( hemisphereLights[ 0 ].skyColor * .5, mirrored( r, floor( fAux.y + .5 ), fAux.w > 254. ? max( 64., fAt.y - 5. ) : fAux.w * .25, cityT.y ) * ( 1. - .5 * pow( clamp( 1. + dot( e, oN ), 0., 1. ), 3. ) ), oGlass ) * mix( .35, 1., oSky ) : hemisphereLights[ 0 ].skyColor * .4 * oSky; }"),a=e(a,"#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.indirectDiffuse *= oSky;`),i.fragmentShader="#define TRADES "+Z.length+`
`+(p.tier==="low"?"":`#define FC_ROOM
`)+(p.tier==="high"||p.tier==="ultra"?`#define FC_FINE
`:"")+a,xe(o,i)},o.customProgramCacheKey=()=>"facade"+p.tier;const l=new ie({map:n.letters,alphaTest:.5});return l.name="letters",l.onBeforeCompile=i=>{i.vertexShader=`attribute vec4 tint; varying vec4 fTint;
`+e(i.vertexShader,"#include <begin_vertex>",`#include <begin_vertex>
fTint = tint;`),i.fragmentShader=`varying vec4 fTint;
`+e(e(i.fragmentShader,"#include <map_fragment>","diffuseColor = vec4( fTint.rgb * fTint.rgb, smoothstep( .3, .6, texture2D( map, vUv ).r ) );"),"#include <emissivemap_fragment>","totalEmissiveRadiance = fTint.rgb * fTint.rgb * fTint.a * ( cityT.y * 1.6 + .15 );")},l.customProgramCacheKey=()=>"letters",m.mats.building=o,m.mats.letters=l,m.shops=n.shops,{material:o}}export{ze as SUNLIT,He as create};
