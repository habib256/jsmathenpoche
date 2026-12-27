/*
 * 6G4s1ex2.js — « Nommer le sommet et les côtés »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Une ligne du tableau par angle demandé : sommet s, côtés c et d.
  const LETTRES = /^\[[A-Z]{2}\)$/;

  const exo = {
    id: '6G4s1ex2',
    titre: 'Nommer le sommet et les côtés',
    essais: 2,
    modules: ['figures', 'exercices/communs/6G4figures'],
    remarques: { vide: 'Complète le tableau !', incomplet: 'Ta réponse est incomplète !' },
    messages: { notation: 'Notation incorrecte : une demi-droite s’écrit avec un crochet, deux lettres et une parenthèse.', faux: 'Faux !' },

    tirer: function (numero, alea) {
      const f = MEP.figuresAngles.figure('cotes' + numero);
      const demandes = numero === 1 ? [0] : numero >= 9 ? [0, 1] : [alea.entier(0, 1)];
      return { figure: 'cotes' + numero, lettres: alea.lettres(f.points.length), demandes: demandes };
    },
    // Pour chaque angle demandé : lettre du sommet, écritures justes de chaque côté.
    attendus: function (q) {
      const F = MEP.figuresAngles, f = F.figure(q.figure);
      return q.demandes.map(function (i) {
        const a = f.angles[i];
        return { sommet: q.lettres[a.sommet - 1], cote1: F.demiDroites(a, 'cote1', q.lettres), cote2: F.demiDroites(a, 'cote2', q.lettres) };
      });
    },
    fautes: function (q, r) {
      const l = [];
      exo.attendus(q).forEach(function (a, i) {
        const c = r['c' + i], d = r['d' + i], dans = function (v, k) { return a[k].indexOf(v) >= 0; };
        if (r['s' + i] !== a.sommet) l.push('s' + i);
        if (dans(c, 'cote1') && dans(d, 'cote2') || dans(c, 'cote2') && dans(d, 'cote1')) return;
        const c1 = dans(c, 'cote1') || dans(c, 'cote2'), d1 = dans(d, 'cote1') || dans(d, 'cote2');
        if (!c1) l.push('c' + i);
        if (!d1 || c1) l.push('d' + i); // deux fois le même côté : le second est à revoir
      });
      return l;
    },
    verifier: function (q, r) {
      const noms = Object.keys(r), vides = noms.filter(function (n) { return !r[n]; }).length;
      if (vides) return vides === noms.length ? 'vide' : 'incomplet';
      if (noms.some(function (n) { return n[0] !== 's' && !LETTRES.test(r[n]); })) return 'notation';
      return exo.fautes(q, r).length ? 'faux' : 'juste';
    },
    // La correction garde les côtés justes tels que l'élève les a écrits (ordre et point choisis).
    solution: function (q) {
      const r = exo.derniere && exo.derniere.q === q ? exo.derniere.r : {};
      return exo.attendus(q).reduce(function (s, a, i) {
        const c = r['c' + i], d = r['d' + i], dans = function (v, k) { return a[k].indexOf(v) >= 0; };
        const inverse = dans(c, 'cote2') || !dans(c, 'cote1') && dans(d, 'cote1'), k1 = inverse ? 'cote2' : 'cote1', k2 = inverse ? 'cote1' : 'cote2';
        s['s' + i] = a.sommet;
        s['c' + i] = dans(c, k1) ? c : a[k1][0];
        s['d' + i] = dans(d, k2) ? d : a[k2][0];
        return s;
      }, {});
    },
    autresJustes: function (q) {
      const s = exo.solution(q), l = [];
      exo.attendus(q).forEach(function (a, i) {
        const avec = function (c, d) { const r = Object.assign({}, s); r['c' + i] = c; r['d' + i] = d; l.push(r); };
        a.cote1.forEach(function (c) { a.cote2.forEach(function (d) { avec(c, d); avec(d, c); }); });
      });
      return l;
    },
    exemples: function (q) {
      const s = exo.solution(q), avec = function (v) { return Object.assign({}, s, v); };
      return [[avec({ s0: s.c0[2] }), 'faux'], [avec({ c0: s.d0 }), 'faux'], [avec({ c0: '[' + s.c0[2] + s.c0[1] + ')' }), 'faux'], [avec({ c0: s.c0.slice(1, 3) }), 'notation'], [avec({ d0: '' }), 'incomplet']].concat(exo.autresJustes(q).map(function (r) { return [r, 'juste']; }));
    },
    explication: function (q) {
      return exo.attendus(q).map(function (a, i) {
        const ou = function (l) { return l.join(' ou '); };
        return 'Angle ' + (i + 1) + ' : le sommet est ' + a.sommet + ', l’origine commune des côtés ' + ou(a.cote1) + ' et ' + ou(a.cote2) + '.';
      }).join(' ');
    },
    consigne: function (q, champ) {
      const h = MEP.html, F = MEP.figuresAngles;
      return [h('p', {}, 'Complète le tableau à l’aide de la figure.')].concat(q.demandes.map(function (d, i) {
        return h('table', { 'class': 'tableau', style: 'margin-bottom:8px;font-size:19px' }, [
          h('tr', {}, [h('th', { scope: 'row' }, ['Angle ', F.pastille(i, F.COULEURS[d])]), h('td', {}, ['Sommet : le point ', champ('s' + i)])]),
          h('tr', {}, h('td', { colspan: 2 }, [h('div', { style: 'margin-bottom:4px' }, 'Côtés : les demi-droites'), champ('c' + i), ' et ', champ('d' + i)]))
        ]);
      }));
    },
    saisie: {
      type: 'champs', majuscules: true, accepte: /^[A-Z[\]()]$/, classe: '',
      touches: function (q) { return q.lettres.slice().sort().concat('[', ']', '(', ')'); },
      champs: function (q) {
        return q.demandes.reduce(function (c, d, i) {
          c['s' + i] = { max: 1, etiquette: 'Sommet de l’angle ' + (i + 1) };
          c['c' + i] = { max: 6, etiquette: 'Premier côté de l’angle ' + (i + 1) };
          c['d' + i] = { max: 6, etiquette: 'Second côté de l’angle ' + (i + 1) };
          return c;
        }, {});
      }
    },
    figure: function (q, zone) {
      const F = MEP.figuresAngles, n = F.figure(q.figure).angles.length;
      // L'autre angle marqué reste gris et sans numéro : la couleur seule ne porte pas l'information.
      F.dessiner(zone, q.figure, q.lettres, { secteurs: Array.apply(null, Array(n)).map(function (x, i) {
        const k = q.demandes.indexOf(i);
        return { angle: i, couleur: k < 0 ? '#d5dbe1' : F.COULEURS[i][1], numero: k < 0 ? '' : k + 1 };
      }) });
      return { lire: function (r) { exo.derniere = { q: q, r: r }; return r; } };
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.svg('svg', { viewBox: '0 0 340 130', 'class': 'schema', role: 'img', 'aria-label': 'Angle de sommet S ; R est sur un côté, T et U sont sur l’autre' }, zone);
      MEP.secteur(50, 100, 45, -27, 27, svg);
      MEP.trait([50, 100], [210, 18.5], svg);
      MEP.trait([50, 100], [320, 100], svg);
      MEP.lettre(32, 100, 'S', svg);
      [[170, 39, 162, 20, 'R'], [160, 100, 160, 118, 'T'], [250, 100, 250, 118, 'U']].forEach(function (p) { MEP.croix(p[0], p[1], svg); MEP.lettre(p[2], p[3], p[4], svg); });
      zone.append(h('p', {}, 'Les côtés d’un angle sont deux demi-droites de même origine. Cette origine est le sommet de l’angle.'),
        h('p', {}, 'Ici, le sommet est le point S. Les côtés sont les demi-droites [SR) et [ST).'),
        h('p', {}, 'On écrit d’abord l’origine, du côté du crochet, puis un autre point du côté. Le point U est sur la même demi-droite que T : on peut aussi écrire [SU).'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
