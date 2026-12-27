/*
 * 6G3s2ex7.js — « Utiliser les propriétés des diagonales »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Longueurs en centièmes de centimètre : AO (moitié de la diagonale [AC]) et BO.
  const GENRES = ['rectangle', 'rectangle', 'cerfvolant', 'cerfvolant', 'losange', 'losange', 'losange', 'carre', 'carre', 'carre'];
  const NOMS = { rectangle: 'rectangle', cerfvolant: 'cerf-volant', losange: 'losange', carre: 'carré' };
  const ENTIERE = [2, 4, 9]; // questions où l'on donne AC ; dans les autres, AO
  const DROITES = [['paralleles', 'parallèles'], ['perpendiculaires', 'perpendiculaires'], ['secantes', 'ni l’un ni l’autre']];

  const exo = {
    id: '6G3s2ex7',
    titre: 'Utiliser les propriétés des diagonales',
    essais: 2,
    modules: ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures'],
    remarques: { vide: 'Complète les réponses !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { droites: 'Les longueurs sont justes, mais pas la position des diagonales !', erreurs: function (q, r) { return MEP.g3.erreurs(exo.fautes(q, r).length); } },
    tirer: function (numero, alea) {
      const genre = GENRES[numero - 1], q = { numero: numero, genre: genre, lettres: MEP.g3.lettres(alea, 5, 5) };
      let x, y; // demi-diagonales du dessin
      if (genre === 'rectangle') {
        do { x = alea.entier(120, 280); y = alea.entier(60, 130); } while (x < 1.4 * y);
        q.ao = Math.round(Math.sqrt(x * x + y * y) / 7.5) * 10; // de 1,8 cm à 4,1 cm
        q.bo = q.ao;
      } else if (genre === 'cerfvolant') { x = alea.entier(110, 280); y = 90; q.ao = Math.round(x * 5 / 10) * 10; q.bo = 0; // de 5,5 cm à 14 cm
      } else if (genre === 'losange') {
        do { x = alea.entier(110, 290); y = alea.entier(70, 140); } while (x < 1.3 * y);
        q.ao = Math.round(x / 40 * 10) * 10; q.bo = Math.round(y / 40 * 10) * 10; // l'échelle du dessin est gardée
      } else { x = y = alea.entier(95, 140); q.ao = alea.entier(27, 59) * 5; q.bo = q.ao; } // AC de 2,7 cm à 5,9 cm
      q.x = x; q.y = y;
      return q;
    },
    // Champs de la question : OC, puis BD ou OB, puis la position des diagonales.
    champs: function (q) { return { rectangle: ['oc', 'db'], cerfvolant: ['oc', 'pos'], losange: ['oc', 'ob', 'pos'], carre: ['oc', 'db', 'pos'] }[q.genre]; },
    valeur: function (q, n) { return MEP.decimal(n === 'oc' ? q.ao : n === 'ob' ? q.bo : 2 * q.bo, 2); },
    fautes: function (q, r) { return exo.champs(q).filter(function (n) { return n === 'pos' ? r[n] !== 'perpendiculaires' : !MEP.lireNombre(r[n]).valeur.egale(exo.valeur(q, n)); }); },
    verifier: function (q, r) {
      const noms = exo.champs(q), vides = noms.filter(function (n) { return !r[n]; }).length;
      if (vides) return vides === noms.length ? 'vide' : 'incomplet';
      const lus = noms.filter(function (n) { return n !== 'pos'; }).map(function (n) { return MEP.lireNombre(r[n]); });
      if (lus.some(function (l) { return !l.valeur; })) return 'ecriture';
      if (lus.some(function (l) { return l.code === 'zeros'; })) return 'zeros';
      const f = exo.fautes(q, r);
      return !f.length ? 'juste' : f.length === 1 && f[0] === 'pos' ? 'droites' : 'erreurs';
    },
    solution: function (q) { const s = {}; exo.champs(q).forEach(function (n) { s[n] = n === 'pos' ? 'perpendiculaires' : MEP.saisi(exo.valeur(q, n)); }); return s; },
    explication: function (q) {
      const O = q.lettres[4], a = '[' + q.lettres[0] + q.lettres[2] + ']', b = '[' + q.lettres[1] + q.lettres[3] + ']';
      return { rectangle: 'Les diagonales d’un rectangle ont la même longueur et le même milieu ' + O + '.', cerfvolant: 'La diagonale ' + b + ' est perpendiculaire à ' + a + ' et passe par son milieu ' + O + '.',
        losange: 'Les diagonales d’un losange sont perpendiculaires et ont le même milieu ' + O + '.', carre: 'Les diagonales d’un carré ont la même longueur, le même milieu ' + O + ', et sont perpendiculaires.' }[q.genre];
    },
    consigne: function (q, champ) {
      const h = MEP.html, l = q.lettres, A = l[0], B = l[1], C = l[2], D = l[3], O = l[4], cm = function (n) { return MEP.g3.cm(n, 2); };
      const donnees = [ENTIERE.indexOf(q.numero) >= 0 ? A + C + ' = ' + cm(2 * q.ao) : A + O + ' = ' + cm(q.ao)];
      if (q.genre === 'cerfvolant') donnees.unshift(A + B + ' = ' + B + C, C + D + ' = ' + D + A);
      if (q.genre === 'losange') donnees.push(B + D + ' = ' + cm(2 * q.bo));
      const noms = { oc: O + C, ob: O + B, db: D + B };
      return [h('p', {}, A + B + C + D + ' est un ' + NOMS[q.genre] + (q.genre === 'cerfvolant' ? ', ses diagonales se coupent en ' + O + ' et ' : ' de centre ' + O + ' tel que ') + donnees.slice(0, -1).join(', ') + (donnees.length > 1 ? ' et ' : '') + donnees[donnees.length - 1] + '.')].concat(exo.champs(q).map(function (n) {
        return h('p', {}, n === 'pos' ? ['Les droites (' + A + C + ') et (' + B + D + ') sont ', champ(n)] : [noms[n] + ' = ', champ(n), ' cm']);
      }));
    },
    saisie: { type: 'champs', touches: function () { return MEP.g3.touchesNombre; }, max: 5,
      champs: function (q) { const c = {}; exo.champs(q).forEach(function (n) { c[n] = n === 'pos' ? { choix: DROITES, etiquette: 'Position des diagonales' } : { etiquette: { oc: 'Première longueur', ob: 'Deuxième longueur', db: 'Deuxième longueur' }[n] }; }); return c; } },
    exemples: function (q) {
      const s = exo.solution(q), avec = function (n, v) { const o = {}; o[n] = v; return Object.assign({}, s, o); }, l = [[avec('oc', ''), 'incomplet'], [avec('oc', '5,'), 'ecriture'], [avec('oc', '7,50'), 'zeros'], [avec('oc', '99'), 'erreurs']];
      return s.pos ? l.concat([[avec('pos', 'secantes'), 'droites'], [avec('pos', 'paralleles'), 'droites']]) : l;
    },
    figure: function (q, zone) {
      const l = q.lettres, x = q.x, y = q.y, P = {}, c = [360, q.genre === 'cerfvolant' ? 125 : 180], t = l.slice(0, 4).join(''), m = {}, droits = [];
      const coins = q.genre === 'rectangle' || q.genre === 'carre' ? [[-x, -y], [x, -y], [x, y], [-x, y]] : [[-x, 0], [0, -y], [x, 0], [0, q.genre === 'losange' ? y : 2 * y]];
      coins.concat([[0, 0]]).forEach(function (p, i) { P[l[i]] = [c[0] + p[0], c[1] + p[1]]; });
      if (q.genre !== 'rectangle') [0, 1, 2, 3].forEach(function (i) { m[t[i] + t[(i + 1) % 4]] = q.genre === 'cerfvolant' && i > 1 ? 2 : 1; });
      if (q.genre === 'rectangle' || q.genre === 'carre') [0, 1, 2, 3].forEach(function (i) { droits.push(t[(i + 3) % 4] + t[i] + t[(i + 1) % 4]); });
      const lettres = {};
      lettres[l[4]] = coins[0][1] ? [0, -22] : [18, -16];
      MEP.g3.dessiner(MEP.g3.feuille(zone, [40, 5, 640, 350], NOMS[q.genre] + ' ' + t + ', dont les diagonales se coupent en ' + l[4]), { points: P, polygones: [t], segments: [l[0] + l[2], l[1] + l[3]], marques: m, droits: droits, lettres: lettres, centre: c });
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.g3.feuille(zone, [0, 0, 420, 170], 'Parallélogramme EFGH de centre I', 'schema');
      MEP.g3.dessiner(svg, { points: { E: [80, 35], F: [350, 35], G: [320, 135], H: [50, 135], I: [200, 85] }, polygones: ['EFGH'], segments: ['EG', 'FH'], marques: { EI: 1, IG: 1, FI: 2, IH: 2 }, lettres: { I: [0, -20] } });
      zone.append(h('p', {}, 'Si I est le milieu de [EG], alors EI = IG et EG = 2 × EI. Exemple : si EI = 3,2 cm, alors IG = 3,2 cm et EG = 6,4 cm.'),
        h('p', {}, 'Cherche ensuite ce que tu sais des diagonales de ta figure :'),
        h('p', {}, '• rectangle : même milieu, même longueur ;'), h('p', {}, '• losange : même milieu, perpendiculaires ;'), h('p', {}, '• carré : c’est un rectangle et un losange ;'),
        h('p', {}, '• cerf-volant : l’une est perpendiculaire à l’autre et passe par son milieu.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
