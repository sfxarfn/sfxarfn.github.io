import{V as x,n as v,S as w,bf as u,a4 as p,aH as A,aI as b}from"./city-CRDJI8cc.js";const d=e=>(e.clone=()=>e,e),n=(...e)=>d(new v(...e)),c=(...e)=>d(new x(...e)),z=()=>{const e=new A(new Uint8Array([255,255,255,255]),1,1,b);return e.needsUpdate=!0,d(e)},l={cityT:c(0,0,0,1/9e3),citySun:n(0,1,0),cityEye:n(),cityHaze0:n(.6,.7,.8),cityHaze1:n(),cityHaze2:n(),cityLamp:n(1,.84,.62),cityBounce:n(0,0,0),cityGlow:null,cityFront:null,cityFrontAt:c(0,0,1/256,0),cityBeam:c(0,0,0,0),cityBeamTo:c(0,1,0,0),cityShade:null,cityCloud:c(0,0,9,0),cityAt:c(0,0,0,0),cityNear:null,cityNearA:c(1/2048,200,1500,0),cityFar:null,cityFarA:c(1,1,1,0),cityFarB:c(0,0,0,0)},g=(e,t,{sin:a,cos:o}=Math)=>{const r=1.3*a(2*t+e+.7)+.55*a(5*e-3*t),s=1.3*a(3*e-t+2.1)+.55*a(4*t+3*e);return o(3*e+t+r)+.9*o(4*t-e+s+1)+.7*o(5*e-3*t+s)+.32*(o(9*e+7*t+2*r)+o(11*t-6*e+2*s))+.16*(o(23*e-9*t+3*s)+o(19*t+14*e+3*r))},f=Math.PI/2048,S=.8,C=(e,t,a)=>{const o=l.cityCloud,r=l.citySun,s=t/Math.max(r.y,.12),h=Math.max(0,Math.min(1,(g((e+512-r.x*s+o.x)*f,(a+512-r.z*s+o.y)*f)-o.z)/S));return h*h*(3-2*h)},L=(()=>{let e=null;return t=>{if(!e){e=[];for(let a=0;a<64;a++)for(let o=0;o<64;o++)e.push(g(a/64*2*Math.PI,o/64*2*Math.PI));e.sort((a,o)=>o-a)}return e[Math.min(4095,t*4096|0)]}})(),i=w,y=(e,t,a)=>{if(!i[e].includes(t))throw new Error("look: three has changed its "+e);i[e]=i[e].replace(t,a)},_=`
  // Contrast and colour as film has them. A grey road in the sun comes out in the middle and a white wall beside it near the top of
  // the paper (what reaches it is about seven times as bright); bright paint goes pale before it goes white, and green stays green.
  vec3 cityTone( vec3 c ) {
    c = mat3( .842479, .0423282, .0423757, .0784336, .878469, .0784336, .0792237, .0791661, .879143 ) * max( c, vec3( 1e-6 ) );
    c = pow( c, vec3( 1.3 ) ); c = pow( c / ( c * .9467 + .6685 ), vec3( .4545 ) );
    float l = dot( c, vec3( .2126, .7152, .0722 ) );
    float leaf = clamp( ( c.g - max( c.r, c.b ) ) * 4. / max( c.g, .05 ), 0., 1. );      // a camera sees leaves and grass much duller than the eye expects
    c = l + ( c - l ) * mix( 1.28, 1.04, leaf );
    c *= mix( vec3( .985, 1., 1.02 ), vec3( 1.012, 1., .985 ), smoothstep( .05, .6, l ) );
    c = mat3( 1.19687, -.0528969, -.0529716, -.0980208, 1.15190, -.0980434, -.0990297, -.0989611, 1.15107 ) * c;
    return pow( clamp( c, 0., 1. ), vec3( 2.2 ) );
  }`;i.tonemapping_pars_fragment=i.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",_+`
vec3 CustomToneMapping( vec3 color ) { return cityTone( color * toneMappingExposure ); }`);i.common+=`
uniform vec4 cityT, cityAt, cityCloud, cityNearA, cityFarA, cityFarB, cityFrontAt, cityBeam, cityBeamTo; uniform vec3 citySun, cityEye, cityHaze0, cityHaze1, cityHaze2, cityLamp, cityBounce; uniform sampler2D cityGlow, cityFront, cityShade; uniform highp sampler2DShadow cityNear, cityFar;
#ifdef USE_FOG
  varying vec3 vAt;
