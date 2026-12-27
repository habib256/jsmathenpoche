/*
 * 6G8s3ex4.js — « Assemblages »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const exo = {
    id: '6G8s3ex4',
    titre: 'Assemblages',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'figures', 'instruments', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires'],
    styles: ['instruments'],
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: { une: 'Une erreur !', deux: 'Deux erreurs !', trois: 'Trois erreurs !', quatre: 'Quatre erreurs !' },
    // Longueurs entières, en cm. 1 : carré troué ; 2 : triangle coupé par sa hauteur ; 3 : trapèze ; 4 : carré et triangle rectangle, avec un trou ; 5 : rectangle avec un trou en deux morceaux.
    tirer: function (numero, alea) {
      const e = alea.entier;
      if (numero === 1) { const c = e(3, 8); return { genre: 1, c: c, l: e(1, c - 2), h: e(1, c - 2) }; }
      if (numero === 2) return { genre: 2, h: e(2, 7), a: e(1, 10), b: e(1, 10) };
      if (numero === 3) return { genre: 3, h: e(2, 7), l: e(2, 7), a: e(1, 6), b: e(1, 6) };
      if (numero === 4) return { genre: 4, l: e(1, 3), h: e(1, 3) };
      const t = alea.un([[6, 7], [6, 8], [7, 8]]), h2 = e(2, t[0] - 2);
      let l1, l2;
      do { l1 = e(1, t[1] - 2); l2 = e(1, t[1] - 2); } while (l1 + l2 >= t[1]);
      return { genre: 5, l: t[1], h: t[0], l1: l1, h1: e(1, h2 - 1), l2: l2, h2: h2 };
    },
    // Termes du calcul : [aire en dixièmes de cm² (exacte), signe, nom]. Les termes de même groupe peuvent être échangés.
    termes: function (q) {
      if (q.genre === 1) return [[q.c * q.c * 10, '', 'du carré', 'a'], [q.l * q.h * 10, '−', 'du rectangle', 'b']];
      if (q.genre === 2) return [[q.a * q.h * 5, '', 'd’un triangle', 'a'], [q.b * q.h * 5, '+', 'de l’autre triangle', 'a']];
      if (q.genre === 3) return [[q.a * q.h * 5, '', 'd’un triangle', 'a'], [q.l * q.h * 10, '+', 'du rectangle', 'a'], [q.b * q.h * 5, '+', 'de l’autre triangle', 'a']];
      if (q.genre === 4) return [[60, '', 'du triangle', 'a'], [250, '+', 'du carré', 'a'], [q.l * q.h * 10, '−', 'du rectangle', 'b']];
      return [[q.l * q.h * 10, '', 'du grand rectangle', 'a'], [q.l1 * q.h1 * 10, '−', 'd’un rectangle blanc', 'b'], [q.l2 * q.h2 * 10, '−', 'de l’autre rectangle blanc', 'b']];
    },
    total: function (q) { return exo.termes(q).reduce(function (s, t) { return s + (t[1] === '−' ? -t[0] : t[0]); }, 0); },
    noms: function (q) { return exo.termes(q).map(function (t, i) { return 'a' + (i + 1); }).concat('total'); },
    // Noms des champs faux ; dans un groupe, chaque aire attendue ne sert qu'une fois.
    faux: function (q, textes) {
      const T = exo.termes(q), l = [], libres = T.slice();
      T.forEach(function (t, i) {
        const k = libres.findIndex(function (x) { return x[3] === t[3] && MEP.nb(textes['a' + (i + 1)]).egale(MEP.decimal(x[0], 1)); });
        if (k < 0) l.push('a' + (i + 1)); else libres.splice(k, 1);
      });
      return MEP.nb(textes.total).egale(MEP.decimal(exo.total(q), 1)) ? l : l.concat('total');
    },
    fautes: function (q, r) { return exo.faux(q, r && r.texte || r); },
    verifier: function (q, r) {
      const noms = exo.noms(q), t = r && r.texte || {}, vides = noms.filter(function (n) { return !t[n]; }).length;
      if (vides) return vides === noms.length ? 'vide' : 'incomplet';
      const codes = noms.map(function (n) { return MEP.decimaux.lire(t[n]).code; }).filter(Boolean);
      return codes[0] || ['juste', 'une', 'deux', 'trois', 'quatre'][exo.faux(q, t).length];
    },
    solution: function (q) {
      const s = {};
      exo.termes(q).forEach(function (t, i) { s['a' + (i + 1)] = MEP.saisi(MEP.decimal(t[0], 1)); });
      s.total = MEP.saisi(MEP.decimal(exo.total(q), 1));
      return s;
    },
    textes: function (q) {
      const s = exo.solution(q), noms = exo.noms(q), avec = function (o) { return Object.assign({}, s, o); }, l = [];
      const echange = q.genre === 5 ? { a2: s.a3, a3: s.a2 } : q.genre === 1 ? null : { a1: s.a2, a2: s.a1 }; // termes que l'on peut échanger
      if (echange) l.push([avec(echange), 'juste']);
      let tout = {};
      noms.forEach(function (n, i) { tout = Object.assign({}, tout); tout[n] = '99' + i; l.push([avec(tout), ['une', 'deux', 'trois', 'quatre'][i]]); });
      l.push([avec({ total: '' }), 'incomplet'], [avec({ total: '12345' }), 'ecriture'], [avec({ a1: '012' }), 'zeros']);
      l.push([noms.reduce(function (o, n) { o[n] = ''; return o; }, {}), 'vide']);
      return l;
    },
    // Dessin : pleines et vides (contours), traits de découpe, angles droits, mesures utiles.
    plan: function (q) {
      const u = 30, C = function (l, h, x, y) { return [[x - l * u / 2, y - h * u / 2], [x + l * u / 2, y - h * u / 2], [x + l * u / 2, y + h * u / 2], [x - l * u / 2, y + h * u / 2]]; };
      if (q.genre === 1) {
        const a = C(q.c, q.c, 360, 180), b = C(q.l, q.h, 360, 180);
        return { pleins: [a], vides: [b], droits: [a, b], traits: [], mesures: [[a[3], a[2]], [b[3], b[2]], [b[0], b[3]]] };
      }
      if (q.genre === 2) {
        const x = 360 + (q.a - q.b) * u / 2, y = 180 + q.h * u / 2, s = [x, y - q.h * u], p = [x, y], g = [x - q.a * u, y], d = [x + q.b * u, y];
        return { pleins: [[s, d, g]], vides: [], droits: [], angles: [[p, s, d]], traits: [[s, p]], mesures: [[g, p], [p, d], [s, p]] };
      }
      if (q.genre === 3) {
        const x = 360 - (q.a + q.l + q.b) * u / 2, y = 180 + q.h * u / 2, z = y - q.h * u, x1 = x + q.a * u, x2 = x1 + q.l * u, x3 = x2 + q.b * u;
        return { pleins: [[[x1, z], [x2, z], [x3, y], [x, y]]], vides: [], droits: [], angles: [[[x1, y], [x1, z], [x2, y]], [[x2, y], [x2, z], [x1, y]]], traits: [[[x1, z], [x1, y]], [[x2, z], [x2, y]]], mesures: [[[x, y], [x1, y]], [[x1, y], [x2, y]], [[x2, y], [x3, y]], [[x1, z], [x1, y]]] };
      }
      if (q.genre === 4) { // le triangle 3 cm, 4 cm, 5 cm a un côté commun avec le carré
        const t = MEP.aires.tourner([375, 285], -Math.atan2(4, 3) * 180 / Math.PI), P = function (l) { return l.map(t); };
        const c = P([[0, 0], [0, -150], [150, -150], [150, 0]]), a = t([-72, -96]), b = P([[75 - q.l * 15, -75 + q.h * 15], [75 - q.l * 15, -75 - q.h * 15], [75 + q.l * 15, -75 - q.h * 15], [75 + q.l * 15, -75 + q.h * 15]]);
        return { pleins: [[a, c[1], c[2], c[3], c[0]]], vides: [b], droits: [c, b], angles: [[a, c[0], c[1]]], traits: [[c[0], c[1]]], mesures: [[a, c[1]], [a, c[0]], [c[0], c[3]], [b[0], b[3]], [b[0], b[1]]] };
      }
      const a = C(q.l, q.h, 360, 180), g = 360 - (q.l1 + q.l2) * u / 2, m = g + q.l1 * u, d = m + q.l2 * u, y1 = q.h1 * u / 2, y2 = q.h2 * u / 2, k = function (x, y) { return [x, 180 + y]; };
      return { pleins: [a], vides: [[k(g, -y1), k(m, -y1), k(m, -y2), k(d, -y2), k(d, y2), k(m, y2), k(m, y1), k(g, y1)]], droits: [a], angles: [[k(g, -y1), k(m, -y1), k(g, y1)], [k(g, y1), k(m, y1), k(g, -y1)], [k(d, -y2), k(m, -y2), k(d, y2)], [k(d, y2), k(m, y2), k(d, -y2)], [k(m, y2), k(m, y1), k(d, y2)], [k(m, -y2), k(m, -y1), k(d, -y2)]],
        traits: [[k(m, -y1), k(m, y1)]], mesures: [[a[3], a[2]], [a[0], a[3]], [k(g, y1), k(m, y1)], [k(g, -y1), k(g, y1)], [k(m, y2), k(d, y2)], [k(d, -y2), k(d, y2)]] };
    },
    etapes: function (q) {
      return exo.plan(q).mesures.map(function (m) { return MEP.aires.mesurer(m[0], m[1], 'On mesure cette longueur : ' + Math.round(MEP.geo.distance(m[0], m[1]) / 30) + ' cm.'); });
    },
    calcul: function (q) {
      const r = function (a, b) { return a + ' × ' + b; }, t = function (a, b) { return a + ' × ' + b + ' ÷ 2'; };
      return [null, [r(q.c, q.c), r(q.l, q.h)], [t(q.a, q.h), t(q.b, q.h)], [t(q.a, q.h), r(q.l, q.h), t(q.b, q.h)], [t(3, 4), r(5, 5), r(q.l, q.h)], [r(q.l, q.h), r(q.l1, q.h1), r(q.l2, q.h2)]][q.genre];
    },
    explication: function (q) {
      const n = function (d) { return MEP.decimal(d, 1).texte(); }, T = exo.termes(q), c = exo.calcul(q);
      return T.map(function (t, i) { return 'Aire ' + t[2] + ' : ' + c[i] + ' = ' + n(t[0]) + '. '; }).join('') +
        T.map(function (t) { return (t[1] ? ' ' + t[1] + ' ' : '') + n(t[0]); }).join('') + ' = ' + n(exo.total(q)) + '. L’aire coloriée est ' + MEP.aires.cm2(MEP.decimal(exo.total(q), 1)) + '.';
    },
    consigne: function (q, champ) {
      const A = MEP.aires, T = exo.termes(q);
      const suite = [].concat.apply([], T.map(function (t, i) { return [t[1] ? ' ' + t[1] + ' ' : '', champ('a' + (i + 1))]; }));
      const guide = { 1: 'Écris l’aire du carré, puis celle du rectangle blanc.', 2: 'Écris les aires des deux triangles, puis l’aire totale.', 3: 'Écris les aires des trois morceaux, puis l’aire totale.', 4: 'Écris les aires du triangle et du carré, puis celle du rectangle blanc.', 5: 'Écris l’aire du grand rectangle, puis celles des deux rectangles blancs.' }[q.genre];
      return [A.p('Mesure avec la règle, puis calcule l’aire de la partie coloriée. ' + guide), A.p('Les longueurs à mesurer sont des nombres entiers de centimètres.', 'mode'), A.p(suite.concat(' = ', champ('total'), ' cm²'))];
    },
    saisie: function (q) {
      const champs = {};
      exo.termes(q).forEach(function (t, i) { champs['a' + (i + 1)] = { max: 6, etiquette: 'Aire ' + t[2] }; });
      champs.total = { max: 6, etiquette: 'Aire coloriée' };
      return { type: 'champs', touches: '1234567890, '.split(''), champs: champs };
    },
    figure: function (q, zone) {
      const A = MEP.aires, d = exo.plan(q);
      return A.planMesure(zone, exo.etapes(q), function (g) {
        d.pleins.forEach(function (p) { A.polygone(g, p); });
        d.vides.forEach(function (p) { A.polygone(g, p, 'fill:#fff'); });
        d.droits.forEach(function (p) { A.droits(g, p); });
        (d.angles || []).forEach(function (a) { A.droit(g, a[0], a[1], a[2]); });
        d.traits.forEach(function (t) { A.trait(g, t[0], t[1], true); });
      });
    },
    aide: function (zone) {
      const A = MEP.aires, svg = A.feuille(zone, 360, 150, 'Rectangle de 9 cm sur 4 cm avec un trou de 3 cm sur 1 cm', 'schema');
      A.polygone(svg, [[60, 10], [285, 10], [285, 110], [60, 110]]);
      A.polygone(svg, [[135, 47.5], [210, 47.5], [210, 72.5], [135, 72.5]], 'fill:#fff');
      A.ecrire(svg, 172, 130, '9 cm');
      A.ecrire(svg, 52, 60, '4 cm', 'a-droite');
      A.ecrire(svg, 172, 88, '3 cm');
      A.ecrire(svg, 218, 60, '1 cm', 'a-gauche');
      zone.append(A.liste(['Découpe la figure en morceaux simples : carrés, rectangles, triangles rectangles.', 'Si les morceaux se touchent, on ajoute leurs aires. S’il y a un trou, on enlève son aire.', 'Exemple : 9 × 4 = 36 et 3 × 1 = 3. L’aire coloriée est 36 − 3 = 33, donc 33 cm².',
        'Aire du rectangle = Longueur × largeur. L’aire du triangle rectangle est la moitié de celle d’un rectangle.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
