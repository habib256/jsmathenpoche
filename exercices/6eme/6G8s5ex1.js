/*
 * 6G8s5ex1.js — « Aires et périmètres »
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
    id: '6G8s5ex1',
    titre: 'Aires et périmètres',
    essais: 2,
    modules: ['champs', 'nombres', 'quadrillage', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires'],
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Ta réponse est incomplète !', malAire: 'Ton aire est mal écrite !', malPerimetre: 'Ton périmètre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { une: 'Une erreur !', deux: 'Deux erreurs !', confusion: 'Il semble que tu confondes aire et périmètre !' },
    // De n à 3n − 1 carreaux ; à partir de la question 6, une unité vaut deux côtés de carreau.
    tirer: function (numero, alea) {
      const petit = numero > 5;
      return { petit: petit, cases: MEP.aires.polyomino(alea, numero + alea.entier(0, 2 * numero - 1), petit ? 20 : 14, petit ? 10 : 8) };
    },
    valeurs: function (q) {
      const p = MEP.nb(MEP.aires.perimetre(q.cases)), a = MEP.nb(q.cases.length);
      return q.petit ? { perimetre: p.divise(2), aire: a.divise(4) } : { perimetre: p, aire: a };
    },
    fautes: function (q, r) { const v = exo.valeurs(q); return ['perimetre', 'aire'].filter(function (n) { return !MEP.decimaux.lire(r[n]).valeur || !MEP.nb(r[n]).egale(v[n]); }); },
    verifier: function (q, r) {
      if (!r.perimetre || !r.aire) return r.perimetre || r.aire ? 'incomplet' : 'vide';
      const p = MEP.decimaux.lire(r.perimetre), a = MEP.decimaux.lire(r.aire), v = exo.valeurs(q);
      if (p.code === 'ecriture') return 'malPerimetre';
      if (a.code === 'ecriture') return 'malAire';
      if (p.code || a.code) return 'zeros';
      const n = exo.fautes(q, r).length;
      return !n ? 'juste' : p.valeur.egale(v.aire) || a.valeur.egale(v.perimetre) ? !v.aire.egale(v.perimetre) ? 'confusion' : n > 1 ? 'deux' : 'une' : n > 1 ? 'deux' : 'une';
    },
    solution: function (q) { const v = exo.valeurs(q); return { perimetre: MEP.saisi(v.perimetre), aire: MEP.saisi(v.aire) }; },
    exemples: function (q) {
      const s = exo.solution(q), avec = function (p, a) { return { perimetre: p, aire: a }; };
      const l = [[avec('', ''), 'vide'], [avec('', s.aire), 'incomplet'], [avec('1,', s.aire), 'malPerimetre'], [avec(s.perimetre, ',5'), 'malAire'], [avec('0' + s.perimetre.slice(-1), s.aire), 'zeros'], [avec('900', s.aire), 'une'], [avec('900', '901'), 'deux']];
      return s.aire === s.perimetre ? l : l.concat([[avec(s.aire, s.perimetre), 'confusion']]);
    },
    explication: function (q) {
      const A = MEP.aires, v = exo.valeurs(q), c = A.cotes(q.cases), t = c[0] + c[1], n = q.cases.length;
      if (!q.petit) return 'Périmètre : ' + c[0] + ' côtés horizontaux et ' + c[1] + ' côtés verticaux, donc ' + t + ' u.l. Aire, rangée par rangée : ' + A.parRangees(q.cases) + ' carreau' + (n > 1 ? 'x' : '') + ', donc ' + n + ' u.a.';
      return 'Le tour compte ' + t + ' côtés de carreau ; il en faut 2 pour 1 u.l. : ' + t + ' ÷ 2 = ' + v.perimetre.texte() + '. Périmètre : ' + v.perimetre.texte() + ' u.l. La figure compte ' + n + ' carreaux ; il en faut 4 pour 1 u.a. : ' + n + ' ÷ 4 = ' + v.aire.texte() + '. Aire : ' + v.aire.texte() + ' u.a.';
    },
    consigne: function (q, champ) {
      const p = MEP.aires.p;
      return [p('Détermine le périmètre et l’aire de la figure coloriée, avec les unités indiquées à gauche.'), p(['Périmètre : ', champ('perimetre'), ' u.l.']), p(['Aire : ', champ('aire'), ' u.a.'])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), champs: { perimetre: { max: 6, etiquette: 'Périmètre en unités de longueur' }, aire: { max: 6, etiquette: 'Aire en unités d’aire' } } },
    figure: function (q, zone) {
      const A = MEP.aires, k = q.petit ? 2 : 1;
      const d = A.quadriller(zone, { colonnes: q.petit ? 30 : 18, lignes: q.petit ? 14 : 9, pasX: q.petit ? 26 : 42, pasY: q.petit ? 26 : 42, gauche: q.petit ? 6 : 3, cases: q.cases, titre: 'Figure sur quadrillage, unité de longueur et unité d’aire',
        unites: function (g, place) { A.uniteLongueur(g, place, k, 2 * k, k); A.uniteAire(g, place, k, 5 * k, k, k); } });
      return { corriger: function () { A.compterContour(d, q.cases, k); } };
    },
    aide: function (zone) {
      const A = MEP.aires, d = MEP.html('div', { style: 'max-width:440px' }), cases = [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1]];
      zone.append(A.p('Le périmètre est la longueur du tour : on compte des unités de longueur (u.l.). L’aire est la mesure de la surface : on compte des unités d’aire (u.a.).'), d);
      A.numeroter(A.quadriller(d, { colonnes: 7, lignes: 4, gauche: 0, cases: cases, titre: 'Figure de 5 carreaux numérotés' }), cases);
      zone.append(A.liste(['Ici, 1 u.l. est un côté de carreau : le tour fait 10 côtés, donc 10 u.l.', 'Ici, 1 u.a. est un carreau : la surface fait 5 carreaux, donc 5 u.a.',
        'Regarde bien les unités de chaque question. Si 1 u.l. fait 2 côtés de carreau, on divise le nombre de côtés par 2. L’unité d’aire est alors un carré de 4 carreaux : on divise le nombre de carreaux par 4.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