#endif
// The colour of far air in a direction: the foot of the sky, so land melts into it.
vec3 cityAir( vec3 to ) {
  vec2 h = to.xz / max( length( to.xz ), 1e-4 ), s = citySun.xz / max( length( citySun.xz ), 1e-4 );
  return max( vec3( 0. ), cityHaze0 + cityHaze1 * dot( h, s ) + cityHaze2 * ( h.y * s.x - h.x * s.y ) );
}
float cityDepth( float d ) { return 1. - exp( - d * cityT.w ); }
// How much of the sun a cloud takes away here (cloudy() above), and the same once it is known for this pixel.
float cityDull = 0.;
float cityClouds( vec3 at ) {
  if ( cityCloud.w <= 0. ) return 0.;
  vec2 q = ( at.xz + cityAt.xy - citySun.xz / max( citySun.y, .12 ) * at.y + cityCloud.xy ) * .0015339808; float a = q.x, b = q.y;
  float u = 1.3 * sin( 2. * b + a + .7 ) + .55 * sin( 5. * a - 3. * b ), v = 1.3 * sin( 3. * a - b + 2.1 ) + .55 * sin( 4. * b + 3. * a );
  float f = cos( 3. * a + b + u ) + .9 * cos( 4. * b - a + v + 1. ) + .7 * cos( 5. * a - 3. * b + v ) + .32 * ( cos( 9. * a + 7. * b + 2. * u ) + cos( 11. * b - 6. * a + 2. * v ) ) + .16 * ( cos( 23. * a - 9. * b + 3. * v ) + cos( 19. * b + 14. * a + 3. * u ) );
  return smoothstep( cityCloud.z, cityCloud.z + .8, f ) * cityCloud.w;
}
/* All the light of the night on a surface at \`at\` that faces n, as a colour to be multiplied by cityLamp; g is the glow picture there (see below).
   The picture says what the street lamps give level ground, as its root. How far off the lamp stands follows from that, and on which side from where
   the picture gets brighter. Walls, trunks and people are so lit from the side their lamp is on. Lamps shine down: above their heads there is only what
   the road sends back. Between two lamps it is dark, or a street has no pools; between tall houses there is always some light from windows all round
   (blue, the hidden sky, says how much of a street it is). leaf: 1 for what light comes through. */
vec3 cityLamps( vec3 at, vec4 g, vec3 n, float leaf ) {
  float up = max( 0., at.y - max( g.a, g.g - .052 ) * 191.25 ); vec3 all = vec3( ( .024 + .06 * g.b ) * exp( - up * .06 ) );
  // Shop windows and screens: strongest at their foot, and at the height of a person a warm side to everything near them.
  vec2 f = ( at.xz - cityFrontAt.xy ) * vec2( cityFrontAt.z, - cityFrontAt.z ), fe = abs( f ); float rim = max( fe.x, fe.y );
  if ( cityFrontAt.w > 0. && rim < .5 && up < 12. ) all += texture2D( cityFront, f + .5 ).rgb * cityFrontAt.w * smoothstep( .5, .42, rim ) * exp( - max( 0., up - 1.6 ) * .4 ) * ( .6 + .4 * n.y );
  // The dipped beam of the own car: a fan on the road, and up to the height of its lamps whatever faces them.
  vec3 q = at - cityBeam.xyz; float along = dot( q.xz, cityBeamTo.xy );
  if ( cityBeam.w > 0. && along > 0. && along < 62. ) { float w = 1. + along * .27, aside = q.x * cityBeamTo.y - q.z * cityBeamTo.x - .5;
    all += vec3( .62, .80, 1.05 ) * cityBeam.w * exp( - aside * aside / ( w * w ) ) * smoothstep( .5, 6., along ) * smoothstep( 62., 34., along ) / ( 1. + along * along * .005 ) * smoothstep( .45, .0, q.y - along * .012 ) * ( .5 * max( n.y, 0. ) + 1.5 * max( 0., - dot( n.xz, cityBeamTo.xy ) ) + .3 * leaf ); }
  if ( g.r < .03 ) return all;
  float lit = pow( g.r, 3. ), over = g.g * 191.25 - 1. - at.y, back = .2 * ( 1. - .8 * n.y ) * exp( - up * .11 );
  vec2 side = vec2( texture2D( cityGlow, ( at.xz + vec2( 3.5, 0. ) + cityAt.xy ) / 8192. ).r, texture2D( cityGlow, ( at.xz + vec2( 0., 3.5 ) + cityAt.xy ) / 8192. ).r ) - g.r;
  float off = 8.5 * sqrt( clamp( pow( max( g.r * g.r, .03 ), -.667 ) - 1., 0., 9. ) ); vec3 to = vec3( side.x, 0., side.y ) * off / max( length( side ), .012 ); to.y = clamp( over, 2., 9. ); to = normalize( to );
  float face = clamp( ( dot( n, to ) + .12 ) / ( to.y + .12 ), 0., 1. ) * ( .55 + .45 * max( n.y, 0. ) );      // little goes sideways: a white wall must not outshine the lamp
  return all + lit * ( mix( face, .45 + .3 * face, leaf ) * smoothstep( -.4, 1.6, over ) + back );
}
`;const T=`
#ifdef USE_FOG
  vec4 cityV = vec4( transformed, 1. );
  #ifdef USE_INSTANCING
    cityV = instanceMatrix * cityV;
  #endif
  vAt = ( modelMatrix * cityV ).xyz;
