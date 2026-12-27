/*
 * 6G2s1ex6.js — « Décodage de perpendiculaires »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G2figures', 'exercices/communs/6G2codages']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const MODULES = ['figures'].concat(COMMUNS);
    const S = 'seul', T = 'perp';
    const QUESTIONS = [
      { semis: [[T, 0], [T, 1], [T, 2], [S, 3]], classes: 4, long: 270, perp: 1 },
      { semis: [[T, 0], [S, 1], [S, 2], [S, 3]], classes: 4, long: 290, points: 2, perp: 1 },
      { semis: [[T, 0], [T, 1], [S, 2]], classes: 3, long: 290, points: 2, perp: 2 },
      { figures: ['rectangleHauteur', 'deuxAnglesDroits', 'deuxHauteurs'], perp: 2 },
      { figures: ['troisHauteurs'], perp: 3 }
    ];
    const CHAMPS = ['a', 'b', 'c', 'd', 'e', 'f'];
    const noms = function (q) { return CHAMPS.slice(0, 2 * q.perp.length); };
    const paires = function (q, r) { return q.perp.map(function (p, i) { return [r[CHAMPS[2 * i]], r[CHAMPS[2 * i + 1]]]; }); };

    const exo = {
      id: '6G2s1ex6',
      titre: 'Décodage de perpendiculaires',
      questions: 5,
      essais: 2,
      modules: MODULES.concat('champs'),
      remarques: { vide: 'Ta réponse est incomplète !', incomplet: 'Ta réponse est incomplète !', ecriture: 'La notation des droites est incorrecte ! N’oublie pas les parenthèses.' },
      messages: { une: 'Une seule paire est correcte !', deux: 'Deux paires sont correctes !', tout: 'Tout est faux !', faux: 'Faux !' },
      tirer: function (numero, alea) { return MEP.g2.tirerCodage(alea, QUESTIONS[numero - 1]); },
      verifier: function (q, r) {
        const vides = noms(q).filter(function (n) { return !r[n]; }).length;
        if (vides) return vides === noms(q).length ? 'vide' : 'incomplet';
        const c = MEP.g2.compterPaires(q, paires(q, r), q.perp);
        if (c.illisible) return 'ecriture';
        if (c.bonnes === q.perp.length) return 'juste';
        return q.perp.length === 1 ? 'faux' : ['tout', 'une', 'deux'][c.bonnes];
      },
      ecrire: function (q, liste) { return liste.reduce(function (r, p, i) { r[CHAMPS[2 * i]] = MEP.g2.nomSimple(q, p[0]); r[CHAMPS[2 * i + 1]] = MEP.g2.nomSimple(q, p[1]); return r; }, {}); },
      solution: function (q) { return exo.ecrire(q, q.perp); },
      autresJustes: function (q) { return [exo.ecrire(q, q.perp.slice().reverse().map(function (p) { return [p[1], p[0]]; }))]; },
      exemples: function (q) {
        const g2 = MEP.g2, s = exo.solution(q), n = q.perp.length, pris = q.perp.map(function (p) { return g2.cle(p[0], p[1]); }), fausses = [];
        for (let i = 0; i < q.figure.droites.length; i++) for (let j = i + 1; j < q.figure.droites.length; j++) if (pris.indexOf(i + '-' + j) < 0) fausses.push([i, j]);
        const l = [[exo.ecrire(q, fausses.slice(0, n)), n === 1 ? 'faux' : 'tout'], [Object.assign({}, s, { a: '' }), 'incomplet'], [Object.assign({}, s, { a: s.a.slice(1) }), 'ecriture']];
        if (n > 1) l.push([exo.ecrire(q, [q.perp[0]].concat(fausses.slice(0, n - 1))), 'une'], [exo.ecrire(q, [q.perp[0], q.perp[0], q.perp[0]].slice(0, n)), 'une']);
        if (n > 2) l.push([exo.ecrire(q, [q.perp[0], q.perp[1], fausses[0]]), 'deux']);
        return l;
      },
      consigne: function (q, champ) {
        const h = MEP.html;
        if (q.perp.length === 1) return ['Le codage utilisé sur cette figure montre que les droites ', champ('a'), ' et ', champ('b'), ' sont perpendiculaires.'];
        return [h('p', {}, 'Nomme toutes les paires de droites perpendiculaires codées.')].concat(q.perp.map(function (p, i) { return h('p', { style: 'white-space:nowrap' }, [champ(CHAMPS[2 * i])].concat(MEP.g2.riche(' ⟂ '), champ(CHAMPS[2 * i + 1]))); }));
      },
      saisie: function (q) {
        const c = {};
        noms(q).forEach(function (n, i) { c[n] = { max: 4, etiquette: (i % 2 ? 'Seconde' : 'Première') + ' droite de la paire ' + (Math.floor(i / 2) + 1) }; });
        return { type: 'champs', touches: MEP.g2.touchesNoms(q), champs: c };
      },
      explication: function (q) {
        return MEP.g2.riche(q.perp.map(function (p) { return MEP.g2.nomSimple(q, p[0]) + ' ⟂ ' + MEP.g2.nomSimple(q, p[1]); }).join(' ; ') + ' : un petit carré code l’angle droit. L’ordre ne compte pas' + (q.noms ? '.' : ', et deux points de la droite suffisent pour la nommer.'));
      },
      figure: function (q, zone) { MEP.g2.dessinerCodage(zone, q, { par: [], perp: q.perp }); },
      regles: function (zone) {
        const h = MEP.html;
        zone.append(h('p', {}, 'Une droite se note entre parenthèses, avec son nom ou avec deux de ses points : (BF). N’oublie pas les parenthèses.'),
          h('p', {}, MEP.g2.riche('Le signe ⟂ se lit « est perpendiculaire à ».')));
      },
      aide: function (zone) {
        const h = MEP.html;
        MEP.g2.schemaCodage(zone, { perp: true });
        zone.append(h('p', {}, MEP.g2.riche('Un petit carré, là où deux droites se coupent, code un angle droit : les deux droites sont perpendiculaires. Ici, (EF) ⟂ (EH).')),
          h('p', {}, 'Suis du doigt chaque côté du petit carré pour trouver les deux droites, puis cherche deux points sur chacune.'));
        exo.regles(zone);
      }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
