/*
 * 4N2s2ex11.js — « Calcul d'une quatrième proportionnelle »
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
    id: '4N2s2ex11',
    titre: 'Calcul d\'une quatrième proportionnelle',
    questions: 5,
    essais: 2,
    modules: ['deroulement', 'nombres-reels', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/4N2s1fractions'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['²'] },
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !', ecriture: 'Ce nombre est mal écrit !' },
    messages: { faux: 'Faux !', signe: 'Faux !', non_simplifie: 'Une réponse simplifiée est attendue !', valeur_exacte: 'Faux ! C’est une valeur approchée. On demande la valeur exacte : utilise une fraction.', denominateur_nul: 'Faux ! Il est interdit de diviser par 0 !', inverse: 'Faux ! Tu as inversé la fraction.' },
    // Cinq égalités : x est au numérateur aux questions impaires, au dénominateur aux questions paires ; x = a × b ÷ c.
    preparer: function (alea) { return alea.melange(['a', 'b', 'c', 'd', 'e']); },
    tirer: function (numero, alea, partie) {
      const t = MEP.fractions.jusqua(function () { return [alea.entier(2, 19), alea.entier(2, 19), alea.entier(2, 19)]; }, function (c) { return MEP.fractions.pgcd(c[1], c[2]) === 1 && c[0] !== c[1] && c[0] !== c[2]; });
      return { numero: numero, x: partie.serie[numero - 1], a: t[0], b: t[1], c: t[2] };
    },
    lettre: function (q) { return MEP.html('i', {}, q.x); },
    egalite: function (q) {
      const F = MEP.fractions, x = exo.lettre(q), l = q.numero % 2 ? [MEP.fraction(x, String(q.a)), F.fr(q.b, q.c)] : [MEP.fraction(String(q.a), x), F.fr(q.c, q.b)];
      if (q.numero === 3 || q.numero === 4) l.reverse();
      return F.ensemble([l[0], ' = ', l[1]]);
    },
    valeur: function (q) { return MEP.quotient(q.a * q.b, q.c); },
    verifier: function (q, r) {
      if (!r) return 'vide';
      if (MEP.incomplet(r)) return 'incomplet';
      if (/\/1$/.test(r) && MEP.lireFraction(r).valeur && MEP.lireFraction(r).valeur.egale(exo.valeur(q))) return 'juste';
      const c = MEP.comparerReels(r, exo.valeur(q), { forme: 'simplifiee', confusions: { inverse: MEP.quotient(q.c, q.a * q.b) } });
      return c === 'denominateur' ? 'faux' : c;
    },
    solution: function (q) { return exo.valeur(q).toString(); },
    autresJustes: function (q) { const d = exo.valeur(q).decimal(), e = exo.valeur(q).toString(); return (d ? [MEP.saisi(d)] : []).concat(/\//.test(e) ? [] : [e + '/1']); },
    explication: function (q) {
      const F = MEP.fractions, v = exo.valeur(q), p = q.a * q.b, l = [exo.lettre(q), ' = ', MEP.fraction(q.a + ' × ' + q.b, String(q.c)), ' = ', F.fr(p, q.c)];
      if (Number(v.den) !== q.c) l.push(' = ', v.den === BigInt(1) ? String(v.num) : F.fr(Number(v.num), Number(v.den)));
      return ['Les produits en croix sont égaux : ', F.ensemble([exo.lettre(q), ' × ' + q.c + ' = ' + q.a + ' × ' + q.b]), ', donc ', F.ensemble(l), '.'];
    },
    consigne: function (q) { return [MEP.fractions.p(['On considère l’égalité suivante : ', exo.egalite(q)]), MEP.fractions.p(['Calcule ', exo.lettre(q), '. Donne la valeur exacte : un nombre entier, un nombre décimal ou une fraction simplifiée.'])]; },
    saisie: { type: 'deroulement:forme', formes: [{ id: 'decimal', titre: 'Entier ou décimal' }, { id: 'fraction', titre: 'Fraction' }] },
    exemples: function (q) {
      const v = exo.valeur(q), p = q.a * q.b, l = [[String(p + q.c) + '/' + q.c, 'faux'], [2 * p + '/' + 2 * q.c, 'non_simplifie'], ['3/…', 'incomplet'], ['−' + p + '/' + q.c, 'signe'], ['3/0', 'denominateur_nul'], ['0' + p + '/' + q.c, 'zeros']];
      if (!v.decimal()) l.push([MEP.saisi(MEP.arrondiReel(v, 3)), 'valeur_exacte']);
      if (v.num !== BigInt(1)) l.push([v.den + '/' + v.num, 'inverse']);
      return l;
    },
    aide: function (zone) {
      const F = MEP.fractions, x = function () { return MEP.html('i', {}, 'n'); };
      zone.append(F.p('Deux fractions sont égales si leurs produits en croix sont égaux.'),
        F.p(['Exemple : ', F.ensemble([MEP.fraction(x(), '21'), ' = ', F.fr(221, 119)]), '. Les produits en croix sont ', F.ensemble([x(), ' × 119']), ' et 21 × 221.']),
        F.p(['Sachant que ', x(), ' multiplié par 119 donne 21 × 221, pour trouver ', x(), ' il suffit de diviser 21 × 221 par 119 : ', F.ensemble([x(), ' = ', MEP.fraction('21 × 221', '119'), ' = 39']), '.']),
        F.p('On multiplie donc les deux nombres connus qui sont en diagonale, puis on divise par le troisième. Cette méthode est valable quelle que soit la place du nombre inconnu.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
