/*
 * 6G4s1ex6.js — « Tous les noms d’un angle »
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
    id: '6G4s1ex6',
    titre: 'Tous les noms d’un angle',
    questions: 5,
    essais: 2,
    modules: ['figures', 'exercices/communs/6G4figures'],
    remarques: { vide: 'Écris les noms de l’angle !', incomplet: 'Ta réponse est incomplète !' },
    messages: {
      notation: 'Notation incorrecte : le nom d’un angle s’écrit avec trois lettres.',
      repete: 'Tu as écrit deux fois le même nom !',
      faux: 'Faux !'
    },
    // Deux noms à la question 1, quatre aux questions 2 et 3, huit aux questions 4 et 5.
    preparer: function (alea) { return [alea.entier(1, 3)].concat(alea.parmi(2, [4, 5, 6]), alea.parmi(2, [7, 8, 9, 10])); },
    tirer: function (numero, alea, partie) {
      const nom = 'noms' + partie.serie[numero - 1], f = MEP.figuresAngles.figure(nom), lettres = alea.lettres(f.points.length);
      return { figure: nom, lettres: lettres, noms: MEP.figuresAngles.noms(f.angles[0], lettres) };
    },
    valeurs: function (q, r) { return q.noms.map(function (n, i) { return r['n' + i]; }); },
    fautes: function (q, r) { // noms faux, puis noms déjà écrits
      const v = exo.valeurs(q, r);
      return v.map(function (n, i) { return q.noms.indexOf(n) < 0 || v.indexOf(n) < i ? 'n' + i : ''; }).filter(function (n) { return n; });
    },
    verifier: function (q, r) {
      const v = exo.valeurs(q, r), vides = v.filter(function (n) { return !n; }).length;
      if (vides) return vides === v.length ? 'vide' : 'incomplet';
      if (v.some(function (n) { return n.length !== 3; })) return 'notation';
      if (!exo.fautes(q, r).length) return 'juste';
      return v.every(function (n) { return q.noms.indexOf(n) >= 0; }) ? 'repete' : 'faux';
    },
    ranger: function (liste) { return liste.reduce(function (s, n, i) { s['n' + i] = n; return s; }, {}); },
    // La correction laisse à leur place les noms justes de l'élève et complète avec ceux qui manquent.
    solution: function (q) {
      const v = exo.derniere && exo.derniere.q === q ? exo.valeurs(q, exo.derniere.r) : [];
      const bon = function (n, i) { return q.noms.indexOf(n) >= 0 && v.indexOf(n) === i; }, reste = q.noms.filter(function (n) { return v.indexOf(n) < 0; });
      return exo.ranger(q.noms.map(function (n, i) { return bon(v[i], i) ? v[i] : reste.shift(); }));
    },
    autresJustes: function (q) { return [exo.ranger(q.noms.slice().reverse())]; },
    exemples: function (q) {
      const n = q.noms, avec = function (v) { return exo.ranger([v].concat(n.slice(1))); };
      return [[exo.ranger(n.slice().reverse()), 'juste'], [avec(n[0][1] + n[0][0] + n[0][2]), 'faux'], [avec(n[1]), 'repete'], [avec(n[0].slice(0, 2)), 'notation'], [avec(''), 'incomplet']];
    },
    explication: function (q) {
      const f = MEP.figuresAngles.figure(q.figure), a = f.angles[0], l = function (c) { return a[c].map(function (i) { return q.lettres[i - 1]; }).join(' ou '); };
      return 'Le sommet est ' + q.lettres[a.sommet - 1] + ', toujours au milieu. Sur un côté, on choisit ' + l('cote1') + ' ; sur l’autre, ' + l('cote2') + '. Chaque nom se lit dans les deux sens : cela fait ' + q.noms.length + ' noms.';
    },
    consigne: function (q, champ) {
      const h = MEP.html;
      return [h('p', {}, 'Écris tous les noms de cet angle. Il y en a ' + q.noms.length + '.'),
        h('div', { style: 'display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));grid-gap:8px' }, q.noms.map(function (n, i) { return champ('n' + i); }))];
    },
    saisie: {
      type: 'champs', max: 5, majuscules: true, accepte: /^[A-Z]$/,
      touches: function (q) { return q.lettres.slice().sort(); },
      montrer: function (t) { return MEP.chapeau(t); },
      champs: function (q) { return q.noms.reduce(function (c, n, i) { c['n' + i] = { etiquette: 'Nom numéro ' + (i + 1) }; return c; }, {}); }
    },
    figure: function (q, zone) {
      MEP.figuresAngles.dessiner(zone, q.figure, q.lettres, { secteurs: [{ angle: 0 }] });
      return { lire: function (r) { exo.derniere = { q: q, r: r }; return r; } };
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.svg('svg', { viewBox: '0 0 340 130', 'class': 'schema', role: 'img', 'aria-label': 'Angle de sommet S ; R est sur un côté, T et U sont sur l’autre' }, zone);
      MEP.secteur(50, 100, 45, -27, 27, svg);
      MEP.trait([50, 100], [210, 18.5], svg);
      MEP.trait([50, 100], [320, 100], svg);
      MEP.lettre(32, 100, 'S', svg);
      [[170, 39, 162, 20, 'R'], [160, 100, 160, 118, 'T'], [250, 100, 250, 118, 'U']].forEach(function (p) { MEP.croix(p[0], p[1], svg); MEP.lettre(p[2], p[3], p[4], svg); });
      zone.append(h('p', {}, 'Le nom d’un angle s’écrit avec trois lettres. La lettre du sommet est toujours au milieu.'),
        h('p', {}, 'Les deux autres lettres nomment un point de chaque côté. Cherche tous les points nommés de chaque côté.'),
        h('p', {}, ['Ici, l’angle marqué a quatre noms : ', MEP.chapeau('RST'), ', ', MEP.chapeau('TSR'), ', ', MEP.chapeau('RSU'), ' et ', MEP.chapeau('USR'), '.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
