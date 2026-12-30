/*
 * 4G4s2ex6.js — « Retrouver l’angle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;


  // Questions 6 à 10 : une figure par question ; t triangle (angle droit au milieu), s sommet de l'angle, autres : autres noms du même angle.
  const FIGURES = {
    6: ['voile', [{ t: '134', s: '1' }, { t: '134', s: '4' }, { t: '123', s: '1' }, { t: '123', s: '3' }]],
    7: ['fanion', [{ t: '134', s: '1' }, { t: '134', s: '4' }, { t: '123', s: '1' }, { t: '123', s: '3' }]],
    8: ['diametre', [{ t: '124', s: '1' }, { t: '124', s: '4' }, { t: '134', s: '1' }, { t: '134', s: '4' }]],
    9: ['toit', [{ t: '123', s: '1' }, { t: '123', s: '3', autres: ['134'] }, { t: '124', s: '1' }, { t: '124', s: '4', autres: ['143'] }]],
    10: ['cerf', [{ t: '154', s: '1', autres: ['314'] }, { t: '154', s: '4', autres: ['142'] }, { t: '253', s: '2', autres: ['324'] }, { t: '253', s: '3', autres: ['231'] }]]
  };

  const dire = function (q, n) { return n.split('').map(function (c) { return q.l[c - 1]; }).join(''); };
  const bout = function (q) { return q.c.t.replace(q.c.t[1], '').replace(q.c.s, ''); };

  const exo = {
    id: '4G4s2ex6',
    titre: 'Retrouver l’angle',
    essais: 1,
    modules: ['nombres', 'figures', 'champs', 'formules', 'exercices/communs/6G3figures', 'exercices/communs/4G1commun', 'exercices/communs/4G4s1triangles'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Un angle se nomme ici avec trois lettres différentes !' },
    messages: { droit: 'Faux ! C’est l’angle droit.', sommet: 'Faux ! Ce n’est pas le bon sommet.', faux: 'Faux ! Le sommet est bon, mais ce n’est pas un angle de ce triangle.' },
    tirer: function (numero, alea) {
      if (numero < 6) return { c: { t: '123', s: '1' }, l: MEP.g3.lettres(alea, 3, 3), points: MEP.g41.triangleRectangle(alea, 1) };
      const f = FIGURES[numero];
      return { scene: f[0], c: f[1][alea.entier(0, 3)], l: MEP.g3.lettres(alea, numero === 10 ? 5 : 4, numero === 10 ? 5 : 4) };
    },
    adjacent: function (q) { return dire(q, q.c.s + q.c.t[1]); },
    hypotenuse: function (q) { return dire(q, q.c.s + bout(q)); },
    noms: function (q) { return [dire(q, q.c.t[1] + q.c.s + bout(q))].concat((q.c.autres || []).map(function (a) { return dire(q, a); })).reduce(function (l, a) { return l.concat(a, MEP.g3.retourne(a)); }, []); },
    verifier: function (q, r) {
      if (!r) return 'vide';
      if (!/^([A-Z])(?!\1)([A-Z])(?!\1|\2)[A-Z]$/.test(r)) return 'ecriture';
      return exo.noms(q).indexOf(r) >= 0 ? 'juste' : r[1] === dire(q, q.c.s) ? 'faux' : r[1] === dire(q, q.c.t[1]) ? 'droit' : 'sommet';
    },
    solution: function (q) { return exo.noms(q)[0]; },
    autresJustes: function (q) { return exo.noms(q).slice(1); },
    exemples: function (q) {
      const s = dire(q, q.c.s), d = dire(q, q.c.t[1]), b = dire(q, bout(q)), l = [[s + d + b, 'droit'], [s + b + d, 'sommet'], [s + d, 'ecriture'], [s + d + s, 'ecriture']], noms = exo.noms(q);
      q.l.forEach(function (x) { if (x !== s && x !== d && x !== b) [d, b].forEach(function (y) { if (noms.indexOf(x + s + y) < 0) l.push([x + s + y, 'faux']); }); });
      return l;
    },
    consigne: function (q, champ) {
      const h = MEP.html, t = dire(q, q.c.t.split('').sort().join(''));
      return [h('p', {}, 'Dans le triangle ' + t + ', rectangle en ' + dire(q, q.c.t[1]) + ', de quel angle ce quotient est-il le cosinus ?'), h('p', { 'class': 'phrase' }, [MEP.formule(exo.adjacent(q) + '/' + exo.hypotenuse(q)), ' est le cosinus de l’angle ', champ('reponse'), '.'])]
        .concat(q.scene ? [] : h('p', { 'class': 'mode' }, 'La figure apparaîtra après ta réponse.'));
    },
    saisie: { type: 'champs', touches: function (q) { return q.l.slice().sort(); }, max: 3, majuscules: true, montrer: function (t) { return t.length === 3 ? MEP.chapeau(t) : t; } },
    figure: function (q, zone) {
      if (q.scene) { MEP.g44.dessinerScene(zone, q.scene, q.l); return; }
      zone.hidden = true;
      return { bloquer: function () { if (!zone.hidden) return; zone.hidden = false; MEP.g44.dessiner(zone, { l: q.l, points: q.points, droit: 1 }); } };
    },
    explication: function (q) {
      const s = dire(q, q.c.s);
      return MEP.g3.phrase('Le sommet de l’angle est le point commun au côté adjacent [' + exo.adjacent(q) + '] et à l’hypoténuse [' + exo.hypotenuse(q) + '] : c’est ' + s + '. L’angle est donc ^' + exo.noms(q)[0] + '^.');
    },
    aide: function (zone) {
      const G = MEP.g44, t = G.texte;
      zone.append(t('Dans un triangle rectangle, le cosinus d’un angle aigu est égal au quotient de la longueur du côté adjacent à cet angle par la longueur de l’hypoténuse.'));
      G.schema(zone);
      zone.append(MEP.html('p', {}, ['Exemple : dans le triangle KLM rectangle en L, on cherche l’angle dont le cosinus est ', MEP.formule('ML/MK'), '.']), t('Le sommet de l’angle appartient au côté adjacent et à l’hypoténuse : c’est la lettre écrite au numérateur et au dénominateur, ici M.'),
        t('On place cette lettre au milieu : l’angle s’appelle ^LMK^ ou ^KML^.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
