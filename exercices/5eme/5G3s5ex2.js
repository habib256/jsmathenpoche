/*
 * 5G3s5ex2.js — « Parallélogrammes particuliers (tracer) »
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
    const TOLERANCE = 10; // celle de l'original : 3 mm environ
    const cm = function (d) { return G.cm(Math.round(d / 3), 1); };
    // Les deux points cherchés, d'un côté (cote 1) ou de l'autre (cote -1) du côté donné [ab].
    const solution = function (q, cote) {
      const A = q.P[q.a], B = q.P[q.b], c = MEP.direction(A, B), P = Object.assign({}, q.P);
      if (q.type === 'losange') {
        const X = P[q.x] = G.vers(B, q.long, c + 180 - cote * q.angle);
        P[q.y] = G.arrondi([A[0] + X[0] - B[0], A[1] + X[1] - B[1]]);
      } else { P[q.x] = G.vers(B, q.large, c + 90 * cote); P[q.y] = G.vers(A, q.large, c + 90 * cote); }
      return P;
    };
    const LETTRES = [[0, 1, 2, 3], [3, 2, 1, 0], [0, 3, 2, 1], [0, 1, 2, 3], [3, 2, 1, 0]]; // a, b (côté donné), x (voisin de b), y (voisin de a)
    const exo = G.construire({
      id: '5G3s5ex2',
      titre: 'Parallélogrammes particuliers (tracer)',
      modules: K.modules,
      remarques: { vide: function (q) { return 'Il faut placer les points ' + G.liste(q.cherches) + ' !'; }, absent: function (q, r) { return G.direManque(G.manquants(r, q.cherches)) + ' ' + G.ordre(q.cherches); } },
      messages: { un: 'Un seul point est bien placé !', cotes: function (q) { return 'Les points ' + G.liste(q.cherches) + ' doivent être du même côté de (' + q.a + q.b + ') !'; }, inverse: function (q) { return 'Tu as inversé les deux points ' + G.liste(q.cherches) + ' !'; }, faux: 'Faux !' },
      // Rectangle, losange (angle donné au bout du côté), carré, rectangle, losange (angle donné au sommet opposé).
      tirer: function (numero, alea) {
        const l = K.lettres(alea, 4), i = LETTRES[numero - 1], type = ['rectangle', 'losange', 'carre', 'rectangle', 'losange'][numero - 1], c = alea.parmi(2, [90, 120, 150]);
        const q = { type: type, nom: l.join(''), a: l[i[0]], b: l[i[1]], x: l[i[2]], y: l[i[3]] };
        q.cherches = [q.x, q.y].sort();
        if (type === 'losange') { q.long = alea.un([90, 105, 120, 135]); q.angle = alea.entier(40, 139); q.oppose = numero === 5; } else { q.long = c[0]; q.large = type === 'carre' ? c[0] : c[1]; }
        const S = function (P) { return q.nom.split('').map(function (n) { return P[n]; }); };
        for (;;) {
          const m = [alea.entier(200, 520), alea.entier(150, 270)], cap = alea.entier(40, 79) * alea.signe() + alea.un([0, 180]);
          q.P = {}; q.P[q.a] = G.vers(m, q.long / 2, cap + 180); q.P[q.b] = G.vers(m, q.long / 2, cap);
          const deux = alea.melange([1, -1]).map(function (s) { return solution(q, s); });
          if (!G.dedans(S(deux[0]), 45)) continue;
          q.place = G.dedans(S(deux[1]), 0); // la deuxième solution tient dans la feuille
          q.P = deux[0]; q.autre = deux[1];
          return q;
        }
      },
      consigne: function (q) {
        const t = ['À partir du côté [' + q.a + q.b + '] déjà tracé, place les points ' + G.liste(q.cherches) + ' pour construire le ' + K.NOMS[q.type] + ' ' + q.nom + ' tel que ' + q.a + q.b + ' = ' + cm(q.long)];
        if (q.type === 'rectangle') t[0] += ' et ' + q.a + q.y + ' = ' + cm(q.large);
        return q.type === 'losange' ? t.concat(' et ', MEP.chapeau(q.oppose ? q.a + q.y + q.x : q.a + q.b + q.x), ' = ' + q.angle + '°.') : t.concat('.');
      },
      plan: function (q) {
        return { outils: K.OUTILS.complet, modes: ['point', 'segment', 'droite'], noms: q.cherches, objets: [G.seg(q.P[q.a], q.P[q.b])].concat([q.a, q.b].map(function (n) { // le nom dans le prolongement du côté : rien ne dit où est la figure
          const m = MEP.polaire(0, 0, 22, MEP.direction(q.P[n === q.a ? q.b : q.a], q.P[n]));
          return Object.assign(G.point(q.P[n], n), { lettre: m.map(Math.round) });
        })) };
      },
      verifier: function (q, r) {
        if (!r.gestes) return 'vide';
        if (G.manquants(r, q.cherches).length) return 'absent';
        const x = G.place(r, q.x), y = G.place(r, q.y), pres = function (p, s) { return G.distance(p, s) <= TOLERANCE ? 1 : 0; };
        const deux = [q.P, q.autre], bons = Math.max.apply(null, deux.map(function (P) { return pres(x, P[q.x]) + pres(y, P[q.y]); }));
        if (bons === 2) return 'juste';
        if (deux.some(function (P) { return pres(x, P[q.y]) && pres(y, P[q.x]); })) return 'inverse';
        const seul = function (p, n) { return deux.some(function (P) { return pres(p, P[n]); }); };
        if (seul(x, q.x) && seul(y, q.y)) return 'cotes'; // chaque point convient, mais pas pour la même figure
        return bons ? 'un' : 'faux';
      },
      etapes: function (q) {
        const P = q.P, A = P[q.a], B = P[q.b], X = P[q.x], Y = P[q.y], e = [], cote = '[' + q.a + q.b + ']', finir = [G.seg(B, X), G.seg(X, Y), G.seg(Y, A)];
        if (q.type === 'losange') {
          e.push({ texte: 'Le centre du rapporteur en ' + q.b + ' et un zéro sur ' + cote + ', on trace un angle de ' + q.angle + '°.', instruments: { rapporteur: K.rapporteur(B, A, X) }, objets: [K.droite(B, X, 'rapporteur')] },
            { texte: 'Les quatre côtés ont la même longueur. Avec l’écartement ' + q.a + q.b + ', un arc de centre ' + q.b + ' coupe ce côté en ' + q.x + '.', instruments: { compas: G.compas(B, X) }, objets: [G.arc(B, X), G.point(X, q.x)] },
            { texte: 'Avec le même écartement, on trace un arc de centre ' + q.a + '…', instruments: { compas: G.compas(A, Y) }, objets: [G.arc(A, Y)] },
            { texte: '… et un arc de centre ' + q.x + '. Ils se coupent en ' + q.y + '.', instruments: { compas: G.compas(X, Y) }, objets: [G.arc(X, Y), G.point(Y, q.y)].concat(finir) });
        } else {
          [[q.a, q.b, q.y], [q.b, q.a, q.x]].forEach(function (s) {
            e.push({ texte: 'Avec l’équerre, on trace la perpendiculaire à ' + cote + ' passant par ' + s[0] + '.', instruments: { equerre: G.equerre(P[s[0]], P[s[1]], P[s[2]]) }, objets: [K.droite(P[s[0]], P[s[2]], 'equerre')] },
              { texte: 'On place ' + s[2] + ' à ' + cm(q.large) + ' de ' + s[0] + '.', instruments: { regle: G.regle(P[s[0]], P[s[2]]) }, objets: [G.point(P[s[2]], s[2])] });
          });
          e.push({ texte: 'On trace le ' + K.NOMS[q.type] + ' ' + q.nom + '.', objets: finir });
        }
        if (q.place) e.push({ texte: 'L’autre ' + K.NOMS[q.type] + ' possible est de l’autre côté de (' + q.a + q.b + ').', objets: [G.seg(B, q.autre[q.x]), G.seg(q.autre[q.x], q.autre[q.y]), G.seg(q.autre[q.y], A)] });
        return e;
      },
      explication: function (q) {
        const n = K.NOMS[q.type], x = q.type === 'carre' ? 'carrés' : n + 's';
        return (q.oppose ? 'Les angles opposés d’un losange ont la même mesure : on peut construire l’angle en ' + q.b + '. ' : '') + 'Il existe deux ' + x + ' solutions, symétriques par rapport à la droite (' + q.a + q.b + ').' + (q.place ? '' : ' Par manque de place, tu ne pouvais en tracer qu’un.');
      },
      aide: function (zone) {
        const R = { E: [60, 60], F: [180, 60], G: [180, 150], H: [60, 150] }, L = { E: [40, 150], F: [160, 150], G: [220, 46], H: [100, 46] };
        K.p(zone, 'Construire un rectangle EFGH, avec [EF] tracé', true);
        let svg = K.dessin(zone, [-10, 30, 270, 155], 'Rectangle EFGH : perpendiculaires à (EF) en E et en F');
        [[R.E, [60, 175]], [R.F, [180, 175]]].forEach(function (s) { MEP.trait(s[0], s[1], svg).setAttribute('stroke-dasharray', '6 5'); });
        G.dessiner(svg, { points: R, segments: ['EF'], tirets: ['GH'], droits: ['HEF', 'EFG'], mesures: { EH: '3 cm' }, centre: [120, 105] });
        zone.append(MEP.html('ol', {}, ['Avec l’équerre, trace les perpendiculaires à [EF] passant par E et par F.', 'Avec la règle, place H et G sur ces droites, à la longueur demandée. Pour un carré, c’est la longueur EF.'].map(function (t) { return MEP.html('li', {}, t); })));
        K.p(zone, 'Construire un losange EFGH, avec [EF] tracé et un angle de 60° en E', true);
        svg = K.dessin(zone, [15, 15, 260, 165], 'Losange EFGH : un angle de 60 degrés en E et des côtés de même longueur');
        K.arc(svg, L.E, L.H, 9); K.arc(svg, L.F, L.G, 9); K.arc(svg, L.H, L.G, 9);
        G.dessiner(svg, { points: L, segments: ['EF', 'EH'], tirets: ['FG', 'GH'], marques: { EF: 2, EH: 2 }, angles: { FEH: { traits: 0, texte: '60°' } }, centre: [130, 98], lettres: { H: [4, -21] } });
        zone.append(MEP.html('ol', {}, ['Avec le rapporteur, trace l’angle.', 'Garde l’écartement EF avec le compas : EH = EF, puis FG = EF et HG = EF.'].map(function (t) { return MEP.html('li', {}, t); })));
        K.p(zone, 'Si l’angle donné n’est pas sur le côté tracé, rappelle-toi : dans un losange, les angles opposés ont la même mesure.');
        K.p(zone, 'La figure peut être d’un côté ou de l’autre du segment tracé : les deux réponses sont justes.');
      }
    });
    return exo;
  };

  // Ces fichiers sont chargés avant l'exercice, qui s'appuie sur eux.
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G3figures', '6G3construire', '5G3particuliers'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/5G3particuliers.js