#endif`;i.project_vertex+=T;const m=u.sprite;m.vertexShader=m.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
#ifdef USE_FOG
vAt = modelMatrix[ 3 ].xyz;
#endif`);i.tonemapping_fragment=`
#ifdef USE_FOG
  { vec3 to = vAt - cityEye; float far = length( to ); gl_FragColor.rgb = mix( gl_FragColor.rgb, cityAir( to ), cityDepth( far ) ); }
#endif
`+i.tonemapping_fragment;i.fog_fragment=`
#if defined( USE_FOG ) && defined( CITY_DEPTH ) && ! defined( ALPHATEST )
  gl_FragColor.a = max( 1.5, fogDepth );
#endif`;i.lights_pars_begin+=`
#define CITY_LIT
/* Light in the shade. What reaches a place that the sun does not: the sky, as far as houses, crowns and roofs leave it open; the walls round
   here, in their own colour and warm where the sun is on them; the pavement in front. As a share of three's hemisphere light, which knows nothing
   of all that, so each material's own touches stay. up: metres above the ground, n: the way it faces, sunny: how much sun lies on the ground before it. */
vec3 cityAround( vec3 at, vec3 n, float up, float sunny ) {
  #if NUM_HEMI_LIGHTS > 0
    // One picture holds both: 4 m a pixel above, 8 m below (world/materials.js). A wall looks a step out into the street.
    vec2 side = n.xz, p = fract( ( at.xz + side * 2. + cityAt.xy ) / 8192. ); float far = cityAt.z * smoothstep( 3400., 2900., distance( at.xz, cityEye.xz ) );
    vec4 a = texture2D( cityShade, vec2( p.x, clamp( p.y * 2048., .5, 2047.5 ) / 3072. ) ), w = texture2D( cityShade, ( clamp( p * 1024., .5, 1023.5 ) + vec2( 0., 2048. ) ) / vec2( 2048., 3072. ) );
    // The houses hide less and less the higher one is.
    float s = a.r * far, k = clamp( 1. - up / max( w.a * 127.5, 1. ), 0., 1. ), e = s / ( 1.02 - s ) * k * k, hid = e / ( 1. + e ); vec2 open = ( a.ba - .5 ) * ( .714 * far * hid / ( s + .002 ) );
    float V = clamp( 1. - hid + 1.5 * dot( side, open ), .04, 1. );
    // Under a roof or a bridge: deep, in heights of it, counts from its edge, and what stands on a bridge is not under it.
    float deep = ( a.g - .25 ) / .3, in_ = smoothstep( -.8, 0., deep ) * far * ( n.y < -.3 ? 1. : smoothstep( 4.6, 3.4, up ) ), d = max( deep, 0. ), q = d / sqrt( 1. + d * d );
    float rest = 1. - clamp( up / 3.3, 0., .85 ), out_ = .5 + .5 * dot( side, open ) / ( length( open ) + .02 ), floor_ = ( .5 - .5 * deep / sqrt( 1. + deep * deep ) ) * ( 1. + .6 * min( d, 1. ) );
    float over = mix( 1., mix( rest / sqrt( d * d + rest * rest ) * mix( .35, 1., out_ ), floor_, abs( n.y ) ), in_ ), under = mix( 1., n.y < -.3 ? 1. - .85 * q : sqrt( 1. - q * q ), in_ );      // a ceiling sees the street only past its edge
    // The sun on the walls that look this way, for those high enough to have it.
    vec3 S = hemisphereLights[ 0 ].skyColor, E = hemisphereLights[ 0 ].groundColor, B = cityBounce * ( 1. - cityDull ); float sky = .5 + .5 * n.y, to = .3 * ( 1. - length( side ) ) + max( 0., - dot( side, citySun.xz ) );
    vec3 walls = .8 * w.rgb * w.rgb * ( S * ( .45 - .25 * hid ) + B * ( 3. * to * ( 1. - .7 * hid ) / max( citySun.y, .2 ) ) ), H = mix( E, S, sky );
    return min( ( sky * over * mix( walls, S, V ) + ( 1. - sky ) * under * ( max( E - cityBounce, vec3( 0. ) ) * ( 1. - .6 * hid ) + B * ( sunny * ( 1. - .35 * hid ) ) ) ) / max( H, vec3( 1e-3 ) ) + .1 * ( 1. - over * V ), vec3( 2. ) );
  #else
    return vec3( 1. );
  #endif
}
`;y("lights_fragment_begin","getDirectionalDirectLightIrradiance( directionalLight, geometry, directLight );",`getDirectionalDirectLightIrradiance( directionalLight, geometry, directLight );
#ifdef USE_FOG
  cityDull = cityClouds( vAt ); directLight.color *= 1. - cityDull;
