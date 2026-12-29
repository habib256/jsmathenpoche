/*
 * 5N3s5ex5.js — « Soustraction (découverte) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Dix questions qui s'enchaînent. nombre : celui que l'on soustrait, rang dans le tirage de la partie et signe.
  const NOMBRES = [[0, 1], [0, 1], [0, 1], [1, -1], [1, -1], [1, -1], null, [2, -1], [3, 1], [4, -1]];
  const GENRES = ['zero', 'egalite', 'phrase', 'zero', 'egalite', 'phrase', 'mot', 'regle', 'regle', 'regle'];

  // Indice donné après une erreur, comme dans l'original ; il ne donne jamais la réponse.
  const INDICES = {
    zero: function () { return 'Que trouve-t-on quand on soustrait un nombre à lui-même ? Et quand on ajoute deux nombres opposés ?'; },
    egalite: function () { return 'Regarde les deux calculs du dessus : ils sont tous les deux égaux à 0.'; },
    phrase: function () { return 'Compare les deux côtés de l’égalité : que fait-on après le premier nombre ?'; },
    mot: function () { return 'Cherche le nom donné à deux nombres qui diffèrent seulement par leur signe.'; },
    regle: function (q) { return 'Quel est l’opposé de ' + MEP.sommesRelatifs.affiche(q.n) + ' ?'; }
  };

  const exo = {
    id: '5N3s5ex5',
    titre: 'Soustraction (découverte)',
    essais: 2,
    modules: ['champs', 'deroulement', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Il faut écrire toutes les réponses !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', accent: 'Vérifie les accents !' },
    messages: { faux: function (q) { return 'Faux ! ' + INDICES[q.genre](q); } },
    preparer: function (alea) { return alea.parmi(5, [1, 2, 3, 4, 5, 6, 7, 8, 9]); },
    tirer: function (numero, alea, partie) {
      const n = NOMBRES[numero - 1], q = { genre: GENRES[numero - 1] };
      if (n) q.n = partie.serie[n[0]] * n[1];
      return q;
    },
    verifier: function (q, r) {
      const S = MEP.sommesRelatifs;
      if (q.genre === 'mot') return MEP.comparerMot(r, ['opposé']);
      if (q.genre !== 'zero') { const lu = S.lire(r); return lu.code || (lu.valeur.egale(-q.n) ? 'juste' : 'faux'); }
      const lu = S.lireTout(r, ['difference', 'somme']);
      return lu.code || (lu.valeurs.difference.signe() || lu.valeurs.somme.signe() ? 'faux' : 'juste');
    },
    fautes: function (q, r) { return q.genre === 'zero' ? ['difference', 'somme'].filter(function (n) { return MEP.sommesRelatifs.lire(r[n]).valeur.signe(); }) : ['reponse']; },
    solution: function (q) { return q.genre === 'mot' ? 'opposé' : q.genre === 'zero' ? { difference: '0', somme: '0' } : MEP.sommesRelatifs.signe(-q.n); },
    explication: function (q) {
      if (q.genre === 'mot') return 'Pour soustraire (+5), on ajoute (−5), son opposé.';
      const S = MEP.sommesRelatifs, n = S.affiche(q.n), o = S.affiche(-q.n);
      if (q.genre === 'zero') return 'Un nombre moins lui-même donne 0. La somme de deux nombres opposés est 0.';
      if (q.genre === 'egalite') return n + ' − ' + n + ' et ' + n + ' + ' + o + ' sont égaux à 0 : ' + n + ' − ' + n + ' = ' + n + ' + ' + o + '.';
      return 'L’opposé de ' + n + ' est ' + o + '. Soustraire ' + n + ' revient à ajouter ' + o + '.';
    },
    consigne: function (q, champ) {
      const h = MEP.html, S = MEP.sommesRelatifs, p = function (t) { return h('p', {}, t); }, calcul = function (t) { return h('p', { 'class': 'bilan' }, t); };
      if (q.genre === 'mot') return [p('Complète avec un mot :'), p(['Soustraire un nombre relatif revient à ajouter son ', champ('reponse'), '.'])];
      const n = S.affiche(q.n), o = S.affiche(-q.n), phrase = function (debut) { return p([debut + n + ' revient à ajouter ', S.bloc(['( ', champ('reponse'), ' ).'])]); };
      if (q.genre === 'zero') return [p('Complète :'), calcul([S.bloc([n + ' − ' + n + ' = ', champ('difference')]), ' et ', S.bloc([n + ' + ' + o + ' = ', champ('somme')])])];
      if (q.genre === 'regle') return [p('Soustraire un nombre relatif revient à ajouter son opposé.'), p('Complète :'), phrase('Soustraire ')];
      const rappel = [p('À l’aide de la question précédente, complète :'), calcul(n + ' − ' + n + ' = 0 et ' + n + ' + ' + o + ' = 0')];
      if (q.genre === 'egalite') return rappel.concat(calcul([n + ' − ' + n + ' = ' + n + ' + ', S.bloc(['( ', champ('reponse'), ' )'])]));
      return rappel.concat([calcul(n + ' − ' + n + ' = ' + n + ' + ' + o), phrase('Donc soustraire ')]);
    },
    saisie: { type: 'champs', max: 4, touches: function (q) { return q.genre === 'mot' ? MEP.TOUCHES.lettres : '1234567890'.split('').concat(['+', '−']); },
      champs: function (q) { return q.genre === 'zero' ? { difference: { etiquette: 'Résultat de la soustraction' }, somme: { etiquette: 'Résultat de l’addition' } } : { reponse: q.genre === 'mot' ? { max: 12, etiquette: 'Mot' } : { etiquette: 'Nombre ajouté' } }; } },
    autresJustes: function (q) { return q.genre === 'zero' ? [{ difference: '+0', somme: '−0' }] : q.genre !== 'mot' && q.n < 0 ? [String(-q.n)] : []; },
    exemples: function (q) {
      if (q.genre === 'mot') return [['inverse', 'faux'], ['oppose', 'accent']];
      if (q.genre === 'zero') return [[{ difference: '0', somme: '8' }, 'faux'], [{ difference: '0', somme: '' }, 'incomplet'], [{ difference: '−−2', somme: '0' }, 'ecriture'], [{ difference: '00', somme: '0' }, 'zeros']];
      return [[MEP.sommesRelatifs.signe(q.n), 'faux'], ['0', 'faux'], ['+−3', 'ecriture']];
    },
    aide: function (zone) {
      const h = MEP.html, l = function (t) { return h('li', {}, t); };
      zone.append(h('ul', {}, [l('Quand on soustrait un nombre à lui-même, le résultat est 0 : (+12) − (+12) = 0.'),
        l('+12 et −12 ont la même distance à zéro et des signes contraires : leur somme est 0, (+12) + (−12) = 0.'),
        l('Quand la question montre deux calculs, compare-les : ils commencent par le même nombre et donnent le même résultat. Que fait-on ensuite dans chacun ?'),
        l('Sur une droite graduée, +12 et −12 sont à la même distance de zéro, de part et d’autre.')]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
