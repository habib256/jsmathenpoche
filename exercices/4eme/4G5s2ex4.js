/*
 * 4G5s2ex4.js — « Calcul de l’angle au centre »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const cm = function (n) { return MEP.decimal(n, 1).texte(); };
  const pi = function (n) { return MEP.saisi(MEP.decimal(2 * n, 1)) + 'π'; }; // périmètre du cercle de rayon n dixièmes

  const exo = {
    id: '4G5s2ex4',
    titre: 'Calcul de l’angle au centre',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'tableaux', 'figures', 'solides', 'patrons'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['π'] },
    remarques: { vide: function (q) { return q && q.rang === 3 ? 'Il faut saisir les trois nombres !' : 'Il faut saisir une réponse !'; }, incomplet: 'Réponse incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', non_simplifie: 'Effectue le calcul du nombre qui multiplie π !' },
    messages: {
      faux: 'Faux !', enpi: 'Tu dois exprimer la longueur en fonction de π !', autre: 'C’est la longueur de l’autre cercle !', trois: 'Tu dois écrire les trois nombres cités !', base: '360° ne correspond pas au périmètre de la base !',
      degres: '360 n’est pas une longueur, c’est une mesure d’angle !', arrondi: 'L’arrondi de a est incorrect !', tableau: 'Des erreurs dans le tableau de proportionnalité !', calcul: 'Le tableau est juste, le calcul de a est incorrect !', arrondi_a: 'Le tableau est juste, l’arrondi de a est incorrect !'
    },
    // Rayon et génératrice en dixièmes de centimètre ; les quatre premières questions portent sur le même cône.
    mesures: function (alea, r, coef) {
      let q;
      do { q = { r: alea.entier(r[0], r[1]) }; q.g = Math.round(alea.entier(coef[0], coef[1]) * q.r / 10); } while (!MEP.loinDuMilieu('360×' + q.r + '/' + q.g, 0));
      return q;
    },
    preparer: function (alea) { return exo.mesures(alea, [30, 45], [15, 35]); },
    tirer: function (numero, alea, partie) { return Object.assign({ rang: numero }, numero === 5 ? exo.mesures(alea, [30, 50], [15, 40]) : partie.serie); },
    angle: function (q) { return '360×' + q.r + '/' + q.g; },
    // Écriture d'une case du tableau : '' si elle est juste, sinon un code.
    cases: function (q) { return { c1: '360', c2: pi(q.g), c3: pi(q.r) }; },
    lireCase: function (texte, calcul) { return MEP.comparerReels(texte, calcul, { forme: 'exacte' }); },
    // Valeur de a : un entier voisin de la valeur exacte, mais pas l'arrondi, est une erreur d'arrondi.
    lireAngle: function (q, texte) {
      const c = MEP.comparerReels(texte, exo.angle(q), { forme: 'arrondie', rang: 0 }), reste = 360 * q.r % q.g, n = (360 * q.r - reste) / q.g;
      return /^(tronque|rang|approche)$/.test(c) || (c === 'faux' && reste && (texte === String(n) || texte === String(n + 1))) ? 'arrondi' : c;
    },
    fautes: function (q, r) {
      if (q.rang !== 3 && q.rang !== 5) return [];
      const c = exo.cases(q), l = Object.keys(c).filter(function (n) { return exo.lireCase(r[n], c[n]) !== 'juste'; });
      return q.rang === 5 && MEP.comparerReels(r.a, exo.angle(q), { forme: 'arrondie', rang: 0 }) !== 'juste' ? l.concat('a') : l;
    },
    verifier: function (q, r) {
      if (!r) return 'vide';
      if (q.rang < 3) {
        const n = q.rang === 1 ? q.r : q.g, c = exo.lireCase(r, pi(n));
        return c === 'valeur_exacte' || c === 'pi_oublie' || (c === 'faux' && r.indexOf('π') < 0) ? 'enpi' : c === 'faux' && exo.lireCase(r, pi(q.rang === 1 ? q.g : q.r)) === 'juste' ? 'autre' : c;
      }
      if (q.rang === 4) return exo.lireAngle(q, r);
      const noms = ['c1', 'c2', 'c3'].concat(q.rang === 5 ? 'a' : []), vides = noms.filter(function (n) { return !r[n]; }).length;
      if (vides) return vides === noms.length ? 'vide' : 'incomplet';
      const v = exo.cases(q), codes = noms.map(function (n) { return n === 'a' ? exo.lireAngle(q, r.a) : exo.lireCase(r[n], v[n]); });
      const mal = codes.filter(function (c) { return /^(ecriture|zeros|non_simplifie)$/.test(c); })[0];
      if (mal) return mal;
      const table = codes.slice(0, 3);
      if (table.every(function (c) { return c === 'juste'; })) return q.rang === 3 || codes[3] === 'juste' ? 'juste' : codes[3] === 'arrondi' ? 'arrondi_a' : 'calcul';
      if (exo.lireCase(r.c2, '360') === 'juste' || exo.lireCase(r.c3, '360') === 'juste') return 'degres';
      if (codes[0] === 'juste' && exo.lireCase(r.c2, v.c3) === 'juste' && exo.lireCase(r.c3, v.c2) === 'juste') return 'base';
      const cite = function (t) { return ['c1', 'c2', 'c3'].some(function (n) { return exo.lireCase(t, v[n]) === 'juste'; }); };
      return q.rang === 3 && (!cite(r.c1) || !cite(r.c2) || !cite(r.c3)) ? 'trois' : 'tableau';
    },
    solution: function (q) {
      if (q.rang < 3) return pi(q.rang === 1 ? q.r : q.g);
      const a = MEP.saisi(MEP.arrondiReel(exo.angle(q), 0));
      return q.rang === 4 ? a : q.rang === 3 ? exo.cases(q) : Object.assign(exo.cases(q), { a: a });
    },
    exemples: function (q) {
      const s = exo.solution(q), f = function (x) { return Object.assign({}, s, x); };
      if (q.rang < 3) return [[pi(q.rang === 1 ? q.g : q.r), 'autre'], [s.slice(0, -1), 'enpi'], ['2×' + MEP.saisi(MEP.decimal(q.rang === 1 ? q.r : q.g, 1)) + '×π', 'non_simplifie'], ['1π', 'faux'], ['3,,2', 'ecriture'], ['07,1π', 'zeros']];
      const exact = MEP.reel(exo.angle(q)), a = MEP.saisi(exact.arrondi(0)), t = MEP.saisi(exact.tronque(0)), v = t !== a ? t : exact.nombre() ? '' : String(Number(a) + 1), l = v ? [q.rang === 5 ? f({ a: v }) : v] : [];
      if (q.rang === 4) return [['50', 'faux']].concat(l.map(function (x) { return [x, 'arrondi']; }));
      const c = exo.cases(q), r = [[f({ c2: c.c3, c3: c.c2 }), 'base'], [f({ c1: c.c3, c3: '360' }), 'degres'], [f({ c2: '50π' }), q.rang === 3 ? 'trois' : 'tableau'], [f({ c3: c.c2 }), 'tableau'], [f({ c1: '' }), 'incomplet']];
      return q.rang === 3 ? r : r.concat([[f({ a: '50' }), 'calcul']], l.map(function (x) { return [x, 'arrondi_a']; }));
    },
    explication: function (q) {
      const v = MEP.reel(exo.angle(q)), P = exo.cases(q), calcul = 'a = 360 × ' + P.c3 + ' ÷ ' + P.c2 + ' = 360 × ' + cm(2 * q.r) + ' ÷ ' + cm(2 * q.g) + (v.arrondi(0).egale(v.arrondi(3)) && v.nombre() ? ' = ' : ' ≈ ') + v.arrondi(0).texte() + '. L’angle mesure ' + (v.nombre() && v.arrondi(0).egale(v.nombre()) ? '' : 'environ ') + v.arrondi(0).texte() + '°.';
      if (q.rang === 1) return 'L’arc AB s’enroule autour du disque de base : sa longueur est le périmètre de ce disque, 2 × ' + cm(q.r) + ' × π = ' + P.c3 + '.';
      if (q.rang === 2) return 'Le rayon OA est la génératrice du cône. Le périmètre du cercle est 2 × ' + cm(q.g) + ' × π = ' + P.c2 + '.';
      const table = 'L’angle est proportionnel à la longueur de l’arc. À 360° correspond le cercle entier de rayon OA, de longueur ' + P.c2 + ' cm ; à l’angle a correspond l’arc AB, de longueur ' + P.c3 + ' cm.';
      return q.rang === 3 ? table : q.rang === 4 ? calcul : table + ' ' + calcul;
    },
    tableau: function (q, champ) {
      const v = exo.cases(q), c = function (n) { return q.rang === 4 ? v[n] : champ(n); };
      return MEP.tableauDonnees([['Mesure de l’angle (en degrés)', c('c1'), 'a'], ['Longueur de l’arc (en cm)', c('c2'), c('c3')]]);
    },
    consigne: function (q, champ) {
      const h = MEP.html, p = function (l) { return h('p', {}, l); }, v = exo.cases(q);
      if (q.rang === 1) return [p('Les dimensions sont en centimètres. On a dessiné un cône de révolution et son patron.'), p(['Exprime en fonction de π la longueur de l’arc AB : ', champ('reponse'), ' cm'])];
      if (q.rang === 2) return [p('La longueur de l’arc AB est ' + v.c3 + ' cm.'), p(['Exprime en fonction de π le périmètre du cercle de rayon OA : ', champ('reponse'), ' cm'])];
      if (q.rang === 3) return [p('On cherche l’angle a. Complète ce tableau de proportionnalité avec les nombres 360 ; ' + v.c3 + ' et ' + v.c2 + '.'), exo.tableau(q, champ)];
      if (q.rang === 4) return [p('Voici le tableau de proportionnalité.'), exo.tableau(q, champ), p(['Calcule la valeur de a, arrondie au degré : a ≈ ', champ('reponse'), ' °'])];
      return [p('Les dimensions sont en centimètres. Complète ce tableau de proportionnalité avec des longueurs exprimées en fonction de π.'), exo.tableau(q, champ), p(['Calcule la valeur de a, arrondie au degré : a ≈ ', champ('a'), ' °'])];
    },
    saisie: function (q) {
      const pave = MEP.touchesReel(',π'), chiffres = '1234567890,'.split('');
      if (q.rang < 3) return { type: 'champs', touches: pave, max: 9, etiquette: 'Longueur en fonction de π' };
      if (q.rang === 4) return { type: 'champs', touches: chiffres, max: 6, etiquette: 'Valeur de a en degrés' };
      const c = { c1: { max: 7, etiquette: 'Angle, première colonne' }, c2: { max: 7, etiquette: 'Longueur, première colonne' }, c3: { max: 7, etiquette: 'Longueur, deuxième colonne' } };
      if (q.rang === 5) c.a = { max: 6, etiquette: 'Valeur de a en degrés' };
      return { type: 'champs', touches: pave, champs: c };
    },
    figure: function (q, zone) {
      const svg = MEP.svg('svg', { viewBox: '0 0 640 430', role: 'img', 'aria-label': 'Un cône en perspective et son patron' }, zone), r = q.r / 10, g = q.g / 10, cone = MEP.solide('cone', { rayon: r, hauteur: Math.sqrt(g * g - r * r) });
      MEP.dessinerSolide(svg, cone, { vue: [0, 18], cadre: [30, 60, 190, 300], marge: 0, noms: false, points: { _O: 'base', _S: 'sommet', _A: ['cercle', 'base', 0] }, segments: [['_O', '_A', 'fin'], ['_O', '_S', 'fin']], droits: [['_S', '_O', '_A']], cotes: [['_O', '_A', cm(q.r)], ['_S', '_A', cm(q.g)]] });
      MEP.dessinerPatron(svg, cone, { generatrice: g, angle: 360 * r / g, rayon: r, cadre: [290, 40, 320, 350], noms: { S: 'O', A: 'A', B: 'B' }, marqueAngle: 'a', cotes: [['generatrice', cm(q.g)], ['rayon', cm(q.r)]] });
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.svg('svg', { viewBox: '0 0 400 280', 'class': 'schema', role: 'img', 'aria-label': 'Patron d’un cône : rayon 2 cm, génératrice 8 cm' }, zone);
      MEP.dessinerPatron(svg, MEP.solide('cone', { rayon: 2, hauteur: 7.746 }), { generatrice: 8, angle: 90, rayon: 2, noms: { S: 'O', A: 'A', B: 'B' }, marqueAngle: 'a', cotes: [['generatrice', '8 cm'], ['rayon', '2 cm']] });
      zone.append(h('ul', {}, ['Le périmètre d’un cercle de rayon r est 2 × r × π.', 'Quand on replie le patron, l’arc AB s’enroule autour du disque de base : ces deux longueurs sont égales.', 'La portion de disque est une partie d’un grand disque de rayon OA. L’angle est proportionnel à la longueur de l’arc : 360° correspond au grand cercle entier.', 'Exemple : sur ce dessin, l’arc AB mesure 4π cm et le grand cercle 16π cm. a = 360 × 4π ÷ 16π = 90, donc l’angle mesure 90°.'].map(function (t) { return h('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
