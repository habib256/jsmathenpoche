/*
 * 5N5s1ex5.js — « Lecture graphique »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.problemes6N5.T(n); };
  const graduations = function (n, pas) { const l = []; for (let i = 0; i <= n; i++) l.push(T(i * pas)); return l; };

  const PROBLEMES = [
    {
      texte: function (q) {
        const s = MEP.situations[q.famille], v = q.versY ? q.x : q.y;
        return [s.intro(q.objet), s[q.versY ? 'versY' : 'versX'](T(v)), 'Réponse : {reponse} ' + (q.versY ? s.uy : s.ux)];
      },
      reponses: function (q) { return { reponse: [q.versY ? q.y : q.x, 'Ta réponse', q.versY && MEP.situations[q.famille].uy === '€' ? 'prix' : ''] }; },
      dire: function (q) {
        const s = MEP.situations[q.famille], a = T(q.versY ? q.x : q.y), b = T(q.versY ? q.y : q.x);
        return 'On repère ' + a + ' sur l’axe ' + (q.versY ? 'horizontal' : 'vertical') + '. On rejoint la droite, puis l’axe ' + (q.versY ? 'vertical' : 'horizontal') + ' : on lit ' + b + '. La réponse est ' + b + ' ' + (q.versY ? s.uy : s.ux) + '.';
      },
      figure: function (q, zone) {
        const s = MEP.situations[q.famille], k = Math.min(10 / q.i, 8 / q.j);
        const dessin = MEP.dessinerQuadrillage(zone, { colonnes: 10, lignes: 8, titre: 'Graphique : ' + s.y + ' en fonction de ' + s.x, repere: { x: graduations(10, q.pasX), y: graduations(8, q.pasY), titreX: s.x, titreY: s.y }, fond: MEP.formes([['segment', [0, 0], [q.i * k, q.j * k]]]) });
        return {
          corriger: function () {
            const p = [[q.i, 0], [q.i, q.j], [0, q.j]].map(function (c) { return dessin.place(c[0], c[1]); });
            if (!q.versY) p.reverse();
            const f = p[2], e = q.versY ? 'l9 -6m-9 6l9 6' : 'l-6 -9m6 9l6 -9'; // pointe de la flèche, sur l'axe où l'on lit
            MEP.svg('path', { d: 'M' + p.map(function (c) { return c.join(' '); }).join('L'), style: 'fill:none;stroke:#1d6b32;stroke-width:4;stroke-dasharray:9 6' }, dessin.svg);
            MEP.svg('path', { d: 'M' + f.join(' ') + e, style: 'fill:none;stroke:#1d6b32;stroke-width:4' }, dessin.svg);
          }
        };
      }
    }
  ];

  const exo = {
    id: '5N5s1ex5',
    titre: 'Lecture graphique',
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'quadrillage', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N5situations'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    liste: PROBLEMES,
    preparer: function (alea) { // une situation pour deux questions ; deux points différents : le premier pour lire une ordonnée, le second une abscisse
      return alea.melange([0, 1, 2, 3, 4]).map(function (f) {
        const c = MEP.situations[f].cas, i = alea.entier(0, c.length - 1);
        return { famille: f, cas: i, lus: alea.parmi(2, c[i][2]) };
      });
    },
    tirer: function (numero, alea, partie) { 
      const s = partie.serie[Math.floor((numero - 1) / 2)], c = MEP.situations[s.famille].cas[s.cas], versY = numero % 2 === 1, lu = s.lus[versY ? 0 : 1];
      return { rang: 0, famille: s.famille, versY: versY, i: lu[0], j: lu[1], pasX: c[0], pasY: c[1], x: lu[0] * c[0], y: lu[1] * c[1], objet: c[3] };
     },
    verifier: function (q, r) { return MEP.grandeurs.verifier(exo, q, r); },
    fautes: function (q, r) { return MEP.grandeurs.fautes(exo, q, r); },
    solution: function (q) { return MEP.problemes6N5.solution(exo, q); },
    explication: function (q) { return MEP.problemes6N5.explication(exo, q); },
    consigne: function (q, champ) { return MEP.problemes6N5.consigne(exo, q, champ); },
    exemples: function (q) { return MEP.grandeurs.exemples(exo, q); },
    saisie: function (q) { return MEP.problemes6N5.saisie(exo, q); },
    figure: function (q, zone, champ) { return MEP.problemes6N5.figure(exo, q, zone, champ); },
    regles: function (zone) { MEP.fractions.regles(zone); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('Exemple : ce graphique donne le prix de communications en fonction de leur durée.'));
      const d = MEP.dessinerQuadrillage(zone, { colonnes: 8, lignes: 4, pasY: 34, titre: 'Exemple de lecture : 200 min correspondent à 20 €', repere: { x: graduations(8, 50), y: graduations(4, 10), titreX: 'Durée (min)', titreY: 'Prix (€)' }, fond: MEP.formes([['segment', [0, 0], [8, 4]]]) });
      d.svg.setAttribute('class', 'schema');
      zone.append(p('Pour trouver le prix de 200 min :'), liste(['On repère 200 sur l’axe horizontal.', 'On monte jusqu’à la droite.', 'On va jusqu’à l’axe vertical : on lit 20. Le prix est 20 €.']),
        p('Pour trouver la durée qui correspond à 10 €, on part de 10 sur l’axe vertical, on rejoint la droite, puis on descend : on lit 100 min.'), p('Avant de lire, cherche ce que vaut une graduation sur chaque axe.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);