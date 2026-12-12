'use strict';
/* Original schematic diagrams for the NHA Study Guide, drawn as
   inline SVG in the site style. No copied textbook or National
   Healthcareer Association (NHA) images. Real electrocardiograms live
   in tracing mode (PTB-XL); everything here is a labelled schematic.

   Leak rule: every diagram has a blank version, svg(false), used before
   a question is answered and on a flashcard front. Blank versions
   contain no text at all (enforced by test-engine.js) and drop the
   answer-bearing details: electrode dots, tube cap colours in sequence,
   arrows, numbers, highlighted sites, and the needle itself. The
   labelled version, svg(true), appears only after answering, on a
   flashcard back, and in the Study gallery.

   Facts checked Dec 11, 2026: electrode landmarks and paper/grid values
   against StatPearls electrocardiogram fundamentals; venous order of
   draw against the Clinical and Laboratory Standards Institute (CLSI)
   public summary (cultures, citrate, serum, heparin, ethylenediamine-
   tetraacetic acid, fluoride/oxalate); tourniquet 3 to 4 inches above
   the site and needle 15 to 30 degrees bevel up against standard
   collection procedure summaries. */
(function (root) {
  var C = { bg:'#082936',panel:'#0c3545',panel2:'#103f51',ink:'#eefaf6',muted:'#b9d6d2',
    line:'#2b6376',teal:'#2fd4c4',mint:'#4fe3b1',coral:'#ff8a70',amber:'#ffc857',sky:'#5cc8ff',
    red:'#ff6b5e',skin:'#c98d64',skin2:'#a96f4c',paper:'#f7f0e6',grid:'#e5a09a',grid2:'#cf6f6b',
    dark:'#12303d' };
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  function txt(x,y,s,o){o=o||{};return '<text x="'+x+'" y="'+y+'" font-size="'+(o.size||16)+
    '" fill="'+(o.fill||C.ink)+'" text-anchor="'+(o.anchor||'middle')+'" font-weight="'+
    (o.weight||700)+'" '+(o.style?'style="'+o.style+'"':'')+'>'+esc(s)+'</text>';}
  function ln(x1,y1,x2,y2,stroke,w,dash){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+
    '" stroke="'+stroke+'" stroke-width="'+(w||2)+'" stroke-linecap="round"'+
    (dash?' stroke-dasharray="'+dash+'"':'')+'/>';}
  function circ(x,y,r,fill,stroke,w){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+
    (fill||'none')+'" stroke="'+(stroke||'none')+'" stroke-width="'+(w||0)+'"/>';}
  function rect(x,y,w,h,r,fill,stroke,sw){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+
    h+'" rx="'+(r||0)+'" fill="'+(fill||'none')+'" stroke="'+(stroke||'none')+
    '" stroke-width="'+(sw||0)+'"/>';}
  function path(d,stroke,w,fill,extra){return '<path d="'+d+'" stroke="'+(stroke||'none')+
    '" stroke-width="'+(w||2)+'" fill="'+(fill||'none')+
    '" stroke-linecap="round" stroke-linejoin="round" '+(extra||'')+'/>';}
  function poly(p,fill,stroke){return '<polygon points="'+p+'" fill="'+fill+'" stroke="'+(stroke||'none')+'"/>';}
  function label(x,y,s,o){o=o||{};var sz=o.size||13,w=s.length*sz*0.62+20;
    return rect(x-w/2,y-14,w,28,14,o.fill||C.teal,'none',0)+
      txt(x,y+5,s,{size:sz,fill:o.ink||C.bg,weight:800,anchor:o.anchor||'middle'});}
  function arrow(x1,y1,x2,y2,color,w){var a=Math.atan2(y2-y1,x2-x1),L=9;
    return ln(x1,y1,x2,y2,color,w||2.5)+poly(x2+','+y2+' '+(x2-L*Math.cos(a-.45))+','+
      (y2-L*Math.sin(a-.45))+' '+(x2-L*Math.cos(a+.45))+','+(y2-L*Math.sin(a+.45)),color,'none');}
  /* Real ECG thermal paper: warm stock, fine pink 1 mm grid with the
     heavier 5 mm lines, a soft shadow where the sheet lifts, and a
     slightly darker worn lower edge. Grid spacing is unchanged, so
     every box still means what the caption says it means. */
  function gridPaper(x,y,w,h,small){
    var s='<ellipse cx="'+(x+w/2)+'" cy="'+(y+h+4)+'" rx="'+(w/2)+'" ry="7" fill="url(#cqCool)"/>'+
      rect(x,y,w,h,6,'url(#cqPaper)','rgba(140,110,90,.55)',1),i;
    for(i=0;i*small<=w;i++)s+=ln(x+i*small,y+1,x+i*small,y+h-1,i%5?'rgba(219,138,130,.52)':'rgba(196,92,86,.78)',i%5?.6:1.3);
    for(i=0;i*small<=h;i++)s+=ln(x+1,y+i*small,x+w-1,y+i*small,i%5?'rgba(219,138,130,.52)':'rgba(196,92,86,.78)',i%5?.6:1.3);
    s+=rect(x,y,w,7,6,'rgba(255,252,244,.55)','none',0)+
      rect(x,y+h-6,w,6,6,'rgba(150,116,88,.20)','none',0);
    return s;}
  /* ---- clinical art helpers (Dec 11, 2026 refinement) ----
     Original inline SVG, muted shading and thin outlines. Anatomy is
     drawn to human proportions with palpable landmarks (sternal angle,
     clavicles, intercostal spaces, scapulae, antecubital fossa) rather
     than cartoon symbols. Gradient ids are identical in every diagram,
     so duplicates on one page resolve to the same definition. */
  var K = { skinD:'#7d5138', skinM:'#a97655', skinL:'#c99a76', bone:'#ded3bf',
    boneD:'#b3a58c', cartilage:'#9fb4b4', muscle:'#8d4a50', muscleD:'#67343c',
    vein:'#466d87', veinL:'#6d90a8', artery:'#9c4548', nerve:'#c9a45c',
    glove:'#5e8f96', gloveD:'#426b72', cloth:'#33525f', clothD:'#243d48',
    steel:'#c7d2d4', steelD:'#7e8f94', foam:'#e7e0d2', blood:'#6e2b30' };
  function defs() {
    return '<defs>' +
      '<linearGradient id="cqSkin" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="#6f4a33"/><stop offset=".16" stop-color="#a97655"/><stop offset=".30" stop-color="#d2a67f"/>' +
      '<stop offset=".5" stop-color="#c99a76"/><stop offset=".78" stop-color="#a97655"/>' +
      '<stop offset="1" stop-color="#755034"/></linearGradient>' +
      '<linearGradient id="cqSkinV" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#c99a76"/><stop offset=".55" stop-color="#a97655"/>' +
      '<stop offset="1" stop-color="#7d5138"/></linearGradient>' +
      '<linearGradient id="cqHeart" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#a36264"/><stop offset=".45" stop-color="#8d4a50"/>' +
      '<stop offset="1" stop-color="#5d3038"/></linearGradient>' +
      '<linearGradient id="cqGlass" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="#8fa9ad" stop-opacity=".55"/>' +
      '<stop offset=".22" stop-color="#e3efec" stop-opacity=".92"/>' +
      '<stop offset=".55" stop-color="#b9cdcb" stop-opacity=".65"/>' +
      '<stop offset="1" stop-color="#7d979d" stop-opacity=".6"/></linearGradient>' +
      '<linearGradient id="cqMetal" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#e6edec"/><stop offset=".45" stop-color="#aebec0"/>' +
      '<stop offset="1" stop-color="#6f8288"/></linearGradient>' +
      '<radialGradient id="cqPad" cx=".38" cy=".34" r=".85">' +
      '<stop offset="0" stop-color="#f2ecdf"/><stop offset=".7" stop-color="#ddd3c0"/>' +
      '<stop offset="1" stop-color="#b7a98f"/></radialGradient>' +
      '<radialGradient id="cqRbc" cx=".5" cy=".5" r=".5">' +
      '<stop offset="0" stop-color="#c07a72"/><stop offset=".55" stop-color="#a85455"/>' +
      '<stop offset=".86" stop-color="#7e383e"/><stop offset="1" stop-color="#653038"/></radialGradient>' +
      /* Modeled light (Dec 11 realism pass): soft shadow and highlight
         that fade to nothing, cylinder shading for tubes and limbs,
         ECG thermal paper, screen glass, glove and cloth. Gradients,
         not blur filters, so every renderer shows the same thing. */
      '<radialGradient id="cqShade" cx=".5" cy=".5" r=".5">' +
      '<stop offset="0" stop-color="#2a1710" stop-opacity=".62"/>' +
      '<stop offset=".55" stop-color="#2a1710" stop-opacity=".34"/>' +
      '<stop offset="1" stop-color="#2a1710" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="cqCool" cx=".5" cy=".5" r=".5">' +
      '<stop offset="0" stop-color="#08151c" stop-opacity=".66"/>' +
      '<stop offset=".55" stop-color="#08151c" stop-opacity=".34"/>' +
      '<stop offset="1" stop-color="#08151c" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="cqHi" cx=".5" cy=".5" r=".5">' +
      '<stop offset="0" stop-color="#ffe9d2" stop-opacity=".75"/>' +
      '<stop offset=".55" stop-color="#ffe9d2" stop-opacity=".32"/>' +
      '<stop offset="1" stop-color="#ffe9d2" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="cqGlare" cx=".5" cy=".5" r=".5">' +
      '<stop offset="0" stop-color="#eaf6f8" stop-opacity=".8"/>' +
      '<stop offset="1" stop-color="#eaf6f8" stop-opacity="0"/></radialGradient>' +
      /* overlay for any upright cylinder: dark limb edges, one lit band */
      '<linearGradient id="cqCyl" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="#10181c" stop-opacity=".5"/>' +
      '<stop offset=".14" stop-color="#ffffff" stop-opacity=".34"/>' +
      '<stop offset=".30" stop-color="#ffffff" stop-opacity=".05"/>' +
      '<stop offset=".62" stop-color="#10181c" stop-opacity=".06"/>' +
      '<stop offset=".86" stop-color="#10181c" stop-opacity=".34"/>' +
      '<stop offset="1" stop-color="#10181c" stop-opacity=".55"/></linearGradient>' +
      /* overlay for a limb lying across the frame, lit from above */
      '<linearGradient id="cqCylV" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#2a1710" stop-opacity=".42"/>' +
      '<stop offset=".16" stop-color="#ffe9d2" stop-opacity=".38"/>' +
      '<stop offset=".42" stop-color="#ffe9d2" stop-opacity=".04"/>' +
      '<stop offset=".78" stop-color="#2a1710" stop-opacity=".22"/>' +
      '<stop offset="1" stop-color="#2a1710" stop-opacity=".58"/></linearGradient>' +
      '<linearGradient id="cqArm" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#8a5f42"/><stop offset=".18" stop-color="#c99a76"/>' +
      '<stop offset=".42" stop-color="#bb8a66"/><stop offset=".74" stop-color="#9a6c4e"/>' +
      '<stop offset="1" stop-color="#6f4a33"/></linearGradient>' +
      '<linearGradient id="cqPaper" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#fdf6ec"/><stop offset=".5" stop-color="#f7ecdc"/>' +
      '<stop offset="1" stop-color="#ecdcc4"/></linearGradient>' +
      '<linearGradient id="cqScreen" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#1d3542"/><stop offset=".35" stop-color="#0b1c26"/>' +
      '<stop offset="1" stop-color="#07141c"/></linearGradient>' +
      '<linearGradient id="cqPlastic" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#44626e"/><stop offset=".45" stop-color="#2b4652"/>' +
      '<stop offset="1" stop-color="#182c36"/></linearGradient>' +
      '<linearGradient id="cqGlove" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="#3c626b"/><stop offset=".22" stop-color="#7fa8ae"/>' +
      '<stop offset=".5" stop-color="#5e8f96"/><stop offset="1" stop-color="#33545d"/></linearGradient>' +
      '<linearGradient id="cqCloth" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="#223a46"/><stop offset=".25" stop-color="#3d5c6a"/>' +
      '<stop offset=".6" stop-color="#33525f"/><stop offset="1" stop-color="#1c303b"/></linearGradient>' +
      '<linearGradient id="cqBone" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="#b3a58c"/><stop offset=".3" stop-color="#ece2cc"/>' +
      '<stop offset=".7" stop-color="#ded3bf"/><stop offset="1" stop-color="#a08e72"/></linearGradient>' +
      '<clipPath id="cqHeartClip"><path d="M58 62 C34 70 20 96 20 132 C20 176 46 214 92 234 ' +
      'C108 241 126 246 140 248 C148 232 162 206 172 178 C184 144 186 108 174 84 ' +
      'C162 60 136 48 108 50 C88 51 72 55 58 62 Z"/></clipPath>' +
      '</defs>';
  }
  function ell(x, y, rx, ry, fill, stroke, w, extra) {
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry +
      '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') +
      '" stroke-width="' + (w || 0) + '" ' + (extra || '') + '/>';
  }
  function grp(t, inner) { return '<g transform="' + t + '">' + inner + '</g>'; }
  /* Soft modeled light: a fading ellipse of shadow or highlight.
     kind is cqShade (warm), cqCool, cqHi or cqGlare. */
  function soft(x, y, rx, ry, kind, op, rot) {
    return ell(x, y, rx, ry, 'url(#' + (kind || 'cqShade') + ')', 'none', 0,
      'opacity="' + (op == null ? 1 : op) + '"' +
      (rot ? ' transform="rotate(' + rot + ' ' + x + ' ' + y + ')"' : ''));
  }
  /* Ground contact shadow, soft at the edges like a real one. */
  function contact(x, y, rx, ry, op) { return soft(x, y, rx, ry || 8, 'cqCool', op == null ? .9 : op); }
  /* Fine surface strokes (muscle fibre, hair, fabric) along a list. */
  function grain(ds, col, w, op) {
    return '<g fill="none" stroke="' + col + '" stroke-width="' + (w || 1) +
      '" stroke-linecap="round" opacity="' + (op == null ? .5 : op) + '">' +
      ds.map(function (d) { return '<path d="' + d + '"/>'; }).join('') + '</g>';
  }
  /* Bone: dark rim, ivory body, faint highlight. */
  function bone(d, w, op) {
    return path(d, 'rgba(60,38,26,.45)', w + 1.6, 'none', 'opacity="' + (op || 1) + '"') +
      path(d, K.bone, w, 'none', 'opacity="' + (op || 1) + '"') +
      path(d, 'rgba(255,252,242,.5)', Math.max(1, w * .32), 'none', 'opacity="' + (op || 1) + '"');
  }
  /* Blood vessel under or on skin: soft wall, lumen, specular line. */
  function vessel(d, col, w, op) {
    var o = 'opacity="' + (op || 1) + '"';
    /* the blue-grey bloom a vein makes through skin, then the wall in
       shade, the lumen, and one specular line along the crown */
    return path(d, 'rgba(70,100,125,.13)', w * 1.7, 'none', o) +
      path(d, 'rgba(46,28,20,.5)', w + 1.6, 'none', o) +
      path(d, col, w, 'none', o) +
      path(d, 'rgba(20,30,40,.28)', w * .55, 'none', o) +
      path(d, 'rgba(235,245,245,.34)', Math.max(.7, w * .18), 'none', o);
  }
  /* Foam ECG electrode: adhesive pad, gel ring, metal snap, lead dot. */
  function pad(x, y, r, col) {
    return circ(x, y + 1, r, 'rgba(30,20,16,.35)', 'none', 0) +
      circ(x, y, r, 'url(#cqPad)', '#8d7f68', .8) +
      circ(x, y, r * .62, 'none', 'rgba(141,127,104,.65)', .8) +
      circ(x, y, r * .34, 'url(#cqMetal)', K.steelD, .8) +
      circ(x, y, r * .15, col || K.steelD, 'none', 0) +
      soft(x - r * .34, y - r * .4, r * .62, r * .42, 'cqGlare', .55, -30) +
      soft(x + r * .4, y + r * .52, r * .7, r * .4, 'cqCool', .5, -30);
  }
  function cable(d, col) {
    return path(d, 'rgba(10,18,22,.55)', 3.4, 'none', '') +
      path(d, col || '#3c4c52', 2.2, 'none', '') +
      path(d, 'rgba(230,242,242,.35)', .7, 'none', '');
  }
  /* Human body, anterior, in a 200 x 322 unit (about 7.5 head heights).
     Landmarks in unit space: suprasternal notch y58, sternal angle y77
     (2nd rib), xiphoid y134, umbilicus y168, pubic level y196, knees
     y258, ankles y312. Ribs 2-6 end at the sternum near y77/92/107/
     121/133, so the 4th intercostal space is near y114 and the 5th
     near y128. Clavicle midpoints are near x71 and x129. */
  function bodyFront(o) {
    o = o || {};
    var s = '', skin = o.skin || 'url(#cqSkin)', line = 'rgba(70,42,28,.55)';
    /* arms, slightly abducted, elbows at waist level, palms forward */
    [-1, 1].forEach(function (m) {
      var X = function (v) { return 100 + m * v; };
      s += path('M' + X(52) + ' 58 C' + X(70) + ' 62 ' + X(78) + ' 76 ' + X(80) + ' 96 ' +
        'C' + X(82) + ' 120 ' + X(86) + ' 138 ' + X(88) + ' 150 C' + X(90) + ' 172 ' + X(92) +
        ' 192 ' + X(91) + ' 206 L' + X(78) + ' 208 C' + X(76) + ' 188 ' + X(72) + ' 168 ' +
        X(68) + ' 152 C' + X(62) + ' 128 ' + X(56) + ' 104 ' + X(50) + ' 84 C' + X(46) +
        ' 70 ' + X(46) + ' 60 ' + X(52) + ' 58 Z', line, 1, skin, '');
      /* deltoid and forearm contour, elbow crease */
      s += path('M' + X(76) + ' 78 C' + X(70) + ' 96 ' + X(68) + ' 112 ' + X(70) + ' 128',
        'rgba(70,42,28,.28)', 1.2, 'none', '') +
        path('M' + X(69) + ' 150 C' + X(76) + ' 154 ' + X(83) + ' 154 ' + X(88) + ' 151',
        'rgba(70,42,28,.3)', 1, 'none', '');
      /* hand: palm, four fingers, thumb on the lateral side */
      s += path('M' + X(78) + ' 206 L' + X(91) + ' 205 C' + X(94) + ' 214 ' + X(94) + ' 222 ' +
        X(92) + ' 230 L' + X(79) + ' 231 C' + X(76) + ' 222 ' + X(76) + ' 214 ' + X(78) + ' 206 Z',
        line, .8, skin, '');
      var fl = [13, 16, 14, 10], i;
      for (i = 0; i < 4; i++) {
        var fx = X(80 + i * 3.4);
        s += path('M' + fx + ' 229 L' + fx + ' ' + (229 + fl[i]), K.skinM, 2.6, 'none', '');
      }
      s += path('M' + X(92) + ' 212 C' + X(99) + ' 216 ' + X(100) + ' 224 ' + X(97) + ' 231',
        K.skinM, 3.4, 'none', '');
      /* leg: thigh, knee, calf taper, ankle, foot */
      s += path('M' + X(8) + ' 198 C' + X(10) + ' 222 ' + X(14) + ' 240 ' + X(18) + ' 254 ' +
        'C' + X(20) + ' 272 ' + X(22) + ' 294 ' + X(23) + ' 312 L' + X(37) + ' 312 ' +
        'C' + X(38) + ' 292 ' + X(40) + ' 274 ' + X(42) + ' 260 C' + X(48) + ' 238 ' + X(52) +
        ' 216 ' + X(52) + ' 196 C' + X(38) + ' 188 ' + X(20) + ' 190 ' + X(8) + ' 198 Z',
        line, 1, skin, '');
      s += ell(X(30), 258, 8, 6, 'rgba(70,42,28,.14)', 'none', 0) +
        path('M' + X(23) + ' 312 L' + X(37) + ' 312 C' + X(42) + ' 314 ' + X(44) + ' 318 ' +
        X(42) + ' 321 L' + X(22) + ' 321 C' + X(20) + ' 318 ' + X(20) + ' 315 ' + X(23) + ' 312 Z',
        line, .8, skin, '');
      /* modeled limbs: lit crown, shaded inner edge, deltoid and
         forearm bellies, quadriceps, calf, knee and ankle hollows */
      s += soft(X(72), 92, 13, 30, 'cqHi', .55, m * 8) +
        soft(X(58), 128, 8, 42, 'cqShade', .62, m * 6) +
        soft(X(80), 176, 10, 30, 'cqHi', .45, m * 5) +
        soft(X(70), 190, 7, 26, 'cqShade', .5) +
        soft(X(36), 228, 15, 34, 'cqHi', .5, m * 4) +
        soft(X(15), 236, 8, 40, 'cqShade', .66) +
        soft(X(30), 260, 11, 8, 'cqShade', .55) +
        soft(X(34), 284, 10, 22, 'cqHi', .42) +
        soft(X(24), 292, 6, 22, 'cqShade', .55) +
        soft(X(84), 218, 8, 14, 'cqHi', .4);
    });
    /* neck, head, ears, hair */
    s += path('M90 34 L90 54 C90 60 84 62 76 64 L124 64 C116 62 110 60 110 54 L110 34 ' +
      'C104 40 96 40 90 34 Z', line, .8, 'url(#cqSkinV)', '') +
      ell(84.5, 22, 3, 5.5, K.skinM, line, .6) + ell(115.5, 22, 3, 5.5, K.skinM, line, .6) +
      ell(100, 20, 15.5, 20, skin, line, 1) +
      path('M84.5 18 C84 4 92 -1 100 -1 C109 -1 116 5 115.5 18 C112 9 107 6 100 6 ' +
      'C92 6 87 10 84.5 18 Z', 'none', 0, '#2c211c', '') +
      path('M92 36 C96 39 104 39 108 36', 'rgba(70,42,28,.3)', 1, 'none', '');
    /* A real head, not a mannequin ball: brow and cheek planes, eye
       sockets, nose bridge and lips in tone rather than outline, and
       hair with a lit crown. From behind, hair covers the skull. */
    if (o.back) {
      s += path('M84.5 26 C84 8 91 -1 100 -1 C110 -1 116 9 115.5 26 C115 36 112 42 108 45 ' +
          'C103 41 97 41 92 45 C88 42 85 36 84.5 26 Z', 'none', 0, '#2c211c', '') +
        soft(93, 12, 10, 13, 'cqHi', .38, -18) +
        grain(['M90 4 C88 16 88 30 91 42', 'M100 2 C99 16 99 30 100 41',
          'M110 4 C112 16 112 30 109 42'], 'rgba(220,190,160,.5)', .8, .55);
    } else {
      s += soft(100, 46, 11, 6, 'cqShade', .55) +          /* under the jaw */
        soft(88, 26, 6, 13, 'cqShade', .42) + soft(113, 27, 5, 12, 'cqShade', .5) +
        soft(97, 14, 9, 8, 'cqHi', .6) +                   /* forehead */
        soft(91, 21, 4.6, 2.6, 'cqShade', .7) + soft(109, 21, 4.6, 2.6, 'cqShade', .7) +
        path('M86.5 17.5 C89 16 93 16 95.5 17.2 M104.5 17.2 C107 16 111 16 113.5 17.5',
          'rgba(44,30,22,.85)', 1.5, 'none', '') +          /* brows */
        ell(91, 21.5, 2.8, 1.4, 'rgba(216,198,180,.75)', 'none', 0) + ell(109, 21.5, 2.8, 1.4, 'rgba(216,198,180,.75)', 'none', 0) +
        circ(91, 21.5, 1.55, '#2a1a12', 'none', 0) + circ(109, 21.5, 1.55, '#2a1a12', 'none', 0) +
        path('M87.8 20.6 C90 19.4 92.5 19.4 94.4 20.6 M105.6 20.6 C108 19.4 110.5 19.4 112.2 20.6',
          'rgba(44,30,22,.8)', .9, 'none', '') +            /* lash lines */
        path('M100 20 L99 28', 'rgba(255,233,210,.55)', 1.8, 'none', '') +
        soft(100, 30.5, 4, 2.2, 'cqShade', .65) +           /* nose base */
        soft(89, 29, 5, 4, 'cqHi', .45) + soft(111, 29, 5, 4, 'cqHi', .35) +
        path('M94.5 35.5 C97 34.2 99 34.6 100 35.2 C101 34.6 103 34.2 105.5 35.5 ' +
          'C103 38.4 97 38.4 94.5 35.5 Z', 'none', 0, 'rgba(122,74,66,.85)', '') +
        soft(93, 8, 9, 7, 'cqHi', .4, -20) +
        grain(['M90 3 C94 1 100 0 106 2', 'M88 7 C93 4 102 3 110 6'],
          'rgba(220,190,160,.55)', .8, .6);
    }
    /* torso: shoulders, chest, waist, pelvis */
    s += path('M100 54 C82 52 60 54 46 60 C36 65 33 76 35 92 C37 112 42 130 47 148 ' +
      'C52 162 54 174 50 190 C48 200 52 206 60 208 L140 208 C148 206 152 200 150 190 ' +
      'C146 174 148 162 153 148 C158 130 163 112 165 92 C167 76 164 65 154 60 ' +
      'C140 54 118 52 100 54 Z', line, 1.1, skin, '');
    /* trapezius, pectoral folds, sternocleidomastoid, umbilicus */
    s += path('M90 44 L97 58 M110 44 L103 58', 'rgba(70,42,28,.3)', 1.2, 'none', '') +
      path('M52 104 C66 116 84 119 97 114 M148 104 C134 116 116 119 103 114',
        'rgba(70,42,28,.22)', 1.4, 'none', '') +
      path('M58 150 C54 166 54 180 58 192 M142 150 C146 166 146 180 142 192',
        'rgba(70,42,28,.18)', 1.2, 'none', '') +
      ell(100, 168, 2.2, 3, 'rgba(70,42,28,.4)', 'none', 0);
    /* torso volume: trapezius slope, pectoral crowns and the shadow
       under them, sternum hollow, abdominal planes, iliac crests */
    if (!o.shirt) {
      s += soft(100, 60, 30, 9, 'cqShade', .5) +
        soft(72, 92, 24, 20, 'cqHi', .58, -10) + soft(128, 92, 24, 20, 'cqHi', .46, 10) +
        soft(72, 114, 24, 8, 'cqShade', .66, -6) + soft(128, 114, 24, 8, 'cqShade', .66, 6) +
        soft(100, 96, 7, 30, 'cqShade', .42) +
        soft(44, 120, 10, 44, 'cqShade', .6) + soft(156, 120, 10, 44, 'cqShade', .68) +
        soft(86, 144, 13, 17, 'cqHi', .4) + soft(114, 144, 13, 17, 'cqHi', .32) +
        soft(86, 172, 12, 15, 'cqHi', .34) + soft(114, 172, 12, 15, 'cqHi', .27) +
        soft(100, 156, 4, 34, 'cqShade', .4) +
        soft(58, 186, 13, 7, 'cqShade', .5, -18) + soft(142, 186, 13, 7, 'cqShade', .5, 18);
      if (!o.back) s += circ(74, 106, 2.4, 'rgba(110,70,58,.8)', 'none', 0) +
        circ(126, 106, 2.4, 'rgba(110,70,58,.8)', 'none', 0) +
        path('M88 132 C94 136 106 136 112 132', 'rgba(70,42,28,.22)', 1.2, 'none', '');
    }
    if (o.shorts !== false) {
      s += path('M46 184 L154 184 C156 200 154 214 150 226 L112 226 C106 216 102 208 100 202 ' +
        'C98 208 94 216 88 226 L50 226 C46 214 44 200 46 184 Z', K.clothD, 1, 'url(#cqCloth)', '') +
        soft(72, 206, 22, 18, 'cqCool', .55) + soft(132, 206, 20, 18, 'cqCool', .65) +
        grain(['M58 194 C56 206 58 216 62 224','M84 196 C82 206 82 216 85 224','M118 196 C120 206 120 216 117 224','M144 194 C146 206 144 216 140 224'], 'rgba(10,20,26,.7)', 1.2, .6) +
        path('M46 190 L154 190', 'rgba(230,242,242,.18)', 1.2, 'none', '') +
        path('M100 190 L100 202 M62 190 C60 202 60 214 62 226 M138 190 C140 202 140 214 138 226',
          'rgba(16,28,34,.45)', 1, 'none', '');
    }
    if (o.shirt) {
      s += path('M100 54 C82 52 60 54 46 60 C36 65 33 76 35 92 C37 112 42 130 47 148 ' +
        'C50 160 50 172 48 184 L152 184 C150 172 150 160 153 148 C158 130 163 112 165 92 ' +
        'C167 76 164 65 154 60 C140 54 118 52 100 54 Z', 'rgba(16,28,34,.5)', 1, o.shirt, '') +
        path('M86 54 C92 64 108 64 114 54 C108 58 92 58 86 54 Z', 'none', 0, 'rgba(16,28,34,.35)', '') +
        path('M48 58 C36 62 28 74 24 92 L22 112 C32 116 42 116 50 112 C48 92 47 74 48 58 Z', 'rgba(16,28,34,.5)', .9, o.shirt, '') +
        path('M152 58 C164 62 172 74 176 92 L178 112 C168 116 158 116 150 112 C152 92 153 74 152 58 Z', 'rgba(16,28,34,.5)', .9, o.shirt, '');
      /* cotton over a body: chest and shoulder light, armpit and waist
         shadow, hanging folds, collar rib and hem stitching */
      s += soft(78, 94, 30, 30, 'cqHi', .34) + soft(100, 62, 26, 8, 'cqCool', .55) +
        soft(46, 128, 11, 46, 'cqCool', .68) + soft(154, 128, 11, 46, 'cqCool', .78) +
        soft(100, 178, 44, 10, 'cqCool', .5) +
        soft(30, 92, 10, 22, 'cqCool', .6) + soft(172, 92, 10, 22, 'cqCool', .7) +
        grain(['M62 116 C60 140 62 162 66 180','M82 128 C80 148 82 166 86 180',
          'M120 128 C122 148 120 166 116 180','M140 116 C142 140 140 162 136 180',
          'M54 92 C58 104 58 114 54 126','M146 92 C142 104 142 114 146 126'],
          'rgba(8,16,22,.75)', 1.3, .55) +
        path('M86 54 C92 65 108 65 114 54', 'rgba(8,16,22,.55)', 2.4, 'none', '') +
        path('M50 180 L150 180', 'rgba(230,242,242,.22)', 1, 'none', 'stroke-dasharray="3 3"');
    }
    return s;
  }
  /* Palpable chest skeleton over the anterior body unit: S-curved
     clavicles, manubrium, sternal angle, body, xiphoid, costal
     cartilages and ribs 2-7 with the costal margin. */
  function chestSkeleton(op) {
    op = op == null ? .92 : op;
    var s = '', i;
    [-1, 1].forEach(function (m) {
      var X = function (v) { return 100 + m * v; };
      s += bone('M' + X(5) + ' 60 C' + X(18) + ' 55 ' + X(30) + ' 55 ' + X(42) + ' 58 ' +
        'C' + X(52) + ' 60 ' + X(60) + ' 59 ' + X(66) + ' 62', 3.4, op);
      var ribs = [[77, 62, 88], [92, 66, 106], [107, 67, 124], [121, 65, 140], [133, 60, 152]];
      for (i = 0; i < ribs.length; i++) {
        var y = ribs[i][0], ex = ribs[i][1], ey = ribs[i][2];
        s += path('M' + X(7) + ' ' + y + ' C' + X(18) + ' ' + (y + 1) + ' ' + X(26) + ' ' +
          (y + 4) + ' ' + X(33) + ' ' + (y + 8), K.cartilage, 2.6, 'none',
          'opacity="' + op * .85 + '"');
        s += bone('M' + X(33) + ' ' + (y + 8) + ' C' + X(48) + ' ' + (y + 12) + ' ' + X(ex) +
          ' ' + (ey - 8) + ' ' + X(ex + 3) + ' ' + ey, 2.7, op * .88);
      }
      s += bone('M' + X(8) + ' 140 C' + X(26) + ' 146 ' + X(46) + ' 156 ' + X(60) + ' 168',
        2.4, op * .7);
    });
    /* sternum: manubrium, angle, body, xiphoid */
    s += path('M91 57 C95 55 105 55 109 57 L111 68 C111 73 109 76 107 78 L106 126 ' +
      'C106 132 103 135 100 135 C97 135 94 132 94 126 L93 78 C91 76 89 73 89 68 Z',
      K.boneD, 1, 'url(#cqBone)', 'opacity="' + op + '"') +
      path('M92 77 L108 77', 'rgba(120,102,78,.8)', 1.4, 'none', '') +
      path('M97 135 L103 135 L100 144 Z', K.boneD, .8, K.cartilage, 'opacity="' + op + '"') +
      path('M100 62 L100 130', 'rgba(255,252,242,.55)', 2, 'none', '');
    return s;
  }
  /* Posterior body in the same unit: trapezius, latissimus, gluteal
     fold. Scapulae and spine are added only where a diagram earns them. */
  function bodyBack(o) {
    o = o || {};
    var s = bodyFront({ shorts: o.shorts, skin: o.skin, back: true });
    s += path('M100 46 L64 62 C76 84 88 104 100 128 C112 104 124 84 136 62 Z',
        'none', 0, 'rgba(70,42,28,.10)', '') +
      path('M100 128 C82 122 62 128 50 142 C54 164 66 180 84 188 L100 190 Z',
        'none', 0, 'rgba(70,42,28,.10)', '') +
      path('M100 128 C118 122 138 128 150 142 C146 164 134 180 116 188 L100 190 Z',
        'none', 0, 'rgba(70,42,28,.13)', '') +
      path('M100 52 C99 90 99 140 100 184', 'rgba(70,42,28,.22)', 1.6, 'none', '');
    return s;
  }
  function scapula(m) {
    var X = function (v) { return 100 + m * v; };
    return path('M' + X(13) + ' 74 L' + X(42) + ' 69 C' + X(47) + ' 80 ' + X(45) + ' 96 ' +
      X(39) + ' 112 C' + X(32) + ' 126 ' + X(24) + ' 136 ' + X(18) + ' 142 ' +
      'C' + X(14) + ' 120 ' + X(12) + ' 97 ' + X(13) + ' 74 Z',
      K.boneD, 1, 'rgba(222,211,191,.80)', '') +
      bone('M' + X(15) + ' 82 C' + X(26) + ' 78 ' + X(37) + ' 74 ' + X(45) + ' 71', 2.4, 1) +
      path('M' + X(20) + ' 88 C' + X(28) + ' 108 ' + X(26) + ' 128 ' + X(21) + ' 142',
        'rgba(120,102,78,.45)', 1.2, 'none', '');
  }
  function spineUnit(y1, y2) {
    var s = '', y;
    for (y = y1; y <= y2; y += 9) {
      s += rect(94.5, y, 11, 6.5, 2.5, K.bone, K.boneD, .7) +
        circ(100, y + 3.2, 1.8, 'rgba(120,102,78,.7)', 'none', 0);
    }
    return s;
  }
  /* Anatomical heart surface in a 200 x 250 unit, anterior view:
     patient right on the viewer left, apex down and to the viewer
     right. Great vessels, atrial appendages, coronary sulcus and
     anterior interventricular groove. neutral=true drains all colour. */
  function heartSurface(neutral) {
    var wall = neutral ? '#546e7a' : 'url(#cqHeart)';
    var dark = neutral ? '#3d5561' : K.muscleD;
    var svc = neutral ? '#5f7d88' : '#5b7186', aort = neutral ? '#667f8c' : '#9a5a5c';
    var pulm = neutral ? '#5a7482' : '#6d6d84';
    var s = '';
    /* inferior vena cava and superior vena cava */
    s += vessel('M44 236 L47 202', svc, 16) + vessel('M50 68 L49 20', svc, 18) +
      ell(49, 20, 9.5, 4, neutral ? '#435c68' : '#43566b', dark, .8);
    /* aortic arch with brachiocephalic, carotid, subclavian stubs */
    s += vessel('M104 74 C102 40 112 18 136 14 C160 10 176 28 174 58 L172 92', aort, 19);
    [[118, 16, 114, 2], [138, 12, 140, 0], [158, 16, 166, 4]].forEach(function (b) {
      s += vessel('M' + b[0] + ' ' + b[1] + ' L' + b[2] + ' ' + b[3], aort, 7);
    });
    /* pulmonary trunk in front, bifurcating under the arch */
    s += vessel('M88 96 C84 72 88 54 102 44', pulm, 18) +
      vessel('M100 48 C80 38 58 36 38 42', pulm, 11) +
      vessel('M104 46 C126 36 148 36 170 44', pulm, 11) +
      ell(37, 42, 4, 6, pulm, dark, .7) + ell(171, 44, 4, 6, pulm, dark, .7);
    /* myocardium */
    s += path('M58 62 C34 70 20 96 20 132 C20 176 46 214 92 234 C108 241 126 246 140 248 ' +
      'C148 232 162 206 172 178 C184 144 186 108 174 84 C162 60 136 48 108 50 ' +
      'C88 51 72 55 58 62 Z', dark, 1.4, wall, '');
    /* right atrium and appendage (viewer left), left atrial appendage */
    s += path('M58 62 C38 70 26 92 24 120 C40 130 62 132 80 124 C84 100 78 76 66 62 Z',
        'none', 0, neutral ? 'rgba(230,242,242,.10)' : 'rgba(255,214,196,.13)', '') +
      path('M128 52 C146 50 162 60 170 76 C158 88 140 90 128 82 C122 72 122 60 128 52 Z',
        'none', 0, neutral ? 'rgba(16,28,34,.14)' : 'rgba(60,24,30,.18)', '');
    /* coronary sulcus with fat, interventricular groove to the apex */
    s += path('M24 124 C60 140 120 138 176 108',
        neutral ? 'rgba(222,232,232,.35)' : 'rgba(226,204,160,.55)', 4, 'none', '') +
      path('M104 132 C112 170 124 212 139 245',
        neutral ? 'rgba(222,232,232,.3)' : 'rgba(226,204,160,.5)', 3.4, 'none', '') +
      path('M40 160 C58 198 92 224 128 236', 'rgba(255,220,200,.10)', 14, 'none', '') +
      path('M168 110 C172 148 160 194 142 232', 'rgba(40,16,22,.18)', 10, 'none', '');
    /* Wet muscle, not a symbol: a lit right-ventricular crown, the
       left ventricle falling into shade toward its border, fibre
       direction sweeping to the apex, epicardial fat along the
       grooves, small surface veins, and specular sheen. Neutral
       hearts get the same modelling in grey, so blank art leaks
       nothing by colour. */
    s += '<g clip-path="url(#cqHeartClip)">' + soft(72, 168, 52, 66, 'cqHi', neutral ? .3 : .42, -14) +
      soft(168, 168, 34, 82, 'cqShade', .72, 10) +
      soft(28, 150, 20, 70, 'cqShade', .6) +
      soft(100, 238, 56, 20, 'cqShade', .55) +
      soft(56, 92, 30, 26, 'cqHi', .3, -20) +
      grain(['M34 150 C52 188 84 220 124 240','M44 132 C62 176 94 214 132 238',
        'M66 128 C82 172 108 212 138 240','M128 120 C140 160 144 202 140 240',
        'M152 116 C162 156 160 200 146 234','M36 178 C58 210 92 234 128 246',
        'M92 126 C104 168 120 210 140 242'],
        neutral ? 'rgba(20,34,42,.8)' : 'rgba(70,30,36,.85)', 1.5, .38) +
      grain(['M52 142 C70 182 100 218 134 240','M116 122 C128 164 136 206 140 242',
        'M162 128 C168 168 162 210 148 238'],
        'rgba(255,220,200,.8)', 1.2, .3) +
      grain(['M30 122 C58 136 92 140 124 134','M104 134 C112 172 124 212 138 243'],
        neutral ? 'rgba(200,212,214,.8)' : 'rgba(232,208,160,.9)', 5.5, .5) +
      vessel('M60 138 C54 168 58 198 74 224', neutral ? '#4d6672' : '#6d5a72', 2.4, .65) +
      vessel('M148 128 C156 160 154 196 142 228', neutral ? '#4d6672' : '#6d5a72', 2.2, .6) +
      soft(66, 140, 30, 13, 'cqGlare', .5, -32) +
      soft(52, 196, 18, 8, 'cqGlare', .32, -46) +
      soft(132, 78, 22, 9, 'cqGlare', .3, 18) + '</g>';
    return s;
  }
  /* Evacuated tube: ridged safety cap with a rubber stopper, glass
     wall, meniscus, paper label with a barcode, rounded bottom. */
  function tube(x, y, w, h, cap, fillc, frac) {
    var capH = Math.min(30, Math.max(14, h * .2)), by = y + capH - 3, bh = h - capH + 3;
    var bx = x + 2.5, bw = w - 5, r = bw / 2, s = '', i;
    var body = 'M' + bx + ' ' + by + ' L' + bx + ' ' + (y + h - r) + ' A' + r + ' ' + r +
      ' 0 0 0 ' + (bx + bw) + ' ' + (y + h - r) + ' L' + (bx + bw) + ' ' + by + ' Z';
    s += ell(x + w / 2, y + h + 3, w * .46, 3.5, 'rgba(6,14,18,.35)', 'none', 0);
    s += path(body, 'rgba(160,185,188,.8)', 1.1, 'url(#cqGlass)', '');
    if (frac) {
      var ly = by + bh * (1 - frac), ir = r - 2.5;
      s += path('M' + (bx + 2.5) + ' ' + ly + ' Q' + (x + w / 2) + ' ' + (ly + 3.5) + ' ' +
        (bx + bw - 2.5) + ' ' + ly + ' L' + (bx + bw - 2.5) + ' ' + (y + h - r) +
        ' A' + ir + ' ' + ir + ' 0 0 1 ' + (bx + 2.5) + ' ' + (y + h - r) + ' Z',
        'none', 0, fillc, '') +
        path('M' + (bx + 2.5) + ' ' + ly + ' Q' + (x + w / 2) + ' ' + (ly + 3.5) + ' ' +
        (bx + bw - 2.5) + ' ' + ly, 'rgba(255,235,225,.4)', 1.4, 'none', '');
    }
    /* paper label, upper middle, so the fill stays readable */
    var lw = bw * .8, lh = Math.min(bh * .34, 52), lyy = by + bh * .16;
    s += rect(bx + bw * .08, lyy, lw, lh, 2, 'rgba(238,234,224,.92)', 'rgba(120,118,104,.5)', .6);
    for (i = 0; i < 3; i++) {
      s += ln(bx + bw * .16, lyy + 6 + i * 5, bx + bw * (.62 - i * .08), lyy + 6 + i * 5,
        'rgba(90,98,102,.55)', 1.6);
    }
    for (i = 0; i < 9; i++) {
      s += rect(bx + bw * .16 + i * lw * .075, lyy + lh - 13, i % 3 ? 1.2 : 2.4, 9, 0,
        'rgba(50,58,62,.75)', 'none', 0);
    }
    s += path(body, 'none', 0, 'url(#cqCyl)', '') +
      soft(x + w / 2, y + h - 4, bw * .42, 7, 'cqCool', .55);
    s += path('M' + (bx + bw * .16) + ' ' + (by + 5) + ' L' + (bx + bw * .16) + ' ' +
      (y + h - r * .7), 'rgba(255,255,255,.5)', 2.4, 'none', '') +
      path('M' + (bx + bw * .86) + ' ' + (by + 6) + ' L' + (bx + bw * .86) + ' ' +
      (y + h - r), 'rgba(40,60,66,.25)', 2, 'none', '');
    /* cap */
    s += rect(x, y + 3, w, capH - 3, 4, cap, 'rgba(20,26,30,.45)', .9) +
      ell(x + w / 2, y + 4, w / 2, 4.5, cap, 'rgba(20,26,30,.4)', .8) +
      ell(x + w / 2, y + 4, w * .24, 2.6, '#5b5f63', 'rgba(20,26,30,.5)', .6);
    for (i = 1; i < 8; i++) {
      s += ln(x + i * w / 8, y + 7, x + i * w / 8, y + capH - 2, 'rgba(18,24,28,.28)', 1.3);
    }
    s += rect(x + w * .1, y + 6, w * .14, capH - 8, 3, 'rgba(255,255,255,.28)', 'none', 0) +
      rect(x - 1, y + capH - 4, w + 2, 4, 2, cap, 'rgba(20,26,30,.4)', .7);
    s += rect(x, y + 3, w, capH - 1, 4, 'url(#cqCyl)', 'none', 0);
    return s;
  }
  /* Blood culture bottle: flip cap, septum neck, glass, broth, label. */
  function cultureBottle(x, y, w, h, fluid, band, capCol) {
    var s = '', neckW = w * .34, nx = x + (w - neckW) / 2, shoulder = y + h * .2, i;
    s += ell(x + w / 2, y + h + 4, w * .48, 4, 'rgba(6,14,18,.35)', 'none', 0);
    s += path('M' + nx + ' ' + (y + h * .07) + ' L' + nx + ' ' + (shoulder - 8) +
      ' C' + nx + ' ' + shoulder + ' ' + x + ' ' + (shoulder + 4) + ' ' + x + ' ' +
      (shoulder + 18) + ' L' + x + ' ' + (y + h - 10) + ' Q' + x + ' ' + (y + h) + ' ' +
      (x + 10) + ' ' + (y + h) + ' L' + (x + w - 10) + ' ' + (y + h) + ' Q' + (x + w) +
      ' ' + (y + h) + ' ' + (x + w) + ' ' + (y + h - 10) + ' L' + (x + w) + ' ' +
      (shoulder + 18) + ' C' + (x + w) + ' ' + (shoulder + 4) + ' ' + (nx + neckW) + ' ' +
      shoulder + ' ' + (nx + neckW) + ' ' + (shoulder - 8) + ' L' + (nx + neckW) + ' ' +
      (y + h * .07) + ' Z', 'rgba(160,185,188,.85)', 1.2, 'url(#cqGlass)', '');
    var ly = y + h * .52;
    s += path('M' + (x + 3) + ' ' + ly + ' L' + (x + w - 3) + ' ' + ly + ' L' + (x + w - 3) +
      ' ' + (y + h - 9) + ' Q' + (x + w - 3) + ' ' + (y + h - 3) + ' ' + (x + w - 10) + ' ' +
      (y + h - 3) + ' L' + (x + 10) + ' ' + (y + h - 3) + ' Q' + (x + 3) + ' ' + (y + h - 3) +
      ' ' + (x + 3) + ' ' + (y + h - 9) + ' Z', 'none', 0, fluid, '') +
      ln(x + 3, ly, x + w - 3, ly, 'rgba(255,235,225,.35)', 1.6);
    s += rect(x + w * .09, y + h * .3, w * .82, h * .34, 3, 'rgba(240,236,226,.96)',
        'rgba(120,118,104,.5)', .7) +
      rect(x + w * .09, y + h * .3, w * .82, h * .07, 3, band, 'none', 0);
    for (i = 0; i < 3; i++) {
      s += ln(x + w * .18, y + h * (.52 + i * .045), x + w * (.76 - i * .1),
        y + h * (.52 + i * .045), 'rgba(90,98,102,.5)', 1.8);
    }
    for (i = 0; i < 11; i++) {
      s += rect(x + w * .18 + i * w * .055, y + h * .585, i % 3 ? 1.4 : 2.8, h * .05, 0,
        'rgba(50,58,62,.8)', 'none', 0);
    }
    s += path('M' + (x + w * .14) + ' ' + (shoulder + 16) + ' L' + (x + w * .14) + ' ' +
      (y + h - 14), 'rgba(255,255,255,.45)', 3, 'none', '');
    s += rect(x + 2, shoulder + 14, w - 4, h - h * .2 - 16, 12, 'url(#cqCyl)', 'none', 0) +
      soft(x + w * .3, shoulder + 22, w * .2, 9, 'cqGlare', .5, -24);
    /* aluminium crimp and flip-off cap */
    s += rect(nx - 3, y + h * .055, neckW + 6, h * .075, 3, 'url(#cqMetal)', K.steelD, .8) +
      rect(nx - 5, y, neckW + 10, h * .065, 5, capCol || '#4d646e', 'rgba(20,26,30,.45)', .9) +
      ell(x + w / 2, y + 2, (neckW + 10) / 2, 4, capCol || '#4d646e', 'rgba(20,26,30,.35)', .7) +
      circ(x + w / 2, y + 2, 3, 'rgba(20,26,30,.35)', 'none', 0);
    return s;
  }

var EKG_DIAGRAMS = (function () {

  function open() {
    return '<svg viewBox="0 0 520 360" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">' +
      rect(0, 0, 520, 360, 18, C.panel, C.line, 1.5);
  }
  function pill(cx, cy, s, fill, ink, size) {
    size = size || 13;
    var w = s.length * size * 0.62 + 18;
    return rect(cx - w / 2, cy - 13, w, 26, 13, fill, 'none', 0) +
      txt(cx, cy + 5, s, { size: size, fill: ink, anchor: 'middle', weight: 800 });
  }
  function pillLeft(x, cy, s, fill, ink) {
    var w = s.length * 13 * 0.62 + 18;
    return pill(x + w / 2, cy, s, fill, ink, 13);
  }
  function gauss(d, w) { return Math.exp(-(d * d) / (w * w)); }

  /* Offset (px, negative = up) of a schematic beat whose QRS is at c. */
  function beatOff(x, c, o) {
    o = o || {};
    var d = x - c, v = 0, h = o.h || 34;
    if (o.p !== false) v -= 7 * gauss(d + 38, 7);
    if (o.wide) {
      v -= h * Math.max(0, 1 - Math.abs(d) / 16);
      v += 8 * gauss(d - 20, 6);
      if (o.t !== false) v += 13 * gauss(d - 46, 12);
    } else {
      v += 4 * gauss(d + 9, 3);
      v -= h * Math.max(0, 1 - Math.abs(d) / 7);
      v += 7 * gauss(d - 10, 3.5);
      if (o.t !== false) v -= 12 * gauss(d - 38, 10);
    }
    return v;
  }
  function beatsOff(x, centers, o) {
    var v = 0, i;
    for (i = 0; i < centers.length; i++) v += beatOff(x, centers[i], o);
    return v;
  }
  function sampled(x1, x2, step, fn) {
    var d = '', x;
    for (x = x1; x <= x2; x += step) {
      d += (d ? 'L' : 'M') + x.toFixed(1) + ' ' + fn(x).toFixed(1) + ' ';
    }
    return d;
  }
  function trace(base, fn, color, w) {
    return path(sampled(34, 486, 2, function (x) { return base + fn(x); }),
      color || C.dark, w || 2.1, 'none', '');
  }
  /* Cream paper strip; in labeled mode a title pill sits top-left and a
     short note top-right, in a header band the tracing peaks stay below. */
  function strip(y, h, labeled, title, note, traceSvg) {
    var s = gridPaper(18, y, 484, h, 8) + rect(18, y, 484, h, 8, 'none', C.line, 1.5) + traceSvg;
    if (labeled) {
      s += pillLeft(28, y + 16, title, C.bg, C.ink);
      if (note) s += txt(492, y + 20, note, { size: 13, fill: C.dark, anchor: 'end', weight: 700 });
    }
    return s;
  }
  function bracket(x1, x2, y, color) {
    return ln(x1, y - 6, x1, y + 2, color, 2) + ln(x2, y - 6, x2, y + 2, color, 2) +
      ln(x1, y + 2, x2, y + 2, color, 2);
  }
  function electrode(x, y, color) {
    return circ(x, y, 10, C.paper, C.dark, 2) + circ(x, y, 4.5, color, 'none', 0);
  }

  /* ---- shared heart silhouette (apex to viewer's right = patient's left) ---- */
  function heartOutline(fill, stroke) {
    return path('M262 122 C240 92 196 82 172 104 C146 128 150 182 178 232 ' +
      'C206 282 262 328 300 344 C314 306 356 252 370 200 C384 148 376 104 342 88 ' +
      'C312 74 280 92 262 122 Z', stroke, 2.5, fill, '');
  }
  function chamberLines(color) {
    return path('M172 202 C220 192 310 192 366 202', color, 2, 'none', '') +
      path('M262 118 C260 160 260 182 262 202 C266 252 280 302 300 342', color, 2, 'none', '');
  }

  return {

    leads: {
      title: '12-lead electrode placement',
      alt: 'Front view of a torso with the patient right on the viewer left. V1 and V2 sit at the fourth intercostal space on either side of the sternum, V4 at the fifth intercostal space midclavicular line, V3 midway between V2 and V4, and V5 and V6 at the same horizontal level as V4. Limb electrodes RA, LA, RL and LL are on the arms and legs.',
      blankAlt: 'Unlabeled front view of a torso showing the sternum, clavicles and ribs, with no electrodes marked.',
      caption: 'V1: 4th intercostal space (ICS), right sternal border. V2: 4th ICS, left sternal border. V4: 5th ICS, midclavicular line. V3: midway between V2 and V4. V5 (anterior axillary) and V6 (midaxillary) sit at the same horizontal level as V4. Count intercostal spaces down from the sternal angle; the nipple line varies and is not a landmark.',
      svg: function (labeled) {
        var s = open();
        s += ell(260, 350, 120, 7, 'rgba(6,14,18,.4)', 'none', 0);
        /* Full body to human proportions; chest skeleton shown as a
           palpation overlay. Unit landmarks: sternal angle y77,
           4th intercostal space y114, 5th y127, clavicle midpoint
           x129 on the patient left. */
        var body = bodyFront({}) + chestSkeleton(.94);
        if (labeled) {
          /* midclavicular and V4-V6 horizontal guides, then foam pads */
          body += ln(129, 56, 129, 127, 'rgba(238,250,246,.75)', 1.1, '3 3') +
            ln(122, 127, 170, 127, 'rgba(238,250,246,.75)', 1.1, '3 3') +
            circ(100, 77, 2.6, C.amber, C.bg, 1);
          var pads = [[91, 114], [109, 114], [119, 120.5], [129, 127], [148, 127], [162, 127]], i;
          for (i = 0; i < pads.length; i++) body += pad(pads[i][0], pads[i][1], 6.8, C.teal);
          body += pad(15, 199, 7.5, '#e8e2d4') + pad(185, 199, 7.5, '#26313a') +
            pad(70, 305, 7.5, '#3f7d5a') + pad(130, 305, 7.5, C.red);
        }
        s += grp('translate(154 12) scale(1.06)', body);
        if (!labeled) return s + '</svg>';
        s += txt(82, 30, "Patient's right", { size: 14, fill: C.sky, anchor: 'middle', weight: 800 });
        s += txt(442, 30, "Patient's left", { size: 14, fill: C.coral, anchor: 'middle', weight: 800 });
        /* leader lines from each pad to a readable label */
        var labs = [
          ['V1', 250, 133, 216, 126], ['V2', 270, 133, 272, 108],
          ['V3', 280, 140, 308, 120], ['V4', 291, 147, 284, 176],
          ['V5', 311, 147, 314, 176], ['V6', 326, 147, 348, 170],
          ['RA', 170, 223, 132, 216], ['LA', 350, 223, 390, 216],
          ['RL', 228, 335, 188, 335], ['LL', 292, 335, 332, 335]
        ], i;
        for (i = 0; i < labs.length; i++) {
          s += ln(labs[i][1], labs[i][2], labs[i][3], labs[i][4], 'rgba(185,214,210,.7)', 1.2);
          s += pill(labs[i][3], labs[i][4], labs[i][0], C.bg, i < 6 ? C.teal : C.ink, 13);
        }
        s += ln(260, 94, 196, 82, 'rgba(255,200,87,.8)', 1.2) +
          txt(128, 78, 'Sternal angle', { size: 12.5, fill: C.amber, anchor: 'middle', weight: 800 }) +
          txt(128, 94, '2nd rib: count down', { size: 11.5, fill: C.muted, anchor: 'middle', weight: 700 });
        s += txt(430, 96, 'Midclavicular', { size: 12.5, fill: C.muted, anchor: 'middle', weight: 700 }) +
          txt(430, 112, 'line to V4', { size: 12.5, fill: C.muted, anchor: 'middle', weight: 700 }) +
          ln(382, 100, 296, 78, 'rgba(185,214,210,.55)', 1.1, '3 3');
        s += txt(88, 286, 'V1/V2: 4th ICS', { size: 13, fill: C.ink, anchor: 'middle', weight: 800 });
        s += txt(88, 304, 'either side of', { size: 12, fill: C.muted, anchor: 'middle', weight: 700 });
        s += txt(88, 320, 'the sternum', { size: 12, fill: C.muted, anchor: 'middle', weight: 700 });
        s += txt(442, 272, 'V4-V6: same', { size: 13, fill: C.ink, anchor: 'middle', weight: 800 });
        s += txt(442, 290, 'horizontal level', { size: 12, fill: C.muted, anchor: 'middle', weight: 700 });
        s += txt(442, 316, 'Count spaces, not the', { size: 12, fill: C.amber, anchor: 'middle', weight: 700 });
        s += txt(442, 332, 'nipple line: it varies', { size: 12, fill: C.amber, anchor: 'middle', weight: 700 });
        return s + '</svg>';
      }
    },

    waveform: {
      title: 'One heartbeat, part by part',
      alt: 'A single schematic heartbeat on EKG paper labeled with the P wave, QRS complex and T wave, plus brackets for the PR interval, QRS width, ST segment and QT interval.',
      blankAlt: 'A single unlabeled schematic heartbeat on EKG paper.',
      caption: 'Schematic, not a real tracing. Normal adult PR interval is 0.12-0.20 s and the QRS is under 0.12 s. The PR interval runs from the start of the P wave to the start of the QRS; QT runs from the start of the QRS to the end of the T wave.',
      svg: function (labeled) {
        var s = open() + gridPaper(20, 24, 480, 286, 10) + rect(20, 24, 480, 286, 8, 'none', C.line, 1.5);
        /* P 90-140, QRS 185-260, ST 260-310, T 310-390, baseline 200 */
        s += path('M40 200 L90 200 C102 200 104 168 115 168 C126 168 128 200 140 200 L185 200 ' +
          'L198 214 L222 68 L246 226 L260 200 L310 200 C326 200 330 152 350 152 C370 152 374 200 390 200 L480 200',
          '#1c2226', 2.7, 'none', '');
        if (!labeled) return s + '</svg>';
        s += pill(115, 146, 'P', C.bg, C.teal, 15);
        s += pill(222, 46, 'QRS', C.bg, C.coral, 15);
        s += pill(350, 130, 'T', C.bg, C.amber, 15);
        s += bracket(90, 185, 240, '#0b7a6e');
        s += txt(137, 262, 'PR interval', { size: 13, fill: C.dark, anchor: 'middle', weight: 800 });
        s += bracket(185, 260, 240, '#c2483a');
        s += txt(222, 262, 'QRS width', { size: 13, fill: C.dark, anchor: 'middle', weight: 800 });
        s += bracket(260, 310, 240, '#9a6a00');
        s += txt(326, 262, 'ST segment', { size: 13, fill: C.dark, anchor: 'middle', weight: 800 });
        s += bracket(185, 390, 278, '#1d6fa8');
        s += txt(287, 300, 'QT interval', { size: 13, fill: C.dark, anchor: 'middle', weight: 800 });
        s += txt(260, 340, 'PR 0.12-0.20 s   ·   QRS under 0.12 s',
          { size: 15, fill: C.ink, anchor: 'middle', weight: 800 });
        return s + '</svg>';
      }
    },

    grid: {
      title: 'EKG paper and calibration',
      alt: 'EKG grid paper with one large box and one small box highlighted, a calibration pulse, and notes that a small box is 1 mm, 0.04 seconds and 0.1 millivolts, a large box is 5 mm, 0.20 seconds and 0.5 millivolts, at 25 mm per second and 10 mm per millivolt.',
      blankAlt: 'Unlabeled EKG grid paper with a calibration pulse shape.',
      caption: 'At the standard 25 mm/s and 10 mm/mV: small box 1 mm = 0.04 s and 0.1 mV; large box 5 mm = 0.20 s and 0.5 mV. The calibration pulse is 10 mm tall = 1 mV. Heart rate is about 300 divided by the large boxes between R waves.',
      svg: function (labeled) {
        var s = open() + gridPaper(20, 30, 300, 250, 10) + rect(20, 30, 300, 250, 8, 'none', C.line, 1.5);
        /* calibration pulse: 100 px tall where 10 px = 1 mm, so 10 mm */
        s += path('M38 256 L72 256 L72 156 L118 156 L118 256 L158 256', '#1c2226', 2.7, 'none', '');
        if (!labeled) return s + '</svg>';
        s += rect(170, 80, 50, 50, 2, 'rgba(47,212,196,0.35)', '#0b7a6e', 3);
        s += rect(260, 170, 10, 10, 1, C.coral, '#c2483a', 2);
        s += circ(265, 175, 19, 'none', '#c2483a', 2.5);
        s += ln(284, 175, 336, 150, C.coral, 2);
        s += ln(220, 92, 336, 82, C.teal, 2);
        s += ln(52, 156, 52, 256, '#1d6fa8', 2) + ln(44, 156, 60, 156, '#1d6fa8', 2) +
          ln(44, 256, 60, 256, '#1d6fa8', 2);
        s += pill(95, 136, '10 mm = 1 mV', C.bg, C.sky, 13);
        var notes = [
          [64, 'Large box · 5 mm', C.teal, '0.20 s · 0.5 mV'],
          [132, 'Small box · 1 mm', C.coral, '0.04 s · 0.1 mV'],
          [200, 'Paper speed', C.amber, '25 mm/s'],
          [252, 'Gain', C.mint, '10 mm/mV']
        ], i;
        for (i = 0; i < notes.length; i++) {
          s += rect(340, notes[i][0] - 24, 162, 52, 10, C.panel2, C.line, 1.5);
          s += txt(356, notes[i][0] - 2, notes[i][1], { size: 14, fill: notes[i][2], anchor: 'start', weight: 800 });
          s += txt(356, notes[i][0] + 18, notes[i][3], { size: 14, fill: C.ink, anchor: 'start', weight: 700 });
        }
        s += txt(260, 318, 'Time runs across, voltage runs up and down',
          { size: 14, fill: C.muted, anchor: 'middle', weight: 700 });
        s += txt(260, 342, 'Rate ≈ 300 ÷ large boxes between R waves',
          { size: 15, fill: C.ink, anchor: 'middle', weight: 800 });
        return s + '</svg>';
      }
    },

    artifacts: {
      title: 'Four common artifacts',
      alt: 'Four schematic EKG strips: muscle tremor with a fuzzy irregular baseline, wandering baseline drifting up and down, 60-cycle AC interference with uniform fine spikes, and a loose electrode with flat breaks.',
      blankAlt: 'Four unlabeled schematic EKG strips, each with a different kind of interference.',
      caption: 'Schematics, not real tracings. Tremor looks fuzzy and irregular, AC interference is uniform and fine, a wandering baseline drifts, and a loose electrode breaks into flat sections.',
      svg: function (labeled) {
        var beats = [140, 240, 340, 440];
        function normal(x, h) { return beatsOff(x, beats, { h: h }); }
        var loose = path(sampled(34, 238, 2, function (x) { return 334 + beatsOff(x, [150], { h: 26 }); }),
            C.dark, 2.5, 'none', '') +
          ln(252, 346, 330, 346, C.dark, 2.5) +
          path(sampled(344, 486, 2, function (x) { return 334 + beatsOff(x, [420], { h: 26 }); }),
            C.dark, 2.5, 'none', '');
        var s = open();
        s += strip(8, 82, labeled, 'Muscle tremor / shivering', 'Warm patient, relax muscles',
          trace(70, function (x) {
            return normal(x, 24) + Math.sin(x * 1.9) * 3 + Math.sin(x * 4.7 + 1) * 2.5 + Math.sin(x * 0.7) * 2;
          }));
        s += strip(96, 82, labeled, 'Wandering baseline', 'Prep skin, secure electrodes',
          trace(158, function (x) { return normal(x, 22) + Math.sin((x - 30) / 62) * 9; }));
        s += strip(184, 82, labeled, '60-cycle AC interference', 'Check grounding and devices',
          trace(246, function (x) { return normal(x, 23) + ((x / 2) % 2 === 0 ? -6 : 6); }));
        s += strip(272, 82, labeled, 'Loose electrode', 'Reattach or replace electrode', loose);
        return s + '</svg>';
      }
    },

    rhythms: {
      title: 'Rhythms at a glance',
      alt: 'Five schematic strips: regular sinus rhythm, atrial fibrillation that is irregularly irregular with no clear P waves, atrial flutter with sawtooth waves, a premature ventricular contraction that is early and wide with a pause, and chaotic ventricular fibrillation.',
      blankAlt: 'Five unlabeled schematic rhythm strips.',
      caption: 'Schematics, not real tracings. Atrial fibrillation is irregularly irregular with no clear P waves, flutter shows a sawtooth, a PVC comes early and wide with a pause after it, and ventricular fibrillation has no organized QRS at all.',
      svg: function (labeled) {
        var s = open();
        s += strip(6, 66, labeled, 'Sinus rhythm', 'Regular, P before each QRS',
          trace(60, function (x) { return beatsOff(x, [120, 210, 300, 390], { h: 21 }); }));
        s += strip(77, 66, labeled, 'Atrial fibrillation', 'Irregular, no clear P',
          trace(131, function (x) {
            return beatsOff(x, [120, 168, 252, 296, 380, 440], { h: 20, p: false }) +
              Math.sin(x * 1.3) * 1.8 + Math.sin(x * 3.1 + 2) * 1.4;
          }));
        s += strip(148, 66, labeled, 'Atrial flutter', 'Sawtooth flutter waves',
          trace(202, function (x) {
            var p = ((x - 34) % 28) / 28;
            var saw = p < 0.8 ? -6 + 12 * (p / 0.8) : 6 - 12 * ((p - 0.8) / 0.2);
            return saw + beatsOff(x, [130, 240, 350, 460], { h: 18, p: false, t: false });
          }));
        s += strip(219, 66, labeled, 'PVC', 'Early wide beat, then pause',
          trace(270, function (x) {
            return beatsOff(x, [100, 186, 358, 444], { h: 20 }) + beatOff(x, 246, { h: 21, p: false, wide: true });
          }));
        s += strip(290, 66, labeled, 'Ventricular fibrillation', 'Chaotic, no QRS',
          trace(342, function (x) {
            return Math.sin(x * 0.42) * 7 + Math.sin(x * 1.05 + 2) * 4 +
              Math.sin(x * 2.3) * 2 * Math.sin(x / 37);
          }));
        return s + '</svg>';
      }
    },

    blocks: {
      title: 'AV blocks',
      alt: 'Four schematic strips: first-degree block with a long PR interval where every beat conducts, Mobitz I where the PR lengthens then a beat drops, Mobitz II with a fixed PR and a sudden dropped beat, and complete heart block where P waves march through with slow wide QRS complexes.',
      blankAlt: 'Four unlabeled schematic strips showing different relationships between P waves and QRS complexes.',
      caption: 'Schematics, not real tracings. Watch the PR interval: long but always conducting, lengthening then dropping, fixed then suddenly dropping, or P waves and QRS complexes marching independently.',
      svg: function (labeled) {
        function blockTrace(base, ps, qs, wide) {
          return trace(base, function (x) {
            var v = 0, i;
            for (i = 0; i < ps.length; i++) v -= 10 * gauss(x - ps[i], 6);
            for (i = 0; i < qs.length; i++) {
              v += beatOff(x, qs[i], { h: 27, p: false, wide: !!wide });
            }
            return v;
          });
        }
        var s = open();
        s += strip(8, 82, labeled, 'First-degree block', 'Long PR, all conduct',
          blockTrace(70, [150, 255, 360], [194, 299, 404], false));
        s += strip(96, 82, labeled, 'Mobitz I', 'PR lengthens, then drop',
          blockTrace(158, [135, 235, 335, 435], [155, 271, 387], false));
        s += strip(184, 82, labeled, 'Mobitz II', 'Fixed PR, sudden drop',
          blockTrace(246, [140, 235, 330, 425], [164, 259, 449], false));
        s += strip(272, 82, labeled, 'Complete heart block', 'P march through, slow wide QRS',
          blockTrace(334, [145, 210, 275, 340, 405, 470], [235, 390], true));
        return s + '</svg>';
      }
    },

    conduction: {
      title: 'The conduction pathway',
      alt: 'Schematic heart showing the electrical pathway in order: SA node, atria, AV node, His bundle, bundle branches, then Purkinje fibers spreading through the ventricles.',
      blankAlt: 'Unlabeled schematic heart with no conduction pathway marked.',
      caption: 'The impulse starts in the SA node, spreads across the atria, pauses at the AV node, then races down the His bundle and bundle branches and out through the Purkinje fibers.',
      svg: function (labeled) {
        var s = open();
        s += ell(260, 342, 112, 7, 'rgba(6,14,18,.4)', 'none', 0);
        var h = heartSurface(false);
        if (labeled) {
          var gold = '#e3b95e', halo = 'rgba(46,20,24,.65)';
          function wire(d, w) { return path(d, halo, w + 2, 'none', '') + path(d, gold, w, 'none', ''); }
          /* atrial spread from the sinoatrial node at the superior vena
             cava junction, across to the left atrium and down to the
             atrioventricular node in the septum */
          h += wire('M58 68 C82 56 116 54 142 66', 2) +
            wire('M58 72 C54 94 64 112 82 122', 2) +
            wire('M142 66 C138 90 120 112 98 124', 1.7) +
            wire('M58 68 C76 84 86 102 90 122', 1.7);
          /* His bundle, then right and left bundle branches in the septum */
          h += wire('M92 130 C95 140 98 146 101 152', 3.4) +
            wire('M101 152 C92 176 84 198 82 220', 2.4) +
            wire('M101 152 C112 178 122 204 132 232', 2.4);
          /* Purkinje network: fine branching, not straight spokes */
          var fans = [
            'M90 178 C72 172 56 176 42 188 M66 174 C60 184 58 192 60 202',
            'M84 202 C66 200 52 206 42 218 M84 202 C76 214 76 224 82 234',
            'M82 220 C96 228 108 236 122 242',
            'M114 182 C132 172 150 170 166 178 M140 174 C146 184 148 194 146 206',
            'M124 210 C142 204 156 206 168 214 M124 210 C132 222 134 232 132 242',
            'M108 166 C124 156 142 150 160 152'
          ], i;
          for (i = 0; i < fans.length; i++) h += wire(fans[i], 1.3);
          h += ell(58, 68, 8, 5.5, gold, halo, 1.6, 'transform="rotate(38 58 68)"') +
            ell(92, 127, 7, 5, gold, halo, 1.6, 'transform="rotate(-18 92 127)"');
        }
        s += grp('translate(142 40) scale(1.18)', h);
        if (!labeled) return s + '</svg>';
        s += arrow(238, 104, 268, 102, C.ink, 2);
        s += arrow(258, 200, 262, 218, C.ink, 2);
        var labs = [
          ['1  SA node', 74, 104, 204, 118],
          ['2  Atria', 74, 160, 182, 152],
          ['5  Bundle branches', 88, 276, 238, 262],
          ['3  AV node', 450, 178, 258, 188],
          ['4  His bundle', 450, 222, 266, 214],
          ['6  Purkinje fibers', 432, 306, 330, 292]
        ], i;
        for (i = 0; i < labs.length; i++) {
          var w = labs[i][0].length * 13 * 0.62 + 18;
          var edge = labs[i][1] < 260 ? labs[i][1] + w / 2 : labs[i][1] - w / 2;
          s += ln(edge, labs[i][2], labs[i][3], labs[i][4], 'rgba(185,214,210,.65)', 1.2, '4 4');
          s += pill(labs[i][1], labs[i][2], labs[i][0], C.bg, C.ink, 13);
        }
        return s + '</svg>';
      }
    },

    bloodflow: {
      title: 'Blood flow through the heart',
      alt: 'Schematic heart with the right atrium and ventricle on the viewer left and the left atrium and ventricle on the viewer right, showing the vena cava, pulmonary arteries and veins, aorta, and the tricuspid, pulmonary, mitral and aortic valves, with blue deoxygenated and red oxygenated blood.',
      blankAlt: 'Unlabeled schematic heart with neutral chambers and vessels.',
      caption: 'Simplified schematic. Deoxygenated blood: vena cava, right atrium (RA), tricuspid valve, right ventricle (RV), pulmonary valve, pulmonary arteries. Oxygenated blood returns by the pulmonary veins to the left atrium (LA), through the mitral valve to the left ventricle (LV), then out the aortic valve into the aorta.',
      svg: function (labeled) {
        var blue = labeled ? '#46698a' : '#425d6c';
        var red = labeled ? '#9c4a4c' : '#425d6c';
        var s = open();
        s += ell(260, 340, 112, 7, 'rgba(6,14,18,.4)', 'none', 0);
        var h = heartSurface(!labeled);
        /* pulmonary veins entering the left atrium from behind */
        h += vessel('M196 70 C182 74 170 80 160 88', labeled ? '#9a5a5c' : '#5f7d88', 9) +
             vessel('M198 104 C184 104 172 102 162 98', labeled ? '#9a5a5c' : '#5f7d88', 9);
        /* cutaway chambers: thin-walled atria and right ventricle,
           thick left ventricular wall left showing around its cavity */
        var rim = labeled ? 'rgba(46,20,24,.7)' : 'rgba(16,28,34,.6)';
        h += path('M60 70 C40 76 30 94 30 114 C30 128 38 136 52 138 L82 138 C88 116 84 88 74 72 Z',
              rim, 1.4, blue, '') +
          path('M112 66 C132 60 154 66 164 80 C170 94 166 108 156 114 L116 114 C106 100 104 80 112 66 Z',
              rim, 1.4, red, '') +
          path('M36 150 L84 148 C92 168 102 196 116 224 C84 222 52 200 40 174 C36 166 34 158 36 150 Z',
              rim, 1.4, blue, '') +
          path('M114 126 L158 122 C166 152 160 196 141 232 C126 200 117 162 114 126 Z',
              rim, 1.4, red, '');
        /* papillary muscles and chordae, then valve leaflets */
        var flap = labeled ? '#e6dcc8' : '#8fa3ab';
        h += path('M58 150 L64 184 M74 150 L70 186 M128 128 L132 168 M144 126 L140 170',
              'rgba(230,220,200,.55)', 1, 'none', '') +
          ell(66, 190, 6, 10, labeled ? K.muscle : '#546e7a', rim, .8) +
          ell(136, 176, 6, 11, labeled ? K.muscle : '#546e7a', rim, .8) +
          path('M42 142 C52 152 60 154 66 146 C72 154 80 152 86 142', flap, 2.6, 'none', '') +
          path('M118 120 C126 130 133 131 137 124 C142 131 149 129 154 120', flap, 2.6, 'none', '') +
          path('M78 102 C84 110 90 110 96 102', flap, 2.6, 'none', '') +
          path('M98 82 C104 90 110 90 116 82', flap, 2.6, 'none', '');
        h += '<g clip-path="url(#cqHeartClip)">' +
          soft(58, 104, 30, 36, 'cqCool', .55) + soft(72, 188, 36, 40, 'cqCool', .5) +
          soft(140, 92, 28, 26, 'cqShade', .5) + soft(140, 180, 26, 52, 'cqShade', .62) +
          soft(48, 88, 18, 10, 'cqGlare', .4, -28) + soft(128, 76, 18, 9, 'cqGlare', .36, -20) +
          grain(['M44 160 C58 188 82 210 110 222','M124 140 C130 176 136 208 142 232',
            'M150 136 C156 172 152 206 142 232'], 'rgba(30,16,20,.8)', 1.4, .4) + '</g>';
        s += grp('translate(146 44) scale(1.14)', h);
        if (!labeled) return s + '</svg>';
        /* flow arrows, in screen space */
        s += arrow(201, 58, 203, 104, C.sky, 3) +
          arrow(218, 176, 218, 224, C.ink, 3) +
          arrow(244, 190, 244, 128, C.sky, 3) +
          arrow(214, 82, 184, 78, C.sky, 2.6) +
          arrow(356, 132, 330, 142, C.coral, 2.6) +
          arrow(302, 168, 304, 216, C.ink, 3) +
          arrow(268, 180, 266, 104, C.coral, 3) +
          arrow(292, 62, 322, 66, C.coral, 2.6);
        var ch = [['RA', 210, 162], ['RV', 214, 252], ['LA', 304, 148], ['LV', 302, 244]], i;
        for (i = 0; i < ch.length; i++) {
          s += txt(ch[i][1], ch[i][2], ch[i][0], { size: 17, fill: C.ink, anchor: 'middle', weight: 800 });
        }
        var labs = [
          ['Vena cava', 76, 66, 192, 70, C.sky],
          ['Pulmonary arteries', 150, 22, 206, 66, C.sky],
          ['Aorta', 400, 30, 332, 58, C.coral],
          ['Pulmonary veins', 448, 104, 366, 126, C.coral],
          ['Pulmonary valve', 80, 132, 232, 156, C.ink],
          ['Aortic valve', 458, 162, 280, 138, C.ink],
          ['Tricuspid', 80, 214, 196, 208, C.ink],
          ['Mitral', 458, 220, 322, 188, C.ink]
        ];
        for (i = 0; i < labs.length; i++) {
          var w = labs[i][0].length * 13 * 0.62 + 18;
          var edge = labs[i][1] < 260 ? labs[i][1] + w / 2 : labs[i][1] - w / 2;
          s += ln(edge, labs[i][2], labs[i][3], labs[i][4], 'rgba(185,214,210,.65)', 1.2, '4 4');
          s += pill(labs[i][1], labs[i][2], labs[i][0], C.bg, labs[i][5], 13);
        }
        s += circ(30, 338, 7, '#46698a', C.sky, 1.6);
        s += txt(46, 343, 'Deoxygenated', { size: 13, fill: C.muted, anchor: 'start', weight: 700 });
        s += circ(386, 338, 7, '#9c4a4c', C.coral, 1.6);
        s += txt(402, 343, 'Oxygenated', { size: 13, fill: C.muted, anchor: 'start', weight: 700 });
        return s + '</svg>';
      }
    }
  };
})();

  /* Anterior arm lying palm up, drawn in screen space for the
     phlebotomy scenes: deltoid to wrist with the antecubital fossa,
     biceps tendon and forearm muscle bellies. (x1,y1) is the upper
     arm, the elbow crease sits near ex, the wrist runs off right. */
  function armHorizontal(ex, cy) {
    var s = '', line = 'rgba(70,42,28,.55)';
    s += ell(272, cy + 86, 240, 12, 'rgba(6,14,18,.35)', 'none', 0);
    /* examination surface */
    s += rect(0, cy + 74, 520, 16, 6, '#17404f', 'rgba(185,214,210,.18)', 1);
    /* rolled sleeve on the upper arm */
    s += path('M0 ' + (cy - 62) + ' L64 ' + (cy - 58) + ' C74 ' + (cy - 30) + ' 74 ' +
      (cy + 34) + ' 66 ' + (cy + 66) + ' L0 ' + (cy + 70) + ' Z', K.clothD, 1.2, 'url(#cqCloth)', '') +
      path('M58 ' + (cy - 58) + ' C68 ' + (cy - 28) + ' 68 ' + (cy + 34) + ' 60 ' + (cy + 66),
        'rgba(230,242,242,.22)', 5, 'none', '') +
      path('M14 ' + (cy - 40) + ' C28 ' + (cy - 10) + ' 28 ' + (cy + 24) + ' 16 ' + (cy + 52),
        'rgba(16,28,34,.4)', 2, 'none', '');
    /* upper arm, fossa, forearm taper to the wrist */
    s += path('M64 ' + (cy - 56) + ' C120 ' + (cy - 62) + ' 176 ' + (cy - 56) + ' ' + ex +
      ' ' + (cy - 46) + ' C' + (ex + 56) + ' ' + (cy - 42) + ' ' + (ex + 150) + ' ' +
      (cy - 30) + ' 520 ' + (cy - 20) + ' L520 ' + (cy + 30) + ' C450 ' + (cy + 38) +
      ' ' + (ex + 90) + ' ' + (cy + 56) + ' ' + ex + ' ' + (cy + 60) + ' C170 ' + (cy + 68) +
      ' 110 ' + (cy + 68) + ' 66 ' + (cy + 64) + ' C58 ' + (cy + 24) + ' 58 ' + (cy - 20) +
      ' 64 ' + (cy - 56) + ' Z', line, 1.2, 'url(#cqArm)', '');
    /* biceps belly, tendon into the fossa, brachioradialis, crease */
    s += path('M92 ' + (cy - 34) + ' C140 ' + (cy - 44) + ' 190 ' + (cy - 38) + ' ' +
      (ex - 16) + ' ' + (cy - 18), 'rgba(70,42,28,.20)', 7, 'none', '') +
      path('M96 ' + (cy + 40) + ' C150 ' + (cy + 50) + ' 200 ' + (cy + 46) + ' ' + (ex - 8) +
      ' ' + (cy + 30), 'rgba(70,42,28,.16)', 8, 'none', '') +
      path('M' + (ex - 30) + ' ' + (cy - 6) + ' C' + (ex - 6) + ' ' + (cy + 2) + ' ' +
      (ex + 18) + ' ' + (cy + 6) + ' ' + (ex + 44) + ' ' + (cy + 8),
        'rgba(222,211,191,.5)', 6, 'none', '') +
      path('M' + (ex + 26) + ' ' + (cy - 34) + ' C' + (ex + 90) + ' ' + (cy - 26) + ' ' +
      (ex + 160) + ' ' + (cy - 18) + ' 520 ' + (cy - 12), 'rgba(70,42,28,.18)', 6, 'none', '') +
      path('M' + (ex - 4) + ' ' + (cy - 44) + ' C' + (ex - 14) + ' ' + (cy - 12) + ' ' +
      (ex - 12) + ' ' + (cy + 26) + ' ' + ex + ' ' + (cy + 58),
        'rgba(70,42,28,.38)', 1.6, 'none', '') +
      path('M' + (ex + 8) + ' ' + (cy - 40) + ' C' + (ex + 2) + ' ' + (cy - 8) + ' ' +
      (ex + 4) + ' ' + (cy + 24) + ' ' + (ex + 10) + ' ' + (cy + 54),
        'rgba(70,42,28,.18)', 1.2, 'none', '');
    /* volume: lit crowns of biceps and forearm, the fossa hollow,
       shadow where the arm meets the surface, fine skin creases */
    s += soft(150, cy - 30, 86, 22, 'cqHi', .5, -3) +
      soft(ex + 130, cy - 16, 96, 17, 'cqHi', .42, -2) +
      soft(ex + 6, cy + 6, 34, 40, 'cqShade', .5) +
      soft(160, cy + 56, 130, 15, 'cqShade', .62) +
      soft(ex + 170, cy + 30, 120, 12, 'cqShade', .55) +
      soft(96, cy + 6, 26, 48, 'cqShade', .45) +
      grain(['M' + (ex - 18) + ' ' + (cy - 38) + ' C' + (ex - 24) + ' ' + (cy - 6) + ' ' + (ex - 22) + ' ' + (cy + 26) + ' ' + (ex - 14) + ' ' + (cy + 54),
        'M120 ' + (cy - 46) + ' C170 ' + (cy - 52) + ' 214 ' + (cy - 46) + ' ' + (ex - 20) + ' ' + (cy - 30),
        'M' + (ex + 60) + ' ' + (cy + 34) + ' C' + (ex + 150) + ' ' + (cy + 28) + ' 460 ' + (cy + 26) + ' 520 ' + (cy + 24)],
        'rgba(70,42,28,.8)', 1.2, .35);
    return s;
  }
  /* Superficial veins of the fossa for the horizontal arm: cephalic
     laterally (upper edge here), basilic medially, median cubital
     crossing between them, median antebrachial down the forearm. */
  function fossaVeins(ex, cy, hi) {
    var v = hi ? K.vein : '#5d7480', s = '';
    s += vessel('M78 ' + (cy - 40) + ' C150 ' + (cy - 46) + ' ' + (ex - 30) + ' ' + (cy - 38) +
      ' ' + (ex + 30) + ' ' + (cy - 26) + ' C' + (ex + 120) + ' ' + (cy - 18) + ' 470 ' +
      (cy - 14) + ' 520 ' + (cy - 12), v, 5.5, .92);
    s += vessel('M80 ' + (cy + 48) + ' C150 ' + (cy + 54) + ' ' + (ex - 20) + ' ' + (cy + 46) +
      ' ' + (ex + 40) + ' ' + (cy + 36) + ' C' + (ex + 130) + ' ' + (cy + 30) + ' 470 ' +
      (cy + 30) + ' 520 ' + (cy + 32), v, 5.5, .92);
    s += vessel('M' + (ex + 18) + ' ' + (cy - 28) + ' C' + (ex + 2) + ' ' + (cy - 6) + ' ' +
      (ex - 8) + ' ' + (cy + 18) + ' ' + (ex - 14) + ' ' + (cy + 44), hi ? '#3d6179' : v, 7, .96);
    s += vessel('M' + (ex + 6) + ' ' + (cy + 8) + ' C' + (ex + 80) + ' ' + (cy + 4) + ' 440 ' +
      (cy + 8) + ' 520 ' + (cy + 10), v, 4, .8);
    return s;
  }
  /* Gloved hand seen from the side, thumb anchoring skin. */
  function gloveThumb(x, y) {
    var s = path('M' + x + ' 360 C' + (x - 4) + ' ' + (y + 70) + ' ' + (x + 2) + ' ' +
      (y + 34) + ' ' + (x + 16) + ' ' + (y + 8) + ' C' + (x + 26) + ' ' + (y - 8) + ' ' +
      (x + 48) + ' ' + (y - 8) + ' ' + (x + 56) + ' ' + (y + 6) + ' C' + (x + 62) + ' ' +
      (y + 20) + ' ' + (x + 54) + ' ' + (y + 38) + ' ' + (x + 50) + ' ' + (y + 62) +
      ' C' + (x + 48) + ' ' + (y + 92) + ' ' + (x + 52) + ' 330 ' + (x + 56) + ' 360 Z',
      K.gloveD, 1.2, 'url(#cqGlove)', '');
    s += path('M' + (x + 18) + ' ' + (y + 6) + ' C' + (x + 30) + ' ' + (y - 2) + ' ' +
      (x + 46) + ' ' + (y - 1) + ' ' + (x + 54) + ' ' + (y + 8),
      'rgba(230,245,245,.45)', 3, 'none', '') +
      path('M' + (x + 12) + ' ' + (y + 44) + ' C' + (x + 26) + ' ' + (y + 38) + ' ' +
      (x + 40) + ' ' + (y + 40) + ' ' + (x + 50) + ' ' + (y + 48),
      'rgba(30,54,60,.35)', 1.4, 'none', '') +
      path('M' + (x + 8) + ' ' + (y + 78) + ' C' + (x + 24) + ' ' + (y + 72) + ' ' +
      (x + 40) + ' ' + (y + 74) + ' ' + (x + 50) + ' ' + (y + 82),
      'rgba(30,54,60,.28)', 1.4, 'none', '');
    /* curled fingers and glove cuff so it reads as a hand, not a post */
    var i;
    for (i = 0; i < 3; i++) {
      s += path('M' + (x + 44 + i * 4) + ' ' + (y + 58 + i * 22) + ' C' + (x + 74) + ' ' +
        (y + 52 + i * 22) + ' ' + (x + 82) + ' ' + (y + 68 + i * 22) + ' ' + (x + 70) + ' ' +
        (y + 80 + i * 22) + ' C' + (x + 60) + ' ' + (y + 88 + i * 22) + ' ' + (x + 48) + ' ' +
        (y + 84 + i * 22) + ' ' + (x + 44) + ' ' + (y + 76 + i * 22) + ' Z',
        K.gloveD, 1.1, i % 2 ? '#557f87' : K.glove, '');
    }
    s += rect(x - 2, 338, 64, 10, 4, K.gloveD, 'none', 0);
    return s;
  }

var CPT_DIAGRAMS = {
  order: {
    title: 'Venous order of draw',
    alt: 'CLSI venous order of draw from left to right: blood cultures, light blue sodium citrate, serum red or gold, green heparin, lavender ethylenediaminetetraacetic acid (EDTA), then gray fluoride and oxalate.',
    blankAlt: 'Unlabeled tube rack with identical neutral tubes.',
    caption: 'CLSI venous order: blood cultures, light blue sodium citrate, serum red or gold, green heparin, lavender ethylenediaminetetraacetic acid (EDTA), then gray fluoride/oxalate.',
    svg: function (labeled) {
      var s = '<svg viewBox="0 0 520 360" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">';
      var i, cx;
      s += rect(0, 0, 520, 360, 18, C.panel, 'none', 0);
      s += circ(482, 28, 74, C.panel2, 'none', 0) + circ(24, 338, 58, C.panel2, 'none', 0);
      if (!labeled) {
        for (i = 0; i < 6; i++) {
          cx = 58 + i * 81;
          s += tube(cx - 19, 82, 38, 156, '#8a97a3', '#5f7d88', 0.58);
        }
        s += rect(24, 218, 472, 18, 8, C.dark, C.line, 2);
        s += rect(38, 236, 14, 48, 5, C.line, 'none', 0) + rect(468, 236, 14, 48, 5, C.line, 'none', 0);
        s += rect(24, 280, 472, 12, 6, C.dark, C.line, 1);
        return s + '</svg>';
      }
      var centers = [54, 132, 210, 288, 366, 450];
      var caps = [null, '#5cc8ff', '#d9a441', '#2e9e6b', '#9b7ed9', '#8a97a3'];
      s += arrow(62, 30, 442, 30, C.teal, 3);
      /* Culture bottles: generic slate caps, no brand colour claim. */
      s += cultureBottle(16, 76, 34, 146, '#6e2b30', '#526b78', '#4d646e') +
        cultureBottle(54, 76, 34, 146, '#6e2b30', '#526b78', '#4d646e');
      for (i = 1; i < 6; i++) {
        s += tube(centers[i] - 19, 82, 38, 156, caps[i], '#6e2b30', 0.58);
      }
      /* Red alternative shown as a slim band beside the gold serum cap. */
      s += rect(226, 82, 7, 30, 3, '#c94b45', 'none', 0);
      s += rect(18, 218, 484, 18, 8, C.dark, C.line, 2);
      s += rect(32, 236, 14, 34, 5, C.line, 'none', 0) + rect(474, 236, 14, 34, 5, C.line, 'none', 0);
      var lines = [
        ['Blood', 'cultures', ''],
        ['Light blue', 'sodium', 'citrate'],
        ['Serum', 'red / gold', ''],
        ['Green', 'heparin', ''],
        ['Lavender', 'EDTA', ''],
        ['Gray', 'fluoride +', 'oxalate']
      ];
      for (i = 0; i < 6; i++) {
        s += circ(centers[i], 58, 15, i === 0 ? C.coral : C.teal, C.bg, 3);
        s += txt(centers[i], 64, String(i + 1), { size: 15, fill: C.bg, weight: 800 });
        s += txt(centers[i], 292, lines[i][0], { size: 13, weight: 800 });
        s += txt(centers[i], 311, lines[i][1], { size: 13, fill: C.muted, weight: 600 });
        if (lines[i][2]) { s += txt(centers[i], 330, lines[i][2], { size: 13, fill: C.muted, weight: 600 }); }
      }
      return s + '</svg>';
    }
  },

  additives: {
    title: 'Tube additives and main uses',
    alt: 'Tube closeups: sodium citrate for coagulation filled to the line at a 9 to 1 ratio, serum with clot activator or gel, heparin for plasma chemistry, ethylenediaminetetraacetic acid (EDTA) for a complete blood count (CBC), and fluoride to inhibit glycolysis for glucose.',
    blankAlt: 'Five unlabeled neutral tubes in plain panels.',
    caption: 'Citrate needs a full 9:1 fill for coagulation. EDTA (ethylenediaminetetraacetic acid) supports the CBC (complete blood count); fluoride inhibits glycolysis for glucose.',
    svg: function (labeled) {
      var s = '<svg viewBox="0 0 520 360" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">';
      var i, x, cx;
      var caps = ['#5cc8ff', '#d9a441', '#2e9e6b', '#9b7ed9', '#8a97a3'];
      s += rect(0, 0, 520, 360, 18, C.panel, 'none', 0);
      for (i = 0; i < 5; i++) {
        x = 10 + i * 102; cx = x + 46;
        s += rect(x, 18, 92, 324, 16, C.panel2, C.line, 1);
        s += circ(cx, 92, 36, C.panel, 'none', 0);
        s += tube(cx - 18, 38, 36, 138, labeled ? caps[i] : '#8a97a3', labeled ? '#6e2b30' : '#5f7d88', i === 0 && labeled ? 0.78 : 0.6);
      }
      if (!labeled) { return s + '</svg>'; }
      /* Citrate fill line. */
      s += ln(30, 82, 82, 82, C.amber, 3, '');
      s += arrow(88, 82, 76, 82, C.amber, 2);
      /* Gel layer in the serum tube. */
      s += rect(143, 126, 30, 10, 5, '#e8d7a8', 'none', 0);
      var rows = [
        ['Citrate', 'Coagulation', 'Fill to line', '9:1'],
        ['Serum', 'Clot', 'activator', '+ gel'],
        ['Heparin', 'Plasma', 'chemistry', ''],
        ['EDTA', 'CBC', 'Whole blood', ''],
        ['Fluoride', 'Inhibits', 'glycolysis', 'Glucose']
      ];
      var accents = [C.sky, C.amber, C.mint, '#b9a2ec', C.muted];
      for (i = 0; i < 5; i++) {
        cx = 56 + i * 102;
        s += rect(cx - 18, 190, 36, 4, 2, accents[i], 'none', 0);
        s += txt(cx, 222, rows[i][0], { size: 15, weight: 800 });
        s += txt(cx, 249, rows[i][1], { size: 13, fill: C.muted, weight: 600 });
        s += txt(cx, 272, rows[i][2], { size: 13, fill: C.muted, weight: 600 });
        if (rows[i][3]) { s += txt(cx, 302, rows[i][3], { size: 14, fill: accents[i], weight: 800 }); }
      }
      return s + '</svg>';
    }
  },

  venipuncture: {
    title: 'Venipuncture angle and anchor',
    alt: 'Antecubital arm with skin anchored below the site and a needle, bevel up, entering the vein at 15 to 30 degrees.',
    blankAlt: 'Unlabeled arm showing a vein in the antecubital area.',
    caption: 'Anchor the skin, keep the bevel up, and enter at 15–30 degrees in line with the vein.',
    svg: function (labeled) {
      var s = '<svg viewBox="0 0 520 360" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">';
      s += rect(0, 0, 520, 360, 18, C.panel, 'none', 0);
      /* Arm palm up on a surface, elbow crease at x248. */
      s += armHorizontal(248, 168) + fossaVeins(248, 168, labeled);
      if (!labeled) { return s + '</svg>'; }
      /* antiseptic sheen over the fossa */
      s += ell(252, 176, 58, 40, 'rgba(220,238,238,.13)', 'rgba(220,238,238,.25)', 1);
      /* gloved thumb anchoring the skin below (distal to) the site */
      s += gloveThumb(276, 210);
      s += arrow(382, 238, 382, 276, C.mint, 2.6);
      /* needle in line with the vein, hub, holder barrel and tube */
      s += ln(258, 178, 392, 138, 'rgba(20,30,36,.6)', 4.6, '') +
        ln(258, 178, 392, 138, 'url(#cqMetal)', 2.8, '') +
        poly('258,178 274,170 272,180', '#e6edec', K.steelD);
      s += path('M388 126 L414 118 L421 140 L395 148 Z', '#2c5a66', 1.2, '#3d7280', '') +
        path('M412 108 L492 84 L506 122 L426 148 C416 136 412 122 412 108 Z',
          'rgba(185,214,210,.85)', 1.4, 'rgba(185,214,210,.30)', '') +
        path('M438 104 L488 89 L498 117 L448 133 Z', 'rgba(120,140,145,.7)', 1, K.blood, '') +
        path('M430 102 L442 98 L452 128 L440 132 Z', 'rgba(20,26,30,.4)', 1, '#7a6a9c', '') +
        path('M412 108 C406 118 406 136 414 148 L426 148 C418 136 416 120 420 106 Z',
          'rgba(185,214,210,.6)', 1, 'rgba(185,214,210,.45)', '');
      s += circ(258, 178, 4.5, C.coral, C.paper, 1.6);
      s += txt(122, 48, 'Antecubital area', { size: 15, weight: 800 });
      s += txt(122, 70, 'needle in line with the vein', { size: 12.5, fill: C.muted, weight: 600 });
      s += arrow(168, 82, 226, 158, C.sky, 1.8);
      s += label(122, 322, 'Skin anchored below', { fill: C.mint, ink: C.bg, size: 13 });
      s += arrow(206, 312, 296, 262, C.mint, 1.8);
      /* True angle belongs in cross-section, not faked on the top view:
         skin layers, vein lumen, bevel up at about 20 degrees. */
      s += rect(356, 248, 156, 102, 12, C.panel2, C.line, 1.2);
      s += path('M348 302 L500 302 L500 342 L348 342 Z', 'none', 0, '#c8a06a', '') +
        path('M348 292 L500 292 L500 304 L348 304 Z', 'none', 0, '#b07d5b', '') +
        path('M348 287 L500 287 L500 293 L348 293 Z', 'none', 0, '#7d5138', '');
      var i;
      for (i = 0; i < 7; i++) s += ell(366 + i * 21, 322 + (i % 2) * 10, 9, 6, 'rgba(230,204,150,.55)', 'none', 0);
      s += ell(398, 318, 26, 13, K.vein, '#2e4c5e', 2) +
        ell(398, 318, 19, 8.5, '#31465e', 'none', 0);
      s += ln(392, 314, 492, 278, 'rgba(20,30,36,.65)', 5, '') +
        ln(392, 314, 492, 278, 'url(#cqMetal)', 3, '') +
        poly('392,314 406,306 405,316', '#eef4f3', K.steelD);
      s += ln(408, 287, 478, 287, C.amber, 1.6, '4 4') +
        path('M458 287 A50 50 0 0 0 455 270', C.amber, 2.2, 'none', '');
      s += label(392, 264, '15–30°', { fill: C.amber, ink: C.bg, size: 13 });
      s += txt(470, 264, 'bevel up', { size: 12.5, fill: C.teal, weight: 800 });
      return s + '</svg>';
    }
  },

  veins: {
    title: 'Antecubital veins and tourniquet',
    alt: 'Arm with a tourniquet 3 to 4 inches above the site for under 1 minute. The median cubital vein is preferred; cephalic is shown, and basilic is flagged for caution near an artery and nerve.',
    blankAlt: 'Unlabeled arm with muted, unhighlighted veins.',
    caption: 'Median cubital is preferred. Place the tourniquet 3–4 inches above the site and keep it on for under 1 minute; use caution near the basilic vein.',
    svg: function (labeled) {
      var s = '<svg viewBox="0 0 520 360" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">';
      s += rect(0, 0, 520, 360, 18, C.panel, 'none', 0);
      /* Same palm-up arm, elbow crease at x268; cephalic is lateral
         (upper edge), basilic medial (lower edge, by the body). */
      s += armHorizontal(268, 182) + fossaVeins(268, 182, labeled);
      if (!labeled) { return s + '</svg>'; }
      /* brachial artery and median nerve, medial to the biceps tendon */
      s += vessel('M86 214 C150 220 220 214 268 206 C330 200 420 204 520 208', K.artery, 5, .95) +
        vessel('M86 228 C152 234 222 228 270 220 C332 215 420 218 520 222', K.nerve, 3.6, .95);
      /* flat tourniquet with a half bow, on the upper arm */
      s += path('M132 116 C146 112 162 112 176 116 C182 152 182 208 176 248 ' +
        'C162 252 146 252 132 248 C126 206 126 154 132 116 Z', '#8c3f3a', 1.2, '#b35a4e', '') +
        path('M144 114 C140 156 140 208 144 250 M164 114 C168 156 168 208 164 250',
          'rgba(70,26,24,.35)', 2, 'none', '') +
path('M168 122 C186 100 206 90 228 92 L232 106 C210 108 192 118 180 134 Z', '#8c3f3a', 1.2, '#c06a5a', '') +
        path('M178 136 C196 142 208 156 212 176 L198 182 C192 162 184 148 172 142 Z', '#8c3f3a', 1.2, '#b35a4e', '') +
        ell(172, 132, 10, 7, '#a34f44', '#8c3f3a', 1.2);
      s += soft(146, 182, 10, 66, 'cqHi', .45) + soft(172, 182, 9, 66, 'cqShade', .6) +
        soft(154, 252, 30, 8, 'cqShade', .6) +
        grain(['M138 140 C146 146 162 146 172 140','M136 226 C146 232 164 232 174 226'],
          'rgba(70,26,24,.8)', 1.4, .5);
      s += circ(262, 190, 6, C.coral, C.paper, 2);
      /* measured gap from tourniquet edge to the site */
      s += ln(184, 92, 260, 92, C.amber, 1.8, '5 5') +
        ln(184, 84, 184, 100, C.amber, 1.8, '') + ln(260, 84, 260, 100, C.amber, 1.8, '');
      s += txt(110, 42, 'Tourniquet', { size: 15, weight: 800 });
      s += txt(110, 64, '3–4 in above the site', { size: 12.5, fill: C.amber, weight: 700 });
      s += txt(110, 84, 'under 1 minute', { size: 12.5, fill: C.muted, weight: 600 });
      s += arrow(150, 92, 152, 112, C.coral, 1.8);
      s += label(392, 84, 'Cephalic', { fill: C.sky, ink: C.bg, size: 13 });
      s += txt(392, 110, 'lateral', { size: 12, fill: C.muted, weight: 700 });
      s += arrow(392, 118, 386, 156, C.sky, 1.8);
      s += label(128, 316, 'Median cubital', { fill: C.mint, ink: C.bg, size: 13 });
      s += txt(128, 342, 'preferred, well anchored', { size: 12.5, fill: C.mint, weight: 700 });
      s += arrow(196, 302, 254, 208, C.mint, 1.8);
      s += label(420, 292, 'Basilic', { fill: C.amber, ink: C.bg, size: 13 });
      s += txt(420, 318, 'caution: brachial artery', { size: 12.5, fill: C.muted, weight: 600 });
      s += txt(420, 338, 'and median nerve nearby', { size: 12.5, fill: C.muted, weight: 600 });
      s += arrow(420, 276, 404, 224, C.amber, 1.8);
      return s + '</svg>';
    }
  },

  capillary: {
    title: 'Capillary collection sites',
    alt: 'Hand highlighting the pad of the middle or ring finger, slightly off center, with the first drop wiped away. An infant heel inset highlights the medial and lateral plantar surfaces.',
    blankAlt: 'Unlabeled hand and infant heel shapes with no sites highlighted.',
    caption: 'Use the middle or ring finger pad, slightly off center, and wipe away the first drop. For an infant heel, use the medial or lateral plantar surface.',
    svg: function (labeled) {
      var s = '<svg viewBox="0 0 520 360" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">';
      s += rect(0, 0, 520, 360, 18, C.panel, 'none', 0);
      var line = 'rgba(70,42,28,.55)', i;
      /* Left hand, palm up: little finger outboard, middle longest,
         tapered fingers with joint creases, thenar mound to the thumb. */
      var fingers = [[76, 104, 15], [114, 58, 17], [152, 42, 17.5], [188, 66, 17]];
      for (i = 0; i < 4; i++) {
        var fx = fingers[i][0], tip = fingers[i][1], hw = fingers[i][2];
        s += path('M' + (fx - hw) + ' 206 C' + (fx - hw - 1) + ' ' + (tip + 60) + ' ' +
          (fx - hw + 2) + ' ' + (tip + 22) + ' ' + (fx - hw + 6) + ' ' + (tip + 8) +
          ' C' + (fx - 6) + ' ' + (tip - 3) + ' ' + (fx + 6) + ' ' + (tip - 3) + ' ' +
          (fx + hw - 6) + ' ' + (tip + 8) + ' C' + (fx + hw - 2) + ' ' + (tip + 24) + ' ' +
          (fx + hw + 1) + ' ' + (tip + 62) + ' ' + (fx + hw) + ' 206 Z',
          line, 1.1, 'url(#cqSkin)', '');
        var seg = (206 - tip) / 3, j;
        for (j = 1; j < 3; j++) {
          s += path('M' + (fx - hw + 4) + ' ' + (tip + seg * j) + ' C' + (fx - 6) + ' ' +
            (tip + seg * j + 5) + ' ' + (fx + 6) + ' ' + (tip + seg * j + 5) + ' ' +
            (fx + hw - 4) + ' ' + (tip + seg * j), 'rgba(70,42,28,.32)', 1.3, 'none', '');
        }
        s += ell(fx, tip + 20, hw * .62, 15, 'rgba(232,196,168,.28)', 'none', 0);
      }
      /* palm and wrist */
      s += path('M78 360 C80 322 66 268 62 228 C60 204 68 190 90 187 C126 182 172 182 198 187 ' +
        'C216 190 223 204 222 226 C220 272 210 320 206 360 Z', line, 1.2, 'url(#cqSkin)', '');
      /* thumb, angled out of the thenar mound */
      s += path('M208 252 C232 226 258 208 278 210 C292 212 296 228 288 244 ' +
        'C276 268 250 292 224 304 C216 286 211 268 208 252 Z', line, 1.1, 'url(#cqSkin)', '') +
        path('M252 226 C262 238 264 252 258 266', 'rgba(70,42,28,.3)', 1.3, 'none', '') +
        ell(196, 272, 26, 42, 'rgba(232,196,168,.20)', 'none', 0, 'transform="rotate(-18 196 272)"') +
        ell(86, 272, 18, 38, 'rgba(70,42,28,.12)', 'none', 0);
      /* palm creases */
      s += path('M74 226 C112 212 160 210 204 220 M78 254 C116 242 158 242 198 250 ' +
        'M206 224 C192 254 186 288 190 322', 'rgba(70,42,28,.30)', 1.4, 'none', '');
      /* Infant sole in its panel: toes, arch, rounded heel. */
      s += rect(330, 38, 172, 284, 16, C.panel2, C.line, 1.2);
      s += path('M378 300 C362 284 358 248 364 210 C368 182 364 150 372 124 ' +
        'C380 100 402 90 426 94 C452 98 466 118 464 148 C462 182 468 214 466 248 ' +
        'C464 278 454 300 436 308 C416 316 392 312 378 300 Z', line, 1.2, 'url(#cqSkin)', '');
      var toes = [[380, 96, 8, 12], [398, 84, 9, 14], [418, 80, 9.5, 15], [438, 82, 10, 15], [459, 92, 12, 17]];
      for (i = 0; i < 5; i++) {
        s += ell(toes[i][0], toes[i][1], toes[i][2], toes[i][3], 'url(#cqSkin)', line, .9) +
          ell(toes[i][0], toes[i][1] - 4, toes[i][2] * .55, 5, 'rgba(232,196,168,.35)', 'none', 0);
      }
      s += ell(416, 196, 30, 52, 'rgba(70,42,28,.10)', 'none', 0) +
        ell(416, 282, 34, 24, 'rgba(232,196,168,.18)', 'none', 0) +
        path('M380 132 C404 122 438 122 458 134', 'rgba(70,42,28,.25)', 1.3, 'none', '');
      /* palm and sole volume: thenar and hypothenar crowns, hollow of
         the palm, heel pad and arch in shade, skin creases */
      s += soft(190, 268, 30, 52, 'cqHi', .5, -16) + soft(88, 266, 20, 46, 'cqHi', .36) +
        soft(140, 268, 30, 44, 'cqShade', .48) + soft(140, 344, 52, 22, 'cqShade', .5) +
        soft(262, 238, 22, 34, 'cqHi', .4, 38) +
        soft(416, 282, 40, 26, 'cqHi', .5) + soft(398, 198, 20, 56, 'cqShade', .55, 6) +
        soft(420, 132, 38, 22, 'cqHi', .42) +
        grain(['M84 238 C116 228 156 228 192 236','M96 300 C124 292 158 292 186 300',
          'M382 268 C402 260 432 260 452 268','M386 156 C408 148 436 148 454 156'],
          'rgba(70,42,28,.8)', 1.1, .32);
      if (!labeled) { return s + '</svg>'; }
      /* off-centre pads on the ring and middle fingers */
      [[124, 84], [162, 68]].forEach(function (p) {
        s += circ(p[0], p[1], 13, 'rgba(255,138,112,.18)', C.coral, 2.2) +
          circ(p[0], p[1], 4.5, '#8e3538', C.paper, 1.4);
      });
      /* woven gauze for the first drop */
      s += rect(252, 128, 56, 46, 5, '#ece7da', 'rgba(140,134,118,.8)', 1);
      for (i = 1; i < 6; i++) {
        s += ln(252 + i * 9, 130, 252 + i * 9, 172, 'rgba(170,162,144,.55)', 1) +
          ln(254, 128 + i * 7.5, 306, 128 + i * 7.5, 'rgba(170,162,144,.55)', 1);
      }
      s += circ(280, 151, 6.5, '#8e3538', 'none', 0);
      s += txt(140, 24, 'Middle or ring finger', { size: 14, weight: 800 });
      s += label(140, 338, 'Slightly off center', { fill: C.coral, ink: C.bg, size: 13 });
      s += txt(280, 196, 'Wipe first', { size: 12.5, fill: C.muted, weight: 700 });
      s += txt(280, 214, 'drop away', { size: 12.5, fill: C.muted, weight: 700 });
      /* medial and lateral plantar heel, clear of the posterior curve */
      s += path('M368 252 C364 278 372 300 390 308 C398 290 398 264 390 248 C380 242 371 244 368 252 Z',
          C.mint, 1.6, 'rgba(79,227,177,.55)', '') +
        path('M462 252 C466 278 458 300 440 308 C432 290 432 264 440 248 C450 242 459 244 462 252 Z',
          C.mint, 1.6, 'rgba(79,227,177,.55)', '') +
        path('M404 312 C410 300 422 300 428 312', 'rgba(255,107,94,.8)', 2.2, 'none', '');
      s += txt(416, 24, 'Infant heel', { size: 14, weight: 800 });
      s += txt(416, 342, 'Medial / lateral plantar', { size: 12.5, fill: C.mint, weight: 700 });
      return s + '</svg>';
    }
  },

  labeling: {
    title: 'Identify and label at the patient side',
    alt: 'A fake example order and wristband matched on two identifiers, full name and date of birth, with the tube labeled at the patient side after collection with date, time, and collector.',
    blankAlt: 'Unlabeled order, wristband, and tube shapes with blank lines.',
    caption: 'Match two identifiers, full name and date of birth, wristband to order. Label at the patient side after collection with date, time, and collector.',
    svg: function (labeled) {
      var s = '<svg viewBox="0 0 520 360" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">';
      var i;
      s += rect(0, 0, 520, 360, 18, C.panel, 'none', 0);
      s += circ(486, 330, 76, C.panel2, 'none', 0);
      s += soft(120, 316, 96, 12, 'cqCool', .8) + soft(362, 148, 130, 10, 'cqCool', .6);
      /* Order sheet. */
      s += rect(28, 52, 176, 258, 12, C.paper, C.muted, 2);
      s += rect(28, 52, 176, 38, 12, labeled ? C.teal : '#8a97a3', 'none', 0);
      s += rect(28, 78, 176, 12, 0, labeled ? C.teal : '#8a97a3', 'none', 0);
      for (i = 0; i < 4; i++) { s += ln(50, 196 + i * 26, 182, 196 + i * 26, '#c9bda9', 4, ''); }
      /* Wristband. */
      s += path('M232,72 C300,50 402,50 492,72 L492,142 C402,124 300,124 232,142 Z', C.muted, 2, C.paper, '');
      s += circ(248, 106, 7, C.panel, C.muted, 2) + circ(476, 106, 7, C.panel, C.muted, 2);
      /* Tube with a wrap label. */
      s += tube(356, 168, 62, 168, labeled ? '#9b7ed9' : '#8a97a3', labeled ? '#8e3538' : '#5f7d88', 0.62);
      s += rect(348, 224, 78, 82, 7, C.paper, C.muted, 1) +
        rect(348, 224, 78, 82, 7, 'url(#cqCyl)', 'none', 0) +
        soft(70, 120, 34, 90, 'cqGlare', .35) + soft(196, 180, 16, 120, 'cqCool', .45) +
        soft(300, 92, 70, 22, 'cqGlare', .4, -6) + soft(460, 116, 40, 24, 'cqCool', .4);
      if (!labeled) {
        s += ln(50, 122, 182, 122, '#c9bda9', 5, '') + ln(50, 152, 150, 152, '#c9bda9', 5, '');
        s += ln(282, 94, 442, 94, '#c9bda9', 5, '') + ln(304, 116, 420, 116, '#c9bda9', 5, '');
        for (i = 0; i < 3; i++) { s += ln(360, 244 + i * 20, 414, 244 + i * 20, '#c9bda9', 4, ''); }
        return s + '</svg>';
      }
      s += txt(116, 77, 'ORDER', { size: 15, fill: C.bg, weight: 800 });
      s += txt(116, 126, 'EXAMPLE', { size: 15, fill: C.dark, weight: 800 });
      s += txt(116, 147, 'PATIENT', { size: 15, fill: C.dark, weight: 800 });
      s += txt(116, 174, 'Date of birth', { size: 13, fill: '#526b78', weight: 700 });
      s += txt(362, 94, 'EXAMPLE PATIENT', { size: 14, fill: C.dark, weight: 800 });
      s += txt(362, 118, 'Date of birth', { size: 13, fill: '#526b78', weight: 700 });
      /* Match checks between order and wristband. */
      s += circ(218, 104, 17, C.mint, C.bg, 3);
      s += path('M209,104 L216,112 L229,95', C.bg, 4, 'none', '');
      s += txt(362, 34, 'Wristband = order', { size: 14, fill: C.mint, weight: 800 });
      s += label(116, 338, 'Two identifiers', { fill: C.mint, ink: C.bg, size: 13 });
      s += txt(387, 246, 'EXAMPLE', { size: 13, fill: C.dark, weight: 800 });
      s += txt(387, 267, 'DOB', { size: 13, fill: '#526b78', weight: 700 });
      s += txt(387, 288, 'Date + time', { size: 13, fill: '#526b78', weight: 700 });
      s += txt(292, 196, 'After', { size: 13, fill: C.amber, weight: 800 });
      s += txt(292, 216, 'collection', { size: 13, fill: C.amber, weight: 800 });
      s += arrow(322, 228, 348, 244, C.amber, 2);
      s += txt(292, 286, 'Collector', { size: 13, fill: C.muted, weight: 700 });
      s += txt(292, 306, 'on label', { size: 13, fill: C.muted, weight: 700 });
      s += txt(410, 352, 'At the patient side', { size: 13, fill: C.teal, weight: 800 });
      return s + '</svg>';
    }
  },

  centrifuge: {
    title: 'Centrifuge balance and specimen appearance',
    alt: 'Centrifuge rotor with capped tubes balanced in opposite positions and a note that serum clots first, beside normal serum, pink-red hemolyzed, and milky lipemic specimen tubes.',
    blankAlt: 'Unlabeled centrifuge and neutral specimen tubes with nothing highlighted.',
    caption: 'Caps on, tubes balanced opposite each other, and serum clotted first. Hemolyzed serum looks pink to red; lipemic serum looks milky.',
    svg: function (labeled) {
      var s = '<svg viewBox="0 0 520 360" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">';
      var i, a, x, y;
      s += rect(0, 0, 520, 360, 18, C.panel, 'none', 0);
      /* Benchtop centrifuge from above: housing, lid rim and gasket,
         steel bowl, swing buckets, central hub with a tie-down knob. */
      s += rect(18, 34, 292, 292, 34, '#1b4656', C.line, 1.4) +
        rect(18, 34, 292, 292, 34, 'none', 'rgba(230,242,242,.12)', 5) +
        circ(164, 180, 132, '#12303d', 'rgba(185,214,210,.35)', 2) +
        circ(164, 180, 124, 'none', 'rgba(10,18,22,.7)', 6) +
        circ(164, 180, 116, '#39525c', '#223842', 1.5) +
        circ(164, 180, 104, 'none', 'rgba(230,242,242,.10)', 10) +
        circ(164, 180, 88, 'none', 'rgba(10,18,22,.25)', 2);
      var slots = [];
      for (i = 0; i < 8; i++) {
        a = i * Math.PI / 4 + Math.PI / 8;
        slots.push([164 + Math.cos(a) * 80, 180 + Math.sin(a) * 80, a]);
      }
      if (labeled) {
        s += ln(slots[0][0], slots[0][1], slots[4][0], slots[4][1], 'rgba(47,212,196,.75)', 1.8, '6 6');
        s += ln(slots[2][0], slots[2][1], slots[6][0], slots[6][1], 'rgba(255,138,112,.75)', 1.8, '6 6');
      }
      for (i = 0; i < 8; i++) {
        x = slots[i][0]; y = slots[i][1];
        var active = labeled && (i === 0 || i === 2 || i === 4 || i === 6);
        var deg = slots[i][2] * 180 / Math.PI;
        /* bucket trunnion arms toward the hub */
        s += ln(164 + Math.cos(slots[i][2]) * 34, 180 + Math.sin(slots[i][2]) * 34, x, y,
          '#2a404a', 9) + ln(164 + Math.cos(slots[i][2]) * 34, 180 + Math.sin(slots[i][2]) * 34, x, y,
          'rgba(230,242,242,.14)', 3);
        s += grp('translate(' + x + ' ' + y + ') rotate(' + deg + ')',
          rect(-17, -22, 34, 44, 9, '#243a44', 'rgba(185,214,210,.35)', 1.2) +
          rect(-13, -18, 26, 36, 7, '#16262e', 'none', 0));
        if (active || !labeled) {
          var cap = !labeled ? '#6d7d84' : (i === 0 || i === 4 ? '#2b8a80' : '#b35a4e');
          { /* blank: every bucket identical, no pairing to read off */
            s += circ(x, y + 1.5, 13.5, 'rgba(6,14,18,.55)', 'none', 0) +
              circ(x, y, 13.5, cap, 'rgba(20,26,30,.55)', 1) +
              circ(x, y, 9.5, 'none', 'rgba(18,24,28,.35)', 2.4) +
              circ(x, y, 4.6, '#5b5f63', 'rgba(20,26,30,.5)', .8) +
              ell(x - 5, y - 6, 5, 3, 'rgba(255,255,255,.35)', 'none', 0);
          }
        }
      }
      s += circ(164, 180, 30, 'url(#cqMetal)', K.steelD, 1.4) +
        circ(164, 180, 19, '#31474f', '#1c2c34', 1.2) +
        circ(164, 180, 8, labeled ? '#2b8a80' : '#6d7d84', 'rgba(20,26,30,.5)', 1);
      for (i = 0; i < 6; i++) {
        a = i * Math.PI / 3;
        s += circ(164 + Math.cos(a) * 24.5, 180 + Math.sin(a) * 24.5, 2.4, '#223842', 'none', 0);
      }
      s += soft(104, 84, 76, 26, 'cqGlare', .5, -28) +
        soft(232, 292, 70, 22, 'cqCool', .65, -28) +
        circ(164, 180, 116, 'none', 'rgba(230,242,242,.16)', 2.4);
      /* spun specimens: serum over gel over clot */
      s += rect(332, 36, 172, 252, 16, C.panel2, C.line, 1);
      var fills = ['#d9b96a', '#b04a4e', '#e3d6bd'];
      for (i = 0; i < 3; i++) {
        y = 56 + i * 78;
        s += tube(352, y, 28, 66, labeled ? '#c19a3f' : '#8a97a3', labeled ? K.blood : '#5f7d88', 0.72);
        if (labeled) {
          s += rect(357, y + 30, 18, 15, 2, fills[i], 'none', 0) +
            rect(357, y + 45, 18, 5, 2, 'rgba(232,215,168,.9)', 'none', 0);
          if (i === 2) s += ell(366, y + 37, 8, 6, 'rgba(255,250,238,.75)', 'none', 0);
        }
      }
      if (!labeled) { return s + '</svg>'; }
      s += txt(394, 82, 'Normal', { size: 14, anchor: 'start', weight: 800 });
      s += txt(394, 103, 'serum', { size: 13, anchor: 'start', fill: C.muted, weight: 600 });
      s += txt(394, 160, 'Hemolyzed', { size: 14, anchor: 'start', fill: '#ff9a92', weight: 800 });
      s += txt(394, 181, 'pink / red', { size: 13, anchor: 'start', fill: C.muted, weight: 600 });
      s += txt(394, 238, 'Lipemic', { size: 14, anchor: 'start', weight: 800 });
      s += txt(394, 259, 'milky', { size: 13, anchor: 'start', fill: C.muted, weight: 600 });
      s += label(164, 20, 'Balanced opposite', { fill: C.teal, ink: C.bg, size: 13 });
      s += txt(164, 346, 'Caps on  •  serum clots first', { size: 13, fill: C.amber, weight: 800 });
      s += txt(418, 322, 'Specimen look', { size: 13, fill: C.muted, weight: 700 });
      return s + '</svg>';
    }
  },

  cultures: {
    title: 'Blood culture collection',
    alt: 'Generic aerobic and anaerobic blood culture bottles with strict antisepsis, letting the site dry, adequate volume, and drawing cultures before other tubes. Bottle appearance varies by system.',
    blankAlt: 'Two unlabeled neutral culture bottles.',
    caption: 'Strict antisepsis, let it dry, fill with adequate volume, and draw cultures before other tubes. Bottle caps and colours vary by system.',
    svg: function (labeled) {
      var s = '<svg viewBox="0 0 520 360" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">';
      var i;
      s += rect(0, 0, 520, 360, 18, C.panel, 'none', 0);
      s += rect(24, 322, 472, 8, 4, 'rgba(185,214,210,.14)', 'none', 0);
      var xs = labeled ? [44, 166] : [132, 272];
      for (i = 0; i < 2; i++) {
        var x = xs[i];
        s += cultureBottle(x, 62, 98, 256, labeled ? '#5f272c' : '#5f7d88',
          !labeled ? '#8a97a3' : (i === 0 ? '#2b8a80' : '#b98a34'),
          !labeled ? '#6d7d84' : (i === 0 ? '#2b6a72' : '#8a6c30'));
        if (labeled) {
          s += txt(x + 49, 176, i === 0 ? 'Aerobic' : 'Anaerobic', { size: 13, fill: C.dark, weight: 800 });
          /* manufacturer fill range on the shoulder */
          s += ln(x + 84, 196, x + 98, 196, C.amber, 2.4, '') +
            ln(x + 84, 216, x + 98, 216, C.amber, 2.4, '') +
            ln(x + 96, 196, x + 96, 216, C.amber, 1.6, '');
        }
      }
      if (!labeled) { return s + '</svg>'; }
      s += rect(300, 42, 202, 276, 18, C.panel2, C.line, 1);
      var rows = [
        ['Strict', 'antisepsis', C.teal],
        ['Let it dry', '', C.mint],
        ['Adequate', 'volume', C.amber],
        ['Before other', 'tubes', C.coral]
      ];
      for (i = 0; i < 4; i++) {
        var y = 86 + i * 66;
        s += circ(334, y, 15, 'none', rows[i][2], 2.2);
        s += path('M326,' + y + ' L332,' + (y + 7) + ' L344,' + (y - 8), rows[i][2], 3.4, 'none', '');
        s += txt(364, rows[i][1] ? y - 2 : y + 5, rows[i][0], { size: 15, anchor: 'start', weight: 800 });
        if (rows[i][1]) { s += txt(364, y + 20, rows[i][1], { size: 14, anchor: 'start', fill: C.muted, weight: 700 }); }
      }
      s += txt(156, 348, 'Generic bottles — systems vary', { size: 13, fill: C.muted, weight: 700 });
      return s + '</svg>';
    }
  }
};


  /* Coverage diagrams added Dec 11, 2026. Same leak rule: blank art is
     neutral, identical where a difference would give the answer away,
     and contains no text, numbers, arrows, or highlighted sites. */
  function heartShape(x, y, s, fill) {
    var k = .40 * s;
    return grp('translate(' + (x - 100 * k) + ' ' + (y - 125 * k) + ') scale(' + k + ')',
      heartSurface(fill === '#8a97a3'));
  }
  function torso(x, y, w, h, fill) {
    return grp('translate(' + x + ' ' + y + ') scale(' + (w / 200) + ')',
      bodyFront({ shirt: fill || C.panel2 }));
  }
  function beat(x, y, s, color, kind) {
    var d = 'M' + x + ',' + y + ' L' + (x + 14 * s) + ',' + y;
    if (kind === 'pvc') d += ' L' + (x + 22 * s) + ',' + (y + 26 * s) + ' L' + (x + 34 * s) + ',' + (y - 30 * s) + ' L' + (x + 46 * s) + ',' + y;
    else if (kind === 'spike') d += ' L' + (x + 24 * s) + ',' + y + ' L' + (x + 26 * s) + ',' + (y - 34 * s) + ' L' + (x + 28 * s) + ',' + y + ' L' + (x + 52 * s) + ',' + y;
    else if (kind === 'st') d += ' Q' + (x + 20 * s) + ',' + (y - 10 * s) + ' ' + (x + 26 * s) + ',' + y + ' L' + (x + 32 * s) + ',' + (y - 36 * s) + ' L' + (x + 38 * s) + ',' + (y + 12 * s) + ' Q' + (x + 50 * s) + ',' + (y + 16 * s) + ' ' + (x + 62 * s) + ',' + y;
    else d += ' Q' + (x + 20 * s) + ',' + (y + (kind === 'junctional' ? 10 : -10) * s) + ' ' + (x + 26 * s) + ',' + y + ' L' + (x + 32 * s) + ',' + (y - 36 * s) + ' L' + (x + 38 * s) + ',' + (y + 6 * s) + ' Q' + (x + 50 * s) + ',' + (y - 14 * s) + ' ' + (x + 62 * s) + ',' + y;
    return path(d, color, 2.4, 'none');
  }
  function coverageDiagram(title, alt, blankAlt, caption, art, rows) {
    return { title: title, alt: alt, blankAlt: blankAlt, caption: caption,
      svg: function (labeled) {
        var s = '<svg viewBox="0 0 520 360" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">';
        s += rect(0, 0, 520, 360, 18, C.panel, 'none', 0) + rect(10, 10, 288, 340, 16, 'rgba(255,255,255,.025)', 'rgba(185,214,210,.12)', 1);
        s += art(labeled);
        s += rect(306, 34, 196, 292, 18, C.panel2, C.line, 1);
        var n = rows.length, gap = 272 / n, i, y;
        for (i = 0; i < n; i++) {
          y = 48 + gap * i + gap / 2;
          s += circ(334, y, 13, labeled ? rows[i][2] : '#5f7d88', C.bg, 3);
          if (labeled) {
            s += txt(358, rows[i][1] ? y - 2 : y + 5, rows[i][0], { size: 13, anchor: 'start', weight: 800 });
            if (rows[i][1]) s += txt(358, y + 18, rows[i][1], { size: 12, anchor: 'start', fill: C.muted, weight: 700 });
          } else s += rect(358, y - 5, 108, 10, 5, '#28505f', 'none', 0);
        }
        return s + '</svg>';
      } };
  }
  var NEUTRAL = '#8a97a3';
  var EXTRA_DIAGRAMS = {
    ageRate: coverageDiagram('Heart rate slows with age',
      'Infant, child, and adult figures with resting heart rate ranges that slow with age.',
      'Three unlabeled figures of different sizes with neutral hearts.',
      'Infants rest much faster than adults. Ranges vary by source, sleep, and fever.',
      function (l) { var s = '';
        s += ln(24, 308, 292, 308, 'rgba(185,214,210,.25)', 2);
        /* infant: large head, short trunk and limbs, seated */
        s += ell(58, 196, 24, 27, 'url(#cqSkin)', 'rgba(70,42,28,.55)', 1) +
          path('M34 190 C34 172 46 166 58 166 C72 166 82 174 82 190 C76 178 68 174 58 174 C47 174 39 179 34 190 Z', 'none', 0, '#2c211c', '') +
          path('M34 224 C44 216 72 216 82 224 C90 246 90 272 84 292 L32 292 C26 270 26 244 34 224 Z',
            'rgba(16,28,34,.5)', 1, l ? '#2b6a72' : '#28505f', '') +
          path('M36 232 C20 244 14 262 18 278 M80 232 C96 244 102 262 98 278', K.skinM, 11, 'none', '') +
          path('M40 292 C28 300 18 304 8 304 M76 292 C88 300 98 304 108 304', K.skinM, 12, 'none', '');
        s += soft(52, 188, 15, 18, 'cqHi', .5) + soft(58, 216, 14, 7, 'cqShade', .55) +
          soft(50, 197, 4, 2.4, 'cqShade', .7) + soft(66, 197, 4, 2.4, 'cqShade', .7) +
          circ(50, 197.5, 1.7, '#2a1a12', 'none', 0) + circ(66, 197.5, 1.7, '#2a1a12', 'none', 0) +
          path('M53 208 C56 206.5 60 206.5 63 208 C61 211 55 211 53 208 Z', 'none', 0, 'rgba(122,74,66,.85)', '') +
          soft(58, 286, 30, 12, 'cqCool', .55) +
          grain(['M44 232 C42 252 44 272 48 288','M72 232 C74 252 72 272 68 288'],
            'rgba(8,16,22,.8)', 1.2, .45);
        /* child and adult share the measured body at true relative size */
        s += grp('translate(96 128) scale(.56)', bodyFront({ shirt: l ? '#33586b' : '#28505f' }));
        s += grp('translate(186 62) scale(.765)', bodyFront({ shirt: l ? '#6b5a34' : '#28505f' }));
        s += heartShape(58, 252, .34, l ? C.red : NEUTRAL) +
          heartShape(152, 196, .3, l ? C.red : NEUTRAL) +
          heartShape(262, 158, .38, l ? C.red : NEUTRAL);
        return s; },
      [['Infant', 'about 80 to 160', C.teal], ['Young child', 'roughly 80 to 120', C.sky], ['Adult', '60 to 100 a minute', C.amber], ['Fever and sleep', 'shift every range', C.coral]]),
    korotkoff: coverageDiagram('Korotkoff sounds and blood pressure',
      'Arm cuff and gauge showing first tapping as systolic and silence as diastolic.',
      'Unlabeled arm cuff and neutral gauge with no needle marks.',
      'Phase 1 tapping is systolic; phase 5 silence is diastolic in adults.',
      function (l) { var s = '';
        /* supported arm, correctly sized cuff above the elbow crease */
        s += rect(18, 272, 272, 12, 6, '#17404f', 'rgba(185,214,210,.18)', 1) +
          path('M14 206 C70 196 140 200 196 212 C236 220 268 226 296 228 L296 262 ' +
          'C240 268 180 268 128 264 C80 260 40 258 14 256 Z',
          'rgba(70,42,28,.55)', 1.2, 'url(#cqArm)', '') +
          path('M196 212 C190 230 190 248 196 266', 'rgba(70,42,28,.35)', 1.5, 'none', '');
        s += path('M58 192 L158 198 C166 224 166 248 158 272 L58 268 C50 242 50 216 58 192 Z',
            'rgba(16,28,34,.6)', 1.3, l ? '#2b6a72' : NEUTRAL, '') +
          path('M58 206 L160 212 M58 254 L160 258', 'rgba(230,242,242,.22)', 2, 'none', '') +
          rect(118, 214, 34, 40, 4, 'rgba(16,28,34,.28)', 'rgba(230,242,242,.2)', 1) +
          path('M72 196 C68 222 68 246 72 268', 'rgba(16,28,34,.35)', 3, 'none', '');
        /* aneroid gauge and rubber tubing; blank dial carries no marks */
        s += cable('M150 206 C176 176 188 158 204 148', '#26313a') +
          circ(228, 104, 58, 'url(#cqMetal)', K.steelD, 2) +
          circ(228, 104, 50, '#e9e4d6', 'rgba(120,118,104,.7)', 1.2);
        if (l) { var i;
          for (i = 0; i <= 24; i++) { var a = (135 + i * 11.25) * Math.PI / 180, r1 = i % 4 ? 43 : 38;
            s += ln(228 + Math.cos(a) * r1, 104 + Math.sin(a) * r1,
              228 + Math.cos(a) * 48, 104 + Math.sin(a) * 48, '#31474f', i % 4 ? 1.2 : 2.2); }
          s += ln(228, 104, 196, 72, '#9c4548', 3) + ln(228, 104, 262, 126, '#46698a', 3);
          /* stethoscope diaphragm over the brachial artery */
          s += cable('M212 232 C238 206 252 186 250 158', '#26313a') +
            circ(208, 238, 17, 'url(#cqMetal)', K.steelD, 1.6) +
            circ(208, 238, 11.5, '#31474f', 'rgba(230,242,242,.3)', 1);
        }
        s += soft(96, 214, 52, 20, 'cqHi', .3) + soft(110, 262, 54, 13, 'cqCool', .65) +
          soft(240, 222, 56, 13, 'cqHi', .4) + soft(240, 258, 56, 10, 'cqShade', .55) +
          grain(['M66 200 C62 224 62 246 66 266','M150 204 C156 228 156 248 150 270',
            'M62 212 L162 218','M62 248 L162 252'], 'rgba(8,16,22,.8)', 1.2, .45) +
          soft(206, 76, 30, 12, 'cqGlare', .75, -34) +
          circ(228, 104, 6, '#26313a', 'none', 0) +
          ell(96, 164, 20, 13, l ? '#31474f' : NEUTRAL, 'rgba(16,28,34,.5)', 1.2, 'transform="rotate(-24 96 164)"') +
          cable('M112 172 C128 184 138 192 144 202', '#26313a');
        return s; },
      [['Phase 1 tap', 'systolic pressure', C.red], ['Muffling', 'phase 4, special cases', C.amber], ['Phase 5 silence', 'diastolic pressure', C.sky], ['Right cuff size', 'arm supported, still', C.teal]]),
    opqrst: coverageDiagram('Asking about chest pain',
      'Torso with a heart and the six OPQRST chest pain questions.',
      'Unlabeled torso with a neutral heart.',
      'Onset, provocation, quality, radiation, severity, and time.',
      function (l) { var s = grp('translate(58 26) scale(.98)',
          bodyFront({}) + chestSkeleton(.45));
        /* heart where it sits: base behind the sternum, apex left */
        s += grp('translate(118 76) scale(.35)', heartSurface(!l));
        if (l) s += path('M188 132 C226 118 248 92 252 60', 'rgba(255,200,87,.85)', 2.6, 'none', 'stroke-dasharray="5 5"') +
          arrow(246, 78, 252, 58, C.amber, 2.6) +
          circ(168, 140, 26, 'none', 'rgba(255,138,112,.7)', 2);
        return s; },
      [['Onset', 'when it began', C.teal], ['Provocation', 'what changes it', C.mint], ['Quality', 'how it feels', C.sky], ['Radiation', 'where it spreads', C.amber], ['Severity', 'zero to ten', C.coral], ['Time', 'how long it lasts', C.red]]),
    cpr: coverageDiagram('Adult CPR values',
      'Hands compressing the center of a chest, with current rate, depth, and ratio.',
      'Unlabeled supine adult with a rescuer kneeling beside the chest, no values marked.',
      'Current American Heart Association adult guidance: fast, deep enough, full recoil, short pauses.',
      function (l) { var s = '', line = 'rgba(70,42,28,.55)';
        /* supine adult in profile on a firm surface, rescuer kneeling
           with shoulders over the hands, elbows locked */
        s += rect(12, 268, 284, 14, 6, '#17404f', 'rgba(185,214,210,.2)', 1) +
          ell(150, 290, 138, 7, 'rgba(6,14,18,.4)', 'none', 0);
        /* head, neck, chest, abdomen, legs */
        s += ell(42, 246, 21, 17, 'url(#cqSkin)', line, 1) +
          path('M24 240 C26 228 40 224 52 228 C44 232 38 238 36 248 C30 248 26 246 24 240 Z', 'none', 0, '#2c211c', '') +
          path('M58 252 C86 236 122 232 154 240 C186 248 214 254 240 258 L296 262 L296 272 ' +
          'L70 272 C58 268 54 260 58 252 Z', line, 1.1, 'url(#cqSkinV)', '') +
          path('M196 250 L296 258 L296 272 L202 272 C196 265 194 257 196 250 Z', K.clothD, 1, K.cloth, '') +
          path('M84 258 C120 252 160 254 196 260', 'rgba(70,42,28,.2)', 2, 'none', '');
        /* rescuer: torso leaning in, straight arms, heel of one hand on
           the lower half of the sternum, fingers interlaced clear */
        s += ell(196, 52, 17, 20, 'url(#cqSkin)', line, 1) +
          path('M180 46 C180 32 190 28 197 28 C207 28 213 35 212 47 C208 38 202 35 196 35 C188 35 183 39 180 46 Z', 'none', 0, '#2c211c', '') +
          path('M182 70 C168 78 158 96 156 120 L150 176 C168 186 192 188 210 182 ' +
          'C216 140 214 102 206 76 C200 68 190 66 182 70 Z', 'rgba(16,28,34,.5)', 1.1, l ? '#33586b' : '#28505f', '') +
          path('M188 176 C214 188 234 216 242 252 L218 258 C208 226 194 202 178 190 Z', K.clothD, 1, '#243d48', '') +
          path('M218 252 L292 252 C298 258 298 264 292 268 L214 268 C210 262 212 256 218 252 Z', K.clothD, 1, '#1d323d', '') +
          ell(232, 256, 15, 9, '#243d48', 'none', 0);
        /* locked arms as limbs: deltoid under a sleeve, upper arm,
           forearm tapering to the wrist, far arm in shade */
        s += path('M188 82 C180 126 172 176 168 224 L154 226 C156 176 162 124 172 80 Z',
            'rgba(70,42,28,.55)', 1, '#8a5f42', '') +
          path('M176 78 C166 122 158 174 154 226 L138 228 C140 176 148 120 160 76 Z',
            'rgba(70,42,28,.55)', 1, 'url(#cqSkin)', '') +
          path('M160 74 C152 98 147 120 144 142 L168 146 C170 122 174 98 180 78 C174 72 166 70 160 74 Z',
            'rgba(16,28,34,.5)', 1, l ? '#33586b' : '#28505f', '') +
          path('M144 142 L168 146', 'rgba(8,16,22,.5)', 3, 'none', '') +
          soft(152, 186, 8, 42, 'cqHi', .5, 4) + soft(166, 190, 7, 40, 'cqShade', .55, 4) +
          soft(160, 104, 12, 30, 'cqHi', .28, 6);
        /* stacked hands */
        s += ell(146, 238, 22, 9, 'url(#cqSkin)', line, 1) +
          ell(150, 230, 19, 8, K.skinM, line, .9);
        var i;
        for (i = 0; i < 4; i++) s += path('M' + (160 + i * 5) + ' 226 C' + (172 + i * 5) + ' 222 ' + (180 + i * 4) + ' 226 ' + (182 + i * 4) + ' 232', K.skinM, 3.4, 'none', '');
        /* bodies in tone: chest and abdomen crowns, the rescuer's
           shoulder and back, clothing folds, hair, contact shadow */
        s += soft(120, 244, 62, 13, 'cqHi', .5, 2) + soft(180, 262, 80, 9, 'cqShade', .55) +
          soft(42, 240, 16, 10, 'cqHi', .45) + soft(240, 262, 52, 9, 'cqCool', .6) +
          soft(176, 104, 26, 46, 'cqHi', .3, 8) + soft(208, 128, 14, 54, 'cqCool', .68) +
          soft(196, 182, 30, 10, 'cqCool', .55) + soft(190, 44, 12, 14, 'cqHi', .42) +
          grain(['M164 120 C172 140 174 160 170 180','M196 108 C202 132 202 158 196 182',
            'M206 200 C218 216 226 234 230 252','M92 248 C122 242 158 244 190 252'],
            'rgba(8,16,22,.8)', 1.3, .45);
        s += path('M181 52 C177 56 176 60 179 63 L184 64', 'rgba(70,42,28,.7)', 1.6, 'none', '') +
          circ(188, 52, 1.8, '#2a1a12', 'none', 0) +
          path('M183 47 C187 45 191 45 194 47', 'rgba(44,30,22,.9)', 2, 'none', '') +
          path('M180 68 C183 67 186 67 188 68', 'rgba(122,74,66,.9)', 2.2, 'none', '') +
          ell(200, 56, 3.4, 5.5, K.skinM, 'rgba(70,42,28,.5)', .8);
        if (l) s += arrow(112, 150, 112, 206, C.amber, 3.4) + arrow(84, 206, 84, 150, C.teal, 3.4) +
          ln(124, 240, 172, 240, 'rgba(255,200,87,.8)', 2, '4 4');
        return s; },
      [['100 to 120', 'compressions a minute', C.teal], ['2 to 2.4 inches', 'adult depth, no more', C.amber], ['Full recoil', 'pauses under 10 sec', C.mint], ['30 to 2', 'compressions to breaths', C.coral]]),
    monitors: coverageDiagram('Holter, event, and stress testing',
      'Portable recorder, event button, and treadmill with what each test is for.',
      'Three unlabeled neutral devices.',
      'Continuous for a day or so, triggered over weeks, or provoked under supervision.',
      function (l) { var s = '';
        /* Holter recorder in a pouch, lead wires to foam pads */
        s += rect(34, 66, 84, 116, 14, l ? 'url(#cqPlastic)' : NEUTRAL, 'rgba(16,28,34,.6)', 1.4) +
          rect(46, 82, 60, 44, 6, 'url(#cqScreen)', 'rgba(185,214,210,.3)', 1) +
          circ(76, 152, 11, l ? '#2b8a80' : '#6d7d84', 'rgba(16,28,34,.5)', 1.2) +
          rect(58, 52, 36, 16, 5, '#223842', 'none', 0);
        var i;
        for (i = 0; i < 5; i++) s += circ(64 + i * 6.5, 60, 2.2, 'url(#cqMetal)', 'none', 0);
        if (l) {
          s += beat(50, 108, .72, C.mint, 'normal');
          s += cable('M94 58 C132 44 158 52 176 76') + cable('M88 56 C120 70 140 92 148 118') +
            cable('M82 54 C104 84 112 112 110 140');
          s += pad(180, 82, 11, C.teal) + pad(150, 124, 11, C.amber) + pad(110, 148, 11, C.coral);
        }
        s += soft(66, 96, 26, 9, 'cqGlare', .55, -24) +
          grain(['M44 168 L108 168','M44 174 L108 174'], 'rgba(8,16,22,.8)', 1.4, .6) +
          circ(102, 76, 3, l ? '#4fe3b1' : '#6d7d84', 'none', 0);
        /* event monitor with its symptom button */
        s += rect(214, 58, 66, 92, 16, l ? '#3a4a52' : NEUTRAL, 'rgba(16,28,34,.6)', 1.4) +
          rect(226, 72, 42, 26, 5, 'url(#cqScreen)', 'rgba(185,214,210,.3)', 1) +
          circ(247, 124, 15, l ? '#b98a34' : '#6d7d84', 'rgba(16,28,34,.55)', 1.4) +
          circ(247, 124, 9, l ? '#d3ab52' : '#7d8b91', 'none', 0);
        /* treadmill: belt, deck, uprights, handrails, console */
        s += path('M30 316 L238 316 L262 336 L18 336 Z', '#1c2c34', 1.2, '#31474f', '') +
          path('M44 320 L232 320 L246 332 L34 332 Z', 'none', 0, '#16262e', '');
        for (i = 0; i < 6; i++) s += ln(66 + i * 30, 320, 60 + i * 30, 332, 'rgba(185,214,210,.18)', 2);
        s += path('M238 316 C246 272 252 238 258 210', 'url(#cqMetal)', 7, 'none', '') +
          path('M258 222 C228 214 198 212 172 216', 'url(#cqMetal)', 5.5, 'none', '') +
          rect(216, 178, 76, 38, 9, l ? 'url(#cqPlastic)' : NEUTRAL, 'rgba(16,28,34,.6)', 1.3) +
          rect(228, 187, 40, 20, 4, 'url(#cqScreen)', 'none', 0);
        if (l) {
          s += beat(230, 200, .5, C.mint, 'normal');
          /* walking patient, chest pads and a cable bundle to the console */
          s += grp('translate(78 158) scale(.5)', bodyFront({ shirt: '#5c4a3a', shorts: true }));
          s += pad(122, 206, 6.5, C.teal) + pad(140, 214, 6.5, C.amber) +
            cable('M146 212 C180 200 200 198 220 200') + cable('M128 204 C162 188 192 186 220 192');
        }
        return s; },
      [['Holter', 'continuous, diary, dry', C.teal], ['Event monitor', 'rare symptoms, weeks', C.amber], ['Stress test', 'shoes, light meal', C.sky], ['Medicines', 'only as clinician says', C.coral]]),
    coronary: coverageDiagram('Coronary arteries and Bachmann bundle',
      'Heart with left anterior descending, right coronary, and circumflex arteries, plus the interatrial Bachmann bundle.',
      'Unlabeled heart with neutral vessels.',
      'Anterior, inferior, and lateral walls have different usual arteries; dominance varies.',
      function (l) { var h = heartSurface(!l);
        var lad = l ? '#c46a5e' : NEUTRAL, rca = l ? '#7d9bb5' : NEUTRAL, cx = l ? '#6fae9c' : NEUTRAL;
        /* left anterior descending in the interventricular groove,
           with diagonal and septal branches */
        h += vessel('M104 128 C112 168 124 212 139 244', lad, 5.5) +
          vessel('M110 156 C92 150 74 152 58 162', lad, 3.2) +
          vessel('M118 188 C100 184 84 188 70 198', lad, 3) +
          vessel('M114 172 C132 162 150 160 166 166', lad, 3.2) +
          vessel('M126 208 C142 200 156 200 168 206', lad, 2.8);
        /* right coronary in the right atrioventricular groove */
        h += vessel('M88 108 C64 112 42 122 28 138 C36 156 52 168 74 174', rca, 5) +
          vessel('M48 128 C44 148 46 168 54 186', rca, 2.8) +
          vessel('M70 118 C68 136 72 152 82 164', rca, 2.6);
        /* circumflex in the left atrioventricular groove, obtuse marginal */
        h += vessel('M112 104 C138 98 162 102 178 116', cx, 5) +
          vessel('M156 108 C164 128 166 150 162 172', cx, 3) +
          vessel('M136 102 C140 120 140 138 134 154', cx, 2.6);
        if (l) h += path('M62 66 C86 52 122 50 148 62', '#e3b95e', 4, 'none', '') +
          path('M62 66 C86 52 122 50 148 62', 'rgba(255,240,200,.6)', 1.4, 'none', '');
        return ell(154, 338, 104, 7, 'rgba(6,14,18,.4)', 'none', 0) +
          grp('translate(42 44) scale(1.14)', h); },
      [['L. ant. descending', 'anterior and septum', C.amber], ['Right coronary', 'usually inferior', C.sky], ['Circumflex', 'lateral wall', C.mint], ['Bachmann bundle', 'to the left atrium', C.coral]]),
    leadSystem: coverageDiagram('Einthoven, Wilson, and lead colors',
      'Limb triangle with American lead colors, Einthoven law, and the Wilson central terminal.',
      'Neutral triangle with identical gray points and no colors.',
      'Confirm printed labels too: international colors differ from American ones.',
      function (l) { var pts = [[66, 92], [242, 92], [154, 282]], s = '', i;
        s += path('M66 92 L242 92 L154 282 Z', 'rgba(185,214,210,.5)', 2, 'rgba(255,255,255,.035)', '') +
          circ(154, 186, 54, 'none', 'rgba(185,214,210,.22)', 1.4);
        for (i = 0; i < 3; i++) s += ln(pts[i][0], pts[i][1], 154, 186, 'rgba(185,214,210,.35)', 1.4, '4 4');
        s += grp('translate(116 128) scale(.38)', heartSurface(!l));
        var cols = l ? ['#e8e2d4', '#26313a', '#b04a4e'] : [NEUTRAL, NEUTRAL, NEUTRAL];
        for (i = 0; i < 3; i++) {
          s += pad(pts[i][0], pts[i][1], 17, cols[i]) +
            rect(pts[i][0] - 7, pts[i][1] - 30, 14, 16, 4, cols[i], 'rgba(16,28,34,.55)', 1);
        }
        s += pad(66, 282, 15, l ? '#3f7d5a' : NEUTRAL) +
          rect(59, 254, 14, 15, 4, l ? '#3f7d5a' : NEUTRAL, 'rgba(16,28,34,.55)', 1);
        if (l) s += circ(154, 186, 5, C.amber, C.bg, 1.6);
        return s; },
      [['Right arm white', 'left arm black', C.teal], ['Left leg red', 'right leg green ground', C.red], ['Lead II = I + III', 'Einthoven law', C.amber], ['Wilson terminal', 'average of 3 limbs', C.sky]]),
    specialLeads: coverageDiagram('Dextrocardia and modified leads',
      'Torso with an offset heart and reminders that modified placements follow protocol and are labeled.',
      'Unlabeled front body with a neutral centered heart and no electrode dots.',
      'Exclude arm reversal first. Modified placements follow protocol and are always labeled.',
      function (l) { var s = grp('translate(52 24) scale(1.0)',
          bodyFront({}) + chestSkeleton(.5));
        if (!l) {
          /* neutral, centred: nothing hints at the mirrored anatomy */
          s += grp('translate(116 78) scale(.36)', heartSurface(true));
          return s;
        }
        /* dextrocardia: the whole heart mirrored, apex to the patient
           right (viewer left), great vessels reversed with it */
        s += grp('translate(176 78) scale(-.36 .36)', heartSurface(false));
        /* placement tag tied to the cable bundle */
        s += cable('M120 176 C160 220 196 240 232 248') +
          rect(206, 246, 84, 48, 7, '#ece7da', 'rgba(120,118,104,.8)', 1.2) +
          circ(218, 258, 5, C.panel2, 'rgba(120,118,104,.8)', 1.2) +
          ln(230, 264, 278, 264, 'rgba(50,58,62,.8)', 3) +
          ln(218, 280, 266, 280, 'rgba(90,98,102,.6)', 3);
        return s; },
      [['Negative lead I', 'reversal excluded first', C.teal], ['R waves shrink', 'across the chest', C.amber], ['Modified leads', 'protocol, never improvise', C.coral], ['Label clearly', 'document the placement', C.sky]]),
    rateMethods: coverageDiagram('Three ways to measure rate',
      'EKG grid with R waves and the 300, 1500, and sequence methods.',
      'Plain unlabeled EKG grid with no complexes or marks.',
      'Regular rhythms use boxes; irregular rhythms use a six-second count.',
      function (l) { var s = gridPaper(28, 76, 252, 208, 14);
        if (l) { s += beat(48, 190, 1.1, C.dark, 'normal') + beat(160, 190, 1.1, C.dark, 'normal');
          s += arrow(84, 112, 196, 112, C.red, 3); } return s; },
      [['300 / large boxes', 'regular rhythm', C.teal], ['1500 / small boxes', 'more exact', C.sky], ['300 150 100 75 60 50', 'sequence method', C.amber], ['6 seconds x 10', 'irregular rhythm', C.coral]]),
    advancedRhythms: coverageDiagram('Junctional, premature, paced, ischemic',
      'Four schematic strips: junctional rhythm, bigeminy, pacemaker spike without capture, and ST depression.',
      'Four plain unlabeled grid strips with no complexes.',
      'Schematics only. Symptoms decide urgency, and real tracings live in tracing mode.',
      function (l) { var s = '', i, kinds = ['junctional', 'pvc', 'spike', 'st'];
        for (i = 0; i < 4; i++) { s += gridPaper(28, 42 + i * 78, 252, 64, 11);
          if (l) { s += beat(44, 78 + i * 78, .9, C.dark, i === 1 ? 'normal' : kinds[i]);
            s += beat(150, 78 + i * 78, .9, i === 1 ? C.red : C.dark, kinds[i]); } } return s; },
      [['Junctional 40 to 60', 'inverted or hidden P', C.teal], ['Bigeminy, couplet', 'premature patterns', C.red], ['Spike, no complex', 'failure to capture', C.amber], ['ST depression', 'possible ischemia', C.sky]]),
    abo: coverageDiagram('ABO and Rh compatibility',
      'Four red cells with A, B, both, or neither antigen, and donor rules.',
      'Four identical neutral cells with no antigens shown.',
      'Red cell and plasma rules differ: O negative red cells, AB plasma.',
      function (l) { var s = '', xs = [84, 224, 84, 224], ys = [100, 100, 256, 256], i, j;
        for (i = 0; i < 4; i++) {
          /* biconcave red cell: pale centre, thick rim, soft shadow */
          s += circ(xs[i] + 3, ys[i] + 5, 50, 'rgba(6,14,18,.4)', 'none', 0) +
            circ(xs[i], ys[i], 50, l ? 'url(#cqRbc)' : NEUTRAL, l ? '#5d2a30' : '#6d7d84', 1.4) +
            ell(xs[i], ys[i], 24, 21, l ? 'rgba(232,180,160,.35)' : 'rgba(230,242,242,.14)', 'none', 0) +
            path('M' + (xs[i] - 36) + ' ' + (ys[i] - 30) + ' C' + (xs[i] - 18) + ' ' + (ys[i] - 44) +
            ' ' + (xs[i] + 8) + ' ' + (ys[i] - 46) + ' ' + (xs[i] + 28) + ' ' + (ys[i] - 38),
              'rgba(255,225,205,.4)', 4, 'none', '') +
            soft(xs[i] + 26, ys[i] + 30, 34, 20, 'cqShade', .65, -34) +
            soft(xs[i] - 18, ys[i] - 26, 26, 12, 'cqGlare', .5, -30) +
            ell(xs[i], ys[i], 25, 22, 'none', l ? 'rgba(93,42,48,.55)' : 'rgba(70,88,96,.5)', 2.4);
          if (l && i < 3) for (j = 0; j < 10; j++) { var a = j * Math.PI / 5 + .3;
            var col = (i === 1 || (i === 2 && j % 2)) ? '#7d9bb5' : '#d3ab52';
            var x1 = xs[i] + Math.cos(a) * 48, y1 = ys[i] + Math.sin(a) * 48;
            var x2 = xs[i] + Math.cos(a) * 60, y2 = ys[i] + Math.sin(a) * 60;
            s += ln(x1, y1, x2, y2, col, 2.4) +
              circ(x2, y2, (i === 1 || (i === 2 && j % 2)) ? 4.6 : 5.6, col, 'rgba(16,28,34,.45)', .8); }
        }
        return s; },
      [['A: anti-B', 'B: anti-A', C.amber], ['AB: both antigens', 'neither antibody', C.sky], ['O: neither antigen', 'both antibodies', C.coral], ['Rh D exposure', 'can form anti-D', C.teal]]),
    hemostasis: coverageDiagram('How bleeding stops',
      'Vessel narrowing, platelet plug, fibrin clot, and fibrinolysis.',
      'Four identical neutral vessel sections.',
      'Vasoconstriction, platelets, fibrin, then cleanup.',
      function (l) { var s = '', i, j;
        for (i = 0; i < 4; i++) { var y = 66 + i * 76, gap = l ? [30, 36, 36, 36][i] : 34;
          /* vessel in section: adventitia, smooth muscle media, intima */
          s += rect(30, y - 29, 248, 58, 26, l ? '#7c4a4c' : '#5f7d88', 'rgba(16,28,34,.45)', 1.2) +
            rect(30, y - 23, 248, 46, 22, l ? '#96605c' : '#6d828c', 'none', 0) +
            rect(30, y - gap / 2 - 4, 248, gap + 8, (gap + 8) / 2, l ? '#c8a08a' : '#7d8f96', 'none', 0) +
            rect(30, y - gap / 2, 248, gap, gap / 2, l ? '#4a2328' : C.panel, 'none', 0);
          s += rect(30, y - 29, 248, 58, 26, 'url(#cqCylV)', 'none', 0) +
            grain(['M40 ' + (y - 24) + ' L268 ' + (y - 24), 'M40 ' + (y + 24) + ' L268 ' + (y + 24)],
              'rgba(60,30,34,.8)', 1.2, .4);
          if (l) {
            for (j = 0; j < 8; j++) s += ell(52 + j * 28 + (j % 2) * 6, y + (j % 3 - 1) * 8, 8, 5.5,
              'url(#cqRbc)', 'none', 0, 'transform="rotate(' + (j * 23 % 50 - 25) + ' ' + (52 + j * 28) + ' ' + y + ')"');
            if (i === 0) s += path('M120 ' + (y - 29) + ' C140 ' + (y - 16) + ' 168 ' + (y - 16) + ' 188 ' + (y - 29) +
              ' M120 ' + (y + 29) + ' C140 ' + (y + 16) + ' 168 ' + (y + 16) + ' 188 ' + (y + 29),
              'rgba(255,200,87,.8)', 2.4, 'none', '');
            if (i > 0) { for (j = 0; j < 14; j++)
              s += ell(122 + (j % 5) * 15 + (j % 2) * 5, y - 13 + Math.floor(j / 5) * 13, 6, 4.4,
                i === 3 ? 'rgba(190,180,160,.65)' : '#d3ab52', 'rgba(90,66,30,.6)', .7,
                'transform="rotate(' + (j * 37 % 70 - 35) + ' 154 ' + y + ')"');
              if (i === 2) for (j = 0; j < 7; j++)
                s += path('M' + (108 + j * 8) + ' ' + (y - 17) + ' C' + (140 + j * 6) + ' ' + (y - 4) +
                  ' ' + (168 - j * 4) + ' ' + (y + 6) + ' ' + (204 - j * 7) + ' ' + (y + 17),
                  'rgba(240,230,210,.85)', 1.6, 'none', ''); }
          } }
        return s; },
      [['Vessel narrows', 'vasoconstriction', C.teal], ['Platelet plug', 'seals the gap', C.amber], ['Fibrin clot', 'thrombin, fibrinogen', C.coral], ['Fibrinolysis', 'breaks clot down', C.sky]]),
    infectionChain: coverageDiagram('Chain of infection and quality',
      'Six linked circles for the chain of infection, with hand hygiene breaking transmission.',
      'Six identical neutral linked circles.',
      'Break one link and infection cannot spread that way.',
      function (l) { var s = '', i, cols = ['#2b8a80', '#3f9c7d', '#46698a', '#b98a34', '#b35a4e', '#9c4548'];
        for (i = 0; i < 6; i++) { var a = i * Math.PI / 3 - Math.PI / 2, x = 154 + Math.cos(a) * 102, y = 180 + Math.sin(a) * 102;
          var a2 = a + Math.PI / 3;
          s += path('M' + x + ' ' + y + ' A102 102 0 0 1 ' + (154 + Math.cos(a2) * 102) + ' ' +
            (180 + Math.sin(a2) * 102), 'rgba(185,214,210,.28)', 2, 'none', '');
          s += circ(x, y + 3, 33, 'rgba(6,14,18,.35)', 'none', 0) +
            circ(x, y, 33, C.panel2, l ? cols[i] : NEUTRAL, 3) +
            circ(x, y, 26, 'none', 'rgba(185,214,210,.16)', 1.4);
          if (l) s += circ(x, y, 5, cols[i], 'none', 0);
        }
        if (l) {
          /* hands under a tap at the centre: the link hygiene breaks */
          s += path('M154 104 L154 128 M132 104 L176 104', 'url(#cqMetal)', 7, 'none', '') +
            rect(142, 126, 24, 10, 4, K.steelD, 'none', 0);
          var j;
          for (j = 0; j < 5; j++) s += ln(144 + j * 5, 140, 142 + j * 6, 182, 'rgba(140,200,220,.65)', 2);
          s += path('M112 206 C126 188 148 182 166 188 C182 194 192 206 190 218 C172 232 134 232 116 220 Z',
              'rgba(70,42,28,.55)', 1.1, 'url(#cqSkin)', '') +
            path('M126 202 C142 194 164 194 180 202', 'rgba(70,42,28,.3)', 1.4, 'none', '');
          s += soft(140, 200, 34, 16, 'cqHi', .5, -10) + soft(168, 222, 34, 10, 'cqShade', .55) +
            grain(['M122 210 C140 202 166 202 184 210','M132 222 C148 216 168 216 182 222'],
              'rgba(70,42,28,.8)', 1.2, .4);
          for (j = 0; j < 7; j++) s += circ(126 + j * 10, 192 + (j % 3) * 7, 5.5 - (j % 3), 'rgba(230,245,245,.8)', 'rgba(160,200,210,.7)', .8);
        }
        return s; },
      [['Agent, reservoir', 'portal of exit', C.teal], ['Transmission', 'hands carry it', C.amber], ['Entry, host', 'last two links', C.coral], ['Hand hygiene', 'breaks transmission', C.mint]]),
    sitesAvoid: coverageDiagram('Sites and veins to avoid',
      'Arms marked for fistula, sclerosed vein, edema, and infusing line.',
      'Two unlabeled neutral arms with nothing marked.',
      'Protected arms and hardened veins are left alone; assess another site.',
      function (l) { var s = '', line = 'rgba(70,42,28,.55)';
        function arm(cy) {
          return path('M8 ' + (cy - 34) + ' C80 ' + (cy - 42) + ' 160 ' + (cy - 36) +
            ' 220 ' + (cy - 26) + ' C252 ' + (cy - 20) + ' 278 ' + (cy - 16) + ' 300 ' +
            (cy - 14) + ' L300 ' + (cy + 26) + ' C230 ' + (cy + 36) + ' 150 ' + (cy + 40) +
            ' 80 ' + (cy + 38) + ' C48 ' + (cy + 36) + ' 24 ' + (cy + 34) + ' 8 ' + (cy + 32) + ' Z',
            line, 1.2, 'url(#cqArm)', '') +
            soft(150, cy - 18, 120, 14, 'cqHi', .42) + soft(150, cy + 28, 120, 11, 'cqShade', .55) +
            path('M158 ' + (cy - 34) + ' C150 ' + (cy - 8) + ' 150 ' + (cy + 14) + ' 158 ' + (cy + 38),
              'rgba(70,42,28,.3)', 1.5, 'none', '');
        }
        s += arm(104) + arm(248);
        if (!l) return s;
        /* fistula arm: dilated, tortuous access vein with aneurysmal
           segments; sclerosed cord and bruising below; infusing line */
        s += vessel('M30 116 C70 92 104 128 140 104 C172 84 204 112 238 100', K.vein, 9) +
          ell(86, 106, 24, 15, 'rgba(70,109,135,.85)', 'rgba(46,76,94,.8)', 1.2) +
          ell(178, 100, 19, 12, 'rgba(70,109,135,.85)', 'rgba(46,76,94,.8)', 1.2) +
          ell(86, 106, 24, 15, 'none', 'rgba(255,107,94,.9)', 2.2);
        s += vessel('M28 262 C90 250 150 268 214 256', '#6b5a6e', 4.5) +
          ell(238, 262, 34, 17, 'rgba(107,74,96,.45)', 'none', 0) +
          ell(238, 262, 20, 10, 'rgba(84,54,80,.5)', 'none', 0);
        /* cannula, dressing and tubing running up out of frame */
        s += cable('M262 96 C282 70 288 44 286 14', 'rgba(185,214,210,.8)') +
          rect(238, 84, 48, 34, 6, 'rgba(236,231,218,.88)', 'rgba(140,134,118,.7)', 1) +
          path('M252 104 L282 92', '#3f7d8a', 6, 'none', '') +
          circ(284, 91, 6, '#b98a34', 'rgba(16,28,34,.5)', 1);
        [[86, 106], [128, 260], [238, 262], [262, 101]].forEach(function (p) {
          s += circ(p[0], p[1], 17, 'rgba(10,18,22,.35)', 'rgba(255,107,94,.95)', 2.6) +
            ln(p[0] - 12, p[1] + 12, p[0] + 12, p[1] - 12, 'rgba(255,107,94,.95)', 2.6);
        });
        return s; },
      [['Fistula or graft', 'dialysis team only', C.red], ['Sclerosed vein', 'hard and cordlike', C.amber], ['Edema, hematoma', 'burns, scars too', C.coral], ['Infusing line', 'use the other arm', C.sky]]),
    collectionDetails: coverageDiagram('Inversions, gauges, capillary order',
      'Tubes with inversion counts, needle gauges, and capillary order.',
      'Neutral gray tubes with no cap colors or needles.',
      'Manufacturer instructions win. Invert gently, never shake.',
      function (l) { var s = '', caps = ['#5cc8ff', '#d9a441', '#2e9e6b', '#9b7ed9'], i;
        for (i = 0; i < 4; i++) s += tube(40 + i * 64, 62, 44, 188, l ? caps[i] : NEUTRAL, l ? K.blood : '#5f7d88', .62);
        if (l) {
          s += path('M58 292 Q154 262 250 292', 'rgba(47,212,196,.8)', 2.6, 'none', '') +
            arrow(236, 284, 254, 294, C.teal, 2.6) +
            path('M250 306 Q154 332 62 308', 'rgba(47,212,196,.45)', 2.2, 'none', '');
          /* multisample needles: wider 21G above, finer 23G below */
          [[318, 3.6, '#3f7d5a'], [340, 2.2, '#46698a']].forEach(function (n) {
            s += ln(70, n[0], 196, n[0], '#c7d2d4', n[1]) +
              poly('70,' + n[0] + ' 84,' + (n[0] - 3) + ' 84,' + (n[0] + 2), '#e6edec', K.steelD) +
              rect(196, n[0] - 7, 30, 14, 4, n[2], 'rgba(16,28,34,.5)', 1) +
              ln(226, n[0], 252, n[0], 'url(#cqMetal)', 2);
          });
        }
        return s; },
      [['Citrate 3 to 4', 'serum about 5', C.sky], ['EDTA 8 to 10', 'heparin, fluoride too', C.mint], ['21G routine, 23G', 'small or fragile veins', C.amber], ['Gases, EDTA, others', 'capillary, serum last', C.coral]]),
    urinalysis: coverageDiagram('Clean-catch urinalysis',
      'Sterile cup and dipstick, with clean-catch and storage steps.',
      'Unlabeled neutral cup and plain strip.',
      'Midstream, sterile cup, tested promptly or refrigerated by policy.',
      function (l) { var s = '', i;
        /* sterile specimen cup: screw lid, tapered wall, graduations */
        s += ell(128, 312, 76, 7, 'rgba(6,14,18,.4)', 'none', 0) +
          path('M58 116 L68 296 C69 306 76 310 88 310 L168 310 C180 310 187 306 188 296 L198 116 Z',
            'rgba(160,185,188,.85)', 1.3, 'url(#cqGlass)', '') +
          path('M64 206 L70 294 C71 303 78 306 88 306 L168 306 C178 306 185 303 186 294 L192 206 ' +
          'C160 198 96 198 64 206 Z', 'none', 0, l ? 'rgba(201,160,70,.85)' : '#5f7d88', '');
        for (i = 0; i < 7; i++) s += ln(172 - (i % 2) * 8, 150 + i * 20, 190 - i, 150 + i * 20,
          'rgba(70,90,96,.65)', 1.6);
        s += rect(84, 132, 62, 58, 3, 'rgba(240,236,226,.94)', 'rgba(120,118,104,.6)', .8);
        for (i = 0; i < 3; i++) s += ln(92, 146 + i * 10, 134 - i * 10, 146 + i * 10, 'rgba(90,98,102,.55)', 2);
        for (i = 0; i < 9; i++) s += rect(92 + i * 5.5, 176, i % 3 ? 1.4 : 2.8, 10, 0, 'rgba(50,58,62,.8)', 'none', 0);
        s += rect(50, 82, 156, 36, 9, l ? '#2b6a72' : NEUTRAL, 'rgba(16,28,34,.55)', 1.3) +
          ell(128, 84, 78, 8, l ? '#357985' : '#97a3ab', 'rgba(16,28,34,.4)', 1);
        for (i = 1; i < 14; i++) s += ln(50 + i * 11, 90, 50 + i * 11, 114, 'rgba(16,28,34,.3)', 2);
        s += path('M58 116 L68 296 C69 306 76 310 88 310 L168 310 C180 310 187 306 188 296 L198 116 Z',
            'none', 0, 'url(#cqCyl)', '') + soft(86, 140, 12, 70, 'cqGlare', .5);
        /* dipstick with reagent pads, blank strip stays plain */
        s += grp('rotate(7 252 180)', rect(240, 54, 24, 252, 7, '#ece7da', 'rgba(140,134,118,.8)', 1.2) +
          (l ? [0,1,2,3,4,5,6].map(function (j) {
            return rect(244, 78 + j * 30, 16, 20, 3,
              ['#b98a34', '#7d9c6a', '#b35a4e', '#46698a', '#3f9c7d', '#9c7a9e', '#c46a5e'][j],
              'rgba(16,28,34,.3)', .8);
          }).join('') : ''));
        return s; },
      [['Clean first', 'hands and site', C.teal], ['Start in toilet', 'collect midstream', C.sky], ['Sterile cup', 'touch nothing inside', C.amber], ['Test or refrigerate', 'about two hours warm', C.coral]]),
    specialSpecimens: coverageDiagram('Smears, newborn spots, donors',
      'Blood smear slide, newborn screening card, and donor bag with key rules.',
      'Neutral slide, plain card circles, and gray bag.',
      'Feathered edge, one saturated drop, donor and pediatric limits.',
      function (l) { var s = '', i;
        /* glass slide, frosted end, smear thinning to a feathered edge */
        s += grp('rotate(-4 140 92)',
          rect(28, 62, 224, 62, 6, 'url(#cqGlass)', 'rgba(160,185,188,.9)', 1.3) +
          rect(28, 62, 52, 62, 6, 'rgba(236,231,218,.92)', 'rgba(140,134,118,.6)', .8) +
          (l ? path('M92 74 C140 70 188 78 226 88 C238 91 246 93 252 94 C240 98 222 104 196 110 ' +
            'C160 118 118 118 92 112 C86 100 86 86 92 74 Z', 'none', 0, 'rgba(142,63,68,.9)', '') +
            path('M196 82 C220 86 240 90 252 94 C238 99 218 104 196 108 C206 100 206 90 196 82 Z',
              'none', 0, 'rgba(201,130,120,.75)', '') +
            path('M226 88 L254 92 M224 96 L256 96 M220 104 L250 102', 'rgba(201,130,120,.8)', 1.6, 'none', '')
            : ''));
        /* newborn screening card: printed circles on filter paper */
        s += rect(30, 160, 158, 168, 9, '#ece5d4', 'rgba(140,134,118,.8)', 1.2) +
          rect(30, 160, 158, 26, 9, l ? '#8c5a5e' : '#97a3ab', 'none', 0);
        for (i = 0; i < 3; i++) s += ln(44, 200 + i * 9, 116 - i * 14, 200 + i * 9, 'rgba(90,98,102,.5)', 2);
        for (i = 0; i < 4; i++) {
          var cx = 72 + (i % 2) * 74, cy = 252 + Math.floor(i / 2) * 58;
          s += circ(cx, cy, 24, '#e2d8c2', 'rgba(120,110,92,.85)', 1.6);
          if (l) s += circ(cx, cy, 21, '#6b3236', 'none', 0) +
            circ(cx, cy, 15, '#5d2a30', 'none', 0) +
            circ(cx, cy, 24, 'none', 'rgba(120,110,92,.6)', 1.2);
        }
        /* donor bag with tubing, ports and label */
        s += cable('M248 176 C262 146 258 122 240 104', 'rgba(185,214,210,.85)') +
          path('M208 186 C204 232 206 284 216 318 C236 330 268 330 284 318 C292 282 292 230 286 186 ' +
          'C262 176 232 176 208 186 Z', 'rgba(160,185,188,.8)', 1.3, l ? '#5f272c' : NEUTRAL, '') +
          path('M216 196 C214 240 216 284 222 312', 'rgba(255,230,220,.22)', 6, 'none', '') +
          rect(226, 216, 46, 62, 4, 'rgba(240,236,226,.94)', 'rgba(120,118,104,.6)', .8) +
          rect(232, 172, 10, 18, 3, '#c8cfc8', K.steelD, .9) +
          rect(256, 172, 10, 18, 3, '#c8cfc8', K.steelD, .9);
        s += soft(140, 132, 110, 10, 'cqCool', .7) + soft(110, 84, 70, 12, 'cqGlare', .55, -4) +
          soft(60, 240, 30, 80, 'cqGlare', .3) + soft(250, 250, 18, 66, 'cqHi', .35) +
          soft(284, 260, 12, 62, 'cqShade', .65);
        for (i = 0; i < 8; i++) s += rect(232 + i * 4.6, 258, i % 3 ? 1.3 : 2.6, 14, 0, 'rgba(50,58,62,.85)', 'none', 0);
        return s; },
      [['Feathered edge', 'smear monolayer', C.teal], ['One free drop', 'saturate, air-dry flat', C.coral], ['Donor 110 lb', '56 days, hemoglobin', C.amber], ['Child volume limits', 'by weight, microtubes', C.sky]]),
    specimenFlow: coverageDiagram('Cold, dark, critical, and tracked',
      'Chilled and shielded tubes, a laboratory screen, and a sealed legal specimen.',
      'Neutral tubes, blank screen, and plain container.',
      'Temperature, light, read-back, barcodes, and seals all protect results.',
      function (l) { var s = '', i;
        /* chilled tube in ice slurry, foil-wrapped tube, LIS screen */
        s += path('M34 196 L112 196 L104 246 L42 246 Z', 'rgba(160,185,188,.7)', 1.2, 'rgba(160,200,215,.28)', '');
        if (l) for (i = 0; i < 9; i++) s += rect(44 + (i % 4) * 17, 204 + Math.floor(i / 4) * 15, 13, 11, 3,
          'rgba(220,240,248,.85)', 'rgba(140,180,200,.8)', .8);
        s += tube(52, 58, 42, 158, l ? '#46698a' : NEUTRAL, l ? K.blood : '#5f7d88', .6);
        s += tube(132, 58, 42, 158, l ? '#c19a3f' : NEUTRAL, l ? K.blood : '#5f7d88', .6);
        if (l) {
          s += path('M130 96 L176 90 L180 222 L134 228 C128 184 128 138 130 96 Z',
              'rgba(90,104,110,.9)', 1.2, 'url(#cqMetal)', '');
          for (i = 0; i < 6; i++) s += path('M132 ' + (116 + i * 18) + ' L158 ' + (106 + i * 18) +
            ' L178 ' + (120 + i * 18), 'rgba(90,104,110,.55)', 1.6, 'none', '');
        }
        s += rect(202, 56, 92, 118, 10, '#1c2c34', C.line, 1.6) +
          rect(212, 68, 72, 82, 5, l ? '#123a44' : '#223842', 'none', 0) +
          path('M232 174 L264 174 L274 196 L222 196 Z', 'none', 0, '#223842', '');
        if (l) {
          for (i = 0; i < 9; i++) s += rect(222 + i * 6.4, 82, i % 3 ? 2 : 4.4, 34, 0, '#e6f0ee', 'none', 0);
          s += rect(220, 128, 56, 8, 4, 'rgba(255,107,94,.9)', 'none', 0) +
            circ(248, 108, 0, 'none', 'none', 0);
        }
        /* sealed legal specimen container with tamper tape */
        s += path('M52 268 L58 332 C59 340 66 344 76 344 L216 344 C226 344 233 340 234 332 L240 268 Z',
            'rgba(160,185,188,.85)', 1.3, 'url(#cqGlass)', '') +
          rect(44, 246, 204, 26, 8, l ? '#33586b' : NEUTRAL, 'rgba(16,28,34,.55)', 1.2);
        for (i = 1; i < 16; i++) s += ln(44 + i * 12.5, 252, 44 + i * 12.5, 268, 'rgba(16,28,34,.3)', 2);
        if (l) s += rect(128, 238, 38, 106, 4, '#9c4548', 'rgba(70,26,30,.7)', 1.2) +
          path('M128 262 L166 262 M128 318 L166 318', 'rgba(240,220,205,.6)', 2, 'none', '') +
          circ(147, 290, 11, 'none', 'rgba(240,220,205,.85)', 2.2);
        return s; },
      [['Thermolabile', 'chill, deliver fast', C.sky], ['Photosensitive', 'shield from light', C.amber], ['Critical value', 'read-back, document', C.red], ['LIS and seals', 'mismatch stops testing', C.teal]]),
    arterial: coverageDiagram('Arterial puncture response',
      'Arm with firm pressure held over the puncture site.',
      'Unlabeled neutral arm.',
      'Bright red pulsing flow: stop, press firmly longer, report, document.',
      function (l) { var s = '', line = 'rgba(70,42,28,.55)';
        s += rect(10, 262, 288, 12, 6, '#17404f', 'rgba(185,214,210,.18)', 1) +
          path('M6 196 C80 184 170 188 232 202 C262 208 284 212 302 214 L302 252 ' +
          'C220 262 130 264 60 258 C34 256 16 254 6 252 Z', line, 1.2, 'url(#cqArm)', '') +
          path('M168 192 C160 216 160 240 168 262', 'rgba(70,42,28,.32)', 1.5, 'none', '');
        if (!l) return s;
        s += vessel('M20 232 C90 222 170 228 300 236', K.vein, 5, .8) +
          vessel('M20 246 C90 238 170 242 300 248', K.artery, 5.5);
        /* folded gauze under firm gloved fingers, needle already out */
        s += rect(128, 196, 66, 34, 6, '#ece7da', 'rgba(140,134,118,.85)', 1.2);
        var i;
        for (i = 1; i < 7; i++) s += ln(128 + i * 9, 198, 128 + i * 9, 228, 'rgba(170,162,144,.6)', 1);
        s += circ(161, 222, 7, 'rgba(142,53,56,.85)', 'none', 0);
        for (i = 0; i < 3; i++) {
          var fx = 138 + i * 24;
          s += path('M' + fx + ' 66 C' + (fx - 4) + ' 112 ' + (fx - 2) + ' 162 ' + (fx + 2) +
            ' 198 C' + (fx + 6) + ' 210 ' + (fx + 20) + ' 210 ' + (fx + 22) + ' 196 ' +
            'C' + (fx + 22) + ' 152 ' + (fx + 24) + ' 108 ' + (fx + 26) + ' 66 Z',
            K.gloveD, 1.2, 'url(#cqGlove)', '') +
            path('M' + (fx + 2) + ' 128 C' + (fx + 10) + ' 134 ' + (fx + 18) + ' 134 ' + (fx + 24) + ' 128',
              'rgba(30,54,60,.35)', 1.4, 'none', '');
        }
        s += path('M126 70 C150 48 196 44 226 58 L232 86 C198 74 160 76 132 90 Z', K.gloveD, 1.2, K.glove, '') +
          arrow(92, 96, 92, 168, C.amber, 3.2);
        return s; },
      [['Bright red, pulsing', 'likely an artery', C.red], ['Needle out', 'do not keep filling', C.amber], ['Firm pressure', 'held longer', C.teal], ['Report, document', 'check the site', C.sky]]),
    posteriorLeads: coverageDiagram('Posterior leads V7 to V9',
      'Back view of a torso with V7 on the left posterior axillary line, V8 at the tip and midscapular line of the left scapula, and V9 in the left paraspinal region, all at the horizontal level of V6.',
      'Unlabeled back of a body with no electrode dots, spine, or shoulder blades marked.',
      'Back view, patient left on the left. Half a millimeter or more of ST elevation in V7 to V9 can indicate posterior injury.',
      function (l) { var body = bodyBack({});
        var s = '';
        if (l) {
          /* spine, both scapulae, ribs fading round the flanks */
          var i;
          [-1, 1].forEach(function (m) {
            var X = function (v) { return 100 + m * v; };
            for (i = 0; i < 5; i++) {
              body += bone('M' + X(8) + ' ' + (92 + i * 14) + ' C' + X(34) + ' ' + (88 + i * 15) +
                ' ' + X(56) + ' ' + (96 + i * 15) + ' ' + X(64) + ' ' + (110 + i * 14), 2.2, .55);
            }
          });
          body += spineUnit(56, 196) + scapula(-1) + scapula(1);
          /* V7 posterior axillary, V8 midscapular, V9 paraspinal, all
             at the horizontal level of V6; patient left is viewer left
             from behind */
          body += ln(28, 128, 172, 128, 'rgba(92,200,255,.8)', 1.2, '4 4');
          body += pad(38, 128, 7.5, C.teal) + pad(66, 128, 7.5, C.amber) + pad(88, 128, 7.5, C.coral);
        }
        s += grp('translate(46 18) scale(1.06)', body);
        if (l) {
          var dots = [[86, 'V7', C.teal], [116, 'V8', C.amber], [139, 'V9', C.coral]], i;
          for (i = 0; i < 3; i++) s += ln(dots[i][0], 162, dots[i][0], 172, 'rgba(185,214,210,.7)', 1.2) +
            rect(dots[i][0] - 15, 172, 30, 20, 10, C.bg, 'none', 0) +
            txt(dots[i][0], 186, dots[i][1], { size: 12, fill: dots[i][2], weight: 800 });
          s += txt(82, 344, 'patient left', { size: 12, fill: C.muted, weight: 700 }) +
            txt(224, 344, 'back view', { size: 12, fill: C.muted, weight: 700 });
        }
        return s; },
      [['V7 axillary', 'left posterior line', C.teal], ['V8 midscapular', 'tip of left scapula', C.amber], ['V9 paraspinal', 'left of the spine', C.coral], ['Level of V6', 'one horizontal line', C.sky], ['Relabel wires', 'moved V4 to V6', C.mint], ['ST down V1 to V3', 'suspect posterior', C.red]])
  };

  var DIAGRAMS = {};
  [EKG_DIAGRAMS, CPT_DIAGRAMS, EXTRA_DIAGRAMS].forEach(function (set) {
    Object.keys(set).forEach(function (k) { DIAGRAMS[k] = set[k]; });
  });
  /* Shared shading definitions ride inside every diagram. */
  Object.keys(DIAGRAMS).forEach(function (k) {
    var orig = DIAGRAMS[k].svg;
    DIAGRAMS[k].svg = function (labeled) {
      var out = orig(labeled), i = out.indexOf('>');
      return out.slice(0, i + 1) + defs() + out.slice(i + 1);
    };
  });

  /* Where a picture genuinely helps. Ethics, refusal, and policy
     questions stay text only. pre is always the blank version of the
     same diagram and post the labelled one, so the fields stay explicit
     if a future question ever needs different art on each side. */
  function assign(map, diagram, ids) {
    ids.split(' ').forEach(function (id) { if (id) map[id] = { pre: diagram, post: diagram }; });
  }
  var QUESTIONS = {}, FLASHCARDS = {};
  assign(QUESTIONS, 'conduction', 'ekg2-q01 ekg2-q02 ekg2-q03');
  assign(QUESTIONS, 'bloodflow', 'ekg2-q04');
  assign(QUESTIONS, 'leads', 'ekg2-q06 ekg2-q07 ekg2-q08 ekg2-q09 ekg2-q10 ekg2-q11 ekg2-q13 ekg2-q23');
  assign(QUESTIONS, 'artifacts', 'ekg2-q14 ekg2-q15 ekg2-q16 ekg2-q17');
  assign(QUESTIONS, 'grid', 'ekg2-q18 ekg2-q19 ekg2-q20 ekg3-q01 ekg3-q02');
  assign(QUESTIONS, 'waveform', 'ekg3-q03 ekg3-q04 ekg3-q05 ekg3-q19');
  assign(QUESTIONS, 'rhythms', 'ekg3-q06 ekg3-q07 ekg3-q08 ekg3-q09 ekg3-q10 ekg3-q11 ekg3-q16 ekg3-q17 ekg3-q18 ekg3-q20');
  assign(QUESTIONS, 'blocks', 'ekg3-q12 ekg3-q13 ekg3-q14 ekg3-q15 ekg3-q21');
  assign(QUESTIONS, 'labeling', 'ekg1-q01 ekg1-q17 cpt3-q01 cpt3-q02 cpt6-q03 cpt6-q04 cpt6-q08 cpt6-q11');
  assign(QUESTIONS, 'centrifuge', 'cpt1-q01 cpt1-q07 cpt4-q16 cpt6-q01 cpt6-q02 cpt6-q05 cpt6-q06 cpt6-q09 cpt6-q10 cpt6-q12');
  assign(QUESTIONS, 'veins', 'cpt1-q04 cpt3-q05 cpt3-q06 cpt3-q07 cpt4-q11 cpt7-q05');
  assign(QUESTIONS, 'order', 'cpt4-q01 cpt4-q09');
  assign(QUESTIONS, 'cultures', 'cpt4-q02 cpt5-q01 cpt5-q02');
  assign(QUESTIONS, 'additives', 'cpt4-q03 cpt4-q04 cpt4-q05 cpt4-q06 cpt4-q07 cpt4-q08 cpt4-q12 cpt5-q11');
  assign(QUESTIONS, 'venipuncture', 'cpt3-q08 cpt4-q10 cpt4-q15 cpt7-q01 cpt7-q02 cpt7-q03 cpt7-q04');
  assign(QUESTIONS, 'capillary', 'cpt4-q13 cpt4-q14 cpt5-q07 cpt5-q08');

  assign(FLASHCARDS, 'labeling', 'fc-ekg-two-identifiers fc-cpt-two-identifiers fc-cpt-labeling fc-cpt-aliquot');
  assign(FLASHCARDS, 'leads', 'fc-ekg-v1 fc-ekg-v2 fc-ekg-v4 fc-ekg-v5-v6 fc-ekg-limb-leads fc-ekg-skin-prep fc-ekg-reversed-arm fc-ekg-position');
  assign(FLASHCARDS, 'grid', 'fc-ekg-paper-speed fc-ekg-gain fc-ekg-rate-300');
  assign(FLASHCARDS, 'artifacts', 'fc-ekg-wandering-baseline fc-ekg-muscle-artifact fc-ekg-ac-interference');
  assign(FLASHCARDS, 'conduction', 'fc-ekg-conduction-path');
  assign(FLASHCARDS, 'waveform', 'fc-ekg-p-wave fc-ekg-pr-interval fc-ekg-qrs-width fc-ekg-t-wave fc-ekg-qt-interval');
  assign(FLASHCARDS, 'rhythms', 'fc-ekg-sinus-brady-tachy fc-ekg-afib fc-ekg-aflutter fc-ekg-pvc fc-ekg-vt-vf');
  assign(FLASHCARDS, 'blocks', 'fc-ekg-first-degree-block fc-ekg-mobitz fc-ekg-complete-block fc-ekg-bundle-branch');
  assign(FLASHCARDS, 'centrifuge', 'fc-cpt-serum-plasma fc-cpt-centrifuge-balance fc-cpt-hemolysis fc-cpt-lipemia-icterus fc-cpt-bilirubin-light');
  assign(FLASHCARDS, 'veins', 'fc-cpt-antecubital fc-cpt-tourniquet-time fc-cpt-site-selection');
  assign(FLASHCARDS, 'order', 'fc-cpt-order-of-draw fc-cpt-carryover');
  assign(FLASHCARDS, 'additives', 'fc-cpt-light-blue fc-cpt-lavender fc-cpt-gray fc-cpt-green fc-cpt-inversions fc-cpt-whole-blood');
  assign(FLASHCARDS, 'venipuncture', 'fc-cpt-angle fc-cpt-antiseptic fc-cpt-hematoma fc-cpt-nerve-pain fc-cpt-no-flow fc-cpt-collapsed-vein');
  assign(FLASHCARDS, 'capillary', 'fc-cpt-capillary');
  assign(FLASHCARDS, 'cultures', 'fc-cpt-blood-culture');

  /* Coverage additions, Dec 11, 2026. Defense mechanisms, therapeutic
     communication, and the OSHA/CLIA policy questions stay text only. */
  assign(QUESTIONS, 'ageRate', 'ekg1-q21');
  assign(QUESTIONS, 'korotkoff', 'ekg1-q22');
  assign(QUESTIONS, 'opqrst', 'ekg1-q23');
  assign(QUESTIONS, 'cpr', 'ekg1-q24');
  assign(QUESTIONS, 'monitors', 'ekg1-q25 ekg1-q26 ekg1-q27 ekg2-q32');
  assign(QUESTIONS, 'coronary', 'ekg2-q25 ekg2-q26 ekg3-q30');
  assign(QUESTIONS, 'leadSystem', 'ekg2-q27 ekg2-q28 ekg2-q29');
  assign(QUESTIONS, 'specialLeads', 'ekg2-q30 ekg2-q31');
  assign(QUESTIONS, 'rateMethods', 'ekg3-q23 ekg3-q24');
  assign(QUESTIONS, 'advancedRhythms', 'ekg3-q25 ekg3-q26 ekg3-q27 ekg3-q28 ekg3-q29');
  assign(QUESTIONS, 'abo', 'cpt1-q09 cpt1-q10 cpt1-q11');
  assign(QUESTIONS, 'hemostasis', 'cpt1-q12 cpt1-q13');
  assign(QUESTIONS, 'infectionChain', 'cpt2-q14');
  assign(QUESTIONS, 'specimenFlow', 'cpt2-q13 cpt6-q13 cpt6-q14 cpt6-q15 cpt6-q16 cpt6-q17');
  assign(QUESTIONS, 'sitesAvoid', 'cpt3-q10 cpt3-q11 cpt7-q07');
  assign(QUESTIONS, 'collectionDetails', 'cpt4-q17 cpt4-q18 cpt4-q19');
  assign(QUESTIONS, 'urinalysis', 'cpt4-q20 cpt5-q12');
  assign(QUESTIONS, 'specialSpecimens', 'cpt5-q13 cpt5-q14 cpt5-q15 cpt5-q16');
  assign(QUESTIONS, 'arterial', 'cpt7-q08');
  assign(QUESTIONS, 'posteriorLeads', 'ekg2-q33 ekg3-q31');

  assign(FLASHCARDS, 'ageRate', 'fc-ekg-age-heart-rate');
  assign(FLASHCARDS, 'korotkoff', 'fc-ekg-korotkoff');
  assign(FLASHCARDS, 'opqrst', 'fc-ekg-opqrst');
  assign(FLASHCARDS, 'cpr', 'fc-ekg-cpr-values');
  assign(FLASHCARDS, 'monitors', 'fc-ekg-monitor-types');
  assign(FLASHCARDS, 'coronary', 'fc-ekg-coronary-arteries fc-ekg-bachmann');
  assign(FLASHCARDS, 'leadSystem', 'fc-ekg-wilson-einthoven fc-ekg-lead-colors');
  assign(FLASHCARDS, 'specialLeads', 'fc-ekg-special-leads');
  assign(FLASHCARDS, 'rateMethods', 'fc-ekg-rate-methods');
  assign(FLASHCARDS, 'advancedRhythms', 'fc-ekg-junctional fc-ekg-pvc-patterns fc-ekg-pacemaker-capture fc-ekg-ischemia');
  assign(FLASHCARDS, 'abo', 'fc-cpt-abo fc-cpt-rh');
  assign(FLASHCARDS, 'hemostasis', 'fc-cpt-hemostasis');
  assign(FLASHCARDS, 'infectionChain', 'fc-cpt-chain-infection');
  assign(FLASHCARDS, 'specimenFlow', 'fc-cpt-quality-control fc-cpt-cold-light fc-cpt-critical-lis');
  assign(FLASHCARDS, 'sitesAvoid', 'fc-cpt-sites-avoid');
  assign(FLASHCARDS, 'collectionDetails', 'fc-cpt-inversions-counts fc-cpt-gauges fc-cpt-capillary-order');
  assign(FLASHCARDS, 'urinalysis', 'fc-cpt-urinalysis');
  assign(FLASHCARDS, 'specialSpecimens', 'fc-cpt-blood-smear fc-cpt-newborn-screening fc-cpt-donor-volume');
  assign(FLASHCARDS, 'arterial', 'fc-cpt-arterial-puncture');
  assign(FLASHCARDS, 'posteriorLeads', 'fc-ekg-posterior-leads');

  /* Expansion, Dec 11, 2026 (112 questions, 32 cards; existing diagrams
     only, blank before answering as always). Text only where no diagram
     honestly helps: temperature, communication and policy questions,
     quality assurance versus control, basal state, and refusal. */
  assign(QUESTIONS, 'abo', 'cpt1-q24');
  assign(QUESTIONS, 'additives', 'cpt4-q22 cpt4-q27');
  assign(QUESTIONS, 'ageRate', 'ekg1-q29');
  assign(QUESTIONS, 'arterial', 'cpt7-q13');
  assign(QUESTIONS, 'bloodflow', 'cpt1-q15 cpt1-q16');
  assign(QUESTIONS, 'capillary', 'cpt3-q25 cpt4-q29 cpt4-q30 cpt7-q25');
  assign(QUESTIONS, 'centrifuge', 'cpt1-q19 cpt1-q20 cpt1-q21 cpt1-q22 cpt2-q22 cpt6-q20 ' +
    'cpt6-q30 cpt7-q24');
  assign(QUESTIONS, 'collectionDetails', 'cpt4-q21 cpt4-q23 cpt7-q15');
  assign(QUESTIONS, 'conduction', 'cpt1-q17');
  assign(QUESTIONS, 'cpr', 'cpt2-q27');
  assign(QUESTIONS, 'cultures', 'cpt2-q18 cpt5-q18 cpt5-q19 cpt6-q25 cpt7-q20');
  assign(QUESTIONS, 'hemostasis', 'cpt1-q23 cpt1-q25 cpt2-q29 cpt3-q19 cpt3-q21');
  assign(QUESTIONS, 'infectionChain', 'cpt1-q29 cpt1-q30 cpt2-q15 cpt2-q17 cpt2-q23 cpt2-q25 ' +
    'cpt2-q26 cpt7-q26 cpt7-q27');
  assign(QUESTIONS, 'korotkoff', 'ekg1-q28');
  assign(QUESTIONS, 'labeling', 'cpt1-q14 cpt2-q19 cpt3-q14 cpt3-q17 cpt5-q28 ' +
    'cpt6-q19 cpt6-q23 cpt6-q26 cpt6-q27 cpt7-q22 cpt7-q23');
  assign(QUESTIONS, 'order', 'cpt4-q26');
  assign(QUESTIONS, 'sitesAvoid', 'cpt3-q24 cpt3-q26 cpt3-q27 cpt7-q16 cpt7-q17');
  assign(QUESTIONS, 'specialSpecimens', 'cpt3-q30 cpt5-q17 cpt5-q20 cpt5-q21 cpt5-q22 ' +
    'cpt5-q23 cpt5-q24 cpt5-q25 cpt5-q26 cpt5-q29 cpt5-q30 cpt7-q18');
  assign(QUESTIONS, 'specimenFlow', 'cpt2-q30 cpt3-q15 cpt6-q18 cpt6-q21 cpt6-q22 cpt6-q24 ' +
    'cpt6-q28 cpt6-q29 cpt7-q21 cpt7-q28 cpt7-q30');
  assign(QUESTIONS, 'urinalysis', 'cpt3-q28 cpt3-q29 cpt5-q27');
  assign(QUESTIONS, 'veins', 'cpt1-q18 cpt3-q22 cpt3-q23 cpt4-q24 cpt7-q09');
  assign(QUESTIONS, 'venipuncture', 'cpt2-q21 cpt2-q24 cpt3-q18 cpt4-q25 cpt4-q28 cpt7-q10 cpt7-q11 ' +
    'cpt7-q12 cpt7-q14 cpt7-q19');

  assign(FLASHCARDS, 'additives', 'fc-cpt-specialty-tubes');
  assign(FLASHCARDS, 'centrifuge', 'fc-cpt-white-cell-lineup fc-cpt-blood-volume-layers ' +
    'fc-cpt-rejection-no-fix');
  assign(FLASHCARDS, 'collectionDetails', 'fc-cpt-system-choice');
  assign(FLASHCARDS, 'cultures', 'fc-cpt-culture-volume fc-cpt-culture-storage');
  assign(FLASHCARDS, 'hemostasis', 'fc-cpt-calcium-clotting');
  assign(FLASHCARDS, 'infectionChain', 'fc-cpt-inflammation-sepsis fc-cpt-asepsis-cough ' +
    'fc-cpt-hepatitis-b-offer fc-cpt-cdiff-hands fc-cpt-eye-splash');
  assign(FLASHCARDS, 'korotkoff', 'fc-ekg-bp-categories');
  assign(FLASHCARDS, 'labeling', 'fc-cpt-complete-requisition fc-cpt-dilution-factor ' +
    'fc-cpt-swapped-labels');
  assign(FLASHCARDS, 'sitesAvoid', 'fc-cpt-ankle-draw fc-cpt-protected-arms-conflict ' +
    'fc-cpt-iv-arm-last-resort');
  assign(FLASHCARDS, 'specialSpecimens', 'fc-cpt-volume-math fc-cpt-nonblood');
  assign(FLASHCARDS, 'specimenFlow', 'fc-cpt-turnaround-time fc-cpt-timed-levels ' +
    'fc-cpt-fasting-versus-trough fc-cpt-trough-after-dose');
  assign(FLASHCARDS, 'urinalysis', 'fc-cpt-24hour-urine');
  assign(FLASHCARDS, 'venipuncture', 'fc-cpt-transfixion fc-cpt-syncope-response ' +
    'fc-cpt-fragile-allergy-setup');

  root.QUIZ_VISUALS = { diagrams: DIAGRAMS, questions: QUESTIONS, flashcards: FLASHCARDS };
})(typeof window !== 'undefined' ? window : globalThis);
