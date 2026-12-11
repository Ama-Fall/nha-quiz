'use strict';
/* Original schematic diagrams for the Clinical Skills Quiz, drawn as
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
  function gridPaper(x,y,w,h,small){var s=rect(x,y,w,h,8,C.paper,'none',0),i;
    for(i=0;i*small<=w;i++)s+=ln(x+i*small,y,x+i*small,y+h,i%5?C.grid:C.grid2,i%5?.7:1.4);
    for(i=0;i*small<=h;i++)s+=ln(x,y+i*small,x+w,y+i*small,i%5?C.grid:C.grid2,i%5?.7:1.4);
    return s;}
  function tube(x,y,w,h,cap,fillc,frac){var capH=Math.min(28,h*0.2),by=y+capH-4,bh=h-capH+4,lh=bh*frac;
    return rect(x+2,by,w-4,bh,w/2.4,'#d9efec',C.line,2)+
      (frac?rect(x+6,by+bh-lh,w-12,Math.max(0,lh-3),w/3,fillc,'none',0):'')+
      rect(x,y,w,capH,6,cap,'rgba(0,0,0,.2)',1)+
      ln(x+w*0.28,by+8,x+w*0.28,by+bh-12,'rgba(255,255,255,.55)',3);}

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
      color || C.dark, w || 2.5, 'none', '');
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
      caption: 'V1: 4th intercostal space (ICS), right sternal border. V2: 4th ICS, left sternal border. V4: 5th ICS, midclavicular line. V3: midway between V2 and V4. V5 (anterior axillary) and V6 (midaxillary) sit at the same horizontal level as V4.',
      svg: function (labeled) {
        var s = open();
        /* limbs first, so the torso overlaps the shoulders and hips */
        s += path('M178 92 L76 192', C.skin, 34, 'none', '');
        s += path('M352 92 L454 192', C.skin, 34, 'none', '');
        s += path('M222 268 L212 338', C.skin, 38, 'none', '');
        s += path('M308 268 L318 338', C.skin, 38, 'none', '');
        s += circ(265, 40, 25, C.skin, C.skin2, 2);
        s += rect(250, 56, 30, 26, 8, C.skin, 'none', 0);
        s += path('M265 76 C220 70 178 74 158 92 C140 108 142 150 148 196 C154 240 168 272 190 286 ' +
          'L340 286 C362 272 378 238 384 192 C390 146 390 108 370 90 C348 72 308 70 265 76 Z',
          C.skin2, 2.5, C.skin, '');
        /* shorts */
        s += path('M186 254 L344 254 C348 276 342 292 326 298 L282 298 L265 278 L248 298 L204 298 ' +
          'C188 292 182 276 186 254 Z', C.line, 2, C.panel2, '');
        /* clavicles, sternum, ribs */
        s += path('M262 94 C232 82 204 80 178 86', C.paper, 5, 'none', '');
        s += path('M268 94 C298 82 326 80 352 86', C.paper, 5, 'none', '');
        s += rect(257, 94, 16, 102, 7, C.paper, C.skin2, 1.5);
        var ribY = [116, 140, 166, 194, 222], i, y;
        for (i = 0; i < ribY.length; i++) {
          y = ribY[i];
          s += path('M258 ' + y + ' C222 ' + (y + 2) + ' 188 ' + (y + 12) + ' 168 ' + (y + 30),
            'rgba(247,240,230,0.55)', 3.5, 'none', '');
          s += path('M272 ' + y + ' C308 ' + (y + 2) + ' 342 ' + (y + 12) + ' 362 ' + (y + 30),
            'rgba(247,240,230,0.55)', 3.5, 'none', '');
        }
        if (!labeled) return s + '</svg>';
        s += txt(96, 30, "Patient's right", { size: 14, fill: C.sky, anchor: 'middle', weight: 800 });
        s += txt(428, 30, "Patient's left", { size: 14, fill: C.coral, anchor: 'middle', weight: 800 });
        /* level guide for V4-V6 */
        s += ln(300, 192, 396, 192, C.bg, 1.5, '4 4');
        var chest = [
          ['V1', 246, 148, 214, 130], ['V2', 286, 148, 286, 124],
          ['V3', 300, 170, 332, 156], ['V4', 315, 192, 310, 220],
          ['V5', 352, 192, 352, 220], ['V6', 382, 192, 394, 220]
        ];
        for (i = 0; i < chest.length; i++) {
          s += electrode(chest[i][1], chest[i][2], C.teal);
          s += pill(chest[i][3], chest[i][4], chest[i][0], C.bg, C.teal, 13);
        }
        var limb = [
          ['RA', 76, 192, 76, 160, C.sky], ['LA', 454, 192, 454, 160, C.coral],
          ['RL', 214, 324, 172, 324, C.sky], ['LL', 316, 324, 360, 324, C.coral]
        ];
        for (i = 0; i < limb.length; i++) {
          s += electrode(limb[i][1], limb[i][2], limb[i][5]);
          s += pill(limb[i][3], limb[i][4], limb[i][0], C.bg, limb[i][5], 13);
        }
        s += txt(88, 300, 'V1/V2: 4th ICS', { size: 13, fill: C.muted, anchor: 'middle', weight: 700 });
        s += txt(442, 292, 'V4-V6: same', { size: 13, fill: C.muted, anchor: 'middle', weight: 700 });
        s += txt(442, 310, 'horizontal level', { size: 13, fill: C.muted, anchor: 'middle', weight: 700 });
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
          C.dark, 3.5, 'none', '');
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
        s += path('M38 256 L72 256 L72 156 L118 156 L118 256 L158 256', C.dark, 3.5, 'none', '');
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
        s += path('M238 96 L232 52', '#8a4a52', 20, 'none', '');
        s += path('M288 92 C288 58 306 44 330 50', '#a85458', 18, 'none', '');
        s += heartOutline('#b8525c', '#7e3540');
        s += chamberLines('rgba(126,53,64,0.75)');
        if (!labeled) return s + '</svg>';
        var gold = C.amber;
        /* atrial spread */
        s += path('M198 116 C226 100 268 98 310 112', gold, 3, 'none', '');
        s += path('M198 122 C214 146 234 164 254 178', gold, 3, 'none', '');
        s += path('M310 112 C306 142 288 166 268 180', gold, 3, 'none', '');
        /* His bundle and branches */
        s += path('M261 192 L265 224', gold, 5, 'none', '');
        s += path('M265 224 C246 252 232 286 236 318', gold, 3.5, 'none', '');
        s += path('M265 224 C282 254 294 292 300 330', gold, 3.5, 'none', '');
        /* Purkinje fans */
        var fans = [
          'M248 258 L206 246', 'M242 284 L198 282', 'M238 308 L212 322',
          'M282 262 L330 244', 'M290 292 L342 282', 'M298 322 L336 318'
        ], i;
        for (i = 0; i < fans.length; i++) s += path(fans[i], gold, 2, 'none', '');
        s += circ(198, 118, 10, gold, C.bg, 2.5);
        s += circ(261, 186, 9, gold, C.bg, 2.5);
        s += arrow(238, 103, 268, 101, C.ink, 2.5);
        s += arrow(264, 202, 265, 220, C.ink, 2.5);
        var labs = [
          ['1  SA node', 76, 92, 188, 112],
          ['2  Atria', 76, 152, 190, 150],
          ['5  Bundle branches', 90, 262, 240, 272],
          ['3  AV node', 452, 168, 272, 182],
          ['4  His bundle', 452, 216, 270, 212],
          ['6  Purkinje fibers', 430, 304, 338, 296]
        ];
        for (i = 0; i < labs.length; i++) {
          var w = labs[i][0].length * 13 * 0.62 + 18;
          var edge = labs[i][1] < 260 ? labs[i][1] + w / 2 : labs[i][1] - w / 2;
          s += ln(edge, labs[i][2], labs[i][3], labs[i][4], C.muted, 1.5, '4 4');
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
        var blue = labeled ? '#2d6f9f' : C.panel2;
        var blueD = labeled ? '#245a84' : C.line;
        var red = labeled ? '#c84f4f' : C.panel2;
        var redD = labeled ? '#a53e3e' : C.line;
        var s = open();
        /* vessels behind the heart */
        s += path('M196 40 L200 122', blueD, 22, 'none', '');                 /* vena cava */
        s += path('M290 132 L290 58 C290 34 330 30 336 58 L340 112', redD, 18, 'none', ''); /* aorta */
        s += path('M240 134 L240 82', blueD, 17, 'none', '');                 /* pulmonary trunk */
        s += path('M240 84 C214 66 188 58 158 58', blueD, 13, 'none', '');
        s += path('M240 84 C272 64 304 56 336 58', blueD, 13, 'none', '');
        s += path('M398 128 L352 142', redD, 11, 'none', '');                 /* pulmonary veins */
        s += path('M400 178 L358 178', redD, 11, 'none', '');
        s += heartOutline(labeled ? '#7e3540' : C.panel2, labeled ? '#5f2830' : C.line);
        /* chambers */
        s += path('M180 128 C198 110 238 108 252 126 L252 198 L188 198 C170 176 168 146 180 128 Z',
          'none', 0, blue, '');
        s += path('M270 126 C292 106 338 108 354 132 C366 154 362 182 350 198 L270 198 Z',
          'none', 0, red, '');
        s += path('M188 210 L252 210 C258 252 272 298 290 330 C248 314 200 268 188 210 Z',
          'none', 0, blue, '');
        s += path('M268 210 L348 210 C350 260 330 306 300 338 C284 296 272 252 268 210 Z',
          'none', 0, red, '');
        /* valve flaps */
        var flap = labeled ? C.paper : C.muted;
        s += path('M200 202 L220 218 L240 202', flap, 3.5, 'none', '');
        s += path('M292 202 L310 218 L330 202', flap, 3.5, 'none', '');
        s += path('M228 130 L240 142 L252 130', flap, 3.5, 'none', '');
        s += path('M278 130 L290 142 L302 130', flap, 3.5, 'none', '');
        if (!labeled) return s + '</svg>';
        /* flow arrows */
        s += arrow(198, 52, 199, 96, C.sky, 3.5);
        s += arrow(220, 176, 220, 238, C.ink, 3.5);
        s += arrow(240, 170, 240, 104, C.sky, 3.5);
        s += arrow(206, 68, 172, 60, C.sky, 3);
        s += arrow(392, 130, 362, 140, C.coral, 3);
        s += arrow(310, 176, 310, 240, C.ink, 3.5);
        s += arrow(290, 168, 290, 84, C.coral, 3.5);
        s += arrow(302, 44, 328, 50, C.coral, 3);
        var ch = [['RA', 212, 160], ['RV', 222, 272], ['LA', 316, 160], ['LV', 312, 272]], i;
        for (i = 0; i < ch.length; i++) {
          s += txt(ch[i][1], ch[i][2], ch[i][0], { size: 18, fill: C.ink, anchor: 'middle', weight: 800 });
        }
        var labs = [
          ['Vena cava', 80, 68, 186, 62, C.sky],
          ['Pulmonary arteries', 192, 20, 228, 66, C.sky],
          ['Aorta', 382, 26, 330, 44, C.coral],
          ['Pulmonary veins', 440, 96, 392, 126, C.coral],
          ['Pulmonary valve', 82, 132, 224, 132, C.ink],
          ['Aortic valve', 456, 148, 306, 134, C.ink],
          ['Tricuspid', 82, 216, 196, 208, C.ink],
          ['Mitral', 456, 216, 334, 208, C.ink]
        ];
        for (i = 0; i < labs.length; i++) {
          var w = labs[i][0].length * 13 * 0.62 + 18;
          var edge = labs[i][1] < 260 ? labs[i][1] + w / 2 : labs[i][1] - w / 2;
          if (labs[i][0] === 'Pulmonary arteries') edge = labs[i][1] + 30;
          s += ln(edge, labs[i][2], labs[i][3], labs[i][4], C.muted, 1.5, '4 4');
          s += pill(labs[i][1], labs[i][2], labs[i][0], C.bg, labs[i][5], 13);
        }
        s += circ(30, 338, 7, '#2d6f9f', C.sky, 2);
        s += txt(46, 343, 'Deoxygenated', { size: 13, fill: C.muted, anchor: 'start', weight: 700 });
        s += circ(386, 338, 7, '#c84f4f', C.coral, 2);
        s += txt(402, 343, 'Oxygenated', { size: 13, fill: C.muted, anchor: 'start', weight: 700 });
        return s + '</svg>';
      }
    }
  };
})();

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
      for (i = 0; i < 2; i++) {
        var bx = 20 + i * 36;
        s += rect(bx + 5, 78, 20, 16, 4, '#526b78', C.line, 1);
        s += rect(bx + 9, 92, 12, 14, 3, '#cfe8e4', C.line, 1);
        s += rect(bx, 104, 30, 126, 10, '#d9efec', C.line, 2);
        s += rect(bx + 4, 158, 22, 66, 7, '#8e3538', 'none', 0);
        s += rect(bx + 4, 116, 22, 34, 4, C.paper, 'none', 0);
      }
      for (i = 1; i < 6; i++) {
        s += tube(centers[i] - 19, 82, 38, 156, caps[i], i === 2 ? '#c98a4b' : '#8e3538', 0.58);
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
        s += tube(cx - 18, 38, 36, 138, labeled ? caps[i] : '#8a97a3', labeled ? (i === 1 ? '#c98a4b' : '#8e3538') : '#5f7d88', i === 0 && labeled ? 0.78 : 0.6);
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
      s += circ(470, 318, 82, C.panel2, 'none', 0);
      /* Sleeve, then a clean tapered arm running left to right. */
      s += path('M0,104 L76,96 L92,252 L0,264 Z', C.teal, 2, '#14586a', '');
      s += path('M78,100 C160,88 238,102 326,122 C400,138 462,148 520,154 L520,238 C448,244 386,250 318,258 C232,268 152,264 88,252 C76,204 74,150 78,100 Z', C.skin2, 2, C.skin, '');
      s += path('M96,126 C190,112 282,126 380,148 C438,160 486,168 520,172 L520,154 C462,148 400,138 326,122 C238,102 160,88 78,100 C76,112 76,122 76,134 Z', 'none', 0, '#d69c72', ' opacity="0.55"');
      /* Elbow crease and vein. */
      s += path('M238,112 C226,158 228,212 244,260', C.skin2, 2, 'none', ' opacity="0.65"');
      s += path('M92,198 C160,176 222,178 286,188 C360,199 438,202 516,198', '#39779e', 11, 'none', ' opacity="0.9"');
      s += path('M92,198 C160,176 222,178 286,188 C360,199 438,202 516,198', '#5d9dbc', 4, 'none', '');
      s += path('M238,182 C262,154 292,140 326,134', '#39779e', 6, 'none', ' opacity="0.65"');
      if (!labeled) { return s + '</svg>'; }
      /* Gloved anchoring thumb below the site, pulling gently down. */
      s += path('M322,360 C318,314 322,272 338,238 C348,218 372,214 384,228 C394,242 388,264 380,286 C372,312 374,338 380,360 Z', C.teal, 2, '#37b8ad', '');
      s += path('M338,238 C352,228 370,228 382,238', '#8ce8dc', 3, 'none', '');
      s += arrow(408, 252, 408, 292, C.mint, 3);
      /* Needle at about 20 degrees, hub and holder to the upper right. */
      s += ln(282, 187, 424, 135, '#d9efec', 4, '');
      s += ln(282, 187, 424, 135, C.sky, 1, '');
      s += poly('282,187 300,176 298,188', '#eefaf6', C.sky);
      s += path('M418,122 L452,110 L462,136 L428,149 Z', C.teal, 2, '#14586a', '');
      s += path('M448,104 L506,84 L518,116 L460,138 Z', C.line, 2, '#cfe8e4', ' opacity="0.92"');
      s += path('M470,97 L506,84 L518,116 L482,130 Z', 'none', 0, '#8e3538', ' opacity="0.85"');
      s += circ(284, 188, 6, C.coral, C.paper, 2);
      /* Angle guide. */
      s += ln(284, 188, 382, 188, C.amber, 2, '5 5');
      s += path('M344,188 A60,60 0 0 0 340,167', C.amber, 3, 'none', '');
      s += label(372, 176, '15–30°', { fill: C.amber, ink: C.bg, size: 14 });
      s += label(238, 66, 'Bevel up', { fill: C.teal, ink: C.bg, size: 14 });
      s += arrow(262, 80, 292, 168, C.teal, 2);
      s += txt(128, 54, 'Antecubital area', { size: 15, weight: 800 });
      s += txt(128, 76, 'vein in line', { size: 13, fill: C.muted, weight: 600 });
      s += arrow(150, 86, 178, 168, C.sky, 2);
      s += label(150, 316, 'Skin anchored', { fill: C.mint, ink: C.bg, size: 14 });
      s += arrow(222, 310, 326, 262, C.mint, 2);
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
      s += circ(260, 182, 158, C.panel2, 'none', 0);
      /* Arm, upper arm at top tapering to the wrist. */
      s += path('M196,0 C188,62 190,118 202,172 C212,220 222,288 228,360 L300,360 C304,292 312,226 322,174 C334,114 336,56 330,0 Z', C.skin2, 2, C.skin, '');
      s += path('M202,172 C240,188 286,188 322,174', C.skin2, 2, 'none', ' opacity="0.65"');
      var vein = labeled ? '#39779e' : '#6d8a96';
      var hi = labeled ? C.mint : '#6d8a96';
      /* Cephalic (left), basilic (right), median cubital crossing between. */
      s += path('M222,360 C220,300 218,244 224,196 C228,150 226,92 220,20', vein, 9, 'none', '');
      s += path('M306,360 C304,306 306,252 300,206 C296,158 300,92 306,18', vein, 9, 'none', '');
      s += path('M224,212 C248,190 276,184 301,190', hi, labeled ? 12 : 8, 'none', '');
      s += path('M228,286 C248,268 278,264 303,276', vein, 5, 'none', ' opacity="0.6"');
      if (!labeled) { return s + '</svg>'; }
      /* Artery and nerve beside the basilic vein. */
      s += path('M318,238 C314,206 314,168 318,132', C.red, 6, 'none', '');
      s += path('M328,242 C324,208 324,170 328,136', C.amber, 4, 'none', '');
      /* Tourniquet. */
      s += path('M188,58 C232,46 292,46 338,58 L336,92 C290,80 234,80 190,92 Z', C.coral, 2, '#e96f58', '');
      s += path('M336,62 C368,54 388,66 396,92 C380,98 360,96 338,88 Z', C.coral, 2, '#f08a72', '');
      s += circ(262, 193, 8, C.coral, C.paper, 3);
      s += ln(176, 92, 176, 190, C.amber, 2, '5 5');
      s += ln(166, 92, 186, 92, C.amber, 2, '') + ln(166, 190, 186, 190, C.amber, 2, '');
      s += txt(88, 62, 'Tourniquet', { size: 15, weight: 800 });
      s += txt(88, 86, '3–4 in above', { size: 13, fill: C.amber, weight: 700 });
      s += txt(88, 107, 'under 1 minute', { size: 13, fill: C.muted, weight: 600 });
      s += arrow(142, 66, 190, 70, C.coral, 2);
      s += label(92, 196, 'Cephalic', { fill: C.sky, ink: C.bg, size: 13 });
      s += arrow(140, 196, 216, 200, C.sky, 2);
      s += label(104, 306, 'Median cubital', { fill: C.mint, ink: C.bg, size: 13 });
      s += txt(104, 334, 'preferred', { size: 13, fill: C.mint, weight: 800 });
      s += arrow(170, 292, 240, 210, C.mint, 2);
      s += label(430, 176, 'Basilic', { fill: C.amber, ink: C.bg, size: 13 });
      s += txt(430, 206, 'Caution: artery', { size: 13, fill: C.muted, weight: 600 });
      s += txt(430, 227, 'and nerve nearby', { size: 13, fill: C.muted, weight: 600 });
      s += arrow(392, 182, 330, 188, C.amber, 2);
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
      /* Fingers behind the palm so the hand reads as one clean shape. */
      var fingers = [[62, 92, 34, 132], [104, 58, 36, 168], [148, 42, 36, 184], [192, 64, 34, 162]];
      var i;
      for (i = 0; i < 4; i++) {
        s += rect(fingers[i][0], fingers[i][1], fingers[i][2], fingers[i][3], 17, C.skin, C.skin2, 2);
      }
      s += path('M58,360 C58,300 56,238 66,196 C76,172 104,164 146,164 C192,164 222,176 230,202 C238,250 236,306 238,360 Z', C.skin2, 2, C.skin, '');
      s += path('M228,232 C256,216 280,220 288,242 C294,264 270,288 240,300 C232,278 229,254 228,232 Z', C.skin2, 2, C.skin, '');
      s += path('M86,238 C122,220 172,218 214,234', C.skin2, 2, 'none', ' opacity="0.55"');
      s += path('M92,286 C130,270 178,270 216,284', C.skin2, 2, 'none', ' opacity="0.45"');
      /* Heel inset. */
      s += rect(322, 42, 178, 276, 18, C.panel2, C.line, 2);
      s += path('M374,292 C356,272 354,232 364,196 C372,164 368,128 380,100 C392,76 430,72 444,96 C456,122 450,160 456,196 C462,236 460,274 442,292 C422,306 392,306 374,292 Z', C.skin2, 2, C.skin, '');
      var toes = [[378, 82, 11], [400, 70, 12], [424, 70, 11], [444, 80, 9]];
      for (i = 0; i < 4; i++) { s += circ(toes[i][0], toes[i][1], toes[i][2], C.skin, C.skin2, 2); }
      if (!labeled) { return s + '</svg>'; }
      /* Slightly off-centre pads on middle and ring fingers. */
      s += circ(174, 70, 15, 'none', C.coral, 3) + circ(174, 70, 6, C.coral, C.paper, 2);
      s += circ(130, 86, 15, 'none', C.coral, 3) + circ(130, 86, 6, C.coral, C.paper, 2);
      /* Gauze square for the first drop. */
      s += rect(246, 132, 52, 44, 8, C.paper, C.muted, 2);
      s += circ(272, 154, 7, C.red, 'none', 0);
      s += txt(150, 26, 'Middle or ring finger', { size: 14, weight: 800 });
      s += label(150, 338, 'Slightly off center', { fill: C.coral, ink: C.bg, size: 13 });
      s += txt(272, 202, 'Wipe first', { size: 13, fill: C.muted, weight: 700 });
      s += txt(272, 222, 'drop', { size: 13, fill: C.muted, weight: 700 });
      /* Medial and lateral heel zones. */
      s += path('M366,238 C360,264 366,288 384,298 C394,278 394,250 386,232 C378,228 370,230 366,238 Z', C.mint, 2, C.mint, ' opacity="0.82"');
      s += path('M454,238 C460,264 454,288 436,298 C426,278 426,250 434,232 C442,228 450,230 454,238 Z', C.mint, 2, C.mint, ' opacity="0.82"');
      s += txt(411, 28, 'Infant heel', { size: 14, weight: 800 });
      s += txt(411, 340, 'Medial / lateral plantar', { size: 13, fill: C.mint, weight: 700 });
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
      s += rect(348, 224, 78, 82, 7, C.paper, C.muted, 1);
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
      s += circ(162, 178, 140, C.panel2, C.line, 2);
      s += circ(162, 178, 112, C.dark, C.line, 2);
      s += circ(162, 178, 34, C.panel2, C.line, 2);
      s += circ(162, 178, 12, labeled ? C.teal : '#8a97a3', 'none', 0);
      var slots = [];
      for (i = 0; i < 8; i++) {
        a = i * Math.PI / 4 + Math.PI / 8;
        slots.push([162 + Math.cos(a) * 78, 178 + Math.sin(a) * 78]);
      }
      if (labeled) {
        s += ln(slots[0][0], slots[0][1], slots[4][0], slots[4][1], C.teal, 2, '6 6');
        s += ln(slots[2][0], slots[2][1], slots[6][0], slots[6][1], C.coral, 2, '6 6');
      }
      for (i = 0; i < 8; i++) {
        x = slots[i][0]; y = slots[i][1];
        var active = labeled && (i === 0 || i === 2 || i === 4 || i === 6);
        var cap = !active ? '#5f7d88' : (i === 0 || i === 4 ? C.teal : C.coral);
        s += circ(x, y, 20, C.panel, C.line, 2);
        s += circ(x, y, active ? 14 : 11, cap, active ? C.paper : 'none', active ? 2 : 0);
        s += circ(x - 4, y - 4, 3, C.paper, 'none', 0);
      }
      /* Specimen rows. */
      s += rect(330, 36, 172, 252, 16, C.panel2, C.line, 1);
      var fills = ['#e6c878', '#d95f63', '#efe3cf'];
      for (i = 0; i < 3; i++) {
        y = 58 + i * 78;
        s += tube(350, y, 28, 64, labeled ? '#d9a441' : '#8a97a3', labeled ? fills[i] : '#5f7d88', 0.66);
      }
      if (!labeled) { return s + '</svg>'; }
      s += txt(392, 82, 'Normal', { size: 14, anchor: 'start', weight: 800 });
      s += txt(392, 103, 'serum', { size: 13, anchor: 'start', fill: C.muted, weight: 600 });
      s += txt(392, 160, 'Hemolyzed', { size: 14, anchor: 'start', fill: '#ff9a92', weight: 800 });
      s += txt(392, 181, 'pink / red', { size: 13, anchor: 'start', fill: C.muted, weight: 600 });
      s += txt(392, 238, 'Lipemic', { size: 14, anchor: 'start', weight: 800 });
      s += txt(392, 259, 'milky', { size: 13, anchor: 'start', fill: C.muted, weight: 600 });
      s += label(162, 28, 'Balanced opposite', { fill: C.teal, ink: C.bg, size: 13 });
      s += txt(162, 340, 'Caps on  •  serum clots first', { size: 13, fill: C.amber, weight: 800 });
      s += txt(416, 322, 'Specimen look', { size: 13, fill: C.muted, weight: 700 });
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
      s += circ(150, 190, 148, C.panel2, 'none', 0);
      var xs = labeled ? [48, 168] : [132, 272];
      for (i = 0; i < 2; i++) {
        var x = xs[i];
        var band = !labeled ? '#8a97a3' : (i === 0 ? C.teal : C.amber);
        s += rect(x + 22, 58, 52, 30, 7, '#526b78', C.line, 2);
        s += rect(x + 34, 86, 28, 24, 5, '#cfe8e4', C.line, 1);
        s += rect(x, 106, 96, 214, 20, '#d9efec', C.line, 2);
        s += rect(x + 8, 196, 80, 112, 14, labeled ? '#7e3034' : '#5f7d88', 'none', 0);
        s += rect(x + 10, 126, 76, 82, 8, C.paper, 'none', 0);
        s += rect(x + 10, 126, 76, 14, 7, band, 'none', 0);
        s += ln(x + 22, 182, x + 74, 182, '#c9bda9', 4, '');
        if (labeled) {
          s += txt(x + 48, 166, i === 0 ? 'Aerobic' : 'Anaerobic', { size: 13, fill: C.dark, weight: 800 });
          /* Fill-level guide. */
          s += ln(x + 4, 196, x + 92, 196, C.amber, 2, '5 4');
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
        s += circ(334, y, 16, rows[i][2], C.bg, 3);
        s += path('M' + (326) + ',' + y + ' L332,' + (y + 7) + ' L344,' + (y - 8), C.bg, 4, 'none', '');
        s += txt(364, rows[i][1] ? y - 2 : y + 5, rows[i][0], { size: 15, anchor: 'start', weight: 800 });
        if (rows[i][1]) { s += txt(364, y + 20, rows[i][1], { size: 14, anchor: 'start', fill: C.muted, weight: 700 }); }
      }
      s += txt(156, 346, 'Generic bottles — systems vary', { size: 13, fill: C.muted, weight: 700 });
      return s + '</svg>';
    }
  }
};


  /* Coverage diagrams added Dec 11, 2026. Same leak rule: blank art is
     neutral, identical where a difference would give the answer away,
     and contains no text, numbers, arrows, or highlighted sites. */
  function heartShape(x, y, s, fill) {
    return path('M' + x + ',' + (y + 38 * s) + ' C' + (x - 52 * s) + ',' + (y + 2 * s) + ' ' +
      (x - 38 * s) + ',' + (y - 42 * s) + ' ' + (x - 12 * s) + ',' + (y - 42 * s) + ' C' +
      (x - 3 * s) + ',' + (y - 42 * s) + ' ' + x + ',' + (y - 34 * s) + ' ' + x + ',' + (y - 28 * s) +
      ' C' + x + ',' + (y - 34 * s) + ' ' + (x + 3 * s) + ',' + (y - 42 * s) + ' ' + (x + 12 * s) +
      ',' + (y - 42 * s) + ' C' + (x + 38 * s) + ',' + (y - 42 * s) + ' ' + (x + 52 * s) + ',' +
      (y + 2 * s) + ' ' + x + ',' + (y + 38 * s) + ' Z', 'none', 0, fill);
  }
  function torso(x, y, w, h, fill) {
    return circ(x + w / 2, y + 22, 20, C.skin, 'none', 0) +
      path('M' + (x + 18) + ',' + (y + h) + ' L' + (x + 24) + ',' + (y + 72) + ' Q' + (x + w / 2) +
      ',' + (y + 42) + ' ' + (x + w - 24) + ',' + (y + 72) + ' L' + (x + w - 18) + ',' + (y + h) + ' Z',
      'none', 0, fill || C.panel2);
  }
  function beat(x, y, s, color, kind) {
    var d = 'M' + x + ',' + y + ' L' + (x + 14 * s) + ',' + y;
    if (kind === 'pvc') d += ' L' + (x + 22 * s) + ',' + (y + 26 * s) + ' L' + (x + 34 * s) + ',' + (y - 30 * s) + ' L' + (x + 46 * s) + ',' + y;
    else if (kind === 'spike') d += ' L' + (x + 24 * s) + ',' + y + ' L' + (x + 26 * s) + ',' + (y - 34 * s) + ' L' + (x + 28 * s) + ',' + y + ' L' + (x + 52 * s) + ',' + y;
    else if (kind === 'st') d += ' Q' + (x + 20 * s) + ',' + (y - 10 * s) + ' ' + (x + 26 * s) + ',' + y + ' L' + (x + 32 * s) + ',' + (y - 36 * s) + ' L' + (x + 38 * s) + ',' + (y + 12 * s) + ' Q' + (x + 50 * s) + ',' + (y + 16 * s) + ' ' + (x + 62 * s) + ',' + y;
    else d += ' Q' + (x + 20 * s) + ',' + (y + (kind === 'junctional' ? 10 : -10) * s) + ' ' + (x + 26 * s) + ',' + y + ' L' + (x + 32 * s) + ',' + (y - 36 * s) + ' L' + (x + 38 * s) + ',' + (y + 6 * s) + ' Q' + (x + 50 * s) + ',' + (y - 14 * s) + ' ' + (x + 62 * s) + ',' + y;
    return path(d, color, 3, 'none');
  }
  function coverageDiagram(title, alt, blankAlt, caption, art, rows) {
    return { title: title, alt: alt, blankAlt: blankAlt, caption: caption,
      svg: function (labeled) {
        var s = '<svg viewBox="0 0 520 360" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">';
        s += rect(0, 0, 520, 360, 18, C.panel, 'none', 0) + circ(150, 180, 150, C.panel2, 'none', 0);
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
      function (l) { var s = '', xs = [62, 150, 238], hs = [92, 140, 196], i;
        for (i = 0; i < 3; i++) { s += torso(xs[i] - 38, 292 - hs[i], 76, hs[i], l ? [C.teal, C.sky, C.amber][i] : '#28505f');
          s += heartShape(xs[i], 292 - hs[i] + 86, .42, l ? C.red : NEUTRAL); } return s; },
      [['Infant', 'about 80 to 160', C.teal], ['Young child', 'roughly 80 to 120', C.sky], ['Adult', '60 to 100 a minute', C.amber], ['Fever and sleep', 'shift every range', C.coral]]),
    korotkoff: coverageDiagram('Korotkoff sounds and blood pressure',
      'Arm cuff and gauge showing first tapping as systolic and silence as diastolic.',
      'Unlabeled arm cuff and neutral gauge with no needle marks.',
      'Phase 1 tapping is systolic; phase 5 silence is diastolic in adults.',
      function (l) { var s = rect(34, 196, 220, 62, 30, C.skin, 'none', 0) + rect(66, 184, 92, 86, 16, l ? C.teal : NEUTRAL, C.bg, 3) +
          circ(214, 104, 62, C.paper, C.line, 3) + circ(214, 104, 8, C.dark, 'none', 0) +
          path('M158,196 C190,160 196,150 206,158', C.dark, 5, 'none');
        if (l) { s += ln(214, 104, 176, 66, C.red, 4) + ln(214, 104, 252, 128, C.sky, 4);
          s += circ(196, 286, 24, C.dark, C.teal, 3) + path('M196,262 C196,220 240,220 238,268', C.teal, 4, 'none'); } return s; },
      [['Phase 1 tap', 'systolic pressure', C.red], ['Muffling', 'phase 4, special cases', C.amber], ['Phase 5 silence', 'diastolic pressure', C.sky], ['Right cuff size', 'arm supported, still', C.teal]]),
    opqrst: coverageDiagram('Asking about chest pain',
      'Torso with a heart and the six OPQRST chest pain questions.',
      'Unlabeled torso with a neutral heart.',
      'Onset, provocation, quality, radiation, severity, and time.',
      function (l) { var s = torso(72, 52, 164, 252, l ? '#17566b' : '#28505f') + heartShape(154, 168, .9, l ? C.red : NEUTRAL);
        if (l) s += path('M196,150 C238,132 252,104 246,76', C.amber, 4, 'none') + circ(246, 72, 8, C.amber, 'none', 0); return s; },
      [['Onset', 'when it began', C.teal], ['Provocation', 'what changes it', C.mint], ['Quality', 'how it feels', C.sky], ['Radiation', 'where it spreads', C.amber], ['Severity', 'zero to ten', C.coral], ['Time', 'how long it lasts', C.red]]),
    cpr: coverageDiagram('Adult CPR values',
      'Hands compressing the center of a chest, with current rate, depth, and ratio.',
      'Unlabeled torso with neutral hands at the center of the chest.',
      'Current American Heart Association adult guidance: fast, deep enough, full recoil, short pauses.',
      function (l) { var s = rect(28, 218, 252, 54, 26, '#28505f', 'none', 0) + circ(56, 196, 28, C.skin, 'none', 0) +
          rect(82, 182, 150, 58, 28, l ? C.sky : '#17566b', 'none', 0) + heartShape(154, 212, .5, l ? C.red : NEUTRAL) +
          rect(128, 150, 54, 24, 12, C.skin, C.skin2, 2) + rect(138, 62, 16, 96, 8, C.skin, 'none', 0) + rect(160, 62, 16, 96, 8, C.skin, 'none', 0);
        if (l) s += arrow(238, 96, 238, 168, C.amber, 4) + arrow(262, 168, 262, 96, C.teal, 4); return s; },
      [['100 to 120', 'compressions a minute', C.teal], ['2 to 2.4 inches', 'adult depth, no more', C.amber], ['Full recoil', 'pauses under 10 sec', C.mint], ['30 to 2', 'compressions to breaths', C.coral]]),
    monitors: coverageDiagram('Holter, event, and stress testing',
      'Portable recorder, event button, and treadmill with what each test is for.',
      'Three unlabeled neutral devices.',
      'Continuous for a day or so, triggered over weeks, or provoked under supervision.',
      function (l) { var s = rect(44, 58, 92, 122, 16, l ? C.teal : NEUTRAL, C.bg, 3) + rect(60, 78, 60, 48, 8, C.dark, 'none', 0) +
          circ(206, 100, 42, l ? C.amber : NEUTRAL, C.bg, 3) + circ(206, 100, 20, C.panel, 'none', 0) +
          path('M42,292 L238,292 L262,322 L30,322 Z', 'none', 0, '#28505f') + ln(226, 292, 246, 196, C.line, 7) + rect(202, 176, 76, 34, 10, l ? C.sky : NEUTRAL, 'none', 0);
        if (l) s += beat(64, 104, .75, C.mint, 'normal') + torso(96, 132, 76, 158, C.coral); return s; },
      [['Holter', 'continuous, diary, dry', C.teal], ['Event monitor', 'rare symptoms, weeks', C.amber], ['Stress test', 'shoes, light meal', C.sky], ['Medicines', 'only as clinician says', C.coral]]),
    coronary: coverageDiagram('Coronary arteries and Bachmann bundle',
      'Heart with left anterior descending, right coronary, and circumflex arteries, plus the interatrial Bachmann bundle.',
      'Unlabeled heart with neutral vessels.',
      'Anterior, inferior, and lateral walls have different usual arteries; dominance varies.',
      function (l) { var s = heartShape(152, 190, 2.1, l ? '#a33d42' : '#5f7d88');
        var a = l ? C.amber : NEUTRAL, b = l ? C.sky : NEUTRAL, c = l ? C.mint : NEUTRAL;
        s += path('M152,108 C146,170 150,220 154,268', a, 6, 'none') + path('M152,150 L104,178 M151,196 L202,222 M153,232 L112,252', a, 4, 'none');
        s += path('M112,104 C72,140 76,206 116,248', b, 6, 'none') + path('M192,104 C232,126 238,170 216,204', c, 6, 'none');
        if (l) s += circ(116, 66, 24, C.coral, 'none', 0) + circ(188, 66, 24, C.coral, 'none', 0) + path('M116,58 Q152,34 188,58', C.paper, 5, 'none');
        return s; },
      [['L. ant. descending', 'anterior and septum', C.amber], ['Right coronary', 'usually inferior', C.sky], ['Circumflex', 'lateral wall', C.mint], ['Bachmann bundle', 'to the left atrium', C.coral]]),
    leadSystem: coverageDiagram('Einthoven, Wilson, and lead colors',
      'Limb triangle with American lead colors, Einthoven law, and the Wilson central terminal.',
      'Neutral triangle with identical gray points and no colors.',
      'Confirm printed labels too: international colors differ from American ones.',
      function (l) { var pts = [[70, 82], [234, 82], [152, 272]], s = '', i;
        s += path('M70,82 L234,82 L152,272 Z', C.line, 4, 'rgba(255,255,255,.04)') + heartShape(152, 168, .8, l ? C.red : NEUTRAL);
        var cols = l ? ['#f7f0e6', '#18242c', C.red] : [NEUTRAL, NEUTRAL, NEUTRAL];
        for (i = 0; i < 3; i++) s += circ(pts[i][0], pts[i][1], 20, cols[i], C.paper, 3);
        s += circ(70, 272, 16, l ? '#2e9e6b' : NEUTRAL, C.paper, 3); return s; },
      [['Right arm white', 'left arm black', C.teal], ['Left leg red', 'right leg green ground', C.red], ['Lead II = I + III', 'Einthoven law', C.amber], ['Wilson terminal', 'average of 3 limbs', C.sky]]),
    specialLeads: coverageDiagram('Dextrocardia and modified leads',
      'Torso with an offset heart and reminders that modified placements follow protocol and are labeled.',
      'Unlabeled torso with a neutral centered heart and no electrode dots.',
      'Exclude arm reversal first. Modified placements follow protocol and are always labeled.',
      function (l) { var s = torso(66, 48, 176, 264, l ? '#17566b' : '#28505f');
        s += heartShape(l ? 104 : 154, 172, .9, l ? C.red : NEUTRAL);
        if (l) { s += rect(176, 236, 76, 42, 8, C.paper, 'none', 0) +
          ln(188, 252, 240, 252, C.dark, 4) + ln(188, 266, 224, 266, C.dark, 4); } return s; },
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
      function (l) { var s = '', xs = [82, 222, 82, 222], ys = [102, 102, 252, 252], i, j;
        for (i = 0; i < 4; i++) { s += circ(xs[i], ys[i], 52, l ? '#c94b50' : NEUTRAL, C.bg, 3) + circ(xs[i], ys[i], 26, l ? '#a33d42' : '#5f7d88', 'none', 0);
          if (l && i < 3) for (j = 0; j < 8; j++) { var a = j * Math.PI / 4;
            s += circ(xs[i] + Math.cos(a) * 56, ys[i] + Math.sin(a) * 56, 7, (i === 1 || (i === 2 && j % 2)) ? C.sky : C.amber, 'none', 0); } } return s; },
      [['A: anti-B', 'B: anti-A', C.amber], ['AB: both antigens', 'neither antibody', C.sky], ['O: neither antigen', 'both antibodies', C.coral], ['Rh D exposure', 'can form anti-D', C.teal]]),
    hemostasis: coverageDiagram('How bleeding stops',
      'Vessel narrowing, platelet plug, fibrin clot, and fibrinolysis.',
      'Four identical neutral vessel sections.',
      'Vasoconstriction, platelets, fibrin, then cleanup.',
      function (l) { var s = '', i;
        for (i = 0; i < 4; i++) { var y = 66 + i * 76, gap = l ? [44, 30, 14, 26][i] : 34;
          s += rect(36, y - 26, 236, 52, 24, l ? '#a33d42' : '#5f7d88', 'none', 0) + rect(36, y - gap / 2, 236, gap, gap / 2, C.panel, 'none', 0);
          if (l && i > 0) { var j; for (j = 0; j < 9; j++) s += circ(118 + (j % 3) * 28, y - 12 + Math.floor(j / 3) * 12, 7, i === 3 ? NEUTRAL : C.amber, 'none', 0);
            if (i === 2) s += path('M104,' + y + ' L204,' + (y - 16) + ' M104,' + (y - 16) + ' L204,' + (y + 14) + ' M104,' + (y + 14) + ' L204,' + y, C.paper, 3, 'none'); } } return s; },
      [['Vessel narrows', 'vasoconstriction', C.teal], ['Platelet plug', 'seals the gap', C.amber], ['Fibrin clot', 'thrombin, fibrinogen', C.coral], ['Fibrinolysis', 'breaks clot down', C.sky]]),
    infectionChain: coverageDiagram('Chain of infection and quality',
      'Six linked circles for the chain of infection, with hand hygiene breaking transmission.',
      'Six identical neutral linked circles.',
      'Break one link and infection cannot spread that way.',
      function (l) { var s = '', i, cols = [C.teal, C.mint, C.sky, C.amber, C.coral, C.red];
        for (i = 0; i < 6; i++) { var a = i * Math.PI / 3 - Math.PI / 2, x = 154 + Math.cos(a) * 104, y = 180 + Math.sin(a) * 104;
          s += circ(x, y, 34, 'none', l ? cols[i] : NEUTRAL, 8); }
        if (l) s += path('M126,196 Q154,150 182,196 L172,226 Q154,238 136,226 Z', 'none', 0, C.skin); return s; },
      [['Agent, reservoir', 'portal of exit', C.teal], ['Transmission', 'hands carry it', C.amber], ['Entry, host', 'last two links', C.coral], ['Hand hygiene', 'breaks transmission', C.mint]]),
    sitesAvoid: coverageDiagram('Sites and veins to avoid',
      'Arms marked for fistula, sclerosed vein, edema, and infusing line.',
      'Two unlabeled neutral arms with nothing marked.',
      'Protected arms and hardened veins are left alone; assess another site.',
      function (l) { var s = rect(38, 92, 232, 58, 29, C.skin, 'none', 0) + rect(38, 222, 232, 58, 29, C.skin, 'none', 0);
        if (l) { s += path('M60,122 C130,104 190,140 250,118', C.sky, 7, 'none') + circ(96, 120, 22, 'none', C.red, 5) +
          path('M60,252 C130,238 190,266 250,248', '#7d5a78', 7, 'none');
          [[96, 120], [206, 124], [128, 252], [228, 252]].forEach(function (p) { s += ln(p[0] - 14, p[1] - 14, p[0] + 14, p[1] + 14, C.red, 5) + ln(p[0] + 14, p[1] - 14, p[0] - 14, p[1] + 14, C.red, 5); }); } return s; },
      [['Fistula or graft', 'dialysis team only', C.red], ['Sclerosed vein', 'hard and cordlike', C.amber], ['Edema, hematoma', 'burns, scars too', C.coral], ['Infusing line', 'use the other arm', C.sky]]),
    collectionDetails: coverageDiagram('Inversions, gauges, capillary order',
      'Tubes with inversion counts, needle gauges, and capillary order.',
      'Neutral gray tubes with no cap colors or needles.',
      'Manufacturer instructions win. Invert gently, never shake.',
      function (l) { var s = '', caps = ['#5cc8ff', '#d9a441', '#2e9e6b', '#9b7ed9'], i;
        for (i = 0; i < 4; i++) s += tube(46 + i * 62, 76, 42, 190, l ? caps[i] : NEUTRAL, l ? '#7e3034' : '#5f7d88', .62);
        if (l) s += path('M62,310 Q154,278 246,310', C.teal, 4, 'none') + arrow(232, 304, 250, 312, C.teal, 3); return s; },
      [['Citrate 3 to 4', 'serum about 5', C.sky], ['EDTA 8 to 10', 'heparin, fluoride too', C.mint], ['21G routine, 23G', 'small or fragile veins', C.amber], ['Gases, EDTA, others', 'capillary, serum last', C.coral]]),
    urinalysis: coverageDiagram('Clean-catch urinalysis',
      'Sterile cup and dipstick, with clean-catch and storage steps.',
      'Unlabeled neutral cup and plain strip.',
      'Midstream, sterile cup, tested promptly or refrigerated by policy.',
      function (l) { var s = rect(66, 108, 128, 176, 18, '#d9efec', C.line, 3) + rect(58, 82, 144, 34, 10, l ? C.teal : NEUTRAL, 'none', 0) +
          rect(78, 196, 104, 76, 12, l ? '#e6c878' : '#5f7d88', 'none', 0) + rect(232, 62, 22, 238, 8, C.paper, C.line, 2), i;
        if (l) for (i = 0; i < 6; i++) s += rect(236, 82 + i * 36, 14, 20, 3, [C.teal, C.amber, C.coral, C.sky, C.mint, C.red][i], 'none', 0);
        return s; },
      [['Clean first', 'hands and site', C.teal], ['Start in toilet', 'collect midstream', C.sky], ['Sterile cup', 'touch nothing inside', C.amber], ['Test or refrigerate', 'about two hours warm', C.coral]]),
    specialSpecimens: coverageDiagram('Smears, newborn spots, donors',
      'Blood smear slide, newborn screening card, and donor bag with key rules.',
      'Neutral slide, plain card circles, and gray bag.',
      'Feathered edge, one saturated drop, donor and pediatric limits.',
      function (l) { var s = rect(36, 66, 170, 58, 8, '#d9efec', C.line, 2) + rect(36, 168, 150, 128, 12, C.paper, 'none', 0) +
          rect(216, 178, 62, 104, 20, l ? '#7e3034' : NEUTRAL, C.bg, 3), i;
        if (l) s += path('M58,82 L150,88 L196,95 L150,104 L58,110 Z', 'none', 0, '#c94b50');
        for (i = 0; i < 4; i++) s += circ(78 + (i % 2) * 66, 204 + Math.floor(i / 2) * 58, 22, l ? '#7e3034' : 'none', NEUTRAL, 2);
        return s; },
      [['Feathered edge', 'smear monolayer', C.teal], ['One free drop', 'saturate, air-dry flat', C.coral], ['Donor 110 lb', '56 days, hemoglobin', C.amber], ['Child volume limits', 'by weight, microtubes', C.sky]]),
    specimenFlow: coverageDiagram('Cold, dark, critical, and tracked',
      'Chilled and shielded tubes, a laboratory screen, and a sealed legal specimen.',
      'Neutral tubes, blank screen, and plain container.',
      'Temperature, light, read-back, barcodes, and seals all protect results.',
      function (l) { var s = tube(52, 70, 44, 150, l ? C.sky : NEUTRAL, l ? '#7e3034' : '#5f7d88', .6) +
          tube(126, 70, 44, 150, l ? '#d9a441' : NEUTRAL, l ? '#3a3f4a' : '#5f7d88', .6) +
          rect(202, 66, 82, 104, 12, C.dark, C.line, 3) + rect(58, 252, 196, 58, 16, '#d9efec', C.line, 2);
        if (l) { s += path('M44,238 L104,238 L94,262 L54,262 Z', 'none', 0, C.sky);
          var i; for (i = 0; i < 7; i++) s += rect(216 + i * 9, 92, i % 2 ? 3 : 6, 52, 0, C.paper, 'none', 0);
          s += rect(136, 244, 40, 74, 6, C.red, 'none', 0); } return s; },
      [['Thermolabile', 'chill, deliver fast', C.sky], ['Photosensitive', 'shield from light', C.amber], ['Critical value', 'read-back, document', C.red], ['LIS and seals', 'mismatch stops testing', C.teal]]),
    arterial: coverageDiagram('Arterial puncture response',
      'Arm with firm pressure held over the puncture site.',
      'Unlabeled neutral arm.',
      'Bright red pulsing flow: stop, press firmly longer, report, document.',
      function (l) { var s = rect(30, 178, 250, 66, 33, C.skin, 'none', 0);
        if (l) s += path('M44,212 C120,196 190,228 266,206', C.red, 7, 'none') + rect(126, 164, 58, 42, 10, C.paper, 'none', 0) +
          rect(140, 78, 18, 96, 9, C.skin, 'none', 0) + rect(164, 78, 18, 96, 9, C.skin, 'none', 0);
        return s; },
      [['Bright red, pulsing', 'likely an artery', C.red], ['Needle out', 'do not keep filling', C.amber], ['Firm pressure', 'held longer', C.teal], ['Report, document', 'check the site', C.sky]]),
    posteriorLeads: coverageDiagram('Posterior leads V7 to V9',
      'Back view of a torso with V7 on the left posterior axillary line, V8 at the tip and midscapular line of the left scapula, and V9 in the left paraspinal region, all at the horizontal level of V6.',
      'Unlabeled neutral back of a torso with no electrode dots, spine, or shoulder blades.',
      'Back view, patient left on the left. Half a millimeter or more of ST elevation in V7 to V9 can indicate posterior injury.',
      function (l) { var s = torso(66, 48, 176, 264, l ? '#17566b' : '#28505f');
        if (l) {
          s += path('M98,104 L140,112 L118,192 Z', C.line, 3, 'rgba(255,255,255,.07)') +
            path('M210,104 L168,112 L190,192 Z', C.line, 3, 'rgba(255,255,255,.07)') +
            ln(154, 92, 154, 304, C.muted, 3, '2 8') + ln(62, 200, 246, 200, C.sky, 2.5, '6 6');
          var dots = [[90, 'V7', C.teal], [116, 'V8', C.amber], [140, 'V9', C.coral]], i;
          for (i = 0; i < 3; i++) s += circ(dots[i][0], 200, 13, dots[i][2], C.bg, 3) +
            txt(dots[i][0], 204, dots[i][1], { size: 11, fill: C.bg, weight: 800 });
          s += txt(96, 334, 'patient left', { size: 12, fill: C.muted, weight: 700 }) +
            txt(216, 334, 'back view', { size: 12, fill: C.muted, weight: 700 });
        } return s; },
      [['V7 axillary', 'left posterior line', C.teal], ['V8 midscapular', 'tip of left scapula', C.amber], ['V9 paraspinal', 'left of the spine', C.coral], ['Level of V6', 'one horizontal line', C.sky], ['Relabel wires', 'moved V4 to V6', C.mint], ['ST down V1 to V3', 'suspect posterior', C.red]])
  };

  var DIAGRAMS = {};
  [EKG_DIAGRAMS, CPT_DIAGRAMS, EXTRA_DIAGRAMS].forEach(function (set) {
    Object.keys(set).forEach(function (k) { DIAGRAMS[k] = set[k]; });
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

  root.QUIZ_VISUALS = { diagrams: DIAGRAMS, questions: QUESTIONS, flashcards: FLASHCARDS };
})(typeof window !== 'undefined' ? window : globalThis);
