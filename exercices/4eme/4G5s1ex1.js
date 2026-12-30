/*
 * 4G5s1ex1.js — « Calculs d’aires »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const FORMES = ['rectangle_triangle', 'rectangle', 'disque', 'triangle', 'parallelogramme', 'disque_arrondi', 'trapeze', 'trois_hauteurs', 'losange', 'secteur'];
  const NOMS = { rectangle_triangle: 'ce triangle rectangle', rectangle: 'ce rectangle', disque: 'ce disque', disque_arrondi: 'ce disque', triangle: 'ce triangle', trois_hauteurs: 'ce triangle', parallelogramme: 'ce parallélogramme', trapeze: 'ce trapèze', losange: 'ce losange', secteur: 'cette portion de disque' };
  const PARTS = { 180: 2, 120: 3, 90: 4, 60: 6, 45: 8 };
  const rad = function (a) { return a * Math.PI / 180; };
  const long = function (a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  const pied = function (p, a, b) { const l = long(a, b), t = ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / l / l; return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; };
  const dixiemes = function (x) { return Math.round(10 * x); }; // les longueurs écrites sont arrondies au millimètre
  const ecrit = function (n) { return MEP.saisi(MEP.decimal(n, 1)); };

  const exo = {
    id: '4G5s1ex1',
    titre: 'Calculs d’aires',
    questions: 10,
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'figures', 'surface', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['π', '²'] },
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', non_simplifie: 'Effectue le calcul !' },
    messages: {
      faux: 'Faux !', moitie: 'N’oublie pas de diviser par 2 !', hauteur: 'La hauteur que tu as utilisée ne correspond pas à ce côté !', cotes: 'L’aire d’un parallélogramme n’est pas le produit de deux côtés !',
      rayon: 'Attention : c’est le diamètre qui est donné, pas le rayon !', perimetre: 'Tu as calculé le périmètre, pas l’aire !', portion: 'Tu as calculé l’aire du disque entier !',
      valeur_exacte: 'La valeur exacte s’écrit avec π !', pi_oublie: 'Tu as oublié π !', tronque: 'Tu as coupé le nombre au lieu de l’arrondir !', rang: 'L’arrondi doit être fait à l’unité !', approche: 'Il faut donner l’arrondi à l’unité, pas la valeur exacte !'
    },
    // Longueurs en dixièmes de centimètre.
    tirer: function (numero, alea) {
      const f = FORMES[numero - 1], e = function (a, b) { return alea.entier(a, b); }, q = { forme: f };
      if (f === 'rectangle_triangle') { const c = e(10, 20); q.b = 4 * c; q.h = 3 * c; q.c = 5 * c; }
      if (f === 'rectangle') { q.b = e(83, 116); q.h = e(33, 60); }
      if (f === 'disque') q.r = e(20, 49);
      if (f === 'disque_arrondi') do q.r = e(20, 49); while (!MEP.loinDuMilieu(ecrit(q.r) + '²×π', 0));
      if (f === 'secteur') do { q.r = e(20, 49); q.angle = alea.un([180, 120, 90, 60, 45]); } while (!MEP.loinDuMilieu(ecrit(q.r) + '²×π/' + PARTS[q.angle], 0));
      if (f === 'triangle' || f === 'trois_hauteurs') { q.b = e(83, 116); q.alpha = e(20, 39); q.beta = e(20, 39); q.cas = f === 'triangle' ? e(0, 2) : 1; }
      if (f === 'parallelogramme') { q.b = e(33, 77); q.c = e(33, 63); q.alpha = e(50, 69); q.cas = e(1, 4); }
      if (f === 'trapeze') { do { q.b = e(33, 77); q.c = e(33, 77); } while (q.b - q.c < 7); q.h = e(23, 53); q.x = e(1, 5); }
      if (f === 'losange') { q.b = e(83, 116); q.h = e(27, 57); }
      return q;
    },
    // Dessin en centimètres (y vers le bas). traits : { a, b, texte, utile, hauteur: [a, b] côté qui reçoit la hauteur, sens }
    plan: function (q) {
      const f = q.forme, b = (q.b || 0) / 10, h = (q.h || 0) / 10, L = [], c = function (a, z, n, utile, o) { L.push(Object.assign({ a: a, b: z, n: n, utile: utile }, o)); };
      if (f === 'rectangle_triangle') { const A = [0, 0], B = [b, 0], C = [0, -h]; c(A, B, q.b, true); c(A, C, q.h, true); c(B, C, q.c, false); return { sommets: [A, B, C], droits: [[A, B, C]], traits: L }; }
      if (f === 'rectangle') { const p = [[0, 0], [b, 0], [b, -h], [0, -h]]; c(p[0], p[1], q.b, true); c(p[0], p[3], q.h, true); return { sommets: p, droits: p.map(function (s, i) { return [s, p[(i + 1) % 4], p[(i + 3) % 4]]; }), traits: L }; }
      if (f === 'losange') { const p = [[-b / 2, 0], [0, -h / 2], [b / 2, 0], [0, h / 2]]; c(p[0], p[2], q.b, true, { dedans: true, part: .25 }); c(p[1], p[3], q.h, true, { dedans: true, part: .3 }); return { sommets: p, droits: [[[0, 0], p[1], p[2]]], egaux: true, traits: L }; }
      if (f === 'trapeze') {
        const d = q.c / 10, x = (b - d) * q.x / 6, p = [[0, 0], [b, 0], [x + d, -h], [x, -h]], k = [x + d * .45, 0], m = [k[0], -h];
        c(p[0], p[1], q.b, true); c(p[3], p[2], q.c, true); c(m, k, q.h, true, { dedans: true }); return { sommets: p, droits: [[k, m, p[1]], [m, k, p[2]]], traits: L };
      }
      if (f === 'parallelogramme') {
        const d = q.c / 10, a = rad(q.alpha), D = [d * Math.cos(a), -d * Math.sin(a)], p = [[0, 0], [b, 0], [b + D[0], D[1]], D], H = pied(D, p[0], p[1]), K = pied(p[1], p[0], p[3]);
        const h1 = dixiemes(long(D, H)), h2 = dixiemes(long(p[1], K)), n = q.cas;
        if (n !== 4) c(p[0], p[1], q.b, n !== 2);
        if (n !== 3) c(p[1], p[2], q.c, n === 2 || n === 4);
        if (n !== 2) c(D, H, h1, n !== 4, { dedans: true, part: .3, sur: [p[0], p[1]] });
        if (n !== 1) c(p[1], K, h2, n === 2 || n === 4, { dedans: true, part: n === 2 ? .5 : .72, cote: -1, sur: [p[0], p[3]] });
        return { sommets: p, traits: L };
      }
      if (f === 'triangle' || f === 'trois_hauteurs') { // un angle obtus : deux des hauteurs tombent hors du triangle
        const a = Math.tan(rad(q.alpha)), z = Math.tan(rad(q.beta)), x = b * z / (a + z), p = [[0, 0], [b, 0], [x, -x * a]], cotes = [[0, 1], [1, 2], [2, 0]];
        cotes.forEach(function (k, i) {
          const A = p[k[0]], B = p[k[1]], S = p[(i + 2) % 3], H = pied(S, A, B), utile = i === q.cas;
          if (f === 'triangle' || utile) c(A, B, i ? dixiemes(long(A, B)) : q.b, utile, { retourne: f !== 'triangle' });
          if (f !== 'triangle' || utile) c(S, H, dixiemes(long(S, H)), utile, { dedans: true, part: i ? .5 : .6, cote: i === 1 || (!i && f !== 'triangle') ? -1 : 1, sur: [A, B] });
        });
        return { sommets: p, traits: L };
      }
      const r = q.r / 10;
      if (f === 'secteur') { const p = [[r, 0], [0, 0], [r * Math.cos(rad(q.angle)), -r * Math.sin(rad(q.angle))]]; c(p[1], p[0], q.r, true); return { secteur: p, r: r, traits: L }; }
      c([-r, 0], [r, 0], 2 * q.r, true, { dedans: true, part: .3 });
      return { r: r, traits: L };
    },
    utiles: function (q) { return exo.plan(q).traits.filter(function (t) { return t.utile; }).map(function (t) { return ecrit(t.n); }); },
    calcul: function (q) {
      const f = q.forme, u = exo.utiles(q);
      if (q.r) return ecrit(q.r) + '²×π' + (f === 'secteur' ? '/' + PARTS[q.angle] : '');
      if (f === 'trapeze') return '(' + u[0] + '+' + u[1] + ')×' + u[2] + '/2';
      return u.join('×') + (f === 'rectangle' || f === 'parallelogramme' ? '' : '/2');
    },
    forme: function (q) { return q.forme === 'disque_arrondi' || q.forme === 'secteur' ? { forme: 'arrondie', rang: 0 } : { forme: 'exacte' }; },
    pieges: function (q) {
      const f = q.forme, c = exo.calcul(q), l = [], t = exo.plan(q).traits, n = function (x) { return ecrit(x.n); };
      if (q.r) { l.push(f === 'secteur' ? [ecrit(q.r) + '²×π', 'portion'] : [ecrit(2 * q.r) + '²×π', 'rayon'], [ecrit(2 * q.r) + '×π', 'perimetre']); return f === 'secteur' ? l.slice(0, 1) : l; }
      if (/\/2$/.test(c)) l.push([c.slice(0, -2), 'moitie']);
      if (/^(triangle|trois_hauteurs|parallelogramme)$/.test(f)) t.filter(function (x) { return !x.dedans; }).forEach(function (x) { t.filter(function (y) { return y.dedans; }).forEach(function (y) { if (!x.utile || !y.utile) l.push([n(x) + '×' + n(y) + (f === 'parallelogramme' ? '' : '/2'), 'hauteur']); }); });
      if (f === 'parallelogramme') l.push([ecrit(q.b) + '×' + ecrit(q.c), 'cotes']);
      return l;
    },
    verifier: function (q, r) {
      const o = exo.forme(q), c = MEP.comparerReels(r, exo.calcul(q), o);
      if (c !== 'faux') return c;
      const p = exo.pieges(q).filter(function (x) { return MEP.comparerReels(r, x[0], o) === 'juste'; })[0];
      return p ? p[1] : 'faux';
    },
    valeur: function (q, calcul) { return exo.forme(q).rang === 0 ? MEP.saisi(MEP.arrondiReel(calcul, 0)) : MEP.reel(calcul).texte(); },
    solution: function (q) { return exo.valeur(q, exo.calcul(q)); },
    exemples: function (q) {
      const vus = {}, l = [];
      vus[exo.solution(q)] = true;
      exo.pieges(q).forEach(function (p) { const v = exo.valeur(q, p[0]); if (!vus[v] && exo.verifier(q, v) === p[1]) l.push([v, p[1]]); vus[v] = true; });
      return l.concat([['1', 'faux'], ['2,,5', 'ecriture'], ['', 'vide']], q.forme === 'disque' ? [[MEP.saisi(MEP.arrondiReel(exo.calcul(q), 2)), 'valeur_exacte'], [MEP.saisi(MEP.reel(ecrit(q.r) + '²').nombre()), 'pi_oublie']] : exo.forme(q).rang === 0 ? [[MEP.saisi(MEP.arrondiReel(exo.calcul(q), 1)), 'rang']].filter(function (x) { return x[0].indexOf(',') > 0; })
        .concat(q.forme === 'secteur' ? [] : [[MEP.reel(exo.calcul(q)).texte(), 'approche']], [[MEP.saisi(MEP.reel(exo.calcul(q)).tronque(0)), 'tronque']].filter(function (x) { return x[0] !== exo.solution(q); })) : []);
    },
    explication: function (q) {
      const f = q.forme, u = exo.utiles(q).map(function (t) { return MEP.nb(t).texte(); }), v = MEP.reel(exo.calcul(q)), r = q.r && MEP.decimal(q.r, 1).texte(), fin = ' = ' + v.texte() + '. L’aire est ' + v.texte() + ' cm².';
      if (f === 'rectangle') return 'Aire = longueur × largeur = ' + u.join(' × ') + fin;
      if (f === 'rectangle_triangle') return 'Les côtés de l’angle droit sont une base et la hauteur correspondante. Aire = ' + u.join(' × ') + ' ÷ 2' + fin;
      if (f === 'parallelogramme') return 'Aire = côté × hauteur correspondante = ' + u.join(' × ') + fin;
      if (f === 'losange') return 'Aire = grande diagonale × petite diagonale ÷ 2 = ' + u.join(' × ') + ' ÷ 2' + fin;
      if (f === 'trapeze') return 'Aire = (grande base + petite base) × hauteur ÷ 2 = (' + u[0] + ' + ' + u[1] + ') × ' + u[2] + ' ÷ 2' + fin;
      if (!q.r) return 'Aire = côté × hauteur correspondante ÷ 2 = ' + u.join(' × ') + ' ÷ 2' + fin;
      if (f === 'secteur') return 'L’angle de ' + q.angle + '° est 360° ÷ ' + PARTS[q.angle] + '. Aire = rayon² × π ÷ ' + PARTS[q.angle] + ' = ' + r + '² × π ÷ ' + PARTS[q.angle] + ' ≈ ' + v.arrondi(2).texte() + '. L’arrondi à l’unité est ' + v.arrondi(0).texte() + ' cm².';
      return 'Le rayon est la moitié du diamètre : ' + r + ' cm. Aire = rayon² × π = ' + r + '² × π' + (f === 'disque' ? fin : ' ≈ ' + v.arrondi(2).texte() + '. L’arrondi à l’unité est ' + v.arrondi(0).texte() + ' cm².');
    },
    consigne: function (q, champ) {
      const p = MEP.aires.p, f = q.forme, t = f === 'disque' ? 'La valeur exacte de l’aire de ce disque est : ' : exo.forme(q).rang === 0 ? 'L’arrondi à l’unité de l’aire de ' + NOMS[f] + ' est : ' : 'L’aire de ' + NOMS[f] + ' est : ';
      return [p('Les longueurs sont en centimètres.'), p([t, champ('reponse'), ' cm²'])];
    },
    saisie: { type: 'champs', touches: function () { return MEP.touchesReel(',π'); }, max: 10, etiquette: 'Aire en centimètres carrés' },
    dessiner: function (svg, q, corrige) {
      const A = MEP.aires, d = exo.plan(q), W = 640, H = 420, pts = (d.sommets || []).concat(d.secteur || [], d.traits.reduce(function (l, t) { return l.concat([t.a, t.b]); }, []));
      if (d.r && !d.secteur) pts.push([0, -d.r], [0, d.r]);
      if (d.secteur) pts.push([0, -d.r * (q.angle < 90 ? Math.sin(rad(q.angle)) : 1)]);
      const min = [0, 1].map(function (i) { return Math.min.apply(null, pts.map(function (p) { return p[i]; })); }), max = [0, 1].map(function (i) { return Math.max.apply(null, pts.map(function (p) { return p[i]; })); });
      const k = Math.min(48, (W - 160) / (max[0] - min[0]), (H - 90) / (max[1] - min[1])), P = function (p) { return [W / 2 + k * (p[0] - (min[0] + max[0]) / 2), H / 2 + k * (p[1] - (min[1] + max[1]) / 2)]; };
      const g = MEP.svg('g', {}, svg), centre = d.sommets ? P([0, 1].map(function (i) { return d.sommets.reduce(function (s, p) { return s + p[i]; }, 0) / d.sommets.length; })) : [0, 0];
      if (d.sommets) A.polygone(g, d.sommets.map(P));
      else if (d.secteur) { const s = d.secteur.map(P); MEP.svg('path', { 'class': 'forme', d: 'M' + s[1].join(' ') + 'L' + s[0].join(' ') + 'A' + k * d.r + ' ' + k * d.r + ' 0 0 0 ' + s[2].join(' ') + 'Z' }, g); }
      else MEP.svg('circle', { 'class': 'forme', cx: P([0, 0])[0], cy: P([0, 0])[1], r: k * d.r }, g);
      const textes = [];
      if (d.secteur) { const o = P([0, 0]), m = rad(q.angle / 2), R = 34; MEP.svg('path', { 'class': 'trait', d: q.angle === 90 ? 'M' + (o[0] + 16) + ' ' + o[1] + 'v-16h-16' : 'M' + (o[0] + R) + ' ' + o[1] + 'A' + R + ' ' + R + ' 0 0 0 ' + (o[0] + R * Math.cos(rad(q.angle))) + ' ' + (o[1] - R * Math.sin(rad(q.angle))) }, g); textes.push([o[0] + 66 * Math.cos(m), o[1] - 66 * Math.sin(m), q.angle + '°']); }
      if (d.r) { const o = P([0, 0]); MEP.svg('circle', { cx: o[0], cy: o[1], r: 4, style: 'fill:#1c2733' }, g); }
      if (d.egaux) d.sommets.forEach(function (s, i) { A.egal(g, P(s), P(d.sommets[(i + 1) % 4])); });
      (d.droits || []).forEach(function (t) { A.droit(g, P(t[0]), P(t[1]), P(t[2])); });
      d.traits.forEach(function (t) {
        if (corrige && !t.utile) return; // à la correction, il ne reste que les longueurs utiles
        const a = P(t.a), b = P(t.b), l = long(a, b), part = t.part || .5, m = [a[0] + part * (b[0] - a[0]), a[1] + part * (b[1] - a[1])];
        if (corrige) MEP.svg('path', { style: 'fill:none;stroke:#1d6b32;stroke-width:5', d: 'M' + a.join(' ') + 'L' + b.join(' ') }, g); else if (t.dedans) A.trait(g, a, b);
        if (t.sur) { // côté prolongé si la hauteur tombe en dehors, et angle droit
          const s = t.sur.map(P), loin = long(s[0], b) > long(s[1], b) ? s[0] : s[1], pres = loin === s[0] ? s[1] : s[0];
          if (long(s[0], b) + long(s[1], b) > long(s[0], s[1]) + .5) { const v = long(pres, b); A.trait(g, pres, [b[0] + (b[0] - pres[0]) / v * 16, b[1] + (b[1] - pres[1]) / v * 16], true); }
          A.droit(g, b, a, loin);
        }
        const n = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l], dehors = t.dedans ? (n[0] > 0 || (n[0] === 0 && n[1] < 0) ? 1 : -1) * (t.cote || 1) : (t.retourne ? -1 : 1) * ((m[0] - centre[0]) * n[0] + (m[1] - centre[1]) * n[1] >= 0 ? 1 : -1), e = 18 + 18 * Math.abs(n[0]);
        textes.push([m[0] + dehors * n[0] * e, m[1] + dehors * n[1] * e, MEP.decimal(t.n, 1).texte()]);
      });
      textes.forEach(function (t) { A.cartouche(g, t[0], t[1], t[2]); });
    },
    figure: function (q, zone) {
      const svg = MEP.aires.feuille(zone, 640, 420, 'Figure cotée en centimètres');
      exo.dessiner(svg, q, false);
      return { corriger: function () { MEP.vider(svg); exo.dessiner(svg, q, true); } };
    },
    aide: function (zone) {
      const A = MEP.aires;
      zone.append(A.p('Commence par choisir les longueurs utiles : certaines ne servent pas.'),
        A.liste(['Rectangle : longueur × largeur.', 'Triangle : côté × hauteur correspondante ÷ 2. Un triangle a trois hauteurs. Chacune passe par un sommet et est perpendiculaire au côté opposé.', 'Triangle rectangle : les deux côtés de l’angle droit sont un côté et la hauteur correspondante.', 'Parallélogramme : côté × hauteur correspondante. La hauteur est perpendiculaire à ce côté.', 'Losange : grande diagonale × petite diagonale ÷ 2.', 'Trapèze : (grande base + petite base) × hauteur ÷ 2. Les bases sont les deux côtés parallèles.', 'Disque : rayon × rayon × π. Le rayon est la moitié du diamètre.', 'Portion de disque : on calcule l’aire du disque, puis on cherche quelle fraction de 360° est l’angle.']),
        A.p('Exemple : une portion d’angle 30° est un douzième du disque, car 360 ÷ 30 = 12.', 'mode'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
