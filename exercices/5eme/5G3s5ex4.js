/*
 * 5G3s5ex4.js — « Par les diagonales »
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
    const TOLERANCE = 10; // celle de l'original : 3 mm environ, pour les longueurs et le milieu ; 2° pour l'angle
    const cm = function (d) { return G.cm(Math.round(d / 3), 1); };
    const deux = function (x, y) { return x < y ? x + y : y + x; }; // une diagonale se nomme dans l'ordre des lettres
    // Mesures de la figure de l'élève : diagonales [ac] et [bd], écart des milieux, angle aOb.
    const mesurer = function (q, r) {
      const p = function (n) { return q.P0[n] || G.place(r, n); }, a = p(q.a), b = p(q.b), c = p(q.c), d = p(q.d), x = [b[0] - d[0] + a[0], b[1] - d[1] + a[1]].map(function (v, i) { return v - a[i] + c[i]; });
      return { ac: G.distance(a, c), bd: G.distance(b, d), ecart: G.distance(G.milieu(a, c), G.milieu(b, d)), angle: G.distance(a, c) && G.distance(b, d) ? G.deg(a, c, x) : 0 };
    };
    const fautes = function (q, r) {
      const m = mesurer(q, r), ac = Math.abs(m.ac - q.ac) > TOLERANCE, bd = Math.abs(m.bd - q.bd) > TOLERANCE, l = [];
      if (ac || bd) l.push(['longueur', ac && bd ? 'Les longueurs ' + deux(q.a, q.c) + ' et ' + deux(q.b, q.d) + ' sont fausses !' : 'La longueur ' + (ac ? deux(q.a, q.c) : deux(q.b, q.d)) + ' est fausse !']);
      if (m.ecart > TOLERANCE) l.push(['milieu', 'Les diagonales n’ont pas le même milieu !']);
      if (!q.libre && !(Math.abs(m.angle - q.angle) <= MEP.geo.TOL.angle)) l.push(['angle', 'L’angle des diagonales est faux !']);
      return l;
    };
    const dire = function (q, r) { return fautes(q, r).map(function (f) { return f[1]; }).join(' '); };
    return G.construire({
      id: '5G3s5ex4',
      titre: 'Par les diagonales',
      modules: K.modules,
      remarques: {
        vide: function (q) { return 'Il faut placer les points ' + G.liste(q.noms) + ' !'; },
        absent: function (q, r) { return G.direManque(G.manquants(r, [q.c, q.b, q.d])) + ' ' + G.ordre(q.noms); },
        aplati: 'Ta construction est juste mais ton rectangle est un peu aplati ! Écarte davantage les diagonales.'
      },
      messages: { longueur: dire, milieu: dire, angle: dire },
      // Questions 1 à 3 : les trois figures ; 4 : un rectangle sans l'angle des diagonales ; 5 : un losange ou un carré.
      preparer: function (alea) { return alea.melange(K.TYPES).concat('rectangle', alea.un(['losange', 'carre'])); },
      tirer: function (numero, alea, partie) {
        const type = partie.serie[numero - 1], l = K.lettres(alea, 4, 'O'), i = numero === 2 || numero === 5 ? 1 : 0, d = alea.parmi(2, [120, 180, 240]);
        const q = { type: type, nom: l.join(''), a: l[i], b: l[i + 1], c: l[(i + 2) % 4], d: l[(i + 3) % 4], ac: d[0], bd: type === 'losange' ? d[1] : d[0], angle: 90, libre: numero === 4 };
        if (type === 'rectangle') { do q.angle = 2 * alea.entier(31, 70); while (q.angle >= 85 && q.angle <= 95); if (alea.entier(0, 1)) q.angle = 180 - q.angle; }
        q.noms = [q.c, 'O', q.b, q.d];
        for (;;) {
          const O = [alea.entier(200, 520), alea.entier(150, 270)], cap = alea.entier(0, 359), s = alea.signe(), P = { O: O };
          P[q.a] = G.vers(O, q.ac / 2, cap); P[q.c] = G.vers(O, q.ac / 2, cap + 180); P[q.b] = G.vers(O, q.bd / 2, cap + s * q.angle); P[q.d] = G.vers(O, q.bd / 2, cap + s * q.angle + 180);
          if (!G.dedans(Object.keys(P).map(function (n) { return P[n]; }), 45)) continue;
          q.P = P; q.P0 = {}; q.P0[q.a] = P[q.a];
          return q;
        }
      },
      consigne: function (q) {
        const t = 'Le quadrilatère ' + q.nom + ' est un ' + K.NOMS[q.type] + ' de centre O tel que ' + deux(q.a, q.c) + ' = ' + cm(q.ac), fin = ' Place les points ' + G.liste(q.noms) + ', dans cet ordre.';
        if (q.type === 'losange') return [t + ' et ' + deux(q.b, q.d) + ' = ' + cm(q.bd) + '.' + fin];
        return q.type === 'rectangle' && !q.libre ? [t + ' et ', MEP.chapeau(q.a + 'O' + q.b), ' = ' + q.angle + '°.' + fin] : [t + '.' + fin];
      },
      plan: function (q) { return { outils: ['crayon', 'gomme', 'regle', 'rapporteur', 'compas'], modes: ['point', 'segment', 'droite'], noms: q.noms, objets: [Object.assign(G.point(q.P[q.a], q.a), { lettre: [0, q.P[q.a][1] > 210 ? 24 : -24] })] }; },
      verifier: function (q, r) {
        if (!r.gestes) return 'vide';
        if (G.manquants(r, [q.c, q.b, q.d]).length) return 'absent';
        const f = fautes(q, r);
        if (f.length) return f[0][0];
        const a = mesurer(q, r).angle;
        return q.libre && (a < 10 || a > 170) ? 'aplati' : 'juste';
      },
      etapes: function (q) {
        const P = q.P, O = P.O, a = P[q.a], b = P[q.b], c = P[q.c], d = P[q.d], egales = q.type !== 'losange', r = q.bd / 2;
        const e = [{ texte: 'On trace la diagonale [' + deux(q.a, q.c) + '] de ' + cm(q.ac) + ' et on marque son milieu O, à ' + cm(q.ac / 2) + ' de ' + q.a + '.', instruments: { regle: G.regle(a, c) }, objets: [G.seg(a, c, 'regle'), G.point(c, q.c), G.point(O, 'O')] }];
        if (q.libre) e.push({ texte: 'On trace une autre droite passant par O : l’angle des diagonales n’est pas donné.', instruments: { regle: G.regle(O, b) }, objets: [K.droite(O, b, 'regle')] });
        else e.push({ texte: (q.type === 'rectangle' ? 'L’angle ' + q.a + 'O' + q.b + ' mesure ' + q.angle + '°' : 'Les diagonales sont perpendiculaires') + ' : on trace la droite (' + deux(q.b, q.d) + ') avec le rapporteur.', instruments: { rapporteur: K.rapporteur(O, a, b) }, objets: [K.droite(O, b, 'rapporteur')] });
        if (egales) e.push({ texte: 'Les diagonales ont la même longueur : le cercle de centre O et de rayon O' + q.a + ' coupe la droite en ' + q.b + ' et ' + q.d + '.', instruments: { compas: G.compas(O, a) }, objets: [G.cercle(O, a)] });
        else e.push({ texte: 'O est aussi le milieu de [' + deux(q.b, q.d) + '] : on écarte le compas de ' + cm(r) + '.', instruments: { regle: G.regle(a, c), compas: G.compas(a, c, r) } },
          { texte: 'Pointe en O, on trace deux arcs : ils donnent ' + q.b + ' et ' + q.d + '.', instruments: { compas: G.compas(O, b) }, objets: [G.arc(O, b), G.arc(O, d)] });
        return e.concat({ texte: q.nom + ' est un ' + K.NOMS[q.type] + '.', objets: [G.point(b, q.b), G.point(d, q.d)].concat(G.contour(P, q.nom)) });
      },
      explication: function (q) { return K.DIAGONALES[q.type] + (q.libre ? ' L’angle des diagonales n’est pas donné : il existe une infinité de rectangles justes, de formes différentes.' : ' Ta figure peut être tournée autrement : seules les mesures comptent.'); },
      aide: function (zone) {
        const u = function (a) { return MEP.polaire(150, 100, 72, a); }, R = { E: u(200), F: u(260), G: u(20), H: u(80), O: [150, 100] }, svg = K.dessin(zone, [40, -2, 220, 206], 'Rectangle EFGH de centre O : les diagonales [EG] et [FH] sont des diamètres d’un cercle de centre O');
        MEP.svg('circle', { 'class': 'arc', cx: 150, cy: 100, r: 72 }, svg);
        G.dessiner(svg, { points: R, segments: ['EG', 'FH'], tirets: ['EF', 'FG', 'GH', 'HE'], angles: { EOF: { traits: 0, texte: '60°' } }, centre: [150, 100], lettres: { O: [18, -10] } });
        K.p(zone, 'Exemple : rectangle EFGH de centre O, avec EG = 6 cm et un angle de 60° entre les diagonales.');
        zone.append(MEP.html('ol', {}, ['Trace la diagonale [EG] de 6 cm et marque son milieu O.', 'Avec le rapporteur, trace la droite qui passe par O et qui fait 60° avec [OE].', 'Trace le cercle de centre O qui passe par E : il coupe cette droite en F et H.'].map(function (t) { return MEP.html('li', {}, t); })));
        K.p(zone, 'Dans un losange, les diagonales sont perpendiculaires, mais elles n’ont pas toujours la même longueur : place F et H à la moitié de FH, de chaque côté de O.');
        K.p(zone, 'Dans un carré, les diagonales sont perpendiculaires et ont la même longueur.');
        K.p(zone, 'Un seul point est donné : ta figure peut être tournée comme tu veux. S’il manque une mesure, il existe une infinité de figures.');
      }
    });
  };

  // Ces fichiers sont chargés avant l'exercice, qui s'appuie sur eux.
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G3figures', '6G3construire', '5G3particuliers'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/5G3particuliers.js
