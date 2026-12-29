/*
 * 5G3s2ex2.js — « Propriétés des parallélogrammes »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const definir = function () {
    const G = MEP.g3, O5 = MEP.g5o, GENRE = 'parallelogramme';
    const DEPART = { A: [180, 110], B: [410, 80], C: [490, 225] };
    const LISTES = {
      cotes: [['1', 'consécutifs'], ['2', 'opposés']],
      ont: [['1', 'le même milieu'], ['2', 'la même longueur'], ['3', 'des angles droits']],
      quoi: [['1', 'côtés'], ['2', 'diagonales']],
      sont: [['1', 'ont la même longueur'], ['2', 'sont perpendiculaires'], ['3', 'ont le même milieu'], ['4', 'sont parallèles']],
      angles: [['1', 'sont complémentaires'], ['2', 'ont la même mesure'], ['3', 'sont supplémentaires'], ['4', 'sont droits']]
    };
    const COTES = ['AB', 'CD', 'BC', 'AD'], DEMI = ['OA', 'OC', 'OB', 'OD'], ANGLES = ['ABC', 'CDA', 'BCD', 'DAB'], VU = 'Complète en fonction de ce que tu as observé à la question précédente. Tu peux encore déplacer la figure.';
    const dixiemes = function (n) { return MEP.decimal(n, 1).texte(); };
    const SI = 'Si un quadrilatère est un parallélogramme,';
    // Parallélogramme dont on choisit les demi-diagonales (en centimètres) et leur angle.
    const parDiagonales = function (oa, ob, angle, cap) { const O = [360, 210]; return { A: G.vers(O, 30 * oa, cap), B: G.vers(O, 30 * ob, cap + angle), C: G.vers(O, 30 * oa, cap + 180) }; };
    return O5.exercice({
      id: '5G3s2ex2',
      titre: 'Propriétés des parallélogrammes',
      LISTES: LISTES,
      tirer: function (numero, alea) {
        for (;;) {
          const l = alea.entier(4, 9), m = alea.entier(4, 9), t = alea.signe() * alea.entier(8, 25), a = alea.entier(55, 125), q = { genre: GENRE, etat: DEPART };
          if (l === m) continue;
          if (numero === 1) Object.assign(q, { but: O5.placer(GENRE, l, m, a, t), cible: { AB: l, BC: m }, voir: COTES, intro: ['Déplace les sommets du parallélogramme ABCD pour obtenir AB = ' + G.cm(l, 0) + ' et BC = ' + G.cm(m, 0) + '. Observe les quatre longueurs.'] });
          if (numero === 2) Object.assign(q, { voir: COTES, intro: [VU], listes: { a: 'cotes', b: 'ont' }, attendu: { a: '2', b: '2' }, lignes: [SI, 'alors ses côtés {a} ont {b}.'] });
          if (numero === 3) {
            const x = alea.entier(41, 89), y = alea.entier(41, 89);
            if (Math.abs(x - y) < 4) continue;
            Object.assign(q, { etat: O5.placer(GENRE, x / 10, y / 10, a, t), attendus: { CD: dixiemes(x), AD: dixiemes(y) }, dessin: { mesures: { AB: G.cm(x, 1), BC: G.cm(y, 1) } }, dessinFin: { mesures: { AB: G.cm(x, 1), CD: G.cm(x, 1), BC: G.cm(y, 1), AD: G.cm(y, 1) } }, intro: ['ABCD est un parallélogramme. Écris les longueurs manquantes.'], lignes: ['CD = {CD} cm', 'AD = {AD} cm'] });
          }
          if (numero === 4 || numero === 5) {
            const u = alea.entier(4, 8), v = alea.entier(4, 8);
            if (u === v) continue;
            q.diagonales = true; q.voir = DEMI;
            if (numero === 4) Object.assign(q, { but: parDiagonales(u, v, alea.signe() * alea.entier(50, 130), alea.entier(0, 359)), cible: { OA: u, OB: v }, intro: ['Déplace les sommets du parallélogramme ABCD pour obtenir OA = ' + G.cm(u, 0) + ' et OB = ' + G.cm(v, 0) + '. Observe les quatre longueurs.'] });
            else Object.assign(q, { intro: [VU], listes: { a: 'quoi', b: 'sont' }, attendu: { a: '2', b: '3' }, lignes: [SI, 'alors ses {a} {b}.'] });
          }
          if (numero === 6) {
            const ac = alea.entier(8, 14), ob = alea.entier(35, 70), cap = alea.entier(0, 359);
            if (Math.abs(5 * ac - ob) < 4) continue;
            Object.assign(q, { diagonales: true, etat: parDiagonales(ac / 2, ob / 10, alea.signe() * alea.entier(50, 130), cap), attendus: { OC: dixiemes(5 * ac), OD: dixiemes(ob) }, dessinFin: { marques: { OA: 1, OC: 1, OB: 2, OD: 2 } }, intro: ['ABCD est un parallélogramme de centre O. On sait que AC = ' + G.cm(ac, 0) + ' et OB = ' + G.cm(ob, 1) + '. Écris les longueurs manquantes.'], lignes: ['OC = {OC} cm', 'OD = {OD} cm'] });
          }
          if (numero === 7) {
            const b = alea.entier(50, 129);
            if (Math.abs(b - O5.angle(O5.points(GENRE, DEPART), 'ABC')) < 6 || b === 90) continue;
            Object.assign(q, { but: O5.placer(GENRE, 6, 7, b, t), angle: b, voir: ANGLES, intro: ['Déplace les sommets du parallélogramme ABCD pour obtenir ^ABC^ = ' + b + '°. Observe les quatre angles.'] });
          }
          if (numero === 8) Object.assign(q, { voir: ANGLES, intro: [VU], listes: { a: 'angles' }, attendu: { a: '2' }, lignes: ['Les angles opposés d’un parallélogramme {a}.'] });
          if (numero === 9) Object.assign(q, { voir: ANGLES, intro: ['Complète cette autre propriété. Tu peux encore déplacer la figure.'], listes: { a: 'angles' }, attendu: { a: '3' }, lignes: ['Les angles consécutifs d’un parallélogramme {a}.'] });
          if (numero === 10) {
            const d = alea.entier(50, 130);
            if (Math.abs(d - 90) < 3) continue;
            Object.assign(q, { etat: O5.placer(GENRE, 7, 6, 180 - d, t), attendus: { ABC: String(180 - d), BCD: String(d), CDA: String(180 - d) }, dessin: { angles: { DAB: { texte: d + '°' } } }, dessinFin: { angles: { DAB: { texte: d + '°' }, BCD: { texte: d + '°' }, ABC: { texte: 180 - d + '°' }, CDA: { texte: 180 - d + '°' } } }, intro: ['ABCD est un parallélogramme. On sait que ^DAB^ = ' + d + '°. Écris les mesures manquantes.'], lignes: ['^ABC^ = {ABC} °', '^BCD^ = {BCD} °', '^CDA^ = {CDA} °'] });
          }
          if (O5.dedans(GENRE, q.etat, 45) && (!q.but || O5.dedans(GENRE, q.but, 45))) return q;
        }
      },
      juger: function (q, P) {
        if (q.angle) return O5.angle(P, 'ABC') === q.angle ? 'juste' : 'angle';
        const noms = Object.keys(q.cible), ecarts = noms.map(function (s) { return Math.abs(O5.mm(P, s) - 10 * q.cible[s]); }), b = O5.angle(P, 'ABC');
        if (ecarts[0] + ecarts[1] === 0) return b < 10 || b > 170 ? 'plat' : 'juste';
        return ecarts[0] < 5 && ecarts[1] < 5 ? 'imprecis' : 'faux';
      },
      remarques: {
        vide: function (q) { return O5.champs(q).length ? 'Il faut compléter !' : 'Il faut déplacer les sommets !'; },
        incomplet: 'Ta réponse est incomplète !',
        ecriture: 'Ton nombre est mal écrit !',
        zeros: 'Supprime les zéros inutiles !',
        plat: 'Ton parallélogramme est trop aplati : écarte ses côtés !'
      },
      messages: {
        imprecis: 'Tes longueurs sont trop imprécises ! Touche un sommet, puis utilise les flèches.',
        angle: function (q, r) { return 'Faux ! L’angle de sommet B mesure ' + O5.angle(O5.points(q.genre, r.etat), 'ABC') + '° au lieu de ' + q.angle + '°.'; },
        faux: function (q) { return q.attendus ? 'Faux ! Relis bien la propriété.' : 'Faux !'; }
      },
      etapes: function (q) {
        if (!q.attendus) return [{ texte: q.attendu ? 'Relis les mesures de cette figure : elles vont deux par deux.' : 'Voici une figure qui convient.' }];
        return [{ texte: q.diagonales ? 'O est le milieu de [AC] et de [BD] : les longueurs égales sont codées.' : q.attendus.CD ? 'Les côtés opposés ont la même longueur.' : 'Les angles opposés ont la même mesure.' }];
      },
      explication: function (q) {
        if (q.cible) return q.diagonales ? 'On voit que OA = OC et OB = OD.' : 'On voit que AB = CD et BC = AD.';
        if (q.angle) return 'On voit que les angles opposés ont la même mesure.';
        if (q.attendu) return { a: 'Les longueurs égales sont celles des côtés opposés.', b: 'On a toujours OA = OC et OB = OD : O est le milieu des deux diagonales.', c: 'On a toujours deux paires d’angles opposés égaux.', d: 'La somme de deux angles consécutifs est toujours égale à 180°.' }[q.diagonales ? 'b' : q.listes.b ? 'a' : q.attendu.a === '2' ? 'c' : 'd'];
        if (q.diagonales) return 'Les diagonales d’un parallélogramme ont le même milieu : OC est la moitié de AC, et OD = OB.';
        return q.attendus.CD ? 'Les côtés opposés d’un parallélogramme ont la même longueur : CD = AB et AD = BC.' : 'Les angles opposés ont la même mesure, et la somme de deux angles consécutifs est égale à 180°.';
      },
      aide: function (zone) {
        const d = MEP.html('div', { style: 'max-width:380px;margin:0 auto' });
        zone.append(d);
        G.dessiner(G.feuille(d, [0, 0, 360, 185], 'Parallélogramme EFGH de centre I, avec les longueurs égales et les angles égaux codés', 'schema'), { points: { E: [70, 145], F: [110, 40], G: [290, 40], H: [250, 145], I: [180, 92.5] }, polygones: ['EFGH'], segments: ['EG', 'FH'], marques: { EI: 1, IG: 1, FI: 2, IH: 2 }, lettres: { I: [0, 26] }, centre: [180, 92] });
        G.liseAide(zone, 'Déplace la figure et compare les mesures : ce qui reste vrai dans toutes les positions est une propriété.', ['Côtés opposés : [EF] et [HG], [FG] et [EH]. Côtés consécutifs : [EF] et [FG], par exemple.', 'Le point I est-il le milieu de [EG] ? de [FH] ?', 'Angles opposés : ceux de sommets E et G, ceux de sommets F et H. Angles consécutifs : ceux de sommets E et F, par exemple.', 'Deux angles sont complémentaires si leur somme est 90°, supplémentaires si leur somme est 180°.'], 'Pour obtenir une mesure exacte, touche un sommet, puis utilise les flèches.');
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G3figures', '6G3construire', '6G3modeles', '6G3deplacer', '5G3s2observer'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G3modeles.js, exercices/communs/6G3deplacer.js, exercices/communs/5G3s2observer.js
