/*
 * 4N1s1ex5.js — « Successions d’additions et de soustractions »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const LETTRES = 'ABCDEFGHJK';
  const NOMS = ['plus', 'moins', 'total'];

  const exo = {
    id: '4N1s1ex5',
    titre: 'Successions d’additions et de soustractions',
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes', 'exercices/communs/5N3s6sommes'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', incomplet: 'Il faut écrire toutes les réponses !' },
    messages: { faux: 'Faux !', e1: 'Faux ! Une erreur !', e2: 'Faux ! Deux erreurs !', e3: 'Faux ! Trois erreurs !' },
    // Trente sommes, les mêmes qu'en 5e : trois termes (questions 1 à 3), quatre (4 à 6), quatre ou cinq (7 à 10). Jamais deux fois la même.
    preparer: function (alea) {
      const rangs = function (min, max) { const l = []; for (let i = min; i <= max; i++) l.push(i); return l; };
      const debut = alea.parmi(3, rangs(0, 9)).concat(alea.parmi(3, rangs(10, 19)));
      return debut.concat(alea.parmi(4, rangs(10, 29).filter(function (i) { return debut.indexOf(i) < 0; })));
    },
    tirer: function (numero, alea, partie) {
      const rang = partie.serie[numero - 1], k = [rang % 10], groupe = Math.floor(rang / 10);
      return { nom: LETTRES[numero - 1], somme: MEP.sommesAlgebriques.tirer(2 * groupe + 1, { serie: [k, k, k] }), etapes: numero < 6 };
    },
    fautes: function (q, r) {
      if (!q.etapes) return ['reponse'];
      const v = MEP.sommesRelatifs.lireTout(r, NOMS).valeurs, g = MEP.sommesAlgebriques.groupes(q.somme);
      return NOMS.filter(function (n) { return !v[n].egale(g[n]); });
    },
    verifier: function (q, r) {
      const S = MEP.sommesRelatifs;
      if (q.etapes) return S.lireTout(r, NOMS).code || S.compter(exo.fautes(q, r).length);
      const lu = S.lire(r);
      return lu.code || (lu.valeur.egale(MEP.sommesAlgebriques.groupes(q.somme).total) ? 'juste' : 'faux');
    },
    solution: function (q) { const g = MEP.sommesAlgebriques.groupes(q.somme); return q.etapes ? { plus: MEP.saisi(g.plus), moins: MEP.saisi(g.moins), total: MEP.saisi(g.total) } : MEP.saisi(g.total); },
    explication: function (q) { return MEP.sommesAlgebriques.expliquer(q.somme); },
    consigne: function (q, champ) {
      const S = MEP.sommesRelatifs, h = MEP.html, calcul = [q.nom, MEP.ecrireSomme(MEP.sommesAlgebriques.termes(q.somme))];
      return q.etapes ? [h('p', {}, 'Regroupe les termes de même signe, puis effectue le calcul.')].concat(S.lignes([calcul, [q.nom, [champ('plus'), ' − ', champ('moins')]], [q.nom, [champ('total')]]]))
        : [h('p', {}, 'Effectue le calcul. Regroupe les termes de même signe sur un brouillon : seul le résultat final est demandé.')].concat(S.lignes([calcul, [q.nom, [champ('reponse')]]]));
    },
    saisie: function (q) {
      return { type: 'champs', touches: '1234567890'.split('').concat([',', '+', '−']), max: 6, champs: q.etapes ? { plus: { etiquette: 'Total des nombres précédés de plus' }, moins: { etiquette: 'Total des nombres précédés de moins' }, total: { etiquette: 'Résultat' } } : { reponse: { etiquette: 'Résultat' } } };
    },
    exemples: function (q) {
      const s = exo.solution(q), g = MEP.sommesAlgebriques.groupes(q.somme), change = function (o) { return Object.assign({}, s, o); };
      if (!q.etapes) return [[MEP.saisi(g.plus.plus(g.moins)), 'faux'], ['−−3', 'ecriture'], ['012', 'zeros']].concat(g.total.signe() ? [[MEP.saisi(g.total.oppose()), 'faux']] : []);
      return [[change({ moins: '−' + s.moins }), 'e1'], [change({ plus: '99', total: '98' }), 'e2'], [{ plus: '99', moins: '98', total: '97' }, 'e3'], [change({ total: '' }), 'incomplet'], [change({ plus: '−−3' }), 'ecriture'], [change({ plus: '0' + s.plus }), 'zeros']];
    },
    aide: function (zone) {
      const h = MEP.html, l = function (t) { return h('li', {}, t); };
      zone.append(h('p', {}, 'Exemple : A = 4 − 7 + 11 − 12'), h('ol', {}, [
        l('On ajoute les nombres précédés d’un signe +, ou d’aucun signe au début : 4 + 11 = 15.'),
        l('On ajoute les nombres précédés d’un signe − : 7 + 12 = 19. On écrit : A = 15 − 19.'),
        l('On termine : 15 − 19 = −4, donc A = −4.')]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