#endif`);y("shadowmask_pars_fragment","return shadow;",`#ifdef USE_FOG
  cityDull = cityClouds( vAt ); shadow *= 1. - cityDull;
#endif
return shadow;`);i.aomap_fragment+=`
#if defined( CITY_LIT ) && defined( USE_FOG ) && ! defined( CITY_OWN_GLOW )
  {
    vec4 g = texture2D( cityGlow, ( vAt.xz + cityAt.xy ) / 8192. ) * cityAt.z * smoothstep( 3400., 2900., distance( vAt.xz, cityEye.xz ) );
    float up = vAt.y - g.a * 191.25, shut = g.b * ( 1. - smoothstep( 2., 34., up ) ), deep = cityAt.w * step( up, -2.5 );
    #if defined( PHONG ) || defined( STANDARD )
      vec3 faces = inverseTransformDirection( geometry.normal, viewMatrix );
    #else
      vec3 faces = cross( dFdx( vAt ), dFdy( vAt ) ); faces /= max( length( faces ), 1e-9 );
    #endif
    #ifdef ALPHATEST
      const float leaf = 1.;
    #else
      float leaf = 0.;
    #endif
    // The pavement throws light at a wall only where the sun reaches it: in the shadow of a tower most of that is missing.
    float sunny = 1. - .6 * shut;
    #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0 && ! defined( ALPHATEST )
      if ( faces.y < .7 && cityT.y < .5 ) {
        vec3 x = normalize( vec3( citySun.z, 0., - citySun.x ) ), off = vec3( faces.x * 6., - clamp( up - 1.5, 0., 12. ), faces.z * 6. ), c = vDirectionalShadowCoord[ 0 ].xyz;
        c += vec3( vec2( dot( off, x ), dot( off, cross( citySun, x ) ) ) / cityNearA.y, - dot( off, citySun ) / cityNearA.z );
        sunny = .25 + .75 * cityFarShadow( c );
      }
    #endif
    reflectedLight.indirectDiffuse *= cityAround( vAt, mix( faces, vec3( 0., 1., 0. ), leaf ), up, sunny ); reflectedLight.indirectSpecular *= 1. - .7 * shut;
    if ( cityT.y > .01 ) reflectedLight.directDiffuse += diffuseColor.rgb * cityLamp * cityLamps( vAt, g, faces, leaf ) * cityT.y;
    if ( deep > 0. ) { reflectedLight.directDiffuse = diffuseColor.rgb * vec3( .62, .56, .44 ) * ( .62 + .38 * faces.y ); reflectedLight.indirectDiffuse = reflectedLight.directSpecular = vec3( 0. ); reflectedLight.indirectSpecular *= .3; }
  }
