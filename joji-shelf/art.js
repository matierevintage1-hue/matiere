const COLORS={"t1":{"c":"#775b54"},"t2":{"c":"#663e25"},"t3":{"c":"#8e0c13"},"t4":{"c":"#b47c63"},"t5":{"c":"#d9b68e"},"t6":{"c":"#e48e0a"},"t7":{"c":"#825013"},"lr1":{"c":"#332926"},"lr2":{"c":"#2b2221"},"lr3":{"c":"#261f1f"},"lr4":{"c":"#d5c5bc"},"lr5":{"c":"#45344f"},"lr6":{"c":"#974548"},"u1":{"c":"#352b2f"},"u2":{"c":"#6d2212"},"hb1":{"c":"#c8b396"},"hb2":{"c":"#7a726a"},"hb3":{"c":"#3e4263"},"fm1":{"c":"#97242b"},"u3":{"c":"#b09d8c"},"u3b":{"c":"#a08168"},"u4":{"c":"#841617"},"u5":{"c":"#656387"},"u6":{"c":"#3b2e2a"},"u7":{"c":"#b92224"},"g1":{"c":"#e1c79b"},"g2":{"c":"#e7d2a2"},"r10":{"c":"#83383f"},"r11":{"c":"#6d5554"},"r12":{"c":"#8b5415"},"r13":{"c":"#8b362e"},"r14":{"c":"#914444"},"r15":{"c":"#a55a35"},"r16":{"c":"#5e7643"},"r1s":{"c":"#1d434c","cs":["#596f62","#657358","#183e42","#033756","#4a656a"]},"r1p0":{"c":"#613635"},"r1p1":{"c":"#882d38"},"r1p2":{"c":"#691d21"},"r1p3":{"c":"#a54e58"},"r1p4":{"c":"#c5a591"},"r1a":{"c":"#424d5a"},"r1b":{"c":"#0f3b5f"},"r1c":{"c":"#87310d"},"r1d":{"c":"#6f4d36"},"r1e":{"c":"#86673b"},"r1f":{"c":"#a78f79"},"r1g":{"c":"#bfa48e"},"lp1":{"c":"#90694a"},"l20":{"c":"#8a495b"},"l21":{"c":"#c6824e"},"l22":{"c":"#bb9c82"},"l23":{"c":"#80697d"},"l24":{"c":"#6a7471"},"l25":{"c":"#85624c"},"l26":{"c":"#8b4d47"},"l2w":{"c":"#6e2f2f"},"l2x":{"c":"#765c3f"},"jh1":{"c":"#d5ae8b"},"jh2":{"c":"#673f37"},"jh3":{"c":"#d9d9b8"},"l2y":{"c":"#c29292"},"l2z":{"c":"#ce7c5f"},"wb":{"c":"#d37156"},"jw1":{"c":"#e4b99d"},"jw2":{"c":"#d4af98"},"jw3":{"c":"#e6d3b8"},"l2a":{"c":"#897356"},"l2b":{"c":"#46281d"},"l2c":{"c":"#977446"},"l2d":{"c":"#86413b"},"l2e":{"c":"#ac5e40"},"l2f":{"c":"#c89a5f"},"tm0":{"c":"#1e201a"},"tm1":{"c":"#2f2e2f"},"tm2":{"c":"#554332"},"tm3":{"c":"#a28d70"},"tm4":{"c":"#7a685e"},"tm5":{"c":"#5a473d"},"r2u":{"c":"#905758"},"ah1":{"c":"#7b6477"},"kg0":{"c":"#1c1e0f"},"kg1":{"c":"#3f120e"},"kg2":{"c":"#35122e"},"kg3":{"c":"#301c11"},"kg4":{"c":"#251f3a"},"la1":{"c":"#16272b"},"la2":{"c":"#28252d"},"la3":{"c":"#303425"},"r2a":{"c":"#7a394c"},"r2b":{"c":"#45160c"},"r2c":{"c":"#4e4726"},"r2d":{"c":"#667d3a"},"tw0":{"c":"#a39380"},"tw1":{"c":"#c0a181"},"tw2":{"c":"#cbad98"},"tw3":{"c":"#c0b299"},"es1":{"c":"#6f897b"},"es2":{"c":"#bcb3a6"},"es3":{"c":"#ae7881"},"es4":{"c":"#d38f82"},"es5":{"c":"#c58f93"},"la4":{"c":"#5f5777"},"la5":{"c":"#ac6571"},"la6":{"c":"#955558"},"l30":{"c":"#baaca6"},"l31":{"c":"#c25e69"},"l32":{"c":"#c7ada1"},"l33":{"c":"#8f3652"},"l3a":{"c":"#734f31"},"l3b":{"c":"#8c583d"},"l3c":{"c":"#c29068"},"l3d":{"c":"#a06d5a"},"l3e":{"c":"#803c33"},"l3f":{"c":"#a37d6c"},"l3g":{"c":"#c3a38f"},"l3h":{"c":"#452616"},"l3i":{"c":"#6d4320"},"r3a":{"c":"#561814"},"r3b":{"c":"#4a141a"},"ali1":{"c":"#844648"},"ali2":{"c":"#b66b71"},"ali3":{"c":"#36465a"},"r3s":{"c":"#bc8281","cs":["#b38981","#cb6e75"]},"r3c":{"c":"#b77b6e"},"r3d":{"c":"#462f16"},"r3e":{"c":"#5a412a"},"r3f":{"c":"#af2732"},"r3g":{"c":"#8e5847"},"r3h":{"c":"#aa7f73"},"r3i":{"c":"#954b36"},"r3j":{"c":"#7d6f46"},"jb0":{"c":"#171311"},"jb1":{"c":"#181311"},"jb2":{"c":"#191511"},"jb3":{"c":"#221816"},"l4u":{"c":"#180b0d","cs":["#110e10","#34070a"]},"hj1":{"c":"#82141a"},"hj2":{"c":"#bfab9b"},"hj3":{"c":"#826966"},"ry3":{"c":"#261b1b"},"ry2":{"c":"#8b3823"},"ry1":{"c":"#8e5d38"},"ig0":{"c":"#32373f"},"ig1":{"c":"#94593f"},"ig2":{"c":"#463a38"},"ig3":{"c":"#606142"},"ig4":{"c":"#5e251e"},"ig5":{"c":"#22192e"},"l4d0":{"c":"#261d20"},"l4d1":{"c":"#281a16"},"l4d2":{"c":"#0c0a0a"},"l4d3":{"c":"#080607"},"l4d4":{"c":"#070407"},"l4d5":{"c":"#1e1211"},"sg1":{"c":"#2d1a21"},"sg2":{"c":"#5c4327"},"sg3":{"c":"#544539"},"l4a":{"c":"#b37b27"},"l4b":{"c":"#9f6226"},"l4c":{"c":"#7f1916"},"l4e":{"c":"#7f412a"},"l4f":{"c":"#624039"},"l4g":{"c":"#512d22"},"r4u":{"c":"#4b4c32"},"cs":{"c":"#2b2410"},"aj":{"c":"#927541"},"r4v":{"c":"#504847"},"yw0":{"c":"#515336"},"yw1":{"c":"#9a8541"},"yw2":{"c":"#922f33"},"yw3":{"c":"#a36b3c"},"yw4":{"c":"#846040"},"yw5":{"c":"#a97914"},"yw6":{"c":"#b46c06"},"yw7":{"c":"#91632c"},"yw8":{"c":"#8f3c4b"},"yw9":{"c":"#965437"},"r4a":{"c":"#49372e"},"r4b":{"c":"#6f0409"},"r4c":{"c":"#680509"},"r4d":{"c":"#c5ac4e"},"s1":{"c":"#503c2c"},"s2":{"c":"#746c5d"},"s3":{"c":"#75543f"},"s4":{"c":"#59331b"},"s5":{"c":"#442716"},"s6":{"c":"#7e6049"},"pm0":{"c":"#3e2d1c"},"pm1":{"c":"#604e3d"},"pm2":{"c":"#966b47"},"pm3":{"c":"#5d3520"},"pm4":{"c":"#5b4531"},"pm5":{"c":"#64381e"},"pm6":{"c":"#4d2a11"},"pm7":{"c":"#442c1d"},"pm8":{"c":"#62402d"},"pm9":{"c":"#665545"}};
/* Vector shelf art — every item drawn in the photo's coordinate space (1200×1600) */
(function(){
const R=(n)=>Math.round(n*10)/10;
const lum=h=>{const n=parseInt(h.slice(1),16);return .299*(n>>16)+.587*(n>>8&255)+.114*(n&255)};
const mix=(h,o,t)=>{const a=parseInt(h.slice(1),16),b=parseInt(o.slice(1),16);const c=[16,8,0].map(s=>Math.round((a>>s&255)*(1-t)+(b>>s&255)*t));return'#'+c.map(v=>v.toString(16).padStart(2,'0')).join('')};
const dk=(h,t=.25)=>mix(h,'#140c08',t),lt=(h,t=.3)=>mix(h,'#ffffff',t);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const DEFS=`<defs>
<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9f0"/><stop offset=".55" stop-color="#fcd6e3"/><stop offset="1" stop-color="#f6c1d3"/></linearGradient>
<radialGradient id="wallLight" cx=".2" cy=".05" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="back" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9d2c6"/><stop offset=".12" stop-color="#ebe6dd"/><stop offset="1" stop-color="#f1ede6"/></linearGradient>
<linearGradient id="sideL" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".16"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
<linearGradient id="sideR" x1="1" x2="0"><stop offset="0" stop-color="#000" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
<linearGradient id="spV" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".12" stop-color="#fff" stop-opacity=".10"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".8" stop-color="#000" stop-opacity=".08"/><stop offset=".94" stop-color="#000" stop-opacity=".28"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></linearGradient>
<linearGradient id="spH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".25" stop-color="#fff" stop-opacity="0"/><stop offset=".8" stop-color="#000" stop-opacity=".1"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></linearGradient>
<radialGradient id="ball" cx=".36" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".35" stop-color="#fff" stop-opacity=".08"/><stop offset=".7" stop-color="#000" stop-opacity=".06"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></radialGradient>
<linearGradient id="cyl" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".18"/><stop offset=".22" stop-color="#fff" stop-opacity=".32"/><stop offset=".45" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>
<linearGradient id="brick" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".15" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>
<radialGradient id="skin" cx=".4" cy=".32" r=".8"><stop offset="0" stop-color="#fff3ea"/><stop offset=".45" stop-color="#fbdcc8"/><stop offset="1" stop-color="#e8b096"/></radialGradient>
<radialGradient id="blush" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff8d9c" stop-opacity=".7"/><stop offset="1" stop-color="#ff8d9c" stop-opacity="0"/></radialGradient>
<radialGradient id="eye" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#5a4038"/><stop offset=".6" stop-color="#22161a"/><stop offset="1" stop-color="#0d0809"/></radialGradient>
<radialGradient id="glass" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".4" stop-color="#e9f4ff" stop-opacity=".35"/><stop offset="1" stop-color="#9cc4e4" stop-opacity=".55"/></radialGradient>
<radialGradient id="cshadow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#2a1a10" stop-opacity=".35"/><stop offset="1" stop-color="#2a1a10" stop-opacity="0"/></radialGradient>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e58aa8"/><stop offset=".45" stop-color="#f6b0b8"/><stop offset=".75" stop-color="#fcd3b8"/><stop offset="1" stop-color="#fbe4c6"/></linearGradient>
<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc4ec"/><stop offset="1" stop-color="#1d5fa8"/></linearGradient>
<pattern id="studs" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.15" fill="#fff" fill-opacity=".13"/><circle cx="2.2" cy="2.3" r="1.15" fill="none" stroke="#000" stroke-opacity=".1" stroke-width=".3"/></pattern>
<linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6dc8c"/><stop offset=".5" stop-color="#c99a3c"/><stop offset="1" stop-color="#8a6420"/></linearGradient>
<filter id="plastic" x="-8%" y="-8%" width="116%" height="116%" color-interpolation-filters="sRGB">
 <feGaussianBlur in="SourceAlpha" stdDeviation="2.4" result="b"/>
 <feDiffuseLighting in="b" surfaceScale="5" diffuseConstant="1" lighting-color="#fff" result="d"><feDistantLight azimuth="230" elevation="52"/></feDiffuseLighting>
 <feComposite in="SourceGraphic" in2="d" operator="arithmetic" k1="1.2" k2="0" k3="0" k4="0" result="lit"/>
 <feSpecularLighting in="b" surfaceScale="5" specularConstant=".9" specularExponent="26" lighting-color="#fff" result="s"><feDistantLight azimuth="230" elevation="44"/></feSpecularLighting>
 <feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/>
 <feComposite in="s2" in2="lit" operator="arithmetic" k1="0" k2=".6" k3="1" k4="0" result="out"/>
 <feComposite in="out" in2="SourceAlpha" operator="in"/>
</filter>
<filter id="brickf" x="-8%" y="-8%" width="116%" height="116%" color-interpolation-filters="sRGB">
 <feGaussianBlur in="SourceAlpha" stdDeviation="1.6" result="b"/>
 <feDiffuseLighting in="b" surfaceScale="3" diffuseConstant="1" lighting-color="#fff" result="d"><feDistantLight azimuth="230" elevation="58"/></feDiffuseLighting>
 <feComposite in="SourceGraphic" in2="d" operator="arithmetic" k1="1.15" k2="0" k3="0" k4="0" result="lit"/>
 <feSpecularLighting in="b" surfaceScale="3" specularConstant=".6" specularExponent="34" lighting-color="#fff" result="s"><feDistantLight azimuth="230" elevation="46"/></feSpecularLighting>
 <feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/>
 <feComposite in="s2" in2="lit" operator="arithmetic" k1="0" k2=".45" k3="1" k4="0" result="out"/>
 <feComposite in="out" in2="SourceAlpha" operator="in"/>
</filter>
<pattern id="seams" width="8" height="6.4" patternUnits="userSpaceOnUse"><path d="M0 6.2H8" stroke="#000" stroke-opacity=".16" stroke-width=".5"/><path d="M0 .3H8" stroke="#fff" stroke-opacity=".14" stroke-width=".5"/><path d="M4 0V6.4" stroke="#000" stroke-opacity=".06" stroke-width=".4"/></pattern>
<filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2"/></filter>
</defs>`;

/* shape + shading overlay */
const S=(el,fill,shade='ball',stroke)=>{const st=stroke?` stroke="${stroke}" stroke-width=".9" stroke-linejoin="round"`:'';return el.replace('/>',` fill="${fill}"${st}/>`)+el.replace('/>',` fill="url(#${shade})"/>`)};
const E=(cx,cy,rx,ry,rot=0)=>`<ellipse cx="${R(cx)}" cy="${R(cy)}" rx="${R(rx)}" ry="${R(ry)}"${rot?` transform="rotate(${rot} ${R(cx)} ${R(cy)})"`:''}/>`;
const C=(cx,cy,r)=>`<circle cx="${R(cx)}" cy="${R(cy)}" r="${R(r)}"/>`;
const P=d=>`<path d="${d}"/>`;
const RR=(x,y,w,h,r=0)=>`<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(h)}" rx="${r}"/>`;
const eyes=(x1,x2,y,rx,ry)=>[x1,x2].map(x=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#eye)"/><ellipse cx="${R(x-rx*.3)}" cy="${R(y-ry*.38)}" rx="${R(rx*.36)}" ry="${R(ry*.3)}" fill="#fff" opacity=".95"/><circle cx="${R(x+rx*.35)}" cy="${R(y+ry*.35)}" r="${R(rx*.16)}" fill="#fff" opacity=".7"/>`).join('');
const studRow=(x,y,n,gap,r,col)=>Array.from({length:n},(_,i)=>`<ellipse cx="${R(x+i*gap)}" cy="${y}" rx="${r}" ry="${R(r*.45)}" fill="${dk(col,.18)}"/><rect x="${R(x+i*gap-r)}" y="${R(y-r*.7)}" width="${R(r*2)}" height="${R(r*.7)}" fill="${col}"/><ellipse cx="${R(x+i*gap)}" cy="${R(y-r*.7)}" rx="${r}" ry="${R(r*.45)}" fill="${lt(col,.25)}"/>`).join('');

/* ---------- figure drawings (each returns [viewBoxW, viewBoxH, markup]) ---------- */
const HAT={pink:'#f5b8cc',rose:'#ef8fae',white:'#f7f4ef',cream:'#f3e1bf',green:'#8cc46a',frog:'#79b85a',yellow:'#f7d35c',brown:'#a77450',blue:'#8fc0e6',lilac:'#c7b4e6',red:'#e0584f',orange:'#f2a052',grey:'#c9c4c0'};
function sonny(hat='pink',ear='bunny'){const h=HAT[hat]||hat,hi=lt(h,.45),in1='#ffc2cf';
 const ears={bunny:S(E(36,14,8,22,-8),h,'cyl','#0001')+`<ellipse cx="36" cy="16" rx="3.6" ry="15" fill="${in1}" transform="rotate(-8 36 16)"/>`+S(E(64,14,8,22,8),h,'cyl','#0001')+`<ellipse cx="64" cy="16" rx="3.6" ry="15" fill="${in1}" transform="rotate(8 64 16)"/>`,
 cat:S(P('M20 44 L24 14 L44 30Z'),h,'brick')+S(P('M80 44 L76 14 L56 30Z'),h,'brick')+`<path d="M25 36 L27 21 L37 30Z M75 36 L73 21 L63 30Z" fill="${in1}"/>`,
 bear:S(C(22,30,11),h)+S(C(78,30,11),h)+`<circle cx="22" cy="30" r="5.5" fill="${dk(h,.12)}"/><circle cx="78" cy="30" r="5.5" fill="${dk(h,.12)}"/>`,
 frog:S(C(32,24,11),h)+S(C(68,24,11),h)+`<circle cx="32" cy="23" r="6.5" fill="#fff"/><circle cx="68" cy="23" r="6.5" fill="#fff"/><circle cx="33" cy="24" r="3.4" fill="#1b1b1b"/><circle cx="67" cy="24" r="3.4" fill="#1b1b1b"/>`,
 chick:`<path d="M50 20 q-6 -12 2 -16 q-2 8 4 12" fill="${dk(h,.1)}"/>`,
 fruit:`<path d="M50 22 q2 -10 10 -14" stroke="#6b4a2a" stroke-width="2.4" fill="none"/>`+S(P('M52 14 q12 -12 22 -4 q-10 10 -22 4Z'),'#6fae4a','brick'),
 cap:''}[ear]||'';
 return[100,140,`<ellipse cx="50" cy="137" rx="30" ry="4" fill="url(#cshadow)"/>
 ${S(E(18,92,11,17,-25),'#fbfaf7','ball','#0001')}${S(E(82,92,11,17,25),'#fbfaf7','ball','#0001')}
 <path d="M14 86 q4 8 0 16 M86 86 q-4 8 0 16" stroke="#e5ded4" stroke-width="1" fill="none"/>
 ${S(E(40,129,10,8),'url(#skin)','ball')}${S(E(60,129,10,8),'url(#skin)','ball')}
 ${S(E(50,105,23,25),'url(#skin)','ball')}
 <path d="M44 122 q6 3 12 0" stroke="#d99c84" stroke-width="1" fill="none"/><circle cx="50" cy="110" r="1.3" fill="#d99c84"/>
 ${S(E(29,101,6.5,13,22),'url(#skin)','ball')}${S(E(71,101,6.5,13,-22),'url(#skin)','ball')}
 ${ears}
 ${S(C(50,58,33),'url(#skin)','ball')}
 ${S(P('M16 66 C14 30 34 20 50 20 C66 20 86 30 84 66 C80 56 70 48 50 48 C30 48 20 56 16 66Z'),h,'ball')}
 <path d="M22 54 C32 46 68 46 78 54" stroke="${hi}" stroke-width="2" fill="none" opacity=".6"/>
 ${ear==='chick'?`<path d="M45 48 L55 48 L50 55Z" fill="#f29a32"/>`:''}
 ${eyes(39,61,68,3.6,4.6)}
 <ellipse cx="31" cy="77" rx="6.5" ry="4" fill="url(#blush)"/><ellipse cx="69" cy="77" rx="6.5" ry="4" fill="url(#blush)"/>
 <path d="M47 79 q3 2.4 6 0" stroke="#b5655a" stroke-width="1.2" fill="none" stroke-linecap="round"/>`]}

function chibi(o={}){const hair=o.hair||'#5a3a2a',out=o.out||'#e46b7a',skin='url(#skin)';
 const hat=o.hat==='chef'?S(P('M24 30 C14 14 34 4 42 12 C46 0 62 2 64 12 C76 6 88 20 76 32Z'),'#ffffff','ball','#0001')+S(RR(26,26,48,10,3),'#f4f1ec','brick'):
  o.hat==='witch'?S(P('M18 38 L50 -6 L82 38Z'),'#2b2440','cyl')+S(E(50,38,40,7),'#2b2440','ball'):
  o.hat==='helmet'?`<circle cx="50" cy="48" r="40" fill="url(#glass)" stroke="#d8dde4" stroke-width="3"/>`:
  o.hat==='hood'?S(P('M10 70 C6 20 30 6 50 6 C70 6 94 20 90 70 C84 50 70 40 50 40 C30 40 16 50 10 70Z'),o.hc||out,'ball')+S(E(26,14,9,16,-20),o.hc||out,'cyl')+S(E(74,14,9,16,20),o.hc||out,'cyl'):
  o.hat==='cap'?S(P('M16 40 C18 14 82 14 84 40Z'),o.hc||'#3b5ea8','ball')+S(E(50,40,40,6),dk(o.hc||'#3b5ea8',.1),'ball'):'';
 return[100,150,`<ellipse cx="50" cy="147" rx="28" ry="4" fill="url(#cshadow)"/>
 ${S(RR(36,128,11,16,5),o.shoe||'#5a3a32','brick')}${S(RR(53,128,11,16,5),o.shoe||'#5a3a32','brick')}
 ${S(P('M30 132 C30 104 36 92 50 92 C64 92 70 104 70 132Z'),out,'cyl')}
 ${o.apron?`<path d="M40 100 L60 100 L63 130 L37 130Z" fill="#fff" opacity=".92"/>`:''}
 ${S(E(29,108,6,12,18),out,'cyl')}${S(E(71,108,6,12,-18),out,'cyl')}
 ${S(C(28,119,4.5),skin)}${S(C(72,119,4.5),skin)}
 ${S(P('M14 52 C14 20 86 20 86 52 C86 82 70 94 50 94 C30 94 14 82 14 52Z'),skin,'ball')}
 ${S(P('M10 56 C6 18 30 10 50 10 C72 10 96 20 90 58 C86 44 80 38 72 36 C66 44 54 46 48 38 C42 46 30 46 24 40 C18 46 14 50 10 56Z'),hair,'ball')}
 ${o.long?S(P('M10 56 C8 80 14 98 22 104 C18 86 18 70 20 58Z'),hair,'cyl')+S(P('M90 56 C92 80 86 98 78 104 C82 86 82 70 80 58Z'),hair,'cyl'):''}
 ${eyes(36,64,64,6.2,7.6)}
 <ellipse cx="27" cy="76" rx="6" ry="3.5" fill="url(#blush)"/><ellipse cx="73" cy="76" rx="6" ry="3.5" fill="url(#blush)"/>
 <path d="M46 79 q4 3 8 0" stroke="#a65a50" stroke-width="1.3" fill="none" stroke-linecap="round"/>${hat}`]}

function syl(o={}){const fur=o.fur||'#f1e6d6',dr=o.dress||'#f3a7bf',inn='#f6c6c9';
 const ears=o.ear==='cat'?S(P('M24 36 L26 10 L44 26Z'),fur,'brick')+S(P('M76 36 L74 10 L56 26Z'),fur,'brick'):
  o.ear==='bear'?S(C(28,24,10),fur)+S(C(72,24,10),fur):S(E(36,18,8,24,-10),fur,'cyl')+`<ellipse cx="36" cy="20" rx="3.5" ry="16" fill="${inn}" transform="rotate(-10 36 20)"/>`+S(E(64,18,8,24,10),fur,'cyl')+`<ellipse cx="64" cy="20" rx="3.5" ry="16" fill="${inn}" transform="rotate(10 64 20)"/>`;
 return[100,150,`<ellipse cx="50" cy="147" rx="26" ry="4" fill="url(#cshadow)"/>
 ${S(E(40,142,8,5),fur)}${S(E(60,142,8,5),fur)}
 ${S(P('M26 138 C28 108 36 92 50 92 C64 92 72 108 74 138Z'),dr,'cyl')}
 <path d="M38 96 L50 108 L62 96" fill="#fff" opacity=".95"/>${o.apron?`<path d="M38 112 L62 112 L66 136 L34 136Z" fill="#fff" opacity=".9"/>`:''}
 ${S(E(28,110,6,13,20),fur,'cyl')}${S(E(72,110,6,13,-20),fur,'cyl')}
 ${ears}${S(E(50,62,28,30),fur,'ball')}
 ${S(E(50,74,13,9),'#fffaf4','ball')}<ellipse cx="50" cy="70" rx="3.2" ry="2.3" fill="#9e5b52"/><path d="M50 72 v3 M46 77 q4 3 8 0" stroke="#9e5b52" stroke-width="1" fill="none"/>
 ${eyes(38,62,60,3.2,3.8)}<ellipse cx="32" cy="72" rx="5" ry="3" fill="url(#blush)"/><ellipse cx="68" cy="72" rx="5" ry="3" fill="url(#blush)"/>`]}

function row(list,w,h,gap=0){const n=list.length,cw=w/n;return[w,h,list.map(([vw,vh,m],i)=>{const s=Math.min(cw/vw,h/vh)*(1-gap);const x=i*cw+(cw-vw*s)/2,y=h-vh*s;return`<g transform="translate(${R(x)} ${R(y)}) scale(${R(s*1000)/1000})">${m}</g>`}).join('')]}

function bugle(){let win='';for(let r=0;r<17;r++)for(let k=0;k<5;k++){const x=70+k*26,y=150+r*17.5;win+=`<rect x="${x}" y="${y}" width="20" height="12" fill="${(r*k+r)%5===0?'#f3e7c4':'#c4d3e0'}"/><path d="M${x+10} ${y}v12M${x} ${y+6}h20" stroke="#7b838e" stroke-width="1"/>`}
 let fe='';for(let r=0;r<15;r++){const y=168+r*20;fe+=`<rect x="200" y="${y}" width="26" height="3.5" fill="#c81e2a"/><path d="M203 ${y+3} L223 ${y+19}" stroke="#a5161f" stroke-width="2.2"/><path d="M200 ${y} v-8 M226 ${y} v-8" stroke="#c81e2a" stroke-width="1.6"/>`}
 return[232,478,`<path d="M114 0 V90" stroke="#9aa0a8" stroke-width="3"/><circle cx="114" cy="4" r="4" fill="#e9eef3"/><path d="M146 4 q8 30 -4 70" stroke="#f28a2a" stroke-width="5" fill="none"/>
 <path d="M10 60 Q40 110 62 140 M2 118 Q40 130 64 150 M30 170 Q50 190 62 200" stroke="#eef1f4" stroke-width="2" fill="none" opacity=".9"/>
 <rect x="40" y="88" width="148" height="44" rx="3" fill="#2b2f36"/>
 <text x="114" y="122" text-anchor="middle" font-family="Oswald,Impact,sans-serif" font-weight="700" font-size="34" letter-spacing="1" fill="#e0242f" stroke="#7d0d14" stroke-width="1.2">DAILY BUGLE</text>
 <path d="M60 132 L60 140 M168 132 L168 140" stroke="#555" stroke-width="3"/>
 ${S(RR(60,138,140,330),'#8f969f','cyl')}<rect x="60" y="138" width="140" height="330" fill="url(#studs)"/>${win}
 <rect x="56" y="134" width="148" height="8" fill="#b9bec5"/>
 <rect x="66" y="360" width="128" height="34" fill="#25324f"/><text x="130" y="383" text-anchor="middle" font-family="Oswald,sans-serif" font-size="15" fill="#fff" font-weight="600">DAILY BUGLE</text>
 ${fe}
 <g><circle cx="98" cy="232" r="5" fill="#d21f2b"/><rect x="94" y="236" width="8" height="10" fill="#2b4ea8"/><circle cx="150" cy="300" r="4.5" fill="#3c8a3c"/><rect x="146" y="304" width="8" height="9" fill="#5a2a7a"/><circle cx="210" cy="318" r="7" fill="#7c3b8f"/></g>
 <rect x="40" y="440" width="190" height="38" fill="#4b5059"/><rect x="40" y="440" width="190" height="38" fill="url(#brick)"/>
 ${S(RR(150,452,62,18,6),'#f2c21b','brick')}<rect x="160" y="455" width="40" height="7" fill="#2b2b2b"/><circle cx="160" cy="472" r="5" fill="#222"/><circle cx="200" cy="472" r="5" fill="#222"/>
 <g>${[50,70,92,118].map((x,i)=>`<circle cx="${x}" cy="446" r="4.2" fill="#f6d22e"/><rect x="${x-4}" y="450" width="8" height="12" fill="${['#c8202c','#2a2a2a','#3f6fc8','#2a8a4a'][i]}"/>`).join('')}</g>`]}
function helmet(){return[50,96,`<ellipse cx="25" cy="93" rx="20" ry="3" fill="url(#cshadow)"/>
 ${S(RR(8,76,34,18,2),'#1c1c1f','brick')}
 ${S(P('M25 3 C6 3 1 22 2 40 C3 60 12 74 25 77 C38 74 47 60 48 40 C49 22 44 3 25 3Z'),'#c3141d','ball')}
 <g stroke="#5c060b" stroke-width=".8" fill="none" opacity=".75"><path d="M25 3 V77 M2 38 H48 M6 16 L44 66 M44 16 L6 66"/><path d="M12 10 q13 6 26 0 M4 26 q21 8 42 0 M3 52 q22 8 44 0 M10 68 q15 6 30 0"/></g>
 ${S(P('M7 32 Q14 20 23 38 Q15 48 7 32Z'),'#f6f8fb','ball','#111')}${S(P('M43 32 Q36 20 27 38 Q35 48 43 32Z'),'#f6f8fb','ball','#111')}
 <path d="M7 32 Q14 20 23 38 Q15 48 7 32Z M43 32 Q36 20 27 38 Q35 48 43 32Z" fill="none" stroke="#111" stroke-width="2.6"/>`]}
function brickBust(col,muz,ant){const d=dk(col,.25);return[130,105,`<ellipse cx="65" cy="102" rx="40" ry="4" fill="url(#cshadow)"/>
 ${ant?`<path d="M54 26 Q44 4 30 6 M76 26 Q86 4 100 6" stroke="${d}" stroke-width="3" fill="none"/><circle cx="30" cy="6" r="3" fill="${d}"/><circle cx="100" cy="6" r="3" fill="${d}"/>`:''}
 ${S(P('M4 14 L44 38 L36 70Z'),col,'brick')}<path d="M12 22 L40 40 L35 60Z" fill="${ant?'#ffd2e2':'#f2a8c4'}"/>${S(P('M126 14 L86 38 L94 70Z'),col,'brick')}<path d="M118 22 L90 40 L95 60Z" fill="${ant?'#ffd2e2':'#f2a8c4'}"/>
 ${S(RR(46,80,38,22,4),col,'brick')}<rect x="54" y="84" width="22" height="16" rx="3" fill="${muz}"/>
 ${S(E(65,50,36,32),col,'ball')}<ellipse cx="65" cy="50" rx="36" ry="32" fill="url(#studs)"/>
 ${S(E(65,62,22,15),muz,'ball')}${eyes(49,81,44,9,10.5)}${S(E(65,55,8,5.5),d,'ball')}
 <path d="M50 68 Q65 78 80 68" stroke="${dk(col,.55)}" stroke-width="2" fill="none" stroke-linecap="round"/>
 ${studRow(52,22,3,13,3.6,col)}`]}
function stitchFull(col,muz,inner,ant){const d=dk(col,.28),sm=x=>x.replace('/>',' fill="url(#seams)"/>');
 const head='M22 46 C22 22 46 12 65 12 C84 12 108 22 108 46 C108 70 88 82 65 82 C42 82 22 70 22 46Z',body='M40 140 C34 112 42 86 65 84 C88 86 96 112 90 140Z';
 return[130,150,`<ellipse cx="65" cy="147" rx="46" ry="4" fill="url(#cshadow)"/>
 ${ant?`<path d="M52 16 C46 0 34 -2 26 4 M78 16 C84 0 96 -2 104 4" stroke="${d}" stroke-width="3.2" fill="none" stroke-linecap="round"/><circle cx="26" cy="4" r="3.4" fill="${d}"/><circle cx="104" cy="4" r="3.4" fill="${d}"/>`:''}
 ${S(P('M30 40 C14 30 2 14 0 4 C14 6 34 20 42 30Z'),col,'brick')}<path d="M28 34 C18 26 10 16 7 10 C17 13 29 21 35 28Z" fill="${inner}"/><path d="M8 8 l4 6 l-6 0z" fill="${d}"/>
 ${S(P('M100 40 C116 30 128 14 130 4 C116 6 96 20 88 30Z'),col,'brick')}<path d="M102 34 C112 26 120 16 123 10 C113 13 101 21 95 28Z" fill="${inner}"/>
 ${S(E(48,140,12,7),col,'ball')}${S(E(82,140,12,7),col,'ball')}
 ${S(P(body),col,'cyl')}${sm(P(body))}${S(E(65,116,15,20),muz,'cyl')}
 ${S(E(36,108,8,16,30),col,'cyl')}
 ${S(P('M84 106 L96 92 L104 98 L92 112Z'),col,'cyl')}${S(P('M94 96 L104 128 L112 94Z'),'#d9a45a','brick')}<path d="M96 100 l12 0 M98 108 l9 0 M100 116 l6 0" stroke="#a8742e" stroke-width="1"/>${S(C(103,88,10),'#f5a3c0')}${S(C(103,80,6.5),'#fde5ec')}
 ${S(P(head),col,'ball')}${sm(P(head))}
 ${S(E(65,58,26,17),muz,'ball')}
 ${eyes(46,84,42,10,11.5)}<path d="M36 30 Q46 26 54 32 M76 32 Q84 26 94 30" stroke="${d}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
 ${S(E(65,50,9,6.5),dk(col,.5),'ball')}<ellipse cx="62" cy="48" rx="3" ry="1.6" fill="#fff" opacity=".5"/>
 <path d="M46 64 Q65 80 84 64 Q65 72 46 64Z" fill="#3a1220"/><path d="M52 66 L56 70 L60 67 L65 71 L70 67 L74 70 L78 66" fill="#fff" opacity=".9"/>
 ${studRow(50,16,3,15,3.4,col)}`]}
function simba(){const c='#f0a21f',b='#fad58a',d='#b86a10';return[150,180,`<ellipse cx="75" cy="176" rx="58" ry="5" fill="url(#cshadow)"/>
 <path d="M98 150 C130 150 140 120 132 100" stroke="${c}" stroke-width="9" fill="none" stroke-linecap="round"/>${S(C(132,96,8),'#8a4a12')}
 ${S(P('M40 176 C34 130 44 96 74 92 C104 96 114 130 110 176Z'),c,'cyl')}<rect x="40" y="92" width="70" height="84" fill="url(#studs)" opacity=".6"/>
 ${S(E(75,138,18,30),b,'cyl')}${S(RR(44,154,22,22,5),c,'brick')}${S(RR(84,154,22,22,5),c,'brick')}
 ${S(C(34,30,15),c)}${S(C(116,30,15),c)}<circle cx="34" cy="30" r="8" fill="${d}"/><circle cx="116" cy="30" r="8" fill="${d}"/>
 ${S(E(75,58,46,44),c,'ball')}<ellipse cx="75" cy="58" rx="46" ry="44" fill="url(#studs)" opacity=".7"/>
 ${S(E(75,78,26,18),b,'ball')}${eyes(58,92,54,6,7.5)}<path d="M50 44 Q58 40 66 46 M84 46 Q92 40 100 44" stroke="${d}" stroke-width="2.5" fill="none"/>
 ${S(P('M67 70 L83 70 L75 78Z'),'#7a3214','ball')}<path d="M64 86 Q75 94 86 86" stroke="#7a3214" stroke-width="2" fill="none"/>
 <path d="M70 14 q6 -12 10 0 q4 -8 6 2" fill="${d}"/>${studRow(54,18,4,14,4,c)}`]}
function heihei(){return[47,157,`<ellipse cx="24" cy="154" rx="20" ry="3" fill="url(#cshadow)"/>
 ${S(RR(16,128,14,26,2),'#c8a05a','brick')}${S(RR(10,148,26,6,1),'#8a6a3a','brick')}
 ${S(P('M8 130 C2 100 10 70 24 66 C38 70 44 100 38 130Z'),'#2e6fb5','cyl')}<path d="M12 120 q12 -20 26 -6" stroke="#2aa57a" stroke-width="5" fill="none"/>
 ${S(RR(18,34,12,34,3),'#f28a26','cyl')}${S(C(24,26,15),'#f6c341')}
 ${S(P('M10 14 C8 2 18 0 20 8 C20 -2 32 -2 30 8 C34 0 42 6 36 16Z'),'#d8282c','ball')}
 <circle cx="24" cy="25" r="8.5" fill="#fff" stroke="#222" stroke-width="1"/><circle cx="25" cy="26" r="3.2" fill="#111"/><circle cx="23.5" cy="24.5" r="1" fill="#fff"/>
 ${S(P('M36 26 L46 30 L36 34Z'),'#f08a1c','brick')}`]}
function boat(){return[100,154,`<ellipse cx="50" cy="151" rx="46" ry="3" fill="url(#cshadow)"/>
 <path d="M52 8 V128" stroke="#6b4a2a" stroke-width="3"/>
 ${S(P('M52 10 C80 30 90 70 84 112 L54 112Z'),'#d7c08e','brick','#a58c5a')}<path d="M56 30 l20 12 m-20 6 l26 12 m-26 8 l28 10 m-28 10 l28 6" stroke="#9c7a44" stroke-width="1.2"/>
 <path d="M68 52 l6 -6 6 6 -6 6z M64 78 l8 -6 8 6 -8 6z" fill="#7a4b2a"/>
 ${S(P('M4 118 Q50 130 96 114 L88 142 Q50 150 12 142Z'),'#8a5530','cyl')}<path d="M10 126 Q50 136 92 124" stroke="#f2c35a" stroke-width="2.5" fill="none"/>
 ${[16,30,44,58,72,86].map(x=>`<path d="M${x} 132 l4 -4 4 4 -4 4z" fill="#f2c35a"/>`).join('')}
 ${S(C(26,108,7),'#3a2a24')}<rect x="20" y="114" width="12" height="8" fill="#e2563f"/>`]}
function art(){let bl='';for(let i=0;i<70;i++){const side=i%2,x=side?(150+((i*37)%50)):(22+((i*29)%52)),y=128+((i*53)%74);bl+=`<circle cx="${x}" cy="${y}" r="${2.6+i%3}" fill="${['#f7b2c8','#fde0ea','#e98cab','#fff'][i%4]}"/>`}
 return[216,249,`${S(RR(0,0,216,249,3),'#141416','brick')}<rect x="12" y="12" width="192" height="225" fill="url(#sky)"/>
 <path d="M12 74 L62 74 L108 34 L156 74 L204 74 L204 112 L12 112Z" fill="#8a97b8"/><path d="M92 48 L108 34 L124 48 Q116 44 108 50 Q100 44 92 48Z" fill="#fff"/>
 <path d="M28 54 q8 -8 16 0 M150 44 q8 -8 16 0" stroke="#fff" stroke-width="2.5" fill="none"/><path d="M64 26 l10 -6 10 6 M120 22 l10 -6 10 6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
 <path d="M12 168 Q110 150 204 168 L204 237 L12 237Z" fill="url(#sea)"/>${[176,188,200,214,226].map((y,i)=>`<path d="M${20+i*8} ${y} h${60+i*10}" stroke="#bfe4f7" stroke-width="2" opacity=".7"/>`).join('')}
 <path d="M12 30 C30 60 40 110 30 170 L12 170Z" fill="#34603f"/><path d="M204 30 C186 60 176 110 186 170 L204 170Z" fill="#3a5a4a"/>
 ${S(RR(100,94,16,86,2),'#e9f4fb','cyl')}<rect x="80" y="140" width="40" height="6" fill="#c8202c"/><path d="M84 140 v-10 h32 v10" fill="none" stroke="#7a1a1a" stroke-width="2"/>
 ${bl}<rect x="12" y="12" width="192" height="225" fill="url(#studs)"/>
 ${[[14,14],[202,14],[14,235],[202,235]].map(([x,y])=>`<path d="M${x} ${y} m-10 0 q10 -10 20 0 q-10 10 -20 0z" fill="url(#gold)"/>`).join('')}`]}
function flowers(){const fl=(x,y,c,r)=>Array.from({length:6},(_,i)=>{const a=i*Math.PI/3;return S(E(x+Math.cos(a)*r*.6,y+Math.sin(a)*r*.6,r*.55,r*.32,i*60),c,'ball')}).join('')+`<circle cx="${x}" cy="${y}" r="${r*.28}" fill="#f2c94c"/>`;
 return[107,54,`<path d="M20 54 Q30 30 28 20 M54 54 Q52 30 58 16 M86 54 Q80 30 84 22" stroke="#3f7a3a" stroke-width="2.5" fill="none"/>${S(E(40,40,10,4,-30),'#4e9a46','ball')}${S(E(72,40,10,4,30),'#4e9a46','ball')}${fl(28,20,'#ffffff',18)}${fl(58,16,'#f3a8c4',16)}${fl(84,22,'#ffffff',15)}`]}
const bus=()=>[45,64,`${S(RR(2,4,41,54,4),'#d4232c','brick')}<rect x="6" y="10" width="33" height="12" fill="#cfe5f2"/><rect x="6" y="30" width="33" height="12" fill="#cfe5f2"/><path d="M17 10v12M28 10v12M17 30v12M28 30v12" stroke="#a11a22" stroke-width="1.5"/><rect x="4" y="25" width="37" height="3" fill="#f2c94c"/><circle cx="12" cy="59" r="5" fill="#222"/><circle cx="34" cy="59" r="5" fill="#222"/>`];
const booth=()=>[34,95,`${S(RR(3,10,28,85,2),'#c8202c','cyl')}${S(P('M1 12 Q17 0 33 12Z'),'#c8202c','ball')}<rect x="6" y="16" width="22" height="6" fill="#111"/><text x="17" y="21" text-anchor="middle" font-size="4.4" font-family="Oswald,sans-serif" fill="#fff">TELEPHONE</text>${[0,1,2,3].map(r=>`<rect x="8" y="${28+r*13}" width="8" height="10" fill="#d8ecf5"/><rect x="18" y="${28+r*13}" width="8" height="10" fill="#d8ecf5"/>`).join('')}`];
const ghost=()=>[26,37,`${S(P('M2 36 V14 A11 11 0 0 1 24 14 V36 L19 32 L13 36 L7 32Z'),'#f4f0c6','ball')}<ellipse cx="9.5" cy="16" rx="2" ry="3" fill="#2a2a2a"/><ellipse cx="16.5" cy="16" rx="2" ry="3" fill="#2a2a2a"/>`];
const globe=()=>[65,74,`${S(RR(8,56,49,16,4),'#f2b7c8','brick')}<circle cx="32.5" cy="32" r="27" fill="#ddeef6" opacity=".5"/>${S(E(32,48,18,7),'#fff','ball')}${S(P('M24 46 Q32 22 40 46Z'),'#ff9cb8','ball')}${S(C(32,30,6),'#f5d4c1')}<path d="M28 26 q4 -8 8 0" fill="#4a3a2a"/><circle cx="32.5" cy="32" r="27" fill="url(#glass)" stroke="#fff" stroke-width="1"/>`];
const candle=()=>[48,84,`${S(RR(4,22,40,60,6),'#fbf6ef','cyl')}<rect x="10" y="40" width="28" height="22" rx="2" fill="#efe6da"/><text x="24" y="54" text-anchor="middle" font-size="7" font-family="Playfair Display,serif" fill="#7a6a5a">candle</text>${S(E(24,22,20,5),'#d9b98a','ball')}<path d="M24 20 v-6" stroke="#333" stroke-width="1"/>`];
const plants=()=>[60,55,`${S(RR(4,30,22,24,2),'#c86a3a','cyl')}${S(RR(34,32,22,22,2),'#c86a3a','cyl')}${S(E(15,20,7,13),'#5c9a48','ball')}${S(E(45,24,10,9),'#6fae52','ball')}<circle cx="15" cy="8" r="3.5" fill="#ff7aa0"/><path d="M38 22 l4 -6 M48 18 l3 -6" stroke="#2f5a2a" stroke-width="1.5"/>`];
const cake=()=>[47,70,`<path d="M10 70 L22 4 L34 70 M22 4 L22 70" stroke="#c9a46a" stroke-width="2.5" fill="none"/>${S(RR(3,6,41,48,2),'#fdfbf6','brick')}<text x="23.5" y="16" text-anchor="middle" font-size="5" font-family="Playfair Display,serif" fill="#7a5a5a">Happy B-day</text>${S(RR(12,30,23,16,2),'#f7c2d2','brick')}${S(RR(15,22,17,9,2),'#fbe2ea','brick')}<path d="M23.5 16 v6" stroke="#f2c94c" stroke-width="1.5"/>`];
const dog=()=>[38,32,`${S(E(19,20,17,11),'#fbfaf8','ball','#0001')}${S(C(19,12,10),'#fbfaf8','ball','#0001')}${S(E(10,12,4,7,20),'#d8cfc4')}${S(E(28,12,4,7,-20),'#d8cfc4')}${eyes(15,23,12,1.8,2.2)}<circle cx="19" cy="16" r="1.6" fill="#222"/>`];
const egg=()=>[52,60,`${S(E(26,34,24,24),'#fff8ea','ball','#0001')}${S(E(26,38,12,11),'#f6b63a','ball')}${eyes(18,34,30,2.5,3)}<path d="M23 36 q3 2 6 0" stroke="#7a4a2a" fill="none"/>`];
const car=(c='#8fc0e6',drv='#2a2a2a')=>[50,50,`${S(P('M4 40 C4 26 12 22 24 22 L34 22 C42 22 46 28 46 40Z'),c,'ball')}${S(C(22,18,8),drv)}<circle cx="22" cy="20" r="4" fill="#fff"/><circle cx="14" cy="42" r="6" fill="#333"/><circle cx="38" cy="42" r="6" fill="#333"/>`];
function house(){const[a,b,m]=syl({fur:'#f3ead9',dress:'#f2a6bd'});return[110,110,`${S(RR(6,18,62,70,3),'#f8d3dc','brick')}<path d="M2 20 L37 0 L72 20Z" fill="#f2a6bd"/>${S(RR(16,44,18,24,2),'#fff','brick')}${S(RR(42,40,20,16,2),'#cfe8f2','brick')}${S(RR(70,56,36,30,3),'#f4e3c0','brick')}<rect x="70" y="80" width="36" height="6" fill="#d8b986"/>${S(RR(30,90,46,16,4),'#f7b9c9','brick')}<g transform="translate(72 30) scale(.4)">${m}</g>`]}
const icecream=()=>[57,135,`${S(RR(4,56,49,76,4),'#f8d6e2','brick')}${S(P('M0 58 Q28 40 57 58Z'),'#f2a6bd','ball')}<path d="M0 58 Q28 40 57 58" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="4 3"/>${S(RR(10,70,37,24,3),'#cfe8f2','brick')}${[16,28,40].map((x,i)=>S(C(x,80,5),['#f7c2d2','#fff3c4','#c9e9c0'][i]))}${S(P('M18 20 L28 52 L38 20Z'),'#e2b06a','brick')}${S(C(28,16,10),'#f7c2d2')}${S(C(28,6,7),'#fff3c4')}`];
const bike=()=>{const[a,b,m]=syl({fur:'#f3ead9',dress:'#f7c2d2'});return[88,92,`<circle cx="18" cy="76" r="14" fill="none" stroke="#e9a3b8" stroke-width="3"/><circle cx="70" cy="76" r="14" fill="none" stroke="#e9a3b8" stroke-width="3"/><path d="M18 76 L40 50 L70 76 M40 50 L60 48" stroke="#f08fae" stroke-width="3.5" fill="none"/><g transform="translate(24 0) scale(.42)">${m}</g>`]};
const bowl=()=>[60,30,`${S(P('M2 6 Q30 0 58 6 Q54 28 30 28 Q6 28 2 6Z'),'#9fd4e8','ball')}<ellipse cx="30" cy="6" rx="28" ry="4" fill="#d7f0f7"/>`];

const POP=[{hair:'#6a4632',out:'#e7a1b4'},{hair:'#f0d79a',out:'#ffffff',long:1},{hair:'#3b2a24',out:'#c9a46a',hat:'cap',hc:'#2c4f8a'},{hair:'#f4d35e',out:'#f7f0d8',long:1},{hair:'#8a5a3a',out:'#7a4a2a'},{hair:'#ffffff',out:'#fff',hat:'hood',hc:'#ffffff'},{hair:'#c47a3a',out:'#e9c48a'},{hair:'#1f1a22',out:'#1f1a22',hat:'witch'},{hair:'#9a5a3a',out:'#2b4c8c',hat:'cap',hc:'#f3f3f3'},{hair:'#fff',out:'#f7f3ec',hat:'hood',hc:'#f7f3ec'}];
const SH=['pink','white','frog','yellow','brown','blue','rose','cream','lilac','red','orange','green'];
const SE=['bunny','cat','frog','chick','bear','bunny','cat','bear','fruit','bunny','cap','frog'];
const sn=i=>sonny(SH[i%SH.length],SE[i%SE.length]);
const FIG={t1:bugle,t2:()=>{let b='';for(let i=0;i<11;i++)b+=`<rect x="55" y="0" width="5" height="50" fill="${i%2?'#e0aa4a':'#7a4a24'}" transform="rotate(${-75+i*15} 57 52)"/>`;return[115,93,`${b}${S(C(57,52,14),'#7a4a24')}${S(RR(14,60,86,26,3),'#5a3a24','brick')}${studRow(24,58,6,13,3,'#6a4a2a')}${S(C(30,52,5),'#c8202c')}${S(C(86,50,5),'#3a8a4a')}${S(RR(4,84,107,9,2),'#3a3a3e','brick')}`]},
 t3:helmet,t4:()=>stitchFull('#f08cb8','#fbd3e2','#ffe3ee',1),t5:()=>stitchFull('#2f66c8','#8fb4ec','#e98fb6'),t6:simba,t7:plants,g1:ghost,g2:ghost,
 r1a:()=>stitchFull('#2f66c8','#8fb4ec','#e98fb6'),r1b:heihei,r1c:()=>chibi({hair:'#c0502a',out:'#5aa04a'}),r1d:()=>row([sonny('cream','cap'),sonny('blue','bunny')],80,68),r1e:boat,r1f:dog,r1g:cake,
 l2a:globe,l2b:()=>sonny('blue','bunny'),l2c:()=>chibi({hair:'#e06a8a',out:'#f3a7bf',long:1}),l2d:()=>chibi({hair:'#f0c0d0',out:'#ffd9e4'}),l2e:()=>sonny('pink','cat'),l2f:()=>chibi({hair:'#f4d35e',out:'#4a7ac8',hat:'chef',apron:1}),
 r2a:()=>sonny('rose','bunny'),r2b:()=>row([chibi({hair:'#2a1a14',out:'#d8473a',long:1}),brickBust('#3b6fd0','#8fb4ec')],120,148),r2c:()=>sonny('green','frog'),r2d:()=>sonny('green','frog'),
 l3a:()=>row([0,1,2,3,4,5,6,7].map(sn),400,110,.05),l3b:flowers,l3c:()=>sonny('white','chick'),l3d:()=>sonny('white','bunny'),l3e:()=>chibi({hair:'#f08cb0',out:'#f6bcd0',hat:'hood',hc:'#f08cb0'}),l3f:()=>chibi({hair:'#f4d35e',out:'#f2f2f2',hat:'helmet'}),l3g:candle,l3h:()=>row([sonny('pink','bunny'),sonny('white','bunny'),sonny('red','bunny'),sonny('green','frog')],220,130),l3i:()=>row([syl({fur:'#f3ead9',dress:'#f7c2d2'}),syl({fur:'#e8d6bf',dress:'#bfe0f2'})],170,115),
 r3c:art,r3d:()=>sonny('lilac','fruit'),r3e:()=>sonny('brown','bear'),r3f:()=>sonny('red','fruit'),r3g:()=>sonny('pink','bunny'),r3h:()=>sonny('lilac','cat'),r3i:()=>sonny('white','chick'),r3j:()=>sonny('green','frog'),
 l4a:egg,l4b:()=>chibi({hair:'#f4d35e',out:'#f2a052'}),l4c:()=>chibi({hair:'#c8323a',out:'#3a4a8a',hat:'cap',hc:'#c8323a'}),l4e:()=>row([sonny('red','cap'),sonny('orange','chick'),sonny('brown','bear')],145,134),l4f:()=>chibi({hair:'#222',out:'#2c5aa8',hat:'cap',hc:'#f3f3f3'}),l4g:()=>chibi({hair:'#3a6a3a',out:'#c8323a'}),
 r4b:()=>row([chibi({hair:'#d8402a',out:'#f2c230'}),chibi({hair:'#d8402a',out:'#f2c230'})],86,130),r4c:bus,r4d:()=>sonny('yellow','chick'),
 s1:house,s2:()=>car('#8fc0e6','#1f1f22'),s3:bike,s4:()=>row([syl({fur:'#e8d6bf',dress:'#9fd4e8'}),syl({fur:'#f3ead9',dress:'#f7c2d2'}),syl({fur:'#d9c0a0',dress:'#fff3c4'})],150,140),s5:()=>{const r=row([syl({fur:'#e8d6bf',dress:'#f2a6bd'}),bowl(),syl({fur:'#f3ead9',dress:'#c9e9c0',ear:'bunny'})],230,220);return r},s6:icecream};
for(let i=0;i<10;i++)FIG['pm'+i]=()=>chibi(POP[i]);

/* ---------- books ---------- */
function book(it,c){const[x1,y1,x2,y2]=it.r;let w=x2-x1,h=y2-y1;const vert=h>w,col=(c&&c.c)||'#8a7a6a';
 if(!vert&&!it.t&&c&&c.cs){const n=c.cs.length,st=h/n;return c.cs.map((cc,k)=>book({r:[x1,y1+k*st,x2,y1+(k+1)*st],t:''},{c:cc})).join('')}
 const L=lum(col),tc=L<70?'#e9cf92':L<140?'#fbf7ef':'#2a2124',band=L<90?'#d2b06a':L<140?lt(col,.45):dk(col,.35);
 let g=`<rect x="${R(x1+.4)}" y="${R(y1)}" width="${R(w-.8)}" height="${R(h)}" rx="1.4" fill="${col}"/><rect x="${R(x1+.4)}" y="${R(y1)}" width="${R(w-.8)}" height="${R(h)}" rx="1.4" fill="url(#${vert?'spV':'spH'})"/>`;
 if(vert)g+=`<path d="M${R(x1+1.5)} ${R(y1+h*.06)}h${R(w-3)}M${R(x1+1.5)} ${R(y1+h*.065+1.4)}h${R(w-3)}M${R(x1+1.5)} ${R(y1+h*.93)}h${R(w-3)}" stroke="${band}" stroke-width=".7" opacity=".9"/>`;
 else g+=`<path d="M${R(x1+w*.035)} ${R(y1+1.5)}v${R(h-3)}M${R(x2-w*.035)} ${R(y1+1.5)}v${R(h-3)}" stroke="${band}" stroke-width=".8" opacity=".9"/>`;
 if(it.t){const t=esc(it.t.toUpperCase()),Lw=vert?h:w,T=vert?w:h,fs=Math.min(T*.5,15),est=t.length*fs*.47,avail=Lw*(it.a?.68:.8),tl=est>avail?` textLength="${R(avail)}" lengthAdjust="spacingAndGlyphs"`:'';
  const au=it.a?esc(it.a.split(' ').pop().toUpperCase()):'',afs=Math.min(fs*.6,7),aest=au.length*afs*.5,showA=it.a&&(est>avail?avail:est)+aest+Lw*.1<Lw;
  if(vert){const cx=x1+w/2,ty=y1+h*.09;g+=`<g transform="rotate(90 ${R(cx)} ${R(ty)})"><text x="${R(cx)}" y="${R(ty)}" dy="${R(fs*.36)}" font-family="Oswald,sans-serif" font-weight="600" font-size="${R(fs)}" fill="${tc}"${tl}>${t}</text>${showA?`<text x="${R(cx+h*.83)}" y="${R(ty)}" dy="${R(afs*.36)}" text-anchor="end" font-family="Oswald,sans-serif" font-weight="500" font-size="${R(afs)}" fill="${tc}" opacity=".8">${au}</text>`:''}</g>`}
  else{const ty=y1+h/2;g+=`<text x="${R(x1+w*.08)}" y="${R(ty)}" dy="${R(fs*.36)}" font-family="Oswald,sans-serif" font-weight="600" font-size="${R(fs)}" fill="${tc}"${tl}>${t}</text>${showA?`<text x="${R(x2-w*.07)}" y="${R(ty)}" dy="${R(afs*.36)}" text-anchor="end" font-family="Oswald,sans-serif" font-weight="500" font-size="${R(afs)}" fill="${tc}" opacity=".8">${au}</text>`:''}`}}
 return g}

/* ---------- bookcase ---------- */
const BAYS=[[64,606],[612,1162]],BOARDS=[470,676,858,1132,1346,1528];
function snap(it){if(it.type!=='book')return it;const[x1,y1,x2,y2]=it.r;if(y2-y1<=x2-x1)return it;const nb=BOARDS.find(b=>b>=y2-30);return nb&&nb-y2<30?{...it,r:[x1,y1,x2,nb]}:it}
function caseSVG(){let s=`<rect width="1200" height="1600" fill="url(#wall)"/><rect width="1200" height="1600" fill="url(#wallLight)"/>
 <rect x="0" y="430" width="52" height="1170" fill="#f7cddb"/><rect x="52" y="430" width="6" height="1170" fill="#e9b1c4"/>
 <rect x="54" y="476" width="1120" height="1130" fill="#7a2848" opacity=".18" filter="url(#soft)" transform="translate(8 6)"/>`;
 for(const[x1,x2]of BAYS){s+=`<rect x="${x1}" y="470" width="${x2-x1}" height="1130" fill="#fdfdfb"/>`;const ix1=x1+15,ix2=x2-14;
  for(let i=0;i<BOARDS.length-1;i++){const t=BOARDS[i]+16,b=BOARDS[i+1];
   s+=`<rect x="${ix1}" y="${t}" width="${ix2-ix1}" height="${b-t}" fill="url(#back)"/><rect x="${ix1}" y="${t}" width="16" height="${b-t}" fill="url(#sideL)"/><rect x="${ix2-14}" y="${t}" width="14" height="${b-t}" fill="url(#sideR)"/>
   <rect x="${ix1}" y="${b-10}" width="${ix2-ix1}" height="10" fill="#f6f3ee"/><path d="M${ix1} ${b-10}H${ix2}" stroke="#ddd6ca" stroke-width=".8"/>`;
   for(let y=t+20;y<b-16;y+=32)s+=`<circle cx="${ix1+6}" cy="${y}" r="1.4" fill="#cfc8bc"/><circle cx="${ix2-6}" cy="${y}" r="1.4" fill="#cfc8bc"/>`}
  s+=`<rect x="${ix1}" y="1544" width="${ix2-ix1}" height="56" fill="#e7e1d6"/>`;
  for(const b of BOARDS)s+=`<rect x="${x1}" y="${b}" width="${x2-x1}" height="16" fill="#fdfdfb"/><path d="M${x1} ${b+16.4}H${x2}" stroke="#d6d0c4" stroke-width="1.2"/><path d="M${x1} ${b+.4}H${x2}" stroke="#fff" stroke-width=".8"/>`;
  s+=`<path d="M${x1+.5} 470V1600M${x2-.5} 470V1600" stroke="#d6d0c4" stroke-width="1"/>`}
 return s+`<rect x="606" y="470" width="6" height="1130" fill="#e9e6df"/>`}

const FM={"t1":[100.7,0.0,212.9,482.2],"t2":[379.0,400.2,127.0,83.8],"t3":[540.5,388.1,56.0,91.4],"t4":[648.5,387.6,98.0,94.4],"t5":[784.2,370.5,124.5,112.8],"t6":[918.5,320.7,132.5,163.8],"t7":[1059.9,426.2,60.9,58.2],"g1":[512,632,42,53],"g2":[552,632,42,53],"r1a":[617,637,59,63],"r1b":[746,523,71,181],"r1c":[672,640,44,60],"r1d":[814,564,56,50],"r1e":[895,528,120,174],"r1f":[1032,652,54,48],"r1g":[1057,612,63,86],"l2a":[387,740,81,90],"l2b":[90,798,62,69],"l2c":[292,800,38,65],"l2d":[316,812,36,51],"l2e":[497,792,36,71],"l2f":[544,780,54,85],"r2a":[682,797,39,63],"r2b":[762,770,76,90],"r2c":[620,804,45,56],"r2d":[1085,804,36,56],"l3a":[94,929,212,67],"l3b":[310,980,123,70],"l3c":[175,1064,59,71],"l3d":[218,1060,52,75],"l3e":[322,1055,51,80],"l3f":[357,1065,53,70],"l3g":[450,1018,68,104],"l3h":[482,1054,126,81],"l3i":[507,907,101,73],"r3c":[633,874,254,287],"r3d":[885,1057,45,78],"r3e":[914,1057,42,78],"r3f":[940,1060,46,75],"r3g":[957,1027,43,53],"r3h":[1040,1070,46,65],"r3i":[1080,1064,46,71],"r3j":[1070,910,48,68],"l4a":[70,1282,68,76],"l4b":[115,1280,47,75],"l4c":[180,1284,56,76],"l4e":[447,1270,89,83],"l4f":[550,1267,50,89],"l4g":[387,1140,49,56],"r4b":[684,1187,59,81],"r4c":[872,1250,61,80],"r4d":[1050,1280,46,70],"s1":[96.0,1380.4,504.0,151.6,"stripL5"],"s2":[96.0,1380.4,504.0,151.6,"stripL5"],"s3":[96.0,1380.4,504.0,151.6,"stripL5"],"s4":[96.0,1380.4,504.0,151.6,"stripL5"],"s5":[96.0,1380.4,504.0,151.6,"stripL5"],"s6":[96.0,1380.4,504.0,151.6,"stripL5"],"pm0":[612.0,1405.0,538.0,127.0,"stripR5"],"pm1":[612.0,1405.0,538.0,127.0,"stripR5"],"pm2":[612.0,1405.0,538.0,127.0,"stripR5"],"pm3":[612.0,1405.0,538.0,127.0,"stripR5"],"pm4":[612.0,1405.0,538.0,127.0,"stripR5"],"pm5":[612.0,1405.0,538.0,127.0,"stripR5"],"pm6":[612.0,1405.0,538.0,127.0,"stripR5"],"pm7":[612.0,1405.0,538.0,127.0,"stripR5"],"pm8":[612.0,1405.0,538.0,127.0,"stripR5"],"pm9":[612.0,1405.0,538.0,127.0,"stripR5"]};
const BRICK=new Set(['t1','t2','t3','t4','t5','t6','t7','r1a','r1b','r1e','r3c','l3b','r4a','r4c']);
function figSVG(it){const[x1,y1,x2,y2]=it.r;if(it.photo)return`<image href="${it.photo}" x="${x1}" y="${y1}" width="${x2-x1}" height="${y2-y1}" preserveAspectRatio="xMidYMax meet"/>`;if(FM[it.id]){const[X,Y,Wd,Ht,file]=FM[it.id];const cp=file?` clip-path="url(#cp-${it.id})"`:'';return`${file?`<clipPath id="cp-${it.id}"><rect x="${x1}" y="${y1}" width="${x2-x1}" height="${y2-y1}"/></clipPath>`:`<ellipse cx="${(x1+x2)/2}" cy="${y2-1}" rx="${(x2-x1)*.42}" ry="${Math.max(2,(y2-y1)*.03)}" fill="url(#cshadow)"/>`}<image${cp} href="figs/${file||it.id}.webp" x="${X}" y="${Y}" width="${Wd}" height="${Ht}" preserveAspectRatio="none"/>`}const fn=FIG[it.id];if(!fn)return'';const[vw,vh,m0]=fn();const m=`<g filter="url(#${BRICK.has(it.id)?'brickf':'plastic'})">${m0}</g>`;
 return`<svg x="${x1}" y="${y1}" width="${x2-x1}" height="${y2-y1}" viewBox="0 0 ${vw} ${vh}" preserveAspectRatio="xMidYMax meet" overflow="visible">${m}</svg>`}
window.ART={build(items){const its=items.map(snap);
  return`<svg id="artsvg" direction="ltr" viewBox="0 0 1200 1600" xmlns="http://www.w3.org/2000/svg">${DEFS}<g id="art">${caseSVG()}
   ${its.filter(i=>i.type==='book'&&i.r).map(i=>`<g id="it-${i.id}" class="it">${book(i,COLORS[i.id])}</g>`).join('')}
   ${[...new Set(Object.values(FM).map(v=>v[4]).filter(Boolean))].map(f=>{const v=Object.values(FM).find(x=>x[4]===f);return`<image href="figs/${f}.webp" x="${v[0]}" y="${v[1]}" width="${v[2]}" height="${v[3]}" preserveAspectRatio="none" pointer-events="none"/>`}).join('')}${its.filter(i=>i.type==='fig'&&i.r).map(i=>`<g id="it-${i.id}" class="it">${figSVG(i)}</g>`).join('')}</g>
   <rect id="dim" width="1200" height="1600" fill="#0c0906" opacity="0" pointer-events="none"/><g id="lift" pointer-events="none"></g></svg>`},snap};
})();
