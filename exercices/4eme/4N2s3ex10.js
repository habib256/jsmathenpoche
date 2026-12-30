/*
 * 4N2s3ex10.js — « Synthèse »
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
    id: '4N2s3ex10',
    titre: 'Synthèse',
    essais: 2,
    modules: ['deroulement', 'formules', 'nombres-reels', 'champs', 'exercices/communs/4N2s3sommes'],
    styles: ['exercices/communs/5N2fractions'],
    outils: ['calculatrice-scientifique', 'brouillon'],
    calculatrice: { avec: ['²'] },
    gratuites: { entier: 2 },
    remarques: {
      vide: 'Il faut choisir la forme de ta réponse et compléter les cases !', incomplet: 'Réponse incomplète ! Il faut compléter toutes les cases !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !',
      denominateur: 'C’est égal, mais écris la fraction avec un dénominateur positif !', moins_un: 'C’est égal, mais supprime les deux signes « − » !',
      entier: 'C’est égal, mais cette fraction est un nombre entier : écris-le plus simplement !'
    },
    messages: {
      faux: 'Faux !', num: 'Le numérateur est faux !', den: 'Le dénominateur est faux !', tout: 'Le numérateur et le dénominateur sont faux !', signe: 'Le signe de ta réponse est faux !',
      non_simplifie: 'Le résultat n’a pas été simplifié au maximum !', denominateur_nul: 'Faux ! Il est interdit de diviser par 0 !', entier: 'Le résultat est un nombre entier : il fallait l’écrire plus simplement !'
    },
    // Deux fractions aux questions 1 à 3, trois aux questions 4 à 6, quatre ensuite. Résultat entier aux questions 5 et 9.
    tirer: function (numero, alea) {
      const S = MEP.sommes4N2, s = [[1, 1], [1, -1], [1, 1], [1, -1, -1], [1, 1, -1], [1, -1, 1], [1, 1, 1, -1], [1, -1, -1, -1], [1, 1, -1, 1], [1, -1, -1, 1]][numero - 1];
      let t;
      if (numero < 4) t = S.deux(alea, ['premiers', 'multiple', 'commun'][numero - 1], 12);
      else if (numero === 5) {
        const place = alea.entier(0, 2);
        t = S.jusqua(function () {
          const a = alea.entier(2, 30), b = alea.entier(2, 30), m = S.ppcm([a, b]), d = [a, b];
          if (a === b || m > 100 || m === a || m === b) return null;
          d.splice(place, 0, m);
          return d.map(function (x) { return [alea.entier(1, 12) * alea.signe(), x]; });
        }, function (t) { return S.irreductibles(t) && S.entier(t, s) && S.total({ t: t, s: s }) !== 0; });
      } else if (numero === 9) {
        const bon = function (t) { return S.entier(t, s); };
        bon.max = 151;
        t = S.plusieurs(alea, 'libres', true, bon);
      } else t = S.plusieurs(alea, numero === 4 ? 'premiers' : numero === 6 ? 'commun' : numero === 10 ? 'libres' : 'quatre', false);
      return { nom: S.nom(alea), t: numero % 2 === 0 || numero === 7 ? S.signer(alea, t) : t, s: s };
    },
    verifier: function (q, r) {
      const S = MEP.sommes4N2, s = S.reduite(q), c = !r ? 'vide' : MEP.incomplet(r) ? 'incomplet' : MEP.comparerFractions(r, MEP.quotient(s[0], s[1])), l = MEP.lireFraction(r);
      if (c !== 'faux' && c !== 'inverse' || !l.barre) return c === 'inverse' ? 'faux' : c;
      const n = l.num.egale(s[0]), d = l.den.egale(s[1]);
      return n === d ? 'tout' : n ? 'den' : 'num';
    },
    saisie: { type: 'deroulement:forme', formes: [{ id: 'decimal', titre: 'Nombre entier ou décimal' }, 'fraction'] },
    solution: function (q) { const S = MEP.sommes4N2, s = S.reduite(q); return s[1] === 1 ? S.saisi(s[0]) : S.saisi(s[0]) + '/' + s[1]; },
    exemples: function (q) {
      const S = MEP.sommes4N2, s = S.reduite(q), f = function (a, b) { return S.saisi(a) + '/' + (b < 0 ? '(' + S.saisi(b) + ')' : b); }, l = [[S.saisi(s[0] + s[1]), 2 * s[0] === -s[1] ? 'signe' : 'faux'], [f(1, 0), 'denominateur_nul'], ['3/…', 'incomplet']];
      if (s[1] > 1) l.push([f(2 * s[0], 2 * s[1]), 'non_simplifie'], [f(-s[0], -s[1]), s[0] < 0 ? 'denominateur' : 'moins_un'], [f(-s[0], s[1]), 'signe'], [f(s[0], s[1] + 1), 'den'], [f(s[0] + 2 * s[1], s[1]), 'num'], [f(s[0] + 2 * s[1] + 3, s[1] + 1), 'tout']);
      else if (s[0]) l.push([f(2 * s[0], 2), 'entier'], [S.saisi(-s[0]), 'signe']);
      return l;
    },
    consigne: function (q) {
      const S = MEP.sommes4N2;
      return [S.p('Choisis la forme de ta réponse, puis donne le résultat du calcul suivant sous sa forme la plus simple possible :'), S.lignes(q.nom, [S.calcul(q)]), S.p('Tu peux écrire tes calculs dans le brouillon : il n’est pas noté.')];
    },
    explication: function (q) { return MEP.sommes4N2.expliquer(q); },
    aide: function (zone) {
      const S = MEP.sommes4N2;
      S.aideRegle(zone);
      zone.append(S.p('Si les dénominateurs sont différents, regarde si le plus grand est un multiple de tous les autres. Sinon, cherche un autre multiple commun : le produit des dénominateurs convient toujours.'));
      S.exemple(zone, 'Exemple 1 : 18 est un multiple de 6 et de 9.', { t: [[-5, 6], [-4, 9], [35, 18]], s: [1, -1, 1] });
      S.exemple(zone, 'Exemple 2 : 10 n’est pas un multiple de 4, mais 20 est un multiple commun de 4, de 10 et de 5.', { nom: 'B', t: [[3, 4], [-7, 10], [2, 5]], s: [1, 1, -1] });
      zone.append(S.p('À la fin, simplifie la fraction. Si le dénominateur devient 1, le résultat est un nombre entier : 36/12 = 3.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
