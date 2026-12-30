/*
 * 4G5s3ex6.js — « Aire et solides »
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
    id: '4G5s3ex6',
    titre: 'Aire et solides',
    questions: 5,
    essais: 2,
    modules: ['solides', 'nombres', 'nombres-reels', 'champs', 'deroulement', 'exercices/communs/4G5s3pyramides', 'exercices/communs/4G5s3solides'],
    outils: ['calculatrice-scientifique', 'brouillon'],
    calculatrice: { sans: ['cos', 'sin', 'tan', 'acos', 'asin', 'atan', '^', 'inverse', '×10^'] },
    brouillon: { avec: ['π', '≈'] },
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', arrondi: 'Ton arrondi est incorrect !', consigne: 'Relis bien la consigne : on ne demande pas cette aire !' },
    preparer: function (alea) { return alea.melange(['prisme', 'cylindre', 'pyramide', 'cone']).concat('divers'); },
    tirer: function (numero, alea, partie) {
      const s = partie.serie[numero - 1], q = { solide: s, type: s === 'prisme' || s === 'pyramide' ? alea.un(['laterale', 'totale']) : 'totale' };
      if (s === 'pyramide') return Object.assign(q, { cas: alea.un([0, 1, 2, 3, 4, 5, 7]), c: MEP.pyramides4G5.arete(alea) });
      if (s === 'prisme') return Object.assign(q, exo.tirerPrisme(alea));
      do {
        if (s === 'cylindre') do { q.r = alea.entier(10, 50); q.h = alea.entier(20, 100); } while (q.h <= 2 * q.r);
        else if (s === 'cone') { q.r = alea.entier(40, 80); q.g = Math.floor((q.r * alea.entier(25, 30) + 5) / 10); }
        else { const n = alea.entier(5, 14); q.r = 3 * n; q.h = Math.floor((72 * n + 5) / 10); q.g = Math.floor((76158 * n + 5000) / 10000); }
      } while (!MEP.loinDuMilieu(MEP.aires4G5.pi(MEP.aires4G5.coefficient(q)), 2));
      return q;
    },
    // Longueurs en dixièmes de centimètre. base : côtés dans l'ordre ; haut : hauteur du triangle ou du trapèze.
    tirerPrisme: function (alea) {
      const genre = alea.un(['rectangle', 'triangle', 'carre', 'trirect', 'trapeze']), d = function (a, b) { return 10 * alea.entier(a, b); };
      let a, b, c, h;
      if (genre === 'rectangle') { do { a = d(2, 9); b = d(2, 9); h = d(4, 10); } while (b <= a || h <= b); return { genre: genre, cotes: [b, a], h: h }; }
      if (genre === 'carre') { do { a = d(2, 9); h = d(3, 10); } while (h <= a); return { genre: genre, cotes: [a], h: h }; }
      if (genre === 'trirect') { const k = alea.entier(1, 2); return { genre: genre, cotes: [30 * k, 40 * k, 50 * k], h: 10 * alea.entier(5 * k + 1, 14) }; }
      if (genre === 'trapeze') {
        const k = 2 * alea.entier(5, 13); // en dixièmes : de 1 à 2,6
        const l = Math.floor((24 * k + 5) / 10); // côtés égaux : 2,4 k arrondi au dixième
        return Object.assign({ genre: genre, cotes: [5 * k, l, 2 * k] }, exo.hauteur('√(' + (4 * l * l - 9 * k * k) + '/4)'), { h: 10 * alea.entier(Math.floor(k / 2) + 1, 14) });
      }
      do { a = d(2, 9); b = d(2, 9); c = d(3, 10); h = d(4, 13); } while (a + b <= c || c <= a || c <= b || h <= c || a * a + b * b < c * c + 400);
      const p = a + b + c; // Héron, en dixièmes
      return Object.assign({ genre: genre, cotes: [c, a, b] }, exo.hauteur('√(' + p * (p - 2 * a) * (p - 2 * b) * (p - 2 * c) + '/4)/' + c), { h: h });
    },
    hauteur: function (calcul) { const a = MEP.arrondiReel(calcul, 0); return { haut: Number(MEP.saisi(a).split(' ').join('')), exacte: MEP.reel(calcul).egale(a) }; },
    prisme: function (q) { // { perimetre, base, dits }
      const D = function (n) { return MEP.decimal(n, 1); }, c = q.cotes.map(D), e = function (n) { return n.texte(); }, demi = MEP.decimal(5, 1), k = q.haut === undefined ? null : D(q.haut), deux = MEP.decimal(2, 0);
      if (q.genre === 'rectangle') return { perimetre: c[0].plus(c[1]).fois(deux), base: c[0].fois(c[1]), p: '2 × (' + e(c[0]) + ' + ' + e(c[1]) + ')', b: e(c[0]) + ' × ' + e(c[1]) };
      if (q.genre === 'carre') return { perimetre: c[0].fois(MEP.decimal(4, 0)), base: c[0].fois(c[0]), p: '4 × ' + e(c[0]), b: e(c[0]) + ' × ' + e(c[0]) };
      if (q.genre === 'trirect') return { perimetre: c[0].plus(c[1]).plus(c[2]), base: c[0].fois(c[1]).fois(demi), p: c.map(e).join(' + '), b: '(' + e(c[0]) + ' × ' + e(c[1]) + ') ÷ 2' };
      if (q.genre === 'triangle') return { perimetre: c[0].plus(c[1]).plus(c[2]), base: c[0].fois(k).fois(demi), p: c.map(e).join(' + '), b: '(' + e(c[0]) + ' × ' + e(k) + ') ÷ 2' };
      return { perimetre: c[0].plus(c[2]).plus(c[1]).plus(c[1]), base: c[0].plus(c[2]).fois(k).fois(demi), p: [c[0], c[1], c[2], c[1]].map(e).join(' + '), b: '(' + e(c[0]) + ' + ' + e(c[2]) + ') × ' + e(k) + ' ÷ 2' };
    },
    aire: function (q, type) { // valeur décimale (prisme, pyramide)
      if (q.solide === 'pyramide') return MEP.pyramides4G5.aire(Object.assign({}, q, { type: type }));
      const x = exo.prisme(q), l = x.perimetre.fois(MEP.decimal(q.h, 1));
      return type === 'totale' ? l.plus(x.base).plus(x.base) : l;
    },
    droit: function (q) { return q.solide === 'prisme' || q.solide === 'pyramide'; },
    verifier: function (q, r) {
      if (exo.droit(q)) {
        const J = MEP.pyramides4G5.juger, c = J(r, exo.aire(q, q.type));
        return c === 'faux' && J(r, exo.aire(q, q.type === 'totale' ? 'laterale' : 'totale')) === 'juste' ? 'consigne' : c;
      }
      const K = MEP.aires4G5, c = MEP.comparerReels(r, K.pi(K.coefficient(q)), { forme: 'arrondie', rang: 2, renommer: { tronque: 'arrondi', rang: 'arrondi', approche: 'arrondi' } });
      if (c === 'juste' || c === 'vide' || c === 'ecriture' || c === 'zeros') return c;
      const lu = MEP.lireNombre(r).valeur;
      if (lu && K.sommes(q, 2).some(function (s) { return s.egale(lu); })) return 'juste'; // somme d'aires déjà arrondies au centième
      const m = K.morceaux(q)[0];
      return c === 'faux' && lu && MEP.comparerReels(r, K.pi(m.n), { forme: 'arrondie', rang: 2 }) === 'juste' ? 'consigne' : c;
    },
    solution: function (q) { return exo.droit(q) ? MEP.saisi(exo.aire(q, q.type)) : MEP.saisi(MEP.arrondiReel(MEP.aires4G5.pi(MEP.aires4G5.coefficient(q)), 2)); },
    autresJustes: function (q) { return exo.droit(q) ? [] : MEP.aires4G5.sommes(q, 2).map(MEP.saisi); },
    exemples: function (q) {
      if (exo.droit(q)) return [[MEP.saisi(exo.aire(q, q.type === 'totale' ? 'laterale' : 'totale')), 'consigne']];
      const K = MEP.aires4G5, c = K.pi(K.coefficient(q));
      return [4, 1, 0].map(function (n) { return MEP.saisi(MEP.arrondiReel(c, n)); }).filter(function (t) { return t !== exo.solution(q); }).slice(0, 1).map(function (t) { return [t, 'arrondi']; }).concat([ [MEP.saisi(MEP.arrondiReel(K.pi(K.morceaux(q)[0].n), 2)), 'consigne']]);
    },
    explication: function (q) {
      const K = MEP.aires4G5;
      if (q.solide === 'pyramide') return MEP.pyramides4G5.correction(q);
      if (q.solide !== 'prisme') return K.correctionRonde(q, 2);
      const x = exo.prisme(q), h = MEP.decimal(q.h, 1).texte(), l = [K.p('Périmètre d’une base : ' + x.p + ' = ' + x.perimetre.texte() + '. Aire latérale : ' + x.perimetre.texte() + ' × ' + h + ' = ' + exo.aire(q, 'laterale').texte() + (q.type === 'totale' ? '.' : ', en cm².'))];
      if (q.type === 'totale') l.push(K.p('Aire d’une base : ' + x.b + ' = ' + x.base.texte() + '. Aire totale : ' + exo.aire(q, 'laterale').texte() + ' + 2 × ' + x.base.texte() + ' = ' + exo.aire(q, 'totale').texte() + ', en cm².'));
      return l;
    },
    consigne: function (q, champ) {
      const K = MEP.aires4G5, l = [];
      if (q.solide === 'pyramide') return MEP.pyramides4G5.enoncer(q, champ);
      if (q.solide === 'prisme') {
        const approche = q.haut !== undefined && q.type === 'totale';
        l.push(K.p('Le solide dessiné est un prisme droit dont la base est ' + { rectangle: 'un rectangle', triangle: 'le triangle ABC', carre: 'un carré', trirect: 'un triangle rectangle', trapeze: 'un trapèze ; ses deux côtés non parallèles ont la même longueur' }[q.genre] + '. Les longueurs sont exprimées en cm.'));
        if (approche) l.push(K.p(q.genre === 'triangle' ? '(AH) est perpendiculaire à (BC) et AH ' + (q.exacte ? '= ' : '≈ ') + K.cm(q.haut) + '.' : 'La hauteur du trapèze mesure ' + (q.exacte ? '' : 'environ ') + K.cm(q.haut) + '. Aire d’un trapèze = (petite base + grande base) × hauteur ÷ 2.'));
        l.push(K.p(approche && !q.exacte ? 'Avec ces valeurs, quelle valeur de l’aire totale de ce prisme peut-on calculer ? N’arrondis pas ton résultat.' : 'Calcule l’aire ' + (q.type === 'totale' ? 'totale' : 'latérale') + ' de ce prisme.'));
      } else {
        l.push(K.p(q.solide === 'cylindre' ? 'Le solide dessiné est un cylindre de révolution. Les longueurs sont exprimées en cm.' : q.solide === 'cone' ? 'Le solide dessiné est un cône de révolution. Les longueurs sont exprimées en cm.' : 'Le solide dessiné est un cylindre de révolution surmonté d’un cône de révolution. Les longueurs sont exprimées en cm.'));
        l.push(K.p('Calcule l’aire totale de ce solide, arrondie au centième.'));
      }
      return l.concat([K.champ(champ, 'reponse')]);
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 10, champs: { reponse: { etiquette: 'Aire en cm²' } } },
    figure: function (q, zone) {
      if (q.solide === 'pyramide') return MEP.pyramides4G5.figure(q, zone);
      const K = MEP.aires4G5, t = function (n) { return MEP.decimal(n, 1).texte(); };
      if (q.solide === 'cone') { K.cone(zone, { r: q.r, h: K.hauteurCone(q.r, q.g) }, { cotes: [['_O', '_A', t(q.r)], ['_S', '_A', t(q.g)]] }); return undefined; }
      const svg = K.svg(zone, { prisme: 'Prisme droit', cylindre: 'Cylindre de révolution', divers: 'Cylindre surmonté d’un cône' }[q.solide] + ' en perspective'), cadre = [50, 34, 380, 332];
      if (q.solide === 'cylindre') { MEP.dessinerSolide(svg, MEP.solide('cylindre', { rayon: q.r / 10, hauteur: q.h / 10 }), { vue: [0, 18], cadre: cadre, points: { _O: 'base', _A: ['cercle', 'base', 0], _B: ['cercle', 'haut', 0] }, cotes: [['_O', '_A', t(q.r)], ['_A', '_B', t(q.h)]] }); return undefined; }
      if (q.solide === 'divers') {
        MEP.dessinerSolide(svg, MEP.solide('assemblage', { parties: [{ genre: 'cylindre', rayon: q.r / 10, hauteur: q.h / 10 }, { genre: 'cone', rayon: q.r / 10, hauteur: K.hauteurCone(q.r, q.g) / 10 }] }), { vue: [0, 18], cadre: cadre,
          points: { _G: ['cercle', '0:base', 180], _D: ['cercle', '0:base', 0], _B: ['cercle', '0:haut', 0], _S: '1:sommet' }, cotes: [['_G', '_D', t(2 * q.r)], ['_D', '_B', t(q.h)], ['_S', '_B', t(q.g)]] });
        return undefined;
      }
      // Prismes : la base est en bas, sauf le trapèze, posé sur une face pour bien voir sa base.
      const c = q.cotes.map(function (x) { return x / 10; }), k = (q.haut || 0) / 10;
      let base, o;
      if (q.genre === 'rectangle' || q.genre === 'carre') { const b = c[1] || c[0]; base = [[0, 0], [c[0], 0], [c[0], b], [0, b]]; o = { cotes: [['A', 'B', t(q.cotes[0])], ['B', 'C', t(q.cotes[1] || q.cotes[0])], ['C', 'G', t(q.h)]], droits: ['ABC'] }; }
      if (q.genre === 'trirect') { base = [[0, 0], [c[1], 0], [0, c[0]]]; o = { cotes: [['A', 'B', t(q.cotes[1])], ['A', 'C', t(q.cotes[0])], ['B', 'C', t(q.cotes[2])], ['B', 'E', t(q.h)]], droits: ['BAC'] }; }
      if (q.genre === 'triangle') {
        const x = (c[0] * c[0] + c[1] * c[1] - c[2] * c[2]) / (2 * c[0]), y = Math.sqrt(c[1] * c[1] - x * x); // [BC] devant, A derrière
        base = [[x, y], [0, 0], [c[0], 0]];
        o = { cotes: [['B', 'C', t(q.cotes[0])], ['A', 'B', t(q.cotes[1])], ['A', 'C', t(q.cotes[2])], ['C', 'F', t(q.h)]], noms: ['A', 'B', 'C'] };
        if (q.type === 'totale') { o.points = { H: [x, 0, 0] }; o.droits = ['AHC']; o.segments = [['A', 'H', 'fort']]; }
      }
      if (q.genre === 'trapeze') {
        const u = (c[0] - c[2]) / 2;
        base = [[0, 0], [c[0], 0], [c[0] - u, k], [u, k]];
        o = { cotes: [['A', 'B', t(q.cotes[0])], ['B', 'C', t(q.cotes[1])], ['C', 'D', t(q.cotes[2])], ['A', 'D', t(q.cotes[1])], ['B', 'F', t(q.h)]] };
        if (q.type === 'totale') { o.points = { _H: [u, 0, 0] }; o.segments = [['D', '_H', 'fort']]; o.droits = [['D', '_H', 'B']]; }
      }
      const noms = 'ABCDEFGH'.slice(0, 2 * base.length);
      MEP.dessinerSolide(svg, MEP.solide('prisme', { base: base, hauteur: q.h / 10, noms: noms }), Object.assign({ vue: q.genre === 'rectangle' || q.genre === 'carre' ? [25, 20] : [18, 32], cadre: cadre, noms: false }, o));
      return undefined;
    },
    aide: function (zone) {
      ['Aire latérale d’un prisme droit ou d’un cylindre = périmètre d’une base × hauteur.', 'Aire latérale d’une pyramide = somme des aires de ses faces latérales (des triangles).', 'Aire latérale d’un cône = R × a × π, avec R le rayon du disque de base et a la longueur d’une génératrice.',
        'Aire totale = aire latérale + aire des bases : deux bases pour un prisme ou un cylindre, une seule pour une pyramide ou un cône.', 'Quand deux solides sont collés, on ne compte que les surfaces visibles de l’extérieur.',
        'Exemple : un cylindre de rayon 2 cm et de hauteur 5 cm a pour aire totale 2 × π × 2 × 5 + 2 × π × 2² = 28π ≈ 87,96, en cm².'].forEach(function (t) { zone.append(MEP.aires4G5.p(t)); });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
