import{V as j,aQ as O,ax as V,aT as Q,aS as $,D as G,g as P,M as H,n as J}from"./city-CRDJI8cc.js";const o=72,M=.35,E=o*M,K={cityWind:{value:new j(-.55,.835,1,0)},cityRush:{value:new j(0,0,0,0)}},X=`
uniform vec4 cityWind, cityRush;
float gustAt( vec2 at ) {
  float t = cityWind.w, a = sin( t * .36 + at.x * .012272 - at.y * .018408 ), b = sin( t * .55 + at.x * .030680 - at.y * .036816 + 1.7 ), c = sin( t * .83 - at.x * .018408 - at.y * .061359 + .6 );
  return cityWind.z * max( .15, .62 + .34 * a + .3 * b + .14 * c );
}
// The air beside a fast car: thrown out at its nose, dragged along behind it, gone some metres on. Nothing at the height of a crown.
vec3 rushAt( vec2 at, float y ) {
  float v = length( cityRush.zw ); if ( v < .01 || y > 4. ) return vec3( 0. );
  vec2 d = cityRush.zw / v, q = at - cityRush.xy; float along = dot( q, d ), side = q.x * d.y - q.y * d.x; if ( along > 5. || along < -22. || abs( side ) > 9. ) return vec3( 0. );
  float k = v * exp( - side * side * .07 ) * smoothstep( 5., 1.5, along ) * smoothstep( -22., -3., along ) * ( 1. - y * .25 ), nose = smoothstep( -3., 2., along ), shake = sin( cityWind.w * 19. + along * 1.1 + side );
  vec2 out_ = vec2( d.y, - d.x ) * sign( side ); return k * vec3( out_ * ( .9 * nose + .25 * shake ) + d * ( .7 * ( 1. - nose ) + .3 * shake ), - .35 * nose ).xzy;
}
`;function Z(f){const d=new O,S=[],F=[],I=[],s=new Float32Array(o*o*4),m=new Float32Array(o*o*4),g=new Int32Array(o*o*2).fill(1<<30);let C=3;const p=()=>(C=C*16807%2147483647)/2147483647;for(let t=0;t<16;t++){const u=p()*6.283,x=Math.sqrt(p())*.2,b=Math.cos(u*5.1)*x,v=Math.sin(u*5.1)*x,y=.0035+p()*.003,r=.45+p()*.55,e=(.4+p()*.7)*.09,a=Math.cos(u),n=Math.sin(u),i=S.length/3;for(const[w,L,z]of[[-1,0,0],[1,0,0],[-.8,.55,.3],[.8,.55,.3],[0,1,1]])S.push(b+a*w*y-n*z*e*r,L*r,v+n*w*y+a*z*e*r),F.push(-n*.5,.8,a*.5);I.push(i,i+1,i+3,i,i+3,i+2,i+2,i+3,i+4)}d.setIndex(I),d.setAttribute("position",new V(S,3)),d.setAttribute("normal",new V(F,3));const A=new Q(m,4).setUsage($);d.setAttribute("tuft",A),d.instanceCount=0;const N=f.std({color:16777215,side:G},t=>{Object.assign(t.uniforms,K),t.vertexShader=`attribute vec4 tuft; varying vec3 vLeaf;
uniform sampler2D noise, land;
`+X+t.vertexShader.replace("#include <begin_vertex>",`
      vec2 o = ( modelMatrix * vec4( tuft.xyz, 1. ) ).xz; float turn = fract( sin( dot( tuft.xz, vec2( 12.99, 78.23 ) ) ) * 43758.5 ) * 6.283, tc = cos( turn ), ts = sin( turn );
      vec4 n1 = textureLod( noise, o * 11. / 1024., 0. ), n2 = textureLod( noise, o * 61. / 1024., 0. );
      vec4 lies = textureLod( land, ( o + cityAt.xy ) / 8192., 0. );      // no lawn on concrete, earth or a forest floor
      float tall = tuft.w * ( .6 + .8 * n2.g ) * smoothstep( .6, .25, lies.r + lies.g + lies.b ) * smoothstep( ${(E/2).toFixed(1)}, ${(E/2-5).toFixed(1)}, distance( o, cityEye.xz ) );
      vec3 transformed = vec3( position.x * tc - position.z * ts, position.y * tall, position.x * ts + position.z * tc );
      // The gusts that move the trees run through it too, and a fast car lays it flat.
      vec2 blown = cityWind.xy * gustAt( o ) * ( .2 + .16 * sin( cityT.x * 2.3 + o.x * .35 + o.y * .21 ) + .07 * sin( cityT.x * 5.9 + o.x * 2.1 + turn ) ) + 1.1 * rushAt( o, 0. ).xz;
      float bend = min( length( blown ), 1. ); transformed.xz += blown / max( length( blown ), 1e-3 ) * bend * position.y * position.y * tall; transformed.y *= 1. - .45 * bend * bend;
      transformed += tuft.xyz;
      // Its foot takes the colour of the lawn's shade, its tip that of the lawn in the sun.
      vec3 leaf = mix( vec3( .082, .108, .030 ), vec3( .128, .130, .042 ), clamp( n1.g * 1.3 - .3 + ( n2.r - .5 ) * .7, 0., 1. ) ); vLeaf = leaf * ( .8 + .75 * position.y ) * ( .85 + .3 * fract( turn * 7. ) );`),t.fragmentShader=`varying vec3 vLeaf;
`+t.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb = vLeaf;").replace(/\( gl_FrontFacing \)/g,"( true )")},P),l=new H(d,N);l.name="grass",l.frustumCulled=!1,l.receiveShadow=!0,l.matrixAutoUpdate=!1,f.root.add(l);const D={},c={x:1e9,z:1e9},h=new J;let k=1e9,T=1e9,_=-1,W=0,q=0;return()=>{const t=f.camera.position,u=Math.round(t.x/M),x=Math.round(t.z/M),b=f.ground?.at(t.x,t.z,t.y+1,D);if(!b||(l.visible=!b.ok||t.y-b.y<9,!l.visible))return;(Math.abs(t.x-c.x)>600||Math.abs(t.z-c.z)>600)&&(c.x=Math.round(t.x/1024)*1024,c.z=Math.round(t.z/1024)*1024,l.position.set(c.x,0,c.z),l.updateMatrix(),l.updateMatrixWorld(!0),g.fill(1<<30),k=1e9),f.stream.stats.tiles!==_&&(_=f.stream.stats.tiles,g.fill(1<<30),k=1e9),h.set(0,0,-1).applyQuaternion(f.camera.quaternion);const v=Math.hypot(h.x,h.z),y=v<.5;if(u===k&&x===T&&!y&&h.x*W+h.z*q>.985*v)return;k=u,T=x;for(let e=x-o/2;e<x+o/2;e++)for(let a=u-o/2;a<u+o/2;a++){const n=(e%o+o)%o*o+(a%o+o)%o;if(g[n*2]===a&&g[n*2+1]===e)continue;g[n*2]=a,g[n*2+1]=e;const i=Math.sin(a*127.1+e*311.7)*43758.5453,w=i-Math.floor(i),L=w*97%1,z=(a+w)*M,B=(e+L)*M,R=f.ground.at(z,B,t.y+1,D),U=R.ok&&R.s===3&&!R.deck;s[n*4]=z-c.x,s[n*4+1]=U?R.y-.01:-50,s[n*4+2]=B-c.z,s[n*4+3]=U?.035+.045*L:0}W=y?0:h.x/v,q=y?0:h.z/v;let r=0;for(let e=0;e<s.length;e+=4){if(!s[e+3])continue;const a=s[e]+c.x-t.x,n=s[e+2]+c.z-t.z;!y&&a*W+n*q<.25*Math.hypot(a,n)-1.5||(m[r]=s[e],m[r+1]=s[e+1],m[r+2]=s[e+2],m[r+3]=s[e+3],r+=4)}d.instanceCount=r/4,A.updateRange.offset=0,A.updateRange.count=r,r&&(A.needsUpdate=!0)}}export{K as AIR,X as BLOW,Z as grass};
