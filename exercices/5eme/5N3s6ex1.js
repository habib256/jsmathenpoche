/*
 * 5N3s6ex1.js — « Simplifier (deux termes) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Signe du premier nombre, opération, signe du second, question par question.
  const FORMES = ['++-', '---', '--+', '-+-', '-++', '-+-', '++-', '---', '--+', '+-+'];

  const exo = {
    id: '5N3s6ex1',
    titre: 'Simplifier (deux termes)',
    essais: 2,
    modules: ['champs', 'exercices/communs/5N3s5sommes'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Il faut écrire une réponse ! Il manque un signe.' },
    messages: {
      faux: 'Faux !', simplifier: 'Tu peux simplifier davantage !',
      premier: 'Le premier terme ne change pas de signe !', second: 'Regarde bien les deux signes qui se suivent !'
    },
    preparer: function (alea) { // vingt-cinq valeurs possibles pour chaque terme, toutes différentes dans la partie
      const suite = function (debut) { const l = []; for (let i = 1; i <= 25; i++) l.push(debut + i); return alea.parmi(10, l); };
      // Jamais deux nombres de même distance à zéro : (−47) − (−47) serait aussi égal à 47 − 47.
      const a = suite(30);
      let b;
      do b = suite(40); while (a.some(function (n, i) { return n === b[i]; }));
      return { a: a, b: b };
    },
    tirer: function (numero, alea, partie) {
      const a = partie.serie.a[numero - 1], b = partie.serie.b[numero - 1], f = FORMES[numero - 1];
      return { a: a, b: b, calcul: '(' + f[0] + a + ')' + f[1] + '(' + f[2] + b + ')' };
    },
    solution: function (q) {
      const t = MEP.sommesRelatifs.termes(q.calcul);
      return { premier: t[0].signe === '-' ? '−' : '', second: t[1].op === t[1].signe ? '+' : '−' };
    },
    verifier: function (q, r) {
      const s = exo.solution(q);
      if (!r.premier && !r.second) return 'vide';
      if (!r.second || !r.premier && s.premier) return 'incomplet'; // comme l'original : un signe − oublié ne coûte pas d'essai
      const bon1 = r.premier === s.premier, bon2 = r.second === s.second;
      if (bon1 && bon2) return 'juste';
      if (bon2) return r.premier === '+' && !s.premier ? 'simplifier' : 'premier';
      return bon1 || r.premier === '+' && !s.premier ? 'second' : 'faux';
    },
    explication: function (q) { return MEP.sommesRelatifs.expliquer(q.calcul); },
    consigne: function (q, champ) {
      const h = MEP.html;
      return [h('p', {}, 'Donne une écriture simplifiée en supprimant les signes qui ne sont pas nécessaires. Si une case ne sert à rien, laisse-la vide.'),
        h('p', { 'class': 'bilan' }, [MEP.sommesRelatifs.ecrire(q.calcul) + ' = ', champ('premier'), ' ' + q.a + ' ', champ('second'), ' ' + q.b])];
    },
    saisie: { type: 'champs', touches: ['+', '−'], max: 1, classe: 'chiffre', champs: { premier: { etiquette: 'Signe du premier nombre' }, second: { etiquette: 'Signe entre les deux nombres' } } },
    exemples: function (q) {
      const s = exo.solution(q), autre = s.second === '+' ? '−' : '+', e = [[{ premier: s.premier, second: autre }, 'second'], [{ premier: '−', second: '' }, 'incomplet']];
      if (s.premier) e.push([{ premier: '+', second: s.second }, 'premier'], [{ premier: '', second: s.second }, 'incomplet'], [{ premier: '+', second: autre }, 'faux']);
      else e.push([{ premier: '+', second: s.second }, 'simplifier'], [{ premier: '−', second: s.second }, 'premier'], [{ premier: '−', second: autre }, 'faux'], [{ premier: '+', second: autre }, 'second']);
      return e;
    },
    aide: function (zone) { MEP.sommesRelatifs.regleSignes(zone, [['(-4)+(+5)', '-4+5'], ['(-4)-(-5)', '-4+5'], ['(+4)-(+5)', '4-5'], ['(+4)+(-5)', '4-5'], ['(+4)-(-5)', '4+5']]); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
