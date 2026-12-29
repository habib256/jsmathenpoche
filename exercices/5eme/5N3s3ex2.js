/*
 * 5N3s3ex2.js — « Compléter les graduations d’un repère (orthonormé) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Champ -> [axe, rang de la graduation] ; la première graduation positive de chaque axe est donnée.
  const GRADUATIONS = { xm5: ['x', -5], xm4: ['x', -4], xm3: ['x', -3], xm2: ['x', -2], xm1: ['x', -1], x2: ['x', 2], x3: ['x', 3], x4: ['x', 4],
    ym3: ['y', -3], ym2: ['y', -2], ym1: ['y', -1], y2: ['y', 2], y3: ['y', 3] };
  const NOMS = Object.keys(GRADUATIONS);

  const exo = {
    id: '5N3s3ex2',
    titre: 'Compléter les graduations d’un repère (orthonormé)',
    questions: 5,
    essais: 2,
    large: true,
    modules: ['champs', 'nombres', 'repere', 'exercices/communs/5N3repere', 'nombres-reels', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/5N3lire'],
    remarques: { vide: 'Il faut donner une valeur à toutes les graduations !', ecriture: 'Un nombre est mal écrit !', signes: 'Un signe est mal placé !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero) { return { pas: ['1', '10', '100', '0,1', '0,5'][numero - 1] }; },
    valeur: function (q, champ) { return MEP.nb(q.pas).fois(GRADUATIONS[champ][1]); },
    verifier: function (q, r) {
      const lus = NOMS.map(function (n) { return MEP.lire5.lire(r[n]); }), codes = lus.map(function (l) { return l.code; });
      const mal = ['vide', 'ecriture', 'signes', 'zeros'].filter(function (c) { return codes.indexOf(c) >= 0; })[0];
      return mal || (NOMS.every(function (n, i) { return lus[i].valeur.egale(exo.valeur(q, n)); }) ? 'juste' : 'faux');
    },
    solution: function (q) { const s = {}; NOMS.forEach(function (n) { s[n] = MEP.lire5.saisir(exo.valeur(q, n)); }); return s; },
    explication: function (q) {
      const suite = function (l) { return l.map(function (k) { return MEP.lire5.signer(MEP.nb(q.pas).fois(k)); }).join(' ; '); };
      return 'Sur les deux axes, la première graduation après O est +' + q.pas + ' : d’une graduation à la suivante, on ajoute ' + q.pas + '. Abscisses, de gauche à droite : ' + suite([-5, -4, -3, -2, -1, 0, 1, 2, 3, 4]) + '. Ordonnées, de bas en haut : ' + suite([-3, -2, -1, 0, 1, 2, 3]) + '.';
    },
    consigne: function () { return 'Complète les graduations des deux axes. Elles sont régulières.'; },
    saisie: { type: 'champs', touches: '1234567890,+−'.split(''), champs: function () {
      const c = {};
      NOMS.forEach(function (n) { const g = GRADUATIONS[n]; c[n] = { max: 5, etiquette: (g[0] === 'x' ? 'Axe des abscisses' : 'Axe des ordonnées') + ', graduation n° ' + Math.abs(g[1]) + (g[0] === 'x' ? (g[1] < 0 ? ' à gauche' : ' à droite') : g[1] < 0 ? ' au-dessous' : ' au-dessus') + ' de O' }; });
      return c;
    } },
    figure: function (q, zone, champ) {
      const u = MEP.lireRepere(q.pas), k = function (n) { return u.fois(n); };
      const d = MEP.dessinerRepere(zone, { x: { min: k(-5), max: k(4), pas: u, ecrire: [u], plus: true, nom: 'x', unite: 90 / Number(q.pas.replace(',', '.')) }, y: { min: k(-3), max: k(3), pas: u, ecrire: [u], plus: true, nom: 'y', unite: 90 / Number(q.pas.replace(',', '.')) }, origine: 'O' });
      const v = d.svg.getAttribute('viewBox').split(' ').map(Number), places = {};
      d.svg.setAttribute('viewBox', [v[0] - 20, v[1], v[2] + 30, v[3]].join(' ')); // place des champs du bord
      // Champs étroits : dix graduations tiennent dans la largeur. Ordonnées négatives à droite de l'axe, loin des champs des abscisses.
      NOMS.forEach(function (n) {
        const g = GRADUATIONS[n], x = g[0] === 'x', p = x ? d.ecran(k(g[1]), 0) : d.ecran(0, k(g[1])), c = champ(n), s = c.querySelector('.champ').style;
        s.width = s.minWidth = '54px'; s.padding = '8px 0'; s.fontSize = '19px';
        places[n] = MEP.surFigure(d.svg, c, x ? p[0] : p[0] + (g[1] > 0 ? -51 : 51), x ? p[1] + 41 : p[1]);
      });
      return { corriger: function () { // réponse de l'élève : au-dessus de l'axe des abscisses, ou à l'extérieur des ordonnées
        NOMS.forEach(function (n) {
          const e = places[n].querySelector('.ancienne'), g = GRADUATIONS[n];
          if (!e) return;
          if (g[0] === 'x') { e.style.left = '50%'; e.style.top = '-34px'; e.style.transform = 'translateX(-50%)'; } else if (g[1] > 0) { e.style.left = 'auto'; e.style.right = '100%'; }
        });
      } };
    },
    exemples: function (q) {
      const s = exo.solution(q), r = function (n, v) { const o = Object.assign({}, s); o[n] = v; return o; }, sans = {};
      NOMS.forEach(function (n) { sans[n] = s[n].replace('+', ''); });
      return [[sans, 'juste'], [r('xm5', ''), 'vide'], [r('y2', s.y3), 'faux'], [r('xm1', s.xm1.replace('−', '')), 'faux'], [r('x2', '5,'), 'ecriture'], [r('ym1', '−'), 'signes'], [r('x3', '07'), 'zeros']];
    },
    aide: function (zone) {
      const h = MEP.html;
      MEP.dessinerRepere(zone, { x: { min: -20, max: 16, pas: 4, ecrire: 4, plus: true, nom: 'x' }, y: { min: -12, max: 12, pas: 4, ecrire: 4, plus: true, nom: 'y' }, norme: true, origine: 'O' }).svg.setAttribute('class', 'schema');
      zone.append(h('ul', {}, [
        'Le point O correspond à 0 sur les deux axes. Ici, la première graduation à droite de O est +4 : d’une graduation à la suivante, il y a toujours 4.',
        'Sur l’axe des abscisses, on ajoute 4 en allant vers la droite : +4 ; +8 ; +12 ; +16. On enlève 4 en allant vers la gauche : −4 ; −8 ; −12…',
        'Sur l’axe des ordonnées, on ajoute 4 en montant et on enlève 4 en descendant.'
      ].map(function (t) { return h('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
