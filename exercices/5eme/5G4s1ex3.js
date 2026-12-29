/*
 * 5G4s1ex3.js — « Hauteur, base d’un triangle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Hauteur issue d'un sommet : sa droite, puis le côté auquel elle est relative.
  const DROITES = { A: 'd1', C: 'd2', B: 'd3' }, OPPOSE = { A: 'BC', B: 'AC', C: 'AB' }, SOMMET = { d1: 'A', d2: 'C', d3: 'B' };

  const exo = {
    id: '5G4s1ex3',
    titre: 'Hauteur, base d’un triangle',
    essais: 2,
    modules: ['champs', 'nombres', 'surface', 'figures', 'zones', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G7volumes', 'exercices/communs/6G8aires', 'exercices/communs/5G4aires', 'exercices/communs/5G4hauteurs'],
    remarques: { vide: 'Il faut toucher un élément de la figure !' },
    messages: { cote: 'Tu as touché un côté alors que l’on demande une hauteur !', droite: 'Tu as touché une hauteur alors que l’on demande un côté !' },
    // 1 à 3 : hauteur issue d'un sommet ; 4 à 6 : base relative à une hauteur ; 7 à 9 : hauteur relative à un côté ; 10 : l'une des trois.
    preparer: function (alea) {
      const s = ['A', 'B', 'C'], genres = ['issue', 'base', 'relative'].reduce(function (l, g) { return l.concat(alea.melange(s.slice()).map(function (x) { return { genre: g, sommet: x }; })); }, []);
      return genres.concat([{ genre: alea.un(['issue', 'relative', 'base', 'base']), sommet: alea.un(s) }]);
    },
    tirer: function (numero, alea, partie) {
      const H = MEP.hauteurs5, e = alea.entier, q = Object.assign({ lettres: alea.lettres(3) }, partie.serie[(numero - 1) % 10]), r = Math.PI / 180;
      let bon = false;
      while (!bon) {
        const a = numero < 3 ? e(50, 69) : e(10, 69), b = numero < 3 ? e(50, 69) : e(10, 69), c = e(230, 620), h = c / (1 / Math.tan(a * r) + 1 / Math.tan(b * r));
        if (Math.abs(90 - a - b) < 10 || h < 95 || h > 200) continue; // angle droit exclu : la hauteur serait un côté
        const x = (720 - c) / 2, y = h > 170 ? 340 : 325;
        q.A = [x, y]; q.B = [x + c, y]; q.C = [Math.round(x + h / Math.tan(a * r)), Math.round(y - h)];
        const t = exo.droites(q), bas = t.map(function (d) { return H.enBas(d.s, d.p); });
        bon = t.every(function (d) { return H.dans(d.p); }) && bas[0] > 28 && bas[2] < 692 && bas[1] - bas[0] > 50 && bas[2] - bas[1] > 50;
      }
      return q;
    },
    droites: function (q) {
      return ['A', 'C', 'B'].map(function (s) { const o = OPPOSE[s], base = [q[o[0]], q[o[1]]]; return { id: DROITES[s], nom: DROITES[s], dire: 'droite (' + DROITES[s] + ')', s: q[s], p: MEP.hauteurs5.pied(q[s], base[0], base[1]), base: base }; });
    },
    dessin: function (q) { return { points: { A: q.A, B: q.B, C: q.C }, noms: { A: q.lettres[0], B: q.lettres[1], C: q.lettres[2] }, cotes: ['AB', 'BC', 'AC'], droites: exo.droites(q) }; },
    bonne: function (q) { return q.genre === 'base' ? OPPOSE[q.sommet] : DROITES[q.sommet]; },
    nom: function (q, c) { return MEP.hauteurs5.segment(exo.dessin(q), c); },
    consigne: function (q) {
      const o = exo.dessin(q), cote = MEP.hauteurs5.segment(o, OPPOSE[q.sommet]);
      return [MEP.html('p', {}, q.genre === 'issue' ? 'Touche la hauteur issue du sommet ' + o.noms[q.sommet] + '.' : q.genre === 'relative' ? 'Touche la hauteur relative au côté ' + cote + '.' : 'Touche la base relative à la hauteur (' + DROITES[q.sommet] + ').'),
        MEP.html('p', { 'class': 'mode' }, 'Les droites (d1), (d2) et (d3) sont les hauteurs du triangle ' + q.lettres.join('') + '.')];
    },
    saisie: function (q) { return MEP.hauteurs5.saisie(exo.dessin(q)); },
    figure: function (q, zone, champ) { zone.append(champ('zones')); },
    verifier: function (q, r) { return MEP.hauteurs5.verifier(r, [exo.bonne(q)]); },
    solution: function (q) { return { zones: exo.bonne(q) }; },
    exemples: function (q) {
      return q.genre === 'base' ? [[{ zones: 'd1' }, 'droite'], [{ zones: q.sommet === 'A' ? 'AB' : 'BC' }, 'faux']] : [[{ zones: 'BC' }, 'cote'], [{ zones: q.sommet === 'A' ? 'd2' : 'd1' }, 'faux']];
    },
    explication: function (q) {
      const o = exo.dessin(q), s = o.noms[q.sommet], cote = MEP.hauteurs5.segment(o, OPPOSE[q.sommet]), d = o.droites.filter(function (x) { return x.id === DROITES[q.sommet]; })[0], dehors = Math.hypot(d.p[0] - d.base[0][0], d.p[1] - d.base[0][1]) + Math.hypot(d.p[0] - d.base[1][0], d.p[1] - d.base[1][1]) > Math.hypot(d.base[0][0] - d.base[1][0], d.base[0][1] - d.base[1][1]) + 1;
      return 'La droite (' + d.id + ') passe par le sommet ' + s + ' et elle est perpendiculaire au côté opposé ' + cote + (dehors ? ', prolongé en pointillés' : '') + '. ' +
        (q.genre === 'base' ? 'La base relative à la hauteur (' + d.id + ') est donc ' + cote + '.' : 'C’est la hauteur issue de ' + s + ', relative au côté ' + cote + '.');
    },
    aide: function (zone) { MEP.aires5.aideHauteurs(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
