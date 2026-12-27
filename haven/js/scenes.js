/*
  Concept illustrations used in place of photography until real
  property photos exist. Every image drawn here is labelled
  "Concept image" on the page (see config.preview.conceptImages).

  draw(scene, tone) returns an SVG string. Scenes are composed on a
  1200 x 900 canvas with the subject kept in the middle, so they crop
  well to landscape, square and portrait frames.
*/
(function () {
  var T = [
    { sky: ['#c9d6d3', '#f3e9d6'], wall: '#efe7da', wallS: '#e0d3bf', floor: '#9a4a32', floorL: '#b8694c', wood: '#7a5a3e', woodD: '#563e2a', tex: '#f8f6f0', texS: '#e2d7c6', acc: '#8A3B22', plant: '#5f6b4a', hill: '#b7b19f', hill2: '#9d9682', light: '#fff6e2', stone: '#6d675b' },
    { sky: ['#e3bf8e', '#f6e6c8'], wall: '#e9dccb', wallS: '#d6c3a9', floor: '#8e4129', floorL: '#b05e40', wood: '#806449', woodD: '#5b4430', tex: '#f8f3ea', texS: '#e2d3bd', acc: '#C49A68', plant: '#5b6644', hill: '#c6a87f', hill2: '#a98a63', light: '#fff0d4', stone: '#5f594d' },
    { sky: ['#6e5442', '#d8a873'], wall: '#d9c8b2', wallS: '#c1ab90', floor: '#7a3a26', floorL: '#98523a', wood: '#5f4631', woodD: '#41301f', tex: '#efe6d8', texS: '#d5c4ac', acc: '#8A3B22', plant: '#4c5638', hill: '#a07d5a', hill2: '#7f6247', light: '#f7d8a8', stone: '#4f4a40' },
    { sky: ['#c6cebf', '#ece8dc'], wall: '#e7e3d8', wallS: '#d2cdbf', floor: '#93553c', floorL: '#b07156', wood: '#7d6450', woodD: '#5a4738', tex: '#f8f6f0', texS: '#dedacb', acc: '#806449', plant: '#56634a', hill: '#adb09b', hill2: '#929580', light: '#fbf6e6', stone: '#5d5a50' }
  ];
  var uid = 0;

  function boulder(cx, cy, rx, ry, c, s) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + c + '"/>' +
      '<path d="M' + cx + ' ' + (cy - ry) + 'A' + rx + ' ' + ry + ' 0 0 1 ' + cx + ' ' + (cy + ry) + 'Z" fill="' + s + '" opacity=".55"/>';
  }
  function msasa(x, y, s, c, flush) {
    var w = 120 * s, h = 38 * s;
    return '<g fill="' + c + '"><rect x="' + (x - 6 * s) + '" y="' + (y - 10) + '" width="' + (12 * s) + '" height="' + (150 * s) + '"/>' +
      '<path d="M' + x + ' ' + (y + 40 * s) + 'L' + (x - 50 * s) + ' ' + y + 'M' + x + ' ' + (y + 52 * s) + 'L' + (x + 46 * s) + ' ' + (y + 6 * s) + '" stroke="' + c + '" stroke-width="' + (8 * s) + '"/>' +
      '<ellipse cx="' + x + '" cy="' + (y - 8 * s) + '" rx="' + w + '" ry="' + h + '"/>' +
      '<ellipse cx="' + (x - 50 * s) + '" cy="' + (y - 24 * s) + '" rx="' + (60 * s) + '" ry="' + (22 * s) + '"/>' +
      (flush ? '<ellipse cx="' + (x + 40 * s) + '" cy="' + (y - 26 * s) + '" rx="' + (52 * s) + '" ry="' + (18 * s) + '" fill="' + flush + '" opacity=".85"/>' : '') +
      '</g>';
  }
  function skyGrad(id, t) {
    return '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + t.sky[0] + '"/><stop offset="1" stop-color="' + t.sky[1] + '"/></linearGradient>';
  }
  // a view through a window: sky, hills, a msasa tree
  function view(x, y, w, h, t, id) {
    return '<clipPath id="c' + id + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/></clipPath>' +
      '<g clip-path="url(#c' + id + ')"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="url(#g' + id + ')"/>' +
      '<path d="M' + x + ' ' + (y + h * .62) + 'Q' + (x + w * .4) + ' ' + (y + h * .5) + ' ' + (x + w) + ' ' + (y + h * .6) + 'V' + (y + h) + 'H' + x + 'Z" fill="' + t.hill + '"/>' +
      '<path d="M' + x + ' ' + (y + h * .8) + 'Q' + (x + w * .6) + ' ' + (y + h * .7) + ' ' + (x + w) + ' ' + (y + h * .78) + 'V' + (y + h) + 'H' + x + 'Z" fill="' + t.plant + '" opacity=".8"/>' +
      msasa(x + w * .62, y + h * .55, w / 360, t.woodD) + '</g>';
  }
  function windowFrame(x, y, w, h, t) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="none" stroke="' + t.wood + '" stroke-width="16"/>' +
      '<path d="M' + (x + w / 2) + ' ' + y + 'V' + (y + h) + 'M' + x + ' ' + (y + h * .45) + 'H' + (x + w) + '" stroke="' + t.wood + '" stroke-width="8"/>' +
      '<rect x="' + (x - 18) + '" y="' + (y + h) + '" width="' + (w + 36) + '" height="16" fill="' + t.woodD + '"/>';
  }
  function room(t, floorY) {
    return '<rect width="1200" height="900" fill="' + t.wall + '"/>' +
      '<rect y="' + floorY + '" width="1200" height="' + (900 - floorY) + '" fill="' + t.floor + '"/>' +
      '<rect y="' + floorY + '" width="1200" height="6" fill="' + t.floorL + '"/>';
  }
  function plant(x, y, t, s) {
    s = s || 1;
    var leaves = '';
    for (var i = 0; i < 7; i++) {
      var a = -70 + i * 23;
      leaves += '<ellipse cx="' + x + '" cy="' + (y - 70 * s) + '" rx="' + (16 * s) + '" ry="' + (70 * s) + '" fill="' + t.plant + '" opacity="' + (0.75 + (i % 3) * .08) + '" transform="rotate(' + a + ' ' + x + ' ' + y + ')"/>';
    }
    return leaves + '<path d="M' + (x - 44 * s) + ' ' + y + 'H' + (x + 44 * s) + 'L' + (x + 34 * s) + ' ' + (y + 90 * s) + 'H' + (x - 34 * s) + 'Z" fill="' + t.wallS + '"/>' +
      '<path d="M' + x + ' ' + y + 'H' + (x + 44 * s) + 'L' + (x + 34 * s) + ' ' + (y + 90 * s) + 'H' + x + 'Z" fill="' + t.woodD + '" opacity=".18"/>';
  }
  function basket(x, y, r, t) {
    var zig = '', n = 14;
    for (var i = 0; i < n; i++) {
      var x0 = x - r + (2 * r / n) * i;
      zig += 'L' + (x0 + r / n) + ' ' + (y - r * .18) + 'L' + (x0 + 2 * r / n) + ' ' + y;
    }
    return '<ellipse cx="' + (x + 10) + '" cy="' + (y + r * .9) + '" rx="' + r + '" ry="' + (r * .2) + '" fill="#30291F" opacity=".14"/>' +
      '<path d="M' + (x - r) + ' ' + (y - r * .5) + 'H' + (x + r) + 'L' + (x + r * .82) + ' ' + (y + r * .9) + 'H' + (x - r * .82) + 'Z" fill="' + t.acc + '" opacity=".9"/>' +
      '<path d="M' + (x - r * .95) + ' ' + y + zig.replace(/^L/, 'L') + '" fill="none" stroke="' + t.woodD + '" stroke-width="5" transform="translate(0 ' + (r * .15) + ')"/>' +
      '<path d="M' + x + ' ' + (y - r * .5) + 'H' + (x + r) + 'L' + (x + r * .82) + ' ' + (y + r * .9) + 'H' + x + 'Z" fill="#30291F" opacity=".12"/>';
  }
  function lightPatch(pts, t, o) {
    return '<polygon points="' + pts + '" fill="' + t.light + '" opacity="' + (o || .22) + '"/>';
  }

  var S = {
    bedroom: function (t, id) {
      return room(t, 640) +
        view(700, 140, 260, 360, t, id) + windowFrame(700, 140, 260, 360, t) +
        lightPatch('700,640 960,640 880,900 520,900', t) +
        '<rect x="360" y="210" width="150" height="120" fill="' + t.texS + '"/><circle cx="420" cy="270" r="34" fill="' + t.acc + '" opacity=".7"/><path d="M372 300H498" stroke="' + t.woodD + '" stroke-width="4"/>' +
        '<rect x="250" y="370" width="440" height="160" rx="8" fill="' + t.wood + '"/><rect x="470" y="370" width="220" height="160" rx="8" fill="' + t.woodD + '" opacity=".35"/>' +
        '<ellipse cx="480" cy="676" rx="300" ry="26" fill="#30291F" opacity=".18"/>' +
        '<rect x="230" y="486" width="480" height="150" rx="16" fill="' + t.tex + '"/>' +
        '<rect x="470" y="486" width="240" height="150" rx="16" fill="' + t.texS + '" opacity=".6"/>' +
        '<ellipse cx="350" cy="500" rx="86" ry="30" fill="' + t.tex + '" stroke="' + t.texS + '" stroke-width="4"/><ellipse cx="560" cy="500" rx="86" ry="30" fill="' + t.tex + '" stroke="' + t.texS + '" stroke-width="4"/>' +
        '<rect x="230" y="566" width="480" height="46" fill="' + t.acc + '" opacity=".85"/>' +
        '<rect x="230" y="632" width="480" height="24" fill="' + t.woodD + '"/>' +
        '<rect x="118" y="560" width="90" height="100" fill="' + t.wood + '"/><rect x="163" y="560" width="45" height="100" fill="' + t.woodD + '" opacity=".4"/>' +
        '<circle cx="163" cy="480" r="70" fill="' + t.light + '" opacity=".35"/><rect x="159" y="500" width="8" height="60" fill="' + t.woodD + '"/>' +
        '<path d="M133 460H193L205 506H121Z" fill="' + t.light + '"/>' +
        basket(1030, 660, 56, t);
    },
    bathroom: function (t, id) {
      var grid = '';
      for (var gx = 0; gx <= 1200; gx += 64) grid += '<path d="M' + gx + ' 380V690" stroke="' + t.wall + '" stroke-width="3" opacity=".7"/>';
      for (var gy = 380; gy <= 690; gy += 64) grid += '<path d="M0 ' + gy + 'H1200" stroke="' + t.wall + '" stroke-width="3" opacity=".7"/>';
      var dots = '';
      for (var i = 0; i < 60; i++) dots += '<circle cx="' + ((i * 197) % 1200) + '" cy="' + (710 + (i * 53) % 180) + '" r="' + (3 + i % 4) + '" fill="' + (i % 2 ? t.acc : t.woodD) + '" opacity=".35"/>';
      return '<rect width="1200" height="900" fill="' + t.wall + '"/><rect y="380" width="1200" height="310" fill="' + t.wallS + '"/>' + grid +
        '<rect y="690" width="1200" height="210" fill="' + t.texS + '"/>' + dots +
        lightPatch('120,0 360,0 760,900 420,900', t, .16) +
        '<circle cx="600" cy="250" r="118" fill="url(#g' + id + ')" stroke="' + t.woodD + '" stroke-width="12"/>' +
        '<path d="M520 200Q560 170 610 180" stroke="#fff" stroke-width="6" fill="none" opacity=".5"/>' +
        '<path d="M600 400V440Q600 452 588 452H566" stroke="' + t.woodD + '" stroke-width="10" fill="none"/>' +
        '<path d="M470 470H730Q722 530 600 536Q478 530 470 470Z" fill="' + t.tex + '"/><ellipse cx="600" cy="470" rx="130" ry="18" fill="' + t.texS + '"/>' +
        '<rect x="360" y="530" width="480" height="40" fill="' + t.wood + '"/><rect x="600" y="530" width="240" height="40" fill="' + t.woodD + '" opacity=".35"/>' +
        '<rect x="380" y="570" width="14" height="140" fill="' + t.woodD + '"/><rect x="806" y="570" width="14" height="140" fill="' + t.woodD + '"/>' +
        '<rect x="394" y="640" width="412" height="10" fill="' + t.wood + '"/>' +
        '<circle cx="470" cy="618" r="22" fill="' + t.tex + '"/><circle cx="520" cy="618" r="22" fill="' + t.tex + '"/><circle cx="570" cy="618" r="22" fill="' + t.acc + '" opacity=".8"/>' +
        '<path d="M200 330V720M270 330V720M200 420H270M200 520H270M200 620H270" stroke="' + t.wood + '" stroke-width="8"/>' +
        '<rect x="196" y="420" width="78" height="150" fill="' + t.acc + '" opacity=".75"/>' +
        plant(990, 610, t, 1.1);
    },
    living: function (t, id) {
      return room(t, 650) +
        view(150, 140, 280, 420, t, id) + windowFrame(150, 140, 280, 420, t) +
        lightPatch('150,650 430,650 700,900 260,900', t, .2) +
        '<polygon points="300,700 980,700 1100,860 180,860" fill="' + t.texS + '"/><polygon points="330,720 950,720 1050,840 230,840" fill="none" stroke="' + t.acc + '" stroke-width="4" opacity=".6"/>' +
        '<path d="M850 200Q700 160 640 330" stroke="' + t.woodD + '" stroke-width="6" fill="none"/><rect x="846" y="200" width="8" height="500" fill="' + t.woodD + '"/>' +
        '<path d="M608 330H672L660 300H620Z" fill="' + t.light + '"/><circle cx="640" cy="345" r="60" fill="' + t.light + '" opacity=".25"/>' +
        '<path d="M520 640V470Q520 410 600 410H720Q800 410 800 470V640Z" fill="' + t.tex + '"/>' +
        '<path d="M660 410H720Q800 410 800 470V640H660Z" fill="' + t.texS + '" opacity=".7"/>' +
        '<rect x="500" y="560" width="320" height="80" rx="20" fill="' + t.tex + '"/><rect x="660" y="560" width="160" height="80" rx="20" fill="' + t.texS + '" opacity=".6"/>' +
        '<rect x="560" y="500" width="90" height="70" rx="14" fill="' + t.acc + '" opacity=".85"/>' +
        '<path d="M520 640L510 700M800 640L810 700" stroke="' + t.woodD + '" stroke-width="10"/>' +
        '<ellipse cx="560" cy="760" rx="120" ry="22" fill="' + t.wood + '"/><path d="M500 768V820M620 768V820" stroke="' + t.woodD + '" stroke-width="8"/>' +
        '<circle cx="560" cy="748" r="16" fill="' + t.acc + '"/>' +
        '<rect x="930" y="480" width="110" height="200" fill="' + t.wallS + '"/><rect x="985" y="480" width="55" height="200" fill="' + t.woodD + '" opacity=".2"/>' +
        '<path d="M950 480Q940 400 985 360Q1030 330 1020 410Q1012 450 1030 480Z" fill="' + t.stone + '"/><path d="M985 360Q1030 330 1020 410Q1012 450 1030 480H990Q1000 420 985 360Z" fill="#000" opacity=".18"/>';
    },
    dining: function (t) {
      var chairs = '';
      [330, 530, 730].forEach(function (x) {
        chairs += '<rect x="' + x + '" y="380" width="120" height="200" rx="6" fill="none" stroke="' + t.woodD + '" stroke-width="12"/>' +
          '<path d="M' + (x + 12) + ' 420H' + (x + 108) + 'M' + (x + 12) + ' 450H' + (x + 108) + 'M' + (x + 12) + ' 480H' + (x + 108) + '" stroke="' + t.acc + '" stroke-width="6" opacity=".7"/>';
      });
      return room(t, 680) +
        '<rect x="420" y="120" width="360" height="200" fill="' + t.texS + '"/><rect x="420" y="220" width="360" height="100" fill="' + t.hill + '"/><circle cx="700" cy="190" r="34" fill="' + t.acc + '" opacity=".7"/><rect x="420" y="120" width="360" height="200" fill="none" stroke="' + t.woodD + '" stroke-width="8"/>' +
        '<path d="M600 0V250" stroke="' + t.woodD + '" stroke-width="4"/><path d="M530 300Q530 250 600 250Q670 250 670 300Z" fill="' + t.wood + '"/><ellipse cx="600" cy="330" rx="120" ry="60" fill="' + t.light + '" opacity=".3"/>' +
        chairs +
        '<ellipse cx="600" cy="740" rx="380" ry="30" fill="#30291F" opacity=".18"/>' +
        '<path d="M240 560H960L990 600H210Z" fill="' + t.wood + '"/><path d="M600 560H960L990 600H600Z" fill="' + t.woodD + '" opacity=".3"/>' +
        '<rect x="250" y="600" width="18" height="140" fill="' + t.woodD + '"/><rect x="932" y="600" width="18" height="140" fill="' + t.woodD + '"/>' +
        '<path d="M520 556Q600 590 680 556Z" fill="' + t.tex + '"/><circle cx="570" cy="540" r="22" fill="' + t.acc + '"/><circle cx="612" cy="534" r="24" fill="#C49A68"/><circle cx="645" cy="546" r="18" fill="' + t.plant + '"/>' +
        plant(1060, 600, t, .9);
    },
    verandah: function (t, id) {
      return '<rect width="1200" height="900" fill="url(#g' + id + ')"/>' +
        '<path d="M0 470Q300 420 620 455T1200 440V900H0Z" fill="' + t.hill + '"/>' +
        '<path d="M0 520Q300 495 600 512T1200 506V900H0Z" fill="' + t.hill2 + '"/>' +
        boulder(860, 500, 120, 56, t.hill2, t.woodD) + boulder(940, 456, 76, 44, t.hill, t.woodD) +
        msasa(300, 420, 1, t.woodD) + msasa(1040, 430, .8, t.woodD, t.acc) +
        '<rect y="540" width="1200" height="120" fill="' + t.plant + '" opacity=".85"/>' +
        '<rect width="1200" height="70" fill="#30291F"/><rect y="70" width="1200" height="14" fill="' + t.woodD + '"/>' +
        '<rect x="110" width="44" height="900" fill="#30291F"/><rect x="1046" width="44" height="900" fill="#30291F"/>' +
        '<path d="M0 650H1200V900H0Z" fill="' + t.floor + '"/><path d="M0 650H1200V664H0Z" fill="' + t.floorL + '"/>' +
        '<path d="M260 700H900L960 760H200Z" fill="' + t.floorL + '" opacity=".35"/>' +
        '<path d="M330 560L290 760M470 560L510 760M300 690H500" stroke="' + t.woodD + '" stroke-width="12"/><path d="M330 580Q400 660 470 580V640Q400 700 330 640Z" fill="' + t.tex + '"/>' +
        '<path d="M730 560L690 760M870 560L910 760M700 690H900" stroke="' + t.woodD + '" stroke-width="12"/><path d="M730 580Q800 660 870 580V640Q800 700 730 640Z" fill="' + t.tex + '"/>' +
        '<ellipse cx="600" cy="690" rx="70" ry="16" fill="' + t.wood + '"/><path d="M570 694V780M630 694V780" stroke="' + t.woodD + '" stroke-width="8"/>' +
        '<ellipse cx="584" cy="680" rx="14" ry="6" fill="' + t.tex + '"/><ellipse cx="618" cy="680" rx="14" ry="6" fill="' + t.tex + '"/>' +
        plant(200, 720, t, .8);
    },
    garden: function (t, id) {
      return '<rect width="1200" height="900" fill="url(#g' + id + ')"/>' +
        '<path d="M0 430Q340 380 700 420T1200 400V900H0Z" fill="' + t.hill + '"/>' +
        boulder(900, 470, 150, 70, t.hill2, t.woodD) + boulder(1010, 410, 90, 52, t.hill, t.woodD) + boulder(950, 352, 52, 36, t.hill2, t.woodD) +
        '<path d="M0 500Q400 460 1200 520V900H0Z" fill="' + t.plant + '"/>' +
        msasa(240, 400, 1.1, t.woodD) + msasa(560, 430, .7, t.woodD, t.acc) +
        '<path d="M520 900Q560 700 700 600Q780 545 900 530L960 540Q820 570 760 640Q660 740 700 900Z" fill="' + t.texS + '"/>' +
        '<ellipse cx="300" cy="700" rx="160" ry="60" fill="' + t.plant + '"/><ellipse cx="260" cy="680" rx="110" ry="44" fill="' + t.acc + '" opacity=".55"/>' +
        '<rect x="840" y="660" width="200" height="16" fill="' + t.wood + '"/><path d="M850 676V730M1030 676V730M840 640H1040" stroke="' + t.woodD + '" stroke-width="10"/>';
    },
    exterior: function (t, id) {
      var bricks = '';
      for (var y = 470; y < 720; y += 22) for (var x = 380 + ((y / 22) % 2) * 22; x < 860; x += 44) bricks += '<rect x="' + x + '" y="' + y + '" width="40" height="18" fill="#000" opacity=".06"/>';
      return '<rect width="1200" height="900" fill="url(#g' + id + ')"/>' +
        '<path d="M0 560Q400 520 1200 560V900H0Z" fill="' + t.hill + '"/>' +
        msasa(1010, 430, 1.1, t.woodD, t.acc) +
        '<path d="M330 470L600 290L900 470Z" fill="#30291F"/><path d="M600 290L900 470H760Z" fill="#000" opacity=".2"/>' +
        '<rect x="370" y="470" width="500" height="250" fill="#a65a3c"/>' + bricks +
        '<rect x="660" y="470" width="210" height="250" fill="#000" opacity=".12"/>' +
        '<rect x="420" y="530" width="110" height="110" fill="' + t.light + '"/><path d="M475 530V640M420 585H530" stroke="' + t.tex + '" stroke-width="8"/>' +
        '<rect x="580" y="540" width="80" height="180" fill="' + t.wood + '"/><circle cx="646" cy="630" r="5" fill="' + t.tex + '"/>' +
        '<rect x="720" y="530" width="110" height="110" fill="' + t.hill2 + '"/><path d="M775 530V640M720 585H830" stroke="' + t.tex + '" stroke-width="8"/>' +
        '<rect y="700" width="1200" height="200" fill="' + t.plant + '"/><path d="M570 900L590 720H650L700 900Z" fill="' + t.texS + '"/>' +
        plant(330, 700, t, .8);
    },
    landscape: function (t, id) {
      return '<rect width="1200" height="900" fill="url(#g' + id + ')"/>' +
        '<circle cx="820" cy="360" r="70" fill="' + t.light + '" opacity=".9"/>' +
        '<path d="M0 470Q260 420 520 450T1200 430V900H0Z" fill="' + t.hill + '" opacity=".7"/>' +
        '<path d="M0 540Q300 500 640 530T1200 520V900H0Z" fill="' + t.hill2 + '"/>' +
        boulder(560, 560, 190, 80, t.hill, t.woodD) + boulder(640, 470, 110, 62, t.hill2, t.woodD) + boulder(600, 380, 66, 46, t.hill, t.woodD) + boulder(628, 318, 34, 26, t.hill2, t.woodD) +
        msasa(220, 520, 1, t.woodD) + msasa(960, 540, .9, t.woodD, t.acc) +
        '<path d="M0 680Q500 640 1200 690V900H0Z" fill="' + t.plant + '"/>';
    },
    detail: function (t) {
      var rings = '', weave = '';
      for (var y = 0; y < 900; y += 14) weave += '<path d="M0 ' + y + 'H1200" stroke="' + t.texS + '" stroke-width="2" opacity=".6"/>';
      var cols = [t.wood, t.acc, t.texS, t.woodD, t.wood, '#C49A68', t.woodD];
      for (var i = 0; i < 7; i++) rings += '<circle cx="600" cy="440" r="' + (330 - i * 46) + '" fill="' + cols[i] + '"/>';
      var zig = 'M600 440';
      for (var a = 0; a <= 360; a += 10) {
        var r = a % 20 ? 210 : 250, rad = a * Math.PI / 180;
        zig += (a ? 'L' : 'M') + (600 + r * Math.cos(rad)).toFixed(1) + ' ' + (440 + r * Math.sin(rad)).toFixed(1);
      }
      return '<rect width="1200" height="900" fill="' + t.tex + '"/>' + weave +
        '<ellipse cx="640" cy="490" rx="340" ry="330" fill="#30291F" opacity=".16"/>' + rings +
        '<path d="' + zig + 'Z" fill="none" stroke="' + t.tex + '" stroke-width="6" opacity=".8"/>' +
        '<path d="M600 110A330 330 0 0 1 600 770Z" fill="#000" opacity=".1"/>';
    },
    portrait: function (t, id) {
      return room(t, 700) + view(720, 130, 300, 420, t, id) + windowFrame(720, 130, 300, 420, t) +
        '<circle cx="520" cy="360" r="110" fill="' + t.wallS + '"/>' +
        '<path d="M300 900Q300 560 520 540Q740 560 740 900Z" fill="' + t.wallS + '"/>' +
        '<path d="M520 250A110 110 0 0 1 520 470Z M520 540Q740 560 740 900H520Z" fill="' + t.woodD + '" opacity=".12"/>';
    }
  };

  window.HavenScenes = {
    names: Object.keys(S),
    draw: function (scene, tone) {
      var t = T[(tone || 0) % T.length], id = 's' + (++uid), fn = S[scene] || S.landscape;
      return '<svg viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><defs>' + skyGrad('g' + id, t) + '</defs>' + fn(t, id) + '</svg>';
    }
  };
})();
