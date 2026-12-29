/*
 * tests/demos/demo124.js — calcul ligne par ligne, lignes à ajouter, expression puis équation
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const juger = (q, r) => MEP.verifierLignes(r, q.depart, { fin: 'reduite', pieges: q.piege ? { distributivite: q.piege } : {} });
  const exo = {
    id: 'demo124',
    titre: 'Développer, réduire, résoudre',
    questions: 5,
    essais: 2,
    modules: ['demonstration'],
    remarques: { vide: 'Il faut écrire au moins une ligne !', incomplet: 'Une ligne est vide !', ecriture: 'Une ligne est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : il manque des parenthèses !', relation: 'Il faut un signe = sur chaque ligne !' },
    messages: { faux: (q, r) => 'La ligne ' + juger(q, r).ligne + ' est fausse !', non_reduite: 'Tu peux encore réduire la dernière ligne !', non_developpee: 'Il reste des parenthèses à la dernière ligne !', distributivite: 'Multiplie les deux termes de la parenthèse !' },
    tirer: (numero, alea) => {
      const a = alea.entier(2, 6), b = alea.entier(2, 9), c = alea.entier(1, a * b - 1), x = alea.entier(2, 9);
      return numero === 3 ? { depart: a + 'x+' + b + '=' + (a * x + b), lignes: a + 'x=' + a * x + ' ; x=' + x } : { depart: a + '(x+' + b + ')−' + c, piege: a + 'x+' + b + '−' + c, lignes: a + 'x+' + a * b + '−' + c + ' ; ' + a + 'x+' + (a * b - c) };
    },
    verifier: (q, r) => juger(q, r).code,
    fautes: (q, r) => juger(q, r).fautes,
    solution: q => ({ A: q.lignes }),
    explication: q => q.piege ? 'On développe, puis on réduit.' : 'On retranche le même nombre aux deux membres, puis on les divise par le même nombre.',
    consigne: q => (q.piege ? 'Développe et réduis A. Ajoute les lignes dont tu as besoin.' : 'Résous cette équation.') + ' {A}',
    saisie: q => ({ type: 'demonstration:lignes', nom: 'A', depart: q.depart, min: 1, max: 4, lettres: ['x'], avec: q.piege ? [] : ['=', '/'] }),
    exemples: q => q.piege ? [[{ A: q.piege }, 'distributivite'], [{ A: q.depart }, 'non_developpee'], [{ A: q.lignes.split(' ; ')[0] }, 'non_reduite'], [{ A: '… ; ' + q.lignes.split(' ; ')[1] }, 'incomplet']] : [[{ A: 'x' }, 'relation']],
    autresJustes: q => [{ A: q.lignes.split(' ; ')[1] }],
    aide: zone => { zone.append(MEP.html('p', {}, 'À chaque ligne, écris une expression égale à la précédente. Exemple :'), MEP.lignesFormules([['A', '2(x+5)−3'], ['', '2x+10−3'], ['', '2x+7']])); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
