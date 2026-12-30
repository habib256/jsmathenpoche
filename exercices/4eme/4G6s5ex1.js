/*
 * 4G6s5ex1.js — « Droite d’Euler (Tracenpoche) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const POINTS = { 1: ['circonscrit', 'O', 'centre du cercle circonscrit au', 'le centre du cercle circonscrit au'], 2: ['orthocentre', 'H', 'orthocentre du', 'l’orthocentre du'], 3: ['gravite', 'G', 'centre de gravité du', 'le centre de gravité du'] };

  const exo = {
    id: '4G6s5ex1',
    titre: 'Droite d’Euler (Tracenpoche)',
    questions: 5,
    essais: 2,
    modules: ['figure-dynamique', 'champs', 'deroulement', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G6s1figures', 'exercices/communs/4G6s3construire'],
    tirer: function (numero) { return { numero: numero }; },

    /* ---------- Questions 1 à 3 : construire O, H, puis G ---------- */

    depart: function (q) {
      const T = MEP.tep4G6s3, o = { A: ['point', 168, 48], B: ['point', 604, 346], C: ['point', 112, 358], t: ['polygone', 'A', 'B', 'C', { style: 'vide' }] };
      if (q.numero === 2) Object.assign(o, { m1: ['mediatrice', 'A', 'B', { style: 'fin', inerte: true }], m2: ['mediatrice', 'A', 'C', { style: 'fin', inerte: true }] });
      Object.assign(o, T.remarquables(['', 'O', 'OH'][q.numero - 1].split('')), { but: T.cible(POINTS[q.numero][0]) });
      return { objets: o, mobiles: ['A', 'B', 'C'], accepte: T.accepte };
    },
    condition: function (q) { const p = POINTS[q.numero][1]; return function (g) { return !g.existe(p) ? 'absent' : g.confondus(p, 'but'); }; },
    construire: function (q) {
      const p = POINTS[q.numero], T = MEP.tep4G6s3;
      return [{
        consigne: 'Construis le point ' + p[1] + ', ' + p[2] + ' triangle ABC.',
        saisie: { type: 'figure-dynamique:outils', outils: ['droite', 'intersection', 'milieu', 'perpendiculaire', 'bissectrice', 'mediatrice', 'nommer'], noms: [p[1]], depart: exo.depart(q) },
        figure: function (q, zone, champ) { zone.append(champ('figure')); },
        verifier: function (q, r) { return MEP.verifierConstruction(exo.depart(q), r.figure, exo.condition(q)); },
        solution: function (q) { return { figure: MEP.ecrireConstruction(T.construire(p[0], p[1])) }; },
        remarques: { vide: 'Il faut construire quelque chose !', absent: 'Je ne vois pas le point ' + p[1] + ' ! Donne-lui son nom avec l’outil « Nommer ».' },
        messages: { faux: 'Le point ' + p[1] + ' n’est pas ' + p[3] + ' triangle ABC !', deforme: 'C’est juste à l’œil, mais ta construction se défait quand on déplace les sommets.' },
        explication: T.EXPLIQUER[p[0]],
        aide: function (zone) { MEP.fig4G6.aideCentres(zone, [p[0]]); T.aideOutils(zone, { circonscrit: ['mediatrice'], orthocentre: ['perpendiculaire'], gravite: ['milieu', 'droite'] }[p[0]].concat('intersection', 'nommer')); }
      }];
    },

    /* ---------- Questions 4 et 5 : déplacer, observer, compléter ---------- */

    observer: function (q, rang) {
      const T = MEP.tep4G6s3, n = q.numero === 4 ? 0 : rang + 1, S = [[[168, 48], [604, 346], [112, 358]], [[270, 75], [570, 330], [120, 330]], [[120, 330], [570, 330], [450, 90]], [[360, 150], [210, 345], [510, 345]]][n], o = {};
      ['A', 'B', 'C'].forEach(function (c, i) { o[c] = ['point', S[i][0], S[i][1]]; });
      o.t = ['polygone', 'A', 'B', 'C'];
      Object.assign(o, T.remarquables(['O', 'G', 'H']));
      const long = function (s) { return { nom: s, valeur: function (g) { return g.distance(s[0], s[1]); }, unite: 'cm' }; };
      const d = { objets: o, mobiles: ['A', 'B', 'C'], accepte: T.accepte, conseil: 'Tire les sommets A, B et C.', titre: 'Triangle ABC et ses points O, G et H' };
      if (n === 0) d.mesures = [long('OH'), { nom: 'OG + GH', valeur: function (g) { return g.distance('O', 'G') + g.distance('G', 'H'); }, unite: 'cm' }];
      if (n === 1) { o.droit = ['angle', 'B', 'A', 'C', { droit: true, si: function (g) { return g.angleEgal(['B', 'A', 'C'], 90, .5); } }]; d.mesures = [{ nom: 'Angle BAC', valeur: function (g) { return g.angle('B', 'A', 'C'); }, unite: '°' }]; }
      if (n === 2) d.mesures = [long('AC'), long('BC')];
      if (n === 3) { d.mesures = [long('AB'), long('AC'), long('BC')]; d.aimants = T.equilateral(o); }
      return d;
    },
    // L'élève se fie aux mesures affichées : ce sont elles qui sont jugées.
    reussi: function (q, rang, figure) {
      const g = MEP.figureDe(exo.observer(q, rang), figure || ''), v = function (n) { const m = g.mesure(n); return m ? m.texte() : ''; };
      return q.numero === 4 || (rang === 0 ? v('Angle BAC') === '90' : rang === 1 ? v('AC') === v('BC') : v('AB') === v('AC') && v('AC') === v('BC'));
    },
    phrase: function (q, rang) {
      const mots = q.numero === 5 && rang === 2 ? ['confondus', 'confondu', 'le même point', 'un seul point', 'au même endroit'] : ['alignés', 'aligné', 'sur la même droite', 'sur une même droite'];
      const plus = q.numero === 5 && rang === 2 ? ['alignés', 'aligné', 'sur la même droite', 'sur une même droite'] : [];
      const but = ['rectangle en A', 'isocèle en C', 'équilatéral'][rang];
      return {
        titre: q.numero === 5 ? 'Partie ' + (rang + 1) : '', essais: q.numero === 5 ? 1 : 2,
        consigne: function (q, champ) {
          const p = function (t) { return MEP.html('p', {}, t); };
          return q.numero === 4 ? [p('Déplace les points A, B et C et compare les longueurs OH et OG + GH.'), p(['Les points O, G et H semblent être ', champ('mot'), '.'])]
            : [p((rang === 2 ? 'Au départ, ABC est un triangle isocèle en A. ' : '') + 'Déplace les points A, B et C pour que le triangle ABC soit ' + but + ', puis complète.'), p(['Dans ce cas, les points O, G et H sont ' + (rang < 2 ? 'aussi ' : ''), champ('mot'), '.'])];
        },
        saisie: [Object.assign({ type: 'figure-dynamique' }, exo.observer(q, rang)), { type: 'deroulement:mot', champs: { mot: { max: 20, etiquette: 'Fin de la phrase' } } }],
        figure: function (q, zone, champ) { zone.append(champ('figure')); },
        verifier: function (q, r) { return !exo.reussi(q, rang, r.figure) ? 'triangle' : !r.mot ? 'vide' : MEP.comparerMot(r.mot, mots) !== 'faux' ? 'juste' : plus.length && MEP.comparerMot(r.mot, plus) !== 'faux' ? 'plus' : 'faux'; },
        fautes: function (q, r) { return MEP.comparerMot(r.mot || '', mots) !== 'faux' ? [] : ['mot']; },
        solution: function (q) { return { figure: q.numero === 4 ? '' : MEP.ecrireFigure(exo.observer(q, rang), [{ A: [210, 150] }, { C: [345, 90] }, { A: [360, 345 - 150 * Math.sqrt(3)] }][rang]), mot: mots[0] }; },
        remarques: Object.assign({ vide: 'Il faut compléter la phrase !', triangle: 'Le triangle ABC n’est pas ' + but + ' ! Regarde les mesures affichées.' }, plus.length ? { plus: 'C’est vrai, mais on peut dire plus !' } : {}),
        messages: { faux: q.numero === 4 ? 'La longueur OH est toujours égale à OG + GH !' : 'Regarde bien la figure !' },
        autresJustes: function (q) { const s = this.solution(q); return mots.slice(1).map(function (m) { return Object.assign({}, s, { mot: m }); }); },
        explication: q.numero === 4 ? 'OH = OG + GH : les points O, G et H sont alignés. En classe de 4e, nous admettrons ce résultat.' : ['Les points O, G et H sont alignés. Les points A et H sont confondus.', 'Les points O, G et H sont alignés sur l’axe de symétrie du triangle.', 'Dans un triangle équilatéral, les points O, G et H sont confondus.'][rang],
        aide: function (zone) {
          const T = MEP.tep4G6s3;
          MEP.fig4G6.aideCentres(zone, ['circonscrit', 'gravite', 'orthocentre']);
          zone.append(T.p(q.numero === 4 ? 'Si un point M est sur le segment [EF], alors EF = EM + MF. Que montrent les longueurs affichées ?' : ['Un triangle est rectangle quand un de ses angles mesure 90°. Déplace A petit à petit et regarde la mesure de l’angle.', 'Un triangle est isocèle en C quand les côtés qui partent de C ont la même longueur.', 'Un triangle est équilatéral quand ses trois côtés ont la même longueur.'][rang]), T.p('Regarde ensuite la position des points O, G et H.'));
        }
      };
    },
    consigne: function (q) { return q.numero < 4 ? (q.numero === 1 ? '' : 'O est le centre du cercle circonscrit' + (q.numero === 3 ? ' et H est l’orthocentre' : '') + ' du triangle ABC.') : 'O est le centre du cercle circonscrit, H est l’orthocentre et G est le centre de gravité du triangle ABC.'; },
    temps: function (q) { return q.numero < 4 ? exo.construire(q) : (q.numero === 4 ? [0] : [0, 1, 2]).map(function (k) { return exo.phrase(q, k); }); },
    aide: function (zone) { MEP.fig4G6.aideCentres(zone, ['circonscrit', 'gravite', 'orthocentre']); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
