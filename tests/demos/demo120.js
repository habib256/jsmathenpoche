/*
 * tests/demos/demo120.js — démonstration en blocs, propriété choisie dans un livre
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const LIVRE = () => MEP.famillesProprietes['Parallélogramme : ses propriétés'].concat(MEP.famillesProprietes['Prouver un parallélogramme']);
  const CAS = [
    { p: 'para-cotes-egaux', donc: (n, champ) => [champ('c1'), ' = ', champ('c2')], c: n => [n[0] + n[1], n[3] + n[2]], genre: 'longueur', but: n => 'les longueurs ' + n[0] + n[1] + ' et ' + n[3] + n[2] + ' sont égales' },
    { p: 'para-cotes-paralleles', donc: (n, champ) => ['( ', champ('c1'), ' ) // ( ', champ('c2'), ' )'], c: n => [n[1] + n[2], n[0] + n[3]], genre: 'droite', but: n => 'les droites (' + n[1] + n[2] + ') et (' + n[0] + n[3] + ') sont parallèles' }
  ];
  const juger = (q, r) => MEP.fautesRedaction(r, exo.solution(q), { noms: { q: 'polygone', c1: CAS[q.cas].genre, c2: CAS[q.cas].genre }, echangeables: [['c1', 'c2']] });
  const exo = {
    id: 'demo120',
    titre: 'Utiliser les propriétés du parallélogramme',
    questions: 5,
    essais: 2,
    remarques: { vide: 'Il faut compléter la démonstration !', incomplet: 'Il reste des places à compléter !' },
    messages: { propriete: 'Ce n’est pas la bonne propriété !', faux: (q, r) => MEP.direFautes(juger(q, r).nombre) },
    modules: ['demonstration'],
    tirer: (numero, alea) => ({ nom: alea.lettres(4), cas: (numero + alea.entier(0, 1)) % 2 }),
    verifier: (q, r) => { const v = juger(q, r); return v.code === 'faux' && v.fautes[0] === 'p' && v.nombre === 1 ? 'propriete' : v.code; },
    fautes: (q, r) => juger(q, r).fautes,
    solution: q => { const n = q.nom, c = CAS[q.cas]; return { q: n.join ? n.join('') : n, p: c.p, c1: c.c(n)[0], c2: c.c(n)[1] }; },
    explication: q => 'On connaît un parallélogramme, et l’on veut prouver que ' + CAS[q.cas].but(q.nom) + '.',
    consigne: (q, champ) => ['Le quadrilatère ' + exo.solution(q).q + ' est un parallélogramme. Démontre que ' + CAS[q.cas].but(q.nom) + '.', MEP.redaction([
      ['On sait que', '{q} est un parallélogramme.'],
      ['Propriété', '{p}'],
      ['Donc', CAS[q.cas].donc(q.nom, champ)]
    ], champ)],
    saisie: q => [{ type: 'champs', touches: exo.solution(q).q.split('').sort(), majuscules: true, champs: { q: { max: 4, etiquette: 'Nom du quadrilatère' }, c1: { max: 2 }, c2: { max: 2 } } },
      { type: 'demonstration:propriete', nom: 'p', proprietes: LIVRE() }],
    exemples: q => [[Object.assign({}, exo.solution(q), { p: 'para-centre' }), 'propriete'], [Object.assign({}, exo.solution(q), { p: 'para-centre', c2: exo.solution(q).c1 }), 'faux'], [Object.assign({}, exo.solution(q), { p: '' }), 'incomplet']],
    autresJustes: q => { const s = exo.solution(q); return [Object.assign({}, s, { c1: s.c2, c2: s.c1 })]; },
    aide: zone => { zone.append(MEP.html('p', {}, 'Une propriété s’écrit « Si …, alors … ». Ce qui suit « si » est ce que l’on sait ; ce qui suit « alors » est ce que l’on démontre.')); MEP.livre(zone, LIVRE(), { ferme: true }); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