#endif`;y("lights_fragment_maps","iblIrradiance += getLightProbeIndirectIrradiance( geometry, maxMipLevel );","");{const e=i.shadowmap_pars_fragment,t=e.indexOf("float getShadow("),a=e.indexOf("vec2 cubeToUV");if(t<0||a<t)throw new Error("look: three has changed its shadows");i.shadowmap_pars_fragment=e.slice(0,t)+`
  float cityFarShadow( vec3 c ) {
    c = c * cityFarA.xyz + cityFarB.xyz; vec2 e = abs( c.xy - .5 ); float rim = max( e.x, e.y );
    if ( cityFarA.w < .5 || rim > .5 || c.z > 1. ) return 1.;
    vec2 a = vec2( .9, .4 ) / cityFarA.w, b = vec2( - a.y, a.x );
    return mix( .25 * ( texture( cityFar, vec3( c.xy + a, c.z ) ) + texture( cityFar, vec3( c.xy - a, c.z ) ) + texture( cityFar, vec3( c.xy + b, c.z ) ) + texture( cityFar, vec3( c.xy - b, c.z ) ) ), 1., smoothstep( .42, .5, rim ) );
  }
  float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
    vec3 c = shadowCoord.xyz; vec2 e = abs( c.xy - .5 ); float beyond = c.z > 1. ? 1. : smoothstep( .44, .495, max( e.x, e.y ) ), lit = 1.;
    #ifdef SHADOWMAP_TYPE_PCF_SOFT
      if ( beyond < 1. && cityNearA.w > 0. ) {      // not for the moon: nobody sees how soft its shadows are, and a soft one takes up to thirty looks a pixel
        // The looks for what hides the sun are the same everywhere and go as far out as the widest disc. They follow the slope of the surface
        // itself, or a street would hide the sun from itself. What hangs low counts most: a palm's shadow stays sharp in the soft edge of a tower's.
        vec3 metres = vec3( cityNearA.yy, cityNearA.z ), flat_ = cross( dFdx( c ) * metres, dFdy( c ) * metres ); vec2 slope = - flat_.xy * ( flat_.z < 0. ? - 1. : 1. ) / max( abs( flat_.z ), .3 * length( flat_ ) + 1e-12 );
        const mat2 on = mat2( - .737369, .675490, - .675490, - .737369 ); float high = 0., hid = 0., hits = 0., least = 1.25 * cityNearA.x * cityNearA.y, wide = least, n = 5.; vec2 s = vec2( 1., 0. );
        for ( int i = 0; i < 9; i ++ ) { s = on * s; vec2 to = s * sqrt( float( i ) * .125 ) * .6; float h = ( c.z - unpackRGBAToDepth( texture2D( shadowMap, c.xy + to / cityNearA.y ) ) ) * cityNearA.z + dot( slope, to ); if ( h > .12 ) { high += h / ( 1. + h ); hid += 1. / ( 1. + h ); hits ++; } }
        if ( hits > .5 && hits < 8.5 ) { wide = clamp( high / hid * .0047, least, .42 ); n = clamp( 6. + wide * 36., 6., cityNearA.w ); }
        float turn = 6.2831853 * fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( .06711056, .00583715 ) ) ) ); vec2 d = vec2( cos( turn ), sin( turn ) ); lit = 0.;
        for ( float i = .5; i < 24.; i ++ ) { if ( i > n ) break; d = on * d; lit += texture( cityNear, vec3( c.xy + d * sqrt( i / n ) * wide / cityNearA.y, c.z - wide * .3 / cityNearA.z ) ); } lit /= floor( n + .5 );
      } else
    #endif
      if ( beyond < 1. ) {
        vec2 a = vec2( .9, .4 ) * cityNearA.x, b = vec2( - a.y, a.x );
        lit = .25 * ( texture( cityNear, vec3( c.xy + a, c.z ) ) + texture( cityNear, vec3( c.xy - a, c.z ) ) + texture( cityNear, vec3( c.xy + b, c.z ) ) + texture( cityNear, vec3( c.xy - b, c.z ) ) );
      }
    return beyond > 0. ? mix( lit, cityFarShadow( c ), beyond ) : lit;
  }
  `+e.slice(a)}for(const e of["cityGlow","cityFront","cityShade","cityNear","cityFar"])l[e]=z();for(const e of["basic","lambert","phong","standard","physical","toon","matcap","sprite","points"])for(const[t,a]of Object.entries(l))u[e].uniforms[t]={value:a};const F=(e,t)=>{!e.transparent&&!e.alphaToCoverage&&(t.fragmentShader=`#define CITY_DEPTH
`+t.fragmentShader)};p.prototype.onBeforeCompile=function(e){F(this,e)};p.prototype.customProgramCacheKey=function(){return this.onBeforeCompile.toString()+(this.transparent?"clear":"solid")};export{l as G,_ as TONE,C as cloudAt,L as cloudFor,d as same,F as solid};
