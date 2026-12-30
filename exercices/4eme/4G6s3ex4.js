/*
 * 4G6s3ex4.js — « Cercles (Tracenpoche) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const DEMANDE = ['circonscrit', 'inscrit', 'circonscrit', 'inscrit', 'deux'];

  const exo = {
    id: '4G6s3ex4',
    titre: 'Cercles (Tracenpoche)',
    questions: 5,
    essais: 2,
    modules: ['figure-dynamique', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G6s1figures', 'exercices/communs/4G6s3construire'],
    remarques: {
      vide: 'Il faut construire quelque chose !', aucun: 'Je ne vois pas de cercle !', trop: function (q) { return DEMANDE[q.numero - 1] === 'deux' ? 'Tu ne dois tracer que deux cercles !' : 'Tu ne dois tracer qu’un seul cercle !'; },
      un: 'Je ne vois qu’un cercle : il en faut deux !'
    },
    messages: {
      circonscrit: 'Ce n’est pas le centre du cercle circonscrit !', inscrit: 'Ce n’est pas le centre du cercle inscrit !',
      sommets: 'Le centre est juste, mais les points A, B et C doivent être situés sur le cercle circonscrit !', tangent: 'Le centre est juste, mais le cercle n’est pas tangent aux trois côtés du triangle !',
      deux_centres: 'Les deux centres sont faux !', i_seul: 'Le cercle inscrit est juste ! Le cercle circonscrit est faux !', c_seul: 'Le cercle circonscrit est juste ! Le cercle inscrit est faux !',
      i_centre: 'Le cercle inscrit est juste ! Le cercle circonscrit est faux, mais son centre est juste !', c_centre: 'Le cercle circonscrit est juste ! Le cercle inscrit est faux, mais son centre est juste !',
      centres: 'Les deux centres sont justes, mais les deux cercles sont faux !', centre_i: 'Les deux cercles sont faux ! Le centre du cercle inscrit est juste.', centre_c: 'Les deux cercles sont faux ! Le centre du cercle circonscrit est juste.',
      deforme: 'C’est juste à l’œil, mais ta construction se défait quand on déplace les sommets.'
    },
    // Q1 : angle obtus en C ; ensuite, trois angles aigus. À la question 5, le cercle circonscrit entier tient sur la feuille.
    tirer: function (numero, alea) {
      const n = DEMANDE[numero - 1];
      return Object.assign({ numero: numero }, MEP.tep4G6s3.triangle(alea, {
        cote: numero === 5 ? 200 : 130, hauteur: 130, centres: n === 'deux' ? ['circonscrit', 'inscrit'] : [n],
        bon: function (m) { return (numero === 1 ? m.angles[2] >= 95 && m.angles[2] <= 140 : Math.max.apply(null, m.angles) <= 82) && m.cotes[0] / Math.sin(m.angles[0] * Math.PI / 180) / 2 < (numero === 1 ? 330 : 205); }
      }));
    },
    depart: function (q) {
      const T = MEP.tep4G6s3, k = T.CACHE;
      return { objets: Object.assign(T.points(q), { t: ['polygone', 'A', 'B', 'C', { style: 'vide' }], cc: T.cible('circonscrit'), ci: T.cible('inscrit'), pied: ['projete', 'ci', 'AB', k], gc: ['cercle', 'cc', 'A', k], gi: ['cercle', 'ci', 'pied', k] }), mobiles: ['A', 'B', 'C'], accepte: T.accepte };
    },
    condition: function (q) {
      const demande = DEMANDE[q.numero - 1];
      return function (g) {
        const l = g.eleve.filter(function (n) { const o = g.objet(n); return !!o && o.type === 'cercle'; }), max = demande === 'deux' ? 2 : 1;
        if (!l.length) return 'aucun';
        if (l.length > max) return 'trop';
        const centre = function (n, but) { return MEP.geo.distance(g.objet(n).centre, g.point(but)) <= MEP.geo.TOL.centre; };
        const cercle = function (n, but) { return g.memeCercle(n, but); };
        if (demande === 'circonscrit') return cercle(l[0], 'gc') || (centre(l[0], 'cc') ? 'sommets' : 'circonscrit');
        if (demande === 'inscrit') return cercle(l[0], 'gi') || (centre(l[0], 'ci') ? 'tangent' : 'inscrit');
        if (l.length < 2) return 'un';
        const un = function (f, but) { return l.some(function (n) { return f(n, but); }); }, i = un(cercle, 'gi'), c = un(cercle, 'gc'), oi = un(centre, 'ci'), oc = un(centre, 'cc');
        if (i && c) return true;
        if (i) return oc ? 'i_centre' : 'i_seul';
        if (c) return oi ? 'c_centre' : 'c_seul';
        return oi && oc ? 'centres' : oi ? 'centre_i' : oc ? 'centre_c' : 'deux_centres';
      };
    },
    verifier: function (q, r) { return MEP.verifierConstruction(exo.depart(q), r.figure, exo.condition(q)); },
    solution: function (q) {
      const n = DEMANDE[q.numero - 1], T = MEP.tep4G6s3, o = {};
      if (n !== 'inscrit') Object.assign(o, T.construire('circonscrit', 'O'), { c1: ['cercle', 'O', 'A'] });
      if (n !== 'circonscrit') Object.assign(o, { d3: ['bissectrice', 'B', 'A', 'C'], d4: ['bissectrice', 'A', 'B', 'C'], I: ['intersection', 'd3', 'd4'], d5: ['perpendiculaire', 'AB', 'I'], p1: ['intersection', 'd5', 'AB'], c2: ['cercle', 'I', 'p1'] });
      return { figure: MEP.ecrireConstruction(o) };
    },
    explication: function (q) {
      const n = DEMANDE[q.numero - 1], E = MEP.tep4G6s3.EXPLIQUER;
      return [n !== 'inscrit' ? E.circonscrit + ' Ce cercle passe par les trois sommets.' : '', n !== 'circonscrit' ? E.inscrit + ' La perpendiculaire à un côté qui passe par ce centre donne un point du cercle.' : ''].filter(Boolean);
    },
    consigne: function (q) {
      const n = DEMANDE[q.numero - 1], p = function (t) { return MEP.html('p', {}, t); };
      return [p(n === 'deux' ? 'Construis le cercle inscrit et le cercle circonscrit du triangle ABC.' : 'Construis le cercle ' + n + (n === 'inscrit' ? ' du' : ' au') + ' triangle ABC.'), p('Attention, tu ne dois tracer ' + (n === 'deux' ? 'que deux cercles.' : 'qu’un seul cercle.'))];
    },
    saisie: function (q) { return { type: 'figure-dynamique:outils', outils: ['droite', 'intersection', 'milieu', 'perpendiculaire', 'bissectrice', 'mediatrice', 'cercle', 'nommer'], noms: ['O', 'I'], depart: exo.depart(q) }; },
    figure: function (q, zone, champ) { zone.append(champ('figure')); },
    aide: function (zone, c) {
      const n = DEMANDE[(c && c.question ? c.question.numero : 5) - 1], T = MEP.tep4G6s3;
      MEP.fig4G6.aideCentres(zone, n === 'deux' ? ['circonscrit', 'inscrit'] : [n]);
      zone.append(T.liste([n !== 'inscrit' && 'Le cercle circonscrit à un triangle passe par ses trois sommets.', n !== 'circonscrit' && 'Le cercle inscrit dans un triangle est tangent à ses trois côtés : son rayon est la distance de son centre à un côté. Une perpendiculaire à un côté donne le point de contact.'].filter(Boolean)));
      T.aideOutils(zone, (n === 'circonscrit' ? ['mediatrice'] : n === 'inscrit' ? ['bissectrice', 'perpendiculaire'] : ['mediatrice', 'bissectrice', 'perpendiculaire']).concat('intersection', 'cercle'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
