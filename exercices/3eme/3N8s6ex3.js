/*
 * 3N8s6ex3.js — « Image par une fonction (lecture) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const A = function () { return MEP.affines3N8s4; };
  const S = function () { return MEP.systemes3N4; };
  const C = function () { return MEP.courbes3N8s4; };
  const exo = {
    id: '3N8s6ex3',
    titre: 'Image par une fonction (lecture)',
    questions: 10,
    essais: 2,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'repere', 'exercices/communs/3N4s1systemes', 'exercices/communs/3N8s4affines', 'exercices/communs/3N8s4courbes'],
    get remarques() { return A().remarques(); },
    get messages() { return A().messages(['e1', 'e2']); },
    preparer: function (alea) { return { types: alea.melange([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]), formes: [0, 1, 2].reduce(function (l) { return l.concat(alea.melange([1, 2, 3])); }, []).concat(alea.entier(1, 2)) }; },
    tirer: function (numero, alea, partie) {
      const G = C(), type = partie.serie.types[numero - 1], forme = partie.serie.formes[numero - 1], q = G.unitesLecture(numero, alea);
      const t = A().jusqua(function () {
        const F = G.tirer(type, alea), l = G.noeuds(F).filter(function (n) { return type === 4 || type === 5 ? n % 2 === 0 : type === 1 || type === 6 || type === 7 ? n > 0 && (type !== 6 || n < 7) : type === 9 ? n !== 0 : true; });
        return l.length ? { F: F, n: alea.un(l) } : null;
      });
      const N = G.x(q, t.n), Y = G.y(q, G.entiere(t.F, t.n)), image = { n: 'y', g: 'n', v: Y, e: 'Image', f: 'faux', max: 5 }, nombre = { n: 'x', g: 'n', v: N, e: 'Nombre', f: 'faux', max: 5 };
      Object.assign(q, { F: t.F, point: [t.n * q.px, G.entiere(t.F, t.n) * q.py], nombres: true, compte: true, champs: forme === 3 ? [image] : [nombre, image] });
      q.bas = [G.definie(q), { 1: 'L’image par $f$ du nombre ' + N + ' se note $f({x})$ et ce nombre est égal à {y}.', 2: 'L’image par $f$ du nombre ' + N + ' est le nombre $f({x}) = {y}$.', 3: 'Le nombre ' + N + ' a pour image par $f$ le nombre $f(' + N + ') = {y}$.' }[forme]];
      q.corr = ['Le point de la courbe qui a pour abscisse ' + N + ' a pour ordonnée ' + Y + '.', 'Donc $f(' + N + ') = ' + Y + '$ : l’image de ' + N + ' par $f$ est ' + Y + '.'];
      return q;
    },
    figure: function (q, zone) { return C().lecture(q, zone, [['point', q.point[0], q.point[1]], ['pointilles', q.point[0], q.point[1], { valeurs: true }]]); },
    aide: function (zone) {
      A().aide(zone, ['Pour lire l’image d’un nombre : on repère ce nombre sur l’axe des abscisses, on rejoint la courbe parallèlement à l’axe des ordonnées, puis on lit l’ordonnée du point obtenu.', 'Exemple : sur ce graphique, l’image de 2 par $g$ est 5. On écrit $g(2) = 5$.']);
      const d = MEP.html('div', { style: 'max-width:340px;margin:0 auto' });
      zone.append(d);
      MEP.dessinerRepere(d, { x: { min: -4, max: 4, nom: 'x' }, y: { min: -2, max: 6, nom: 'y' }, norme: true, objets: [['courbe', function (x) { return x * x / 2 + 3; }, 'C_g'], ['point', 2, 5], ['pointilles', 2, 5, { valeurs: true }]] });
      A().aide(zone, ['Regarde bien la valeur d’une graduation sur chaque axe. Sur la figure, tu peux déplacer le point le long de la courbe pour t’aider à lire.']);
    }
  };
  // Les autres fonctions sont communes aux exercices : voir exercices/communs/3N8s4affines.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.affines3N8s4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
