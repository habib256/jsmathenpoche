/*
 * 5N5s1ex6.js — « Représenter la proportionnalité »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.nb(n).texte(); };
  const p = function (t) { return MEP.html('p', {}, t); };
  const graduations = function (n, pas) { const l = []; for (let i = 0; i <= n; i++) l.push(T(i * pas)); return l; };
  // Pointillés depuis les deux axes jusqu'au point (i, j), et ce point.
  const pointilles = function (i, j) {
    return function (parent, place) {
      MEP.svg('path', { d: 'M' + place(i, 0).join(' ') + 'V' + place(i, j)[1] + 'H' + place(0, j)[0], style: 'fill:none;stroke:#1d6b32;stroke-width:4;stroke-dasharray:9 6' }, parent);
      MEP.formes([['point', [i, j]]])(parent, place);
    };
  };

  const exo = {
    id: '5N5s1ex6',
    titre: 'Représenter la proportionnalité',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'quadrillage', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5situations'],
    remarques: { vide: 'Il faut tracer une droite !' },
    messages: { faux: 'Faux !', origine: 'Faux ! Regarde bien où passe ta droite : que vaut une grandeur quand l’autre vaut 0 ?', precis: 'Faux, mais tu es proche ! Il faut être plus précis.' },
    preparer: function (alea) { return alea.melange([0, 1, 2, 3, 4]); }, // une famille de situations par question
    // i, j : rangs des graduations du point donné par le tableau
    tirer: function (numero, alea, partie) {
      const f = partie.serie[numero - 1], c = alea.un(MEP.situations[f].cas), lu = alea.un(c[2]);
      return { famille: f, i: lu[0], j: lu[1], pasX: c[0], pasY: c[1], objet: c[3], montre: numero < 3 };
    },
    solution: function (q) { return { droite: MEP.ecrireDroite([0, 0], [q.i, q.j]) }; },
    verifier: function (q, r) {
      if (!r.droite) return 'vide';
      if (r.droite === exo.solution(q).droite) return 'juste';
      const d = r.droite.split(':').map(Number); // ax + by = c
      if (d[2]) return 'origine';
      return 10 * Math.abs(d[0] * q.i + d[1] * q.j) <= Math.abs(d[1] * q.j) ? 'precis' : 'faux'; // pente juste à un dixième près
    },
    fautes: function () { return ['droite']; },
    explication: function (q) {
      return MEP.problemes6N5.blocs(['Le tableau donne un point : on part de ' + T(q.i * q.pasX) + ' sur l’axe horizontal et on monte jusqu’à ' + T(q.j * q.pasY) + ', lu sur l’axe vertical.', 'Les deux grandeurs sont proportionnelles : quand l’une vaut 0, l’autre vaut 0 aussi. La droite passe donc par l’origine du repère et par ce point.']);
    },
    consigne: function (q) {
      const s = MEP.situations[q.famille];
      return [p('Ce tableau correspond à une situation de proportionnalité :'), MEP.tableauDonnees([[s.x, T(q.i * q.pasX)], [s.y, T(q.j * q.pasY)]], { entetes: 'colonne' }), p('Trace dans le repère la représentation graphique de cette situation.')];
    },
    saisie: function (q) {
      const s = MEP.situations[q.famille];
      return { type: 'quadrillage', colonnes: 10, lignes: 8, champs: { droite: { genre: 'droite' } }, repere: { x: graduations(10, q.pasX), y: graduations(8, q.pasY), titreX: s.x, titreY: s.y }, fond: q.montre ? pointilles(q.i, q.j) : null };
    },
    figure: function (q, zone, champ) { zone.append(champ('quadrillage')); },
    aide: function (zone) {
      zone.append(p('Exemple : 3 stylos coûtent 6 €. Le prix est proportionnel au nombre de stylos.'));
      const dessin = MEP.dessinerQuadrillage(zone, { colonnes: 5, lignes: 4, pasY: 34, titre: 'Exemple : droite passant par l’origine et par le point (3 ; 6)', repere: { x: graduations(5, 1), y: graduations(4, 2), titreX: 'Nombre de stylos', titreY: 'Prix (€)' },
        fond: function (parent, place) { MEP.formes([['segment', [0, 0], [4, 4]]])(parent, place); pointilles(3, 3)(parent, place); } });
      dessin.svg.setAttribute('class', 'schema');
      zone.append(MEP.problemes6N5.liste(['On place le point donné par le tableau : on part de 3 sur l’axe horizontal et on monte jusqu’à 6, lu sur l’axe vertical.', '0 stylo coûte 0 € : la droite passe par l’origine du repère.', 'On trace la droite qui passe par ces deux points.']), p('Cherche d’abord ce que représente un carreau sur chaque axe.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
