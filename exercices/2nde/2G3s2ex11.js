/*
 * 2G3s2ex11.js — « Synthèse autour des parallélogrammes »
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
    const V = MEP.vecteurs2G3;
    const CHAMPS = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], CODES = { 15: 1, 53: 1, 25: 2, 54: 2 }, EGAUX = { 15: 1, 53: 1, 25: 1, 54: 1 };
    const FORMES = [null, ['un parallélogramme', CODES], ['un rectangle', EGAUX], ['un carré', EGAUX], ['un losange', CODES], ['', CODES]];
    return V.exercice({
      id: '2G3s2ex11',
      titre: 'Synthèse autour des parallélogrammes',
      questions: 5,
      toujoursExpliquer: true, // la figure et les flèches se montrent aussi après une réponse juste
      tirer: function (numero, alea) {
        const q = { l: V.lettres(alea, 5), numero: numero, nom: alea.un(V.noms8('1234')) }, C = [370, 125];
        let a, b; // des demi-diagonales
        if (numero === 1 || numero === 5) { a = [alea.entier(130, 190), alea.entier(40, 75)]; b = [alea.entier(80, 160), -alea.entier(60, 90)]; }
        else if (numero === 4) { a = [alea.entier(130, 190), alea.entier(-20, 20)]; b = [a[1] / 2, -a[0] / 2]; }
        else { // diagonales de même longueur, perpendiculaires pour le carré
          const r = numero === 3 ? 105 : alea.entier(110, 145), d = numero === 3 ? alea.entier(20, 70) : alea.entier(15, 35), e = numero === 3 ? 90 - d : alea.entier(30, 45);
          const p = function (t) { return [r * Math.cos(t * Math.PI / 180), -r * Math.sin(t * Math.PI / 180)]; };
          a = p(-d);
          b = p(e);
        }
        const m = function (v, s) { return [Math.round(10 * (C[0] + s * v[0])) / 10, Math.round(10 * (C[1] + s * v[1])) / 10]; };
        q.P = [m(a, -1), m(b, 1), m(a, 1), m(b, -1), C];
        return q;
      },
      page: function (q) {
        const n = function (t) { return V.n(q, t); }, f = FORMES[q.numero];
        const figure = { taille: [740, 250], tour: '1234', tirets: ['13', '24'], codes: f[1], titre: 'Quadrilatère ' + n('1234') + ' de centre ' + n('5') };
        return {
          texte: [n(f[0] ? q.nom + ' est ' + f[0] + ' de centre 5.' : 'Les segments [13] et [24] se coupent en leur milieu 5.'), 'Écris quatre égalités de vecteurs différentes :', '$vec({a}) = vec({b})$', '$vec({c}) = vec({d})$', '$vec({e}) = vec({f})$', '$vec({g}) = vec({h})$'],
          items: [V.egalites(V.para(q), CHAMPS, [['12', '43'], ['23', '14'], ['15', '53'], ['45', '52']].map(function (e) { return e.map(n); }))],
          exp: [n((f[0] && q.numero > 1 ? 'C’est aussi un parallélogramme. ' : f[0] ? '' : '1234 est un parallélogramme. ') + 'Ses côtés opposés donnent $vec(12) = vec(43)$ et $vec(23) = vec(14)$ ; son centre 5 est le milieu des diagonales : $vec(15) = vec(53)$ et $vec(45) = vec(52)$. En changeant le sens des deux vecteurs, on en trouve quatre autres.')],
          fig: q.numero < 4 ? V.fig(q, figure) : null,
          apres: V.fig(q, Object.assign({}, figure, { codes: {}, fleches: ['12', '43', '15', '53'], teintes: [0, 0, 1, 1] }))
        };
      },
      remarques: { facile: 'Ne donne pas d’égalités évidentes, ce serait trop facile !' },
      aide: function (zone) {
        V.dessiner(zone, { P: { R: [90, 40], S: [250, 20], T: [300, 120], U: [140, 140], K: [195, 80] }, taille: [390, 165], tour: 'RSTU', tirets: ['RT', 'SU'], fleches: ['RK', 'KT'], teintes: [1, 1], titre: 'Parallélogramme RSTU de centre K' });
        V.dire(zone, 'Le rectangle, le losange et le carré sont des parallélogrammes particuliers. Dans un parallélogramme RSTU de centre K :');
        V.puces(zone, ['les côtés opposés sont parallèles et de même longueur, donc $vec(RS) = vec(UT)$ ;', 'K est le milieu des diagonales, donc $vec(RK) = vec(KT)$.']);
        V.dire(zone, 'Vérifie toujours le sens : deux vecteurs égaux vont du même côté. Et deux côtés de même longueur ne donnent pas des vecteurs égaux s’ils ne sont pas parallèles.');
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
