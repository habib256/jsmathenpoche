/*
 * 5G5s3ex2.js — « Parallèles et sécante »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Dix figures, [inclinaison des parallèles, mesure de l'angle 1], et dix questions, dans l'ordre : angles donnés et angle cherché (voir 5G5angles.js).
  const FIGURES = [[0, 118], [1, 134], [0, 119], [1.4, 60], [0, 74], [1.4, 60], [0, 42], [1.4, 137], [2.6, 58], [1.3, 44]];
  const QUESTIONS = [
    { donnes: [4, 3], cherche: 6 }, { donnes: [5, 6], cherche: 7 }, { donnes: [2], cherche: 3 },
    { donnes: [4], cherche: 8 }, { donnes: [1, 2], cherche: 3 }, { donnes: [5], cherche: 8 },
    { donnes: [5, 6], cherche: 3 }, { donnes: [5, 6], cherche: 2 }, { donnes: [4], cherche: 2 },
    { donnes: [7], cherche: 3 }
  ];

  const exo = {
    id: '5G5s3ex2',
    titre: 'Parallèles et sécante',
    essais: 1,
    modules: ['figures', 'champs', 'exercices/communs/5G5angles'],
    remarques: { vide: 'Il faut saisir une réponse !' },
    messages: { faux: 'Faux !' },
    preparer: function (alea) { return alea.melange(FIGURES.map(function (f, i) { return i; })); }, // chaque figure sert une fois, à une question tirée au sort
    tirer: function (numero, alea, partie) { const l = alea.lettres(8); return { rang: numero - 1, forme: partie.serie[numero - 1], noms: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].reduce(function (o, n, i) { o[n] = l[i]; return o; }, {}) }; },
    // Rangs impairs : même mesure que l'angle 1 ; rangs pairs : le supplément.
    mesure: function (q, k) { const m = FIGURES[q.forme][1]; return k % 2 ? m : 180 - m; },
    nom: function (q, k) { return MEP.angles5.NOMS[k].split('').map(function (n) { return q.noms[n]; }).join(''); },
    solution: function (q) { return String(exo.mesure(q, QUESTIONS[q.rang].cherche)); },
    verifier: function (q, r) { return !r ? 'vide' : Number(r) === Number(exo.solution(q)) ? 'juste' : 'faux'; },
    exemples: function (q) { return [[String(180 - Number(exo.solution(q))), 'faux'], [String(Number(exo.solution(q)) + 1), 'faux']]; },
    explication: function (q) {
      const s = QUESTIONS[q.rang], c = s.cherche, A = MEP.angles5, m = function (k) { return exo.mesure(q, k); };
      const phrase = { correspondants: 'correspondants', 'alternes-internes': 'alternes-internes', opposes: 'opposés par le sommet' };
      const egal = s.donnes.filter(function (k) { return phrase[A.genre(k, c)]; })[0];
      if (egal) return ['Les angles ', MEP.chapeau(exo.nom(q, egal)), ' et ', MEP.chapeau(exo.nom(q, c)), ' sont ' + phrase[A.genre(egal, c)] + (A.genre(egal, c) === 'opposes' ? '' : ' et les droites sont parallèles') + ' : ils ont la même mesure, ' + m(c) + '°.'];
      const d = s.donnes[0];
      if (A.genre(d, c) === 'supplementaires') return ['Les angles ', MEP.chapeau(exo.nom(q, d)), ' et ', MEP.chapeau(exo.nom(q, c)), ' forment un angle plat, ils sont supplémentaires : 180 − ' + m(d) + ' = ' + m(c) + '.'];
      const relais = [1, 2, 3, 4, 5, 6, 7, 8].filter(function (k) { return phrase[A.genre(d, k)] && A.genre(k, c) === 'supplementaires' && k !== d; })[0];
      return ['Les angles ', MEP.chapeau(exo.nom(q, d)), ' et ', MEP.chapeau(exo.nom(q, relais)), ' sont ' + phrase[A.genre(d, relais)] + ' : ils ont la même mesure, ' + m(d) + '°. Les angles ', MEP.chapeau(exo.nom(q, relais)), ' et ', MEP.chapeau(exo.nom(q, c)), ' sont supplémentaires : 180 − ' + m(d) + ' = ' + m(c) + '.'];
    },
    consigne: function (q, champ) {
      const h = MEP.html, n = q.noms;
      return [h('p', {}, 'Les droites (' + n.A + n.B + ') et (' + n.C + n.D + ') sont parallèles.'), h('p', {}, ['Détermine la mesure de l’angle ', h('span', { style: 'white-space:nowrap' }, [MEP.chapeau(exo.nom(q, QUESTIONS[q.rang].cherche)), '.'])]), h('p', {}, [champ('reponse'), '°'])];
    },
    saisie: { type: 'champs', touches: '1234567890'.split(''), max: 3, etiquette: 'Mesure de l’angle, en degrés' },
    figure: function (q, zone) {
      const A = MEP.angles5, s = QUESTIONS[q.rang], ab = FIGURES[q.forme][0], mesure = FIGURES[q.forme][1], ef = ab + mesure, centre = [320, 190];
      const demi = 68 / Math.sin(mesure * Math.PI / 180), G = A.polaire(centre, -demi, ef), H = A.polaire(centre, demi, ef), f = A.secante({ G: G, H: H, ab: ab, cd: ab });
      const dessiner = function (tout) {
        MEP.vider(zone);
        const svg = A.feuille(zone, 640, 380, 'Droites parallèles (' + q.noms.A + q.noms.B + ') et (' + q.noms.C + q.noms.D + '), coupées par (' + q.noms.E + q.noms.F + ')');
        s.donnes.forEach(function (k) { f.marquer(svg, k, { texte: exo.mesure(q, k) + '°' }); });
        f.marquer(svg, s.cherche, { texte: tout ? exo.mesure(q, s.cherche) + '°' : '?', couleur: A.TEINTES[1] });
        const bord = function (P, sens) { return sens * (P[0] - 320) * -1 + 285; };
        const parallele = function (P, u, v) {
          const g = bord(P, -1), d = bord(P, 1);
          A.droite(svg, P, ab, g, d);
          [[-g + 22, u], [d - 22, v]].forEach(function (e) { const p = A.polaire(P, e[0], ab); MEP.croix(p[0], p[1], svg); MEP.lettre(p[0], p[1] - 20, q.noms[e[1]], svg); });
        };
        parallele(G, 'A', 'B'); parallele(H, 'C', 'D');
        const long = 92;
        A.droite(svg, centre, ef, demi + long, demi + long);
        [[-1, 'E'], [1, 'F']].forEach(function (e) { const p = A.polaire(centre, e[0] * (demi + long - 16), ef); MEP.croix(p[0], p[1], svg); const n = A.polaire(p, 21, ef + 90); MEP.lettre(n[0], n[1], q.noms[e[1]], svg); });
        // Les noms des points d'intersection, dans un angle libre.
        [[G, 'G', [1, 2, 3, 4]], [H, 'H', [5, 6, 7, 8]]].forEach(function (x) {
          const libres = x[2].filter(function (k) { return s.donnes.indexOf(k) < 0 && k !== s.cherche; }).sort(function (i, j) { return f.mesure(j) - f.mesure(i); });
          const c = f.cotes(libres[0]), e = ((c[1] - c[0] + 540) % 360 + 360) % 360 - 180, p = A.polaire(x[0], Math.max(26, 16 / Math.sin(Math.abs(e) / 2 * Math.PI / 180)), c[0] + e / 2);
          MEP.lettre(p[0], p[1], q.noms[x[1]], svg);
        });
      };
      dessiner(false);
      return { corriger: function () { dessiner(true); } };
    },
    aide: function (zone) {
      const A = MEP.angles5, l = function (i, j, t) { return A.ligneAide(A.vignette(i, j, t, { ef: 58 }), t); };
      zone.append(MEP.html('p', {}, 'Quand deux droites parallèles sont coupées par une sécante :'), l(3, 5, 'deux angles alternes-internes ont la même mesure ;'), l(4, 8, 'deux angles correspondants ont la même mesure.'),
        l(5, 7, 'Dans tous les cas, deux angles opposés par le sommet ont la même mesure.'), l(1, 2, 'Deux angles adjacents qui forment un angle plat sont supplémentaires : leur somme est 180°.'), MEP.html('p', {}, 'Si aucun ne convient directement, passe par un autre angle de la figure.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
