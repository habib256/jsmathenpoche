/*
 * 6G1s1ex5.js — « Alignés ou pas ? »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const CENTRE = [360, 190];

  const exo = {
    id: '6G1s1ex5',
    titre: 'Alignés ou pas ?',
    questions: 5,
    modules: ['instruments', 'exercices/communs/6G1'],
    styles: ['instruments'],
    remarques: { vide: 'Pose la règle, puis choisis ta réponse !', regle: 'Ta règle est mal placée !' },
    messages: { ecart: 'Non ! Un des points n’est pas contre la règle.', contre: 'Non ! Les trois points sont contre la règle.' },
    // points : dans l'ordre le long de la ligne ; noms : A, B, C au hasard
    tirer: function (numero, alea) {
      const t = MEP.g1.ecartes(alea, 3, -150, 150, 70).sort(function (a, b) { return a - b; });
      const cap = numero < 3 ? 0 : alea.entier(0, numero < 5 ? 89 : 179), alignes = alea.entier(0, 1) === 1, cote = alea.signe();
      return { cap: cap, alignes: alignes, noms: alea.melange(['A', 'B', 'C']), points: t.map(function (v, i) {
        const p = MEP.polaire(CENTRE[0], CENTRE[1], v, cap); // le point du milieu s'écarte de 2 mm
        return i === 1 && !alignes ? MEP.polaire(p[0], p[1], 6, cap + cote * 90) : p;
      }) };
    },
    // Le bord gradué suit les deux points extrêmes.
    bienPlacee: function (q, regle) {
      if (!regle || !regle.visible) return false;
      const geo = MEP.geo, o = [regle.x, regle.y], b = geo.polaire(o, 100, regle.rotation);
      return Math.abs(geo.ecartAngle(regle.rotation, geo.cap(q.points[0], q.points[2]), 180)) <= 3
        && [0, 2].every(function (i) { const t = MEP.g1.rang(q.points[i], o, b) * 100; return MEP.g1.versDroite(q.points[i], o, b) <= 10 && t > -20 && t < 470; });
    },
    verifier: function (q, r) {
      if (!r || !r.texte) return 'vide';
      if (!exo.bienPlacee(q, r.plan.instruments.regle)) return 'regle';
      return (r.texte === 'oui') === q.alignes ? 'juste' : q.alignes ? 'contre' : 'ecart';
    },
    solution: function (q) { return q.alignes ? 'oui' : 'non'; },
    etapes: function (q) {
      const o = MEP.geo.polaire(q.points[0], -45, q.cap);
      return [{ texte: 'Le bord de la règle passe par les points ' + q.noms[0] + ' et ' + q.noms[2] + '. ' + (q.alignes ? 'Il passe aussi par ' : 'Il ne passe pas par ') + q.noms[1] + '.', instruments: { regle: { x: o[0], y: o[1], rotation: q.cap } } }];
    },
    explication: function (q) { return q.alignes ? 'Le bord de la règle passe par les trois points : ils semblent alignés.' : 'Le bord de la règle passe par ' + q.noms[0] + ' et ' + q.noms[2] + ', mais pas par ' + q.noms[1] + ' : les points ne sont pas alignés.'; },
    consigne: function () { return 'À l’aide de la règle, vérifie si les points A, B et C semblent alignés, puis choisis ta réponse.'; },
    saisie: { type: 'choix', colonnes: 2, choix: [['oui', 'Alignés'], ['non', 'Non alignés']] },
    figure: function (q, zone) {
      const plan = MEP.creerPlan(zone, { outils: ['regle'], actif: 'regle', instruments: { regle: { x: 130, y: 330, rotation: 0 } }, aimants: { angle: 1 },
        objets: q.points.map(function (p, i) { const l = MEP.polaire(0, 0, 24, q.cap - 90); return { type: 'point', p: p, nom: q.noms[i], lettre: l }; }) });
      return { lire: function (texte) { return { texte: texte, plan: plan.lire() }; }, corriger: function () { plan.animer(exo.etapes(q)); }, bloquer: plan.bloquer };
    },
    aide: function (zone) {
      const g1 = MEP.g1, h = MEP.html, svg = g1.feuille(zone, 520, 120, 'Règle posée contre les points E et G ; le point F est un peu au-dessus du bord', 'schema');
      MEP.dessinerInstrument('regle', MEP.svg('g', { transform: 'translate(35 62)' }, svg));
      [['E', 90, 62], ['F', 230, 52], ['G', 400, 62]].forEach(function (p) { MEP.croix(p[1], p[2], svg); MEP.lettre(p[1], p[2] - 26, p[0], svg); });
      zone.append(h('p', {}, 'Des points sont alignés s’ils sont sur une même droite.'),
        h('p', {}, 'Pose le bord gradué de la règle contre les deux points les plus éloignés, puis regarde le troisième. Ici, le bord passe par E et G mais pas par F : E, F et G ne sont pas alignés.'),
        h('p', {}, 'Le bouton « Loupe » aide à bien voir.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
