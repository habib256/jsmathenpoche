/*
 * 5G4s2ex3.js — « Trapèze, losange »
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
    id: '5G4s2ex3',
    titre: 'Trapèze, losange',
    questions: 5,
    essais: 2,
    modules: ['champs', 'expressions', 'nombres', 'surface', 'figures', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires', 'exercices/communs/5G4aires'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: function (q) { return q.formule ? 'Ta formule est mal écrite !' : 'Ton nombre est mal écrit ! Pense aux espaces !'; }, parenthese: 'Il manque une parenthèse !', signes: 'Deux signes se suivent !', implicite: 'Après « ÷ 2 », écris le signe × : sinon, on ne sait pas par quoi tu divises !', zeros: 'Supprime les zéros inutiles !' },
    messages: { moitie: 'As-tu divisé par 2 ?', parentheses: 'Pense aux parenthèses autour de la somme des deux bases !' },
    // forme : trapeze (1 et 2), rectangle (3 : trapèze rectangle), losange (4 et 5). Longueurs entières, en cm.
    tirer: function (numero, alea) {
      const e = alea.entier, q = { forme: ['trapeze', 'trapeze', 'rectangle', 'losange', 'losange'][numero - 1], formule: numero === 1 || numero === 4 };
      do { q.h = 2 * e(1, 3); q.p = e(2, 6); q.g = e(2, 6); } while (q.p >= q.g || q.h === q.p || q.h === q.g);
      return q;
    },
    attendue: function (q) { return q.forme === 'losange' ? 'D×d÷2' : '(B+b)×h÷2'; },
    pieges: function (q) { return q.forme === 'losange' ? { moitie: 'D×d' } : { moitie: '(B+b)×h', parentheses: ['B+b×h÷2', 'b+B×h÷2', 'B+b×h', 'b+B×h'] }; },
    double: function (q) { return MEP.nb(q.forme === 'losange' ? q.g * q.p : (q.g + q.p) * q.h); },
    aire: function (q) { return exo.double(q).fois('0,5'); },
    piegesNombre: function (q) { return [[exo.double(q), 'moitie']].concat(q.forme === 'losange' ? [] : [[MEP.nb(q.g + q.p * q.h / 2), 'parentheses'], [MEP.nb(q.p + q.g * q.h / 2), 'parentheses']]); },
    verifier: function (q, r) {
      if (!q.formule) return MEP.aires.verifier(r, exo.aire(q), exo.piegesNombre(q));
      const c = MEP.comparerExpressions(r, exo.attendue(q), { pieges: exo.pieges(q) }).code;
      if (c === 'juste' && /÷\s*2\s*[BbDdh(]/.test(r)) return 'implicite'; // « D ÷ 2d » peut se lire D ÷ (2 × d)
      return ['juste', 'vide', 'ecriture', 'parenthese', 'signes', 'moitie', 'parentheses'].indexOf(c) < 0 ? 'faux' : c;
    },
    solution: function (q) { return q.formule ? exo.attendue(q) : MEP.saisi(exo.aire(q)); },
    autresJustes: function (q) { return !q.formule ? [] : q.forme === 'losange' ? ['d×D÷2', 'Dd÷2', 'D÷2×d', 'd÷2×D'] : ['(b+B)×h÷2', 'h×(B+b)÷2', '(B+b)h÷2', 'h÷2×(b+B)', '(B+b)÷2×h']; },
    exemples: function (q) {
      if (!q.formule) return MEP.aires.exemples(exo.aire(q), exo.piegesNombre(q));
      return q.forme === 'losange' ? [['D×d', 'moitie'], ['D÷2d', 'implicite'], ['D+d÷2', 'faux'], ['2×D×d', 'faux'], ['D×', 'ecriture'], ['D×÷2', 'signes'], ['', 'vide']]
        : [['(B+b)×h', 'moitie'], ['(B+b)÷2h', 'implicite'], ['B+b×h÷2', 'parentheses'], ['B×b×h÷2', 'faux'], ['(B+b)÷2', 'faux'], ['(B+b×h÷2', 'parenthese'], ['B+', 'ecriture'], ['', 'vide']];
    },
    nom: function (q) { return q.forme === 'losange' ? 'losange' : 'trapèze'; },
    explication: function (q) {
      if (q.forme === 'losange') return q.formule ? 'Le losange est la moitié d’un rectangle de côtés D et d. Son aire est D × d ÷ 2.' : 'Aire du losange = D × d ÷ 2 = ' + q.g + ' × ' + q.p + ' ÷ 2 = ' + exo.double(q).texte() + ' ÷ 2 = ' + exo.aire(q).texte() + ', donc ' + MEP.aires.cm2(exo.aire(q)) + '.';
      return q.formule ? 'Deux trapèzes superposables forment un parallélogramme de base B + b et de hauteur h. L’aire du trapèze est (B + b) × h ÷ 2.'
        : 'Aire du trapèze = (B + b) × h ÷ 2 = (' + q.g + ' + ' + q.p + ') × ' + q.h + ' ÷ 2 = ' + exo.double(q).texte() + ' ÷ 2 = ' + exo.aire(q).texte() + ', donc ' + MEP.aires.cm2(exo.aire(q)) + '.';
    },
    consigne: function (q, champ) {
      const p = MEP.aires.p, n = exo.nom(q);
      return q.formule ? [p('Écris la formule qui donne l’aire de ce ' + n + '.'), p(q.forme === 'losange' ? 'D et d sont les longueurs de ses diagonales.' : 'B et b sont les longueurs de ses bases ; h est sa hauteur.', 'mode'), p(['Aire = ', champ('reponse')])]
        : [p('Calcule mentalement l’aire de ce ' + n + '.'), p(['Aire = ', champ('reponse'), ' cm²'])];
    },
    saisie: function (q) {
      if (!q.formule) return { type: 'champs', touches: '1234567890, '.split(''), max: 6, etiquette: 'Aire en centimètres carrés' };
      return { type: 'expressions', touches: (q.forme === 'losange' ? 'Dd2×÷+' : 'Bbh2×÷+()').split(''), max: 14, etiquette: 'Formule de l’aire' };
    },
    figure: function (q, zone) {
      const P = MEP.aires5, t = function (lettre, n) { return q.formule ? lettre : n + ' cm'; };
      if (q.forme === 'losange') { P.feuille(zone, 'Losange et ses deux diagonales', P.losange({ x: q.g, y: q.p }, t('D', q.g), t('d', q.p))); return; }
      const droit = q.forme === 'rectangle', x = droit ? 0 : (q.g - q.p) * .4, c = [[0, q.h], [q.g, q.h], [x + q.p, 0], [x, 0]], o = { contour: c, cotes: [{ a: c[0], b: c[1], texte: t('B', q.g) }, { a: c[3], b: c[2], texte: t('b', q.p) }] };
      if (droit) { o.cotes.push({ a: c[3], b: c[0], texte: t('h', q.h) }); o.droits = [[c[0], c[1], c[3]], [c[3], c[0], c[2]]]; } else o.hauteurs = [{ s: c[3], u: c[0], v: c[1], texte: t('h', q.h) }];
      P.feuille(zone, droit ? 'Trapèze rectangle' : 'Trapèze et une hauteur', o);
    },
    aide: function (zone) {
      const A = MEP.aires;
      zone.append(A.p('Coupe la figure, ou assemble deux figures superposables, pour retrouver une figure connue.'));
      MEP.aires5.schema(zone, 'Deux trapèzes superposables assemblés en un parallélogramme', { contour: [[0, 3], [11, 3], [13, 0], [2, 0]], traits: [{ a: [7, 3], b: [6, 0] }] });
      zone.append(A.liste(['Deux trapèzes superposables, l’un retourné, forment un parallélogramme. Sa base est la somme des deux bases du trapèze. Exemple : bases 7 cm et 4 cm, hauteur 3 cm. Le parallélogramme a une aire de 11 × 3 = 33, donc 33 cm² : le trapèze en est la moitié, 16,5 cm².',
        'Les diagonales d’un losange sont perpendiculaires. Le losange est la moitié d’un rectangle qui a pour côtés les deux diagonales. Exemple : diagonales 7 cm et 9 cm. Le rectangle a une aire de 63 cm², donc le losange a une aire de 31,5 cm².']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
