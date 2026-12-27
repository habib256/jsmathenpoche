/*
 * 6G2s1ex7.js — « Décodage de parallèles et de perpendiculaires »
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
    const QUESTIONS = [
      { semis: [['equerre', 0], ['seul', 1]], classes: 2, long: 300, par: 1, perp: 1 },
      { figures: ['huit'], par: 1, perp: 1 },
      { figures: ['huit'], plus: [[1, 3], [4, 7]], par: 2, perp: 2 },
      { figures: ['zigzag'], par: 2, perp: 2 },
      { figures: ['carre'], par: 2, perp: 2, haut: 470 }
    ];
    const noms = function (q, genre) { const l = []; q[genre].forEach(function (p, i) { l.push(genre + (2 * i + 1), genre + (2 * i + 2)); }); return l; };
    const paires = function (q, r, genre) { return q[genre].map(function (p, i) { return [r[genre + (2 * i + 1)], r[genre + (2 * i + 2)]]; }); };

    const exo = {
      id: '6G2s1ex7',
      titre: 'Décodage de parallèles et de perpendiculaires',
      questions: 5,
      essais: 2,
      modules: MODULES.concat('champs'),
      remarques: { vide: 'Ta réponse est incomplète !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Tes notations sont incorrectes ! N’oublie pas les parenthèses.' },
      messages: { erreurs: 'Des erreurs !', faux: 'Faux !' },
      tirer: function (numero, alea) { return MEP.g2.tirerCodage(alea, QUESTIONS[numero - 1]); },
      verifier: function (q, r) {
        const tous = noms(q, 'par').concat(noms(q, 'perp')), vides = tous.filter(function (n) { return !r[n]; }).length;
        if (vides) return vides === tous.length ? 'vide' : 'incomplet';
        const a = MEP.g2.compterPaires(q, paires(q, r, 'par'), q.par), b = MEP.g2.compterPaires(q, paires(q, r, 'perp'), q.perp);
        if (a.illisible || b.illisible) return 'ecriture';
        return a.bonnes === q.par.length && b.bonnes === q.perp.length ? 'juste' : a.bonnes + b.bonnes ? 'erreurs' : 'faux';
      },
      ecrire: function (q, par, perp) {
        const r = {};
        [['par', par], ['perp', perp]].forEach(function (g) { g[1].forEach(function (p, i) { r[g[0] + (2 * i + 1)] = MEP.g2.nomSimple(q, p[0]); r[g[0] + (2 * i + 2)] = MEP.g2.nomSimple(q, p[1]); }); });
        return r;
      },
      solution: function (q) { return exo.ecrire(q, q.par, q.perp); },
      autresJustes: function (q) {
        const envers = function (l) { return l.slice().reverse().map(function (p) { return [p[1], p[0]]; }); };
        return [exo.ecrire(q, envers(q.par), envers(q.perp))];
      },
      exemples: function (q) {
        const s = exo.solution(q);
        return [[exo.ecrire(q, q.perp, q.par), 'faux'], [exo.ecrire(q, q.par, q.par), 'erreurs'], [Object.assign({}, s, { par1: '' }), 'incomplet'], [Object.assign({}, s, { perp1: s.perp1.slice(0, -1) }), 'ecriture']];
      },
      consigne: function (q, champ) {
        const h = MEP.html, ligne = function (genre, signe) { return q[genre].map(function (p, i) { return h('p', { style: 'white-space:nowrap;margin:6px 0' }, [champ(genre + (2 * i + 1))].concat(MEP.g2.riche(' ' + signe + ' '), champ(genre + (2 * i + 2)))); }); };
        return [h('p', {}, 'En te limitant aux codages de cette figure, sans faire de déduction, nomme les droites.'), h('p', { style: 'margin:4px 0' }, q.par.length > 1 ? 'Parallèles codées :' : 'Parallèles :')].concat(ligne('par', '//'), h('p', { style: 'margin:4px 0' }, q.par.length > 1 ? 'Perpendiculaires codées :' : 'Perpendiculaires :'), ligne('perp', '⟂'));
      },
      saisie: function (q) {
        const c = {};
        ['par', 'perp'].forEach(function (g) { noms(q, g).forEach(function (n, i) { c[n] = { max: 4, etiquette: (g === 'par' ? 'Parallèles' : 'Perpendiculaires') + ', paire ' + (Math.floor(i / 2) + 1) + ', ' + (i % 2 ? 'seconde' : 'première') + ' droite' }; }); });
        return { type: 'champs', touches: MEP.g2.touchesNoms(q), champs: c };
      },
      explication: function (q) {
        const n = function (l, s) { return l.map(function (p) { return MEP.g2.nomSimple(q, p[0]) + s + MEP.g2.nomSimple(q, p[1]); }).join(' ; '); };
        return MEP.g2.riche('Même couleur et même numéro : ' + n(q.par, ' // ') + '. Petit carré : ' + n(q.perp, ' ⟂ ') + '.');
      },
      figure: function (q, zone) { MEP.g2.dessinerCodage(zone, q, { par: q.par, perp: q.perp }); },
      regles: function (zone) {
        const h = MEP.html;
        zone.append(h('p', {}, 'Une droite se note entre parenthèses, avec son nom ou avec deux de ses points : (BF). N’oublie pas les parenthèses.'),
          h('p', {}, MEP.g2.riche('Le signe // se lit « est parallèle à ». Le signe ⟂ se lit « est perpendiculaire à ».')));
      },
      aide: function (zone) {
        const h = MEP.html;
        MEP.g2.schemaCodage(zone, { par: true, perp: true });
        zone.append(h('p', {}, 'Deux droites parallèles ont la même couleur et le même numéro. Ici, (EF) // (HG).'),
          h('p', {}, MEP.g2.riche('Un petit carré code un angle droit entre deux droites perpendiculaires. Ici, (EF) ⟂ (EH).')),
          h('p', {}, 'On pourrait deviner que (EH) et (HG) sont aussi perpendiculaires, mais ce n’est pas codé : ne le note pas.'));
        exo.regles(zone);
      }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
