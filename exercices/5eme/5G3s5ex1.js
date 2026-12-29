/*
 * 5G3s5ex1.js — « Parallélogrammes particuliers (compléter) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const definir = function () {
    const G = MEP.g3, K = MEP.particuliers;
    return G.construire({
      id: '5G3s5ex1',
      titre: 'Parallélogrammes particuliers (compléter)',
      modules: K.modules,
      remarques: { vide: function (q) { return 'Il faut placer le point ' + q.X + ' !'; }, absent: function (q) { return G.direManque([q.X]) + ' Marque-le avec le crayon, en mode « Point ».'; } },
      messages: { presque: function (q) { return 'Presque ! Le point ' + q.X + ' n’est pas tout à fait au bon endroit : sois plus précis.'; }, faux: 'Faux !' },
      // Questions 1 et 2 : deux figures différentes, à la règle-équerre ; 3 à 5 : les trois figures, au compas. Le sommet cherché change de place dans le nom.
      preparer: function (alea) {
        const t = alea.parmi(2, K.TYPES).concat(alea.melange(K.TYPES)), r = alea.parmi(2, [0, 1, 2, 3]).concat(alea.parmi(3, [0, 1, 2, 3]));
        return t.map(function (type, i) { return { type: type, rang: r[i] }; });
      },
      tirer: function (numero, alea, partie) {
        const s = partie.serie[numero - 1], nom = K.lettres(alea, 4).join('');
        for (;;) {
          const d = alea.parmi(2, [60, 80, 100]), S = K.sommets(s.type, d[0], s.type === 'carre' ? d[0] : d[1], [20 * alea.entier(10, 27), 20 * alea.entier(8, 13)], -alea.entier(40, 79));
          if (G.dedans(S, 45)) return { type: s.type, nom: nom, X: nom[s.rang], P: K.nommer(nom, K.melanger(alea, S)), outil: numero < 3 ? 'requerre' : 'compas' };
        }
      },
      consigne: function (q) { return 'Place le point ' + q.X + ' pour que le quadrilatère ' + q.nom + ' soit un ' + K.NOMS[q.type] + '. Utilise ' + (q.outil === 'compas' ? 'seulement le compas et le crayon.' : 'la règle-équerre et le crayon.'); },
      plan: function (q) {
        const l = q.nom.split('').filter(function (n) { return n !== q.X; });
        return { outils: ['crayon', 'gomme', q.outil], modes: q.outil === 'compas' ? ['point'] : ['point', 'segment', 'droite'], noms: [q.X], objets: G.donnes(q.P, l, K.centre(q.P, q.nom)) };
      },
      verifier: function (q, r) {
        if (!r.gestes) return 'vide';
        const p = G.place(r, q.X);
        if (!p) return 'absent';
        const d = G.distance(p, q.P[q.X]);
        return d <= MEP.geo.TOL.position ? 'juste' : d <= 15 ? 'presque' : 'faux';
      },
      etapes: function (q) {
        const P = q.P, v = K.autour(q.nom, q.X), X = P[q.X], O = v.oppose, geo = MEP.geo;
        const fin = function (t) { return { texte: t + ' se coupent en ' + q.X + '. ' + q.nom + ' est un ' + K.NOMS[q.type] + '.', objets: [G.point(X, q.X)].concat(G.contour(P, q.nom)) }; };
        if (q.outil === 'compas') {
          const prendre = function (a) { return { texte: 'On prend la longueur ' + O + a + ' avec le compas.', instruments: { compas: G.compas(P[O], P[a]) } }; };
          const reporter = function (a, t) { return { texte: 'Pointe en ' + a + ', on trace un arc : ' + t + '.', instruments: { compas: G.compas(P[a], X) }, objets: [G.arc(P[a], X)] }; };
          const egaux = q.type !== 'rectangle';
          return [prendre(v.avant), reporter(v.apres, v.apres + q.X + ' = ' + O + v.avant)].concat(egaux ? [] : [prendre(v.apres)], [reporter(v.avant, v.avant + q.X + ' = ' + O + (egaux ? v.avant : v.apres)), fin('Les deux arcs')]);
        }
        const parallele = function (n, a) { // par n, parallèle à (Oa)
          const r = MEP.g2.poseRequerre({ P: P[n], a: P[O], b: P[a] }), c = geo.cap(P[O], P[a]);
          return [{ texte: 'Un côté de l’équerre se pose sur (' + O + a + ').', instruments: { requerre: Object.assign({ glisse: r.droite }, r.pose) } },
            { texte: 'L’équerre glisse jusqu’à ' + n + ' : on trace la parallèle à (' + O + a + ') passant par ' + n + '.', instruments: { requerre: Object.assign({ glisse: r.point }, r.pose) }, objets: [G.droite(geo.polaire(P[n], 60, c + 180), geo.polaire(P[n], 60, c), 'requerre')] }];
        };
        return parallele(v.avant, v.apres).concat(parallele(v.apres, v.avant), [fin('Les deux parallèles')]);
      },
      explication: function (q) { return K.PROPRIETE[q.type]; },
      aide: function (zone) {
        const P = { E: [60, 60], F: [60, 150], G: [210, 150], H: [210, 60] }, L = { E: [40, 100], F: [130, 45], G: [220, 100], H: [130, 155] };
        K.p(zone, 'Avec la règle-équerre', true);
        let svg = K.dessin(zone, [20, 25, 300, 160], 'Rectangle EFGH : la perpendiculaire à (EF) passant par E et la perpendiculaire à (FG) passant par G se coupent en H');
        [[[40, 60], [250, 60]], [[210, 40], [210, 175]]].forEach(function (s) { MEP.trait(s[0], s[1], svg).setAttribute('stroke-dasharray', '6 5'); });
        G.dessiner(svg, { points: P, segments: ['EF', 'FG'], droits: ['EFG', 'FEH', 'FGH'], centre: [135, 105], lettres: { E: [-18, -14], G: [16, 18], H: [18, -16] } });
        K.p(zone, 'Rectangle EFGH, avec H à trouver : trace la perpendiculaire à (EF) passant par E, puis la perpendiculaire à (FG) passant par G. Elles se coupent en H.');
        K.p(zone, 'Pour un losange, les côtés opposés sont parallèles : trace deux parallèles. Un carré est à la fois un rectangle et un losange : les deux méthodes marchent.');
        K.p(zone, 'Avec le compas', true);
        svg = K.dessin(zone, [10, 8, 300, 190], 'Losange EFGH : deux arcs de même rayon se coupent en H');
        K.arc(svg, L.E, L.H, 12); K.arc(svg, L.G, L.H, 12);
        G.dessiner(svg, { points: L, segments: ['EF', 'FG'], marques: { EF: 2, FG: 2 }, centre: [130, 100], lettres: { H: [0, 28] } });
        K.p(zone, 'Losange EFGH, avec H à trouver : les quatre côtés ont la même longueur. Garde l’écartement EF et trace un arc de centre E, puis un arc de centre G. Ils se coupent en H.');
        K.p(zone, 'Pour un rectangle, les côtés opposés ont la même longueur : EH = FG et GH = EF. Il faut deux écartements différents.');
        K.p(zone, 'Attention à l’ordre des lettres dans le nom : deux lettres qui se suivent sont les bouts d’un côté.');
      }
    });
  };

  // Ces fichiers sont chargés avant l'exercice, qui s'appuie sur eux.
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G3figures', '6G3construire', '5G3particuliers'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/5G3particuliers.js
