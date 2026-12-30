/*
 * 4G6s5ex5.js — « Construction remarquable : médiatrices (Tracenpoche) »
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
    id: '4G6s5ex5',
    titre: 'Construction remarquable : médiatrices (Tracenpoche)',
    questions: 10,
    essais: 2,
    modules: ['figure-dynamique', 'champs', 'deroulement', 'demonstration', 'expressions', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G6s1figures', 'exercices/communs/4G6s3construire', 'exercices/communs/4G6s3rediger'],
    tirer: function (numero) { return { numero: numero }; },
    // Points de la figure : triangle ABC des questions 1 et 2, puis triangle IJK et ses parallèles.
    places: function (q) {
      const F = MEP.fig4G6, P = {}, un = q.numero < 3, k = un ? { O: [0, 0], x: [-1, -3], y: [2, -2.9], A: [-.7, 2.7] } : { O: [-.1, -.6], x: [-.8, -3.8], y: [2, -3.7], z: [4.4, .5] };
      Object.keys(k).forEach(function (n) { P[n] = un ? [360 + 55 * k[n][0], 210 - 55 * k[n][1]] : [365 + 52 * k[n][0], 215 - 52 * k[n][1]]; });
      if (un) { P.B = F.sur(P.A, F.pied(P.A, P.O, P.x), 2); P.C = F.sur(P.A, F.pied(P.A, P.O, P.y), 2); return P; }
      const vers = function (d) { return F.croise(P.K, F.pied(P.K, P.O, d), P.O, d === P.x ? P.z : P.x); }, som = function (a, b, c) { return [a[0] + b[0] - c[0], a[1] + b[1] - c[1]]; };
      P.K = F.sur(P.O, P.y, -.5); P.I = vers(P.x); P.J = vers(P.z);
      P.A = som(P.K, P.I, P.J); P.B = som(P.I, P.J, P.K); P.C = som(P.K, P.J, P.I);
      return P;
    },
    fiche: function (q) {
      const n = q.numero;
      if (n === 1 || n === 3 || n === 5) return null;
      const T = exo.places(q), P = {}, F = MEP.fig4G6;
      const fig = { points: P, polygones: ['ABC'] };
      (n === 2 ? 'OABC' : n === 4 ? 'OIJK' : 'OABCIJK').split('').forEach(function (c) { P[c] = T[c]; });
      if (n === 2) {
        P.u = F.milieu(T.A, T.B); P.v = F.milieu(T.A, T.C);
        Object.assign(fig, { lignes: [['Ou', '(d₁)'], ['Ov', '(d₂)']], marques: { Au: 1, uB: 1, Av: 2, vC: 2 }, droits: ['AuO', 'AvO'], titre: 'Triangle ABC, axes (d₁) et (d₂) sécants en O' });
        return { lettres: 'ABCO', fig: fig, enonce: ['Les points B et C sont les symétriques respectifs du point A par rapport aux droites (d₁) et (d₂), sécantes en O.'], demande: 'Démontrer que le point O est le centre du cercle circonscrit au triangle ABC.',
          lignes: ['Le point B est le {m:symétrique} du point A par la symétrie d’axe (d₁), donc la droite (d₁) est la {m:médiatrice} du côté [AB].', 'Le point C est le {m:symétrique} du point A par la symétrie d’axe (d₂), donc la droite (d₂) est la {m:médiatrice} du côté [AC].', 'Les médiatrices d’un triangle sont {m:concourantes} en un point qui est le centre du cercle {m:circonscrit} au triangle.', 'Or les droites (d₁) et (d₂) sont {m:sécantes|concourantes} en O.', 'Donc O est le centre du cercle circonscrit au triangle ABC.'] };
      }
      fig.lignes = [['OJ', '(d₁)'], ['OK', '(d₂)'], ['OI', '(d₃)']];
      if (n === 4) {
        P.u = F.pied(T.O, T.I, T.K); P.v = F.pied(T.O, T.J, T.K);
        Object.assign(fig, { polygones: ['IJK'], droits: ['OuK', 'OvK'], titre: 'Triangle IJK et droites (d₁), (d₂), (d₃) concourantes en O' });
        return { lettres: 'IJKO', fig: fig, enonce: ['Les droites (d₁), (d₂) et (d₃) sont concourantes en O. Les droites (KI) et (d₁) sont perpendiculaires, ainsi que les droites (KJ) et (d₃).'], demande: 'Démontrer que le point O est l’orthocentre du triangle IJK.',
          lignes: ['Dans le triangle IJK, la droite (d₃) passe par le {m:sommet} I et est {m:perpendiculaire} au côté [JK].', 'Donc la droite (d₃) est la {m:hauteur} issue du sommet I.', 'La droite (d₁) passe par le {m:sommet} J et est {m:perpendiculaire} au côté [IK].', 'Donc la droite (d₁) est la {m:hauteur} issue du sommet J.', 'Donc le point O est {m:l’orthocentre} du triangle IJK.', 'Remarque : la droite (d₂) est la troisième hauteur du triangle IJK.'] };
      }
      Object.assign(fig, { segments: ['IJ', 'JK', 'IK'], titre: 'Triangle ABC, triangle IJK et droites (d₁), (d₂), (d₃) concourantes en O' });
      if (n > 7) fig.marques = { BJ: 1, JC: 1 };
      if (n > 7) fig.droits = ['OJB'];
      if (n > 8) { Object.assign(fig.marques, { AK: 2, KC: 2, AI: 3, IB: 3 }); }
      const base = ['Les droites (d₁), (d₂) et (d₃) sont les hauteurs du triangle IJK. (BC) est parallèle à (KI), (AC) est parallèle à (IJ) et (AB) est parallèle à (JK).'];
      return Object.assign({ lettres: 'ABCIJK', fig: fig, enonce: base }, {
        6: { demande: 'Démontrer que le point J est le milieu du segment [BC].', echanges: [['s1', 's2']], lignes: ['Par construction, le quadrilatère KIJC a ses côtés opposés parallèles deux à deux, donc KIJC est un {m:parallélogramme}.', 'De même, le quadrilatère KIBJ est un {m:parallélogramme}.', 'Donc KI = {s:CJ} = {s:JB}.', 'Or les points C, J et B sont alignés.', 'Donc le point J est le {m:milieu} du segment [{s:BC}].'] },
        7: { demande: 'Démontrer que les droites (d₁) et (BC) sont perpendiculaires.', lignes: ['Si deux droites sont perpendiculaires, alors toute droite {m:parallèle} à l’une est {m:perpendiculaire} à l’autre.', 'La droite (d₁) est {m:perpendiculaire} à la droite (KI) et la droite (BC) est {m:parallèle} à la droite (KI).', 'Donc les droites (d₁) et (BC) sont perpendiculaires.'] },
        8: { enonce: base.concat('J est le milieu de [BC]. Les droites (d₁) et (BC) sont perpendiculaires.'), demande: 'Démontrer que la droite (d₁) est la médiatrice du segment [BC].', lignes: ['La médiatrice d’un segment est la droite passant par le {m:milieu} du segment et {m:perpendiculaire} à ce segment.', 'La droite (d₁) passe par le {m:milieu} J de [BC] et est {m:perpendiculaire} au segment [BC].', 'Donc la droite (d₁) est la médiatrice du segment [BC].'] },
        9: { enonce: base.concat('La droite (d₁) est la médiatrice du segment [BC].'), demande: 'Justifier que les droites (d₂) et (d₃) sont les médiatrices des segments [AC] et [AB].', lignes: ['On montre de même que les points K et I sont les milieux des segments [AC] et [AB].', 'De même, la droite (d₃), hauteur issue du sommet I du triangle IJK, est aussi la {m:médiatrice} du côté [{s:AB}] du triangle ABC.', 'La droite (d₂), hauteur issue du sommet K du triangle IJK, est aussi la {m:médiatrice} du côté [{s:AC}] du triangle ABC.'] },
        10: { enonce: base.concat('(d₁), (d₂) et (d₃) sont les médiatrices des côtés du triangle ABC.'), demande: 'Démontrer que le point O est le centre du cercle circonscrit au triangle ABC.', lignes: ['Le centre du cercle circonscrit à un triangle est le point de concours des {m:médiatrices} des trois côtés.', 'Les droites (d₁), (d₂) et (d₃) sont les médiatrices des trois côtés du triangle ABC, elles sont {m:concourantes} en O.', 'Donc le point O est le centre du cercle circonscrit au triangle ABC.'] }
      }[n]);
    },

    /* ---------- Constructions : questions 1, 3 et 5 ---------- */

    depart: function (q) {
      const T = MEP.tep4G6s3, P = exo.places(q), k = T.CACHE, n = q.numero, o = { O: ['point', P.O[0], P.O[1]] };
      (n === 1 ? ['x', 'y'] : ['x', 'y', 'z']).forEach(function (c, i) { o['u' + c] = ['point', P[c][0], P[c][1], k]; o['d' + (i + 1)] = ['droite', 'O', 'u' + c, { nom: ['(d₁)', '(d₂)', '(d₃)'][i], style: '1' }]; });
      if (n === 1) Object.assign(o, { A: ['point', P.A[0], P.A[1]], butB: ['symetrique', 'A', 'd1', k], butC: ['symetrique', 'A', 'd2', k] });
      else {
        const l = n === 3 ? ['butI', 'butJ'] : ['I', 'J'], r = n === 3 ? [k] : [];
        o.K = ['sur', 'd2', -.5];
        Object.assign(o, { k1: ['perpendiculaire', 'd1', 'K', k], k3: ['perpendiculaire', 'd3', 'K', k] });
        o[l[0]] = ['intersection', 'k1', 'd3'].concat(r); o[l[1]] = ['intersection', 'k3', 'd1'].concat(r);
        if (n === 5) Object.assign(o, { t: ['polygone', 'I', 'J', 'K'], k4: ['droite', 'I', 'J', k], pi: ['parallele', 'k3', 'I', k], pj: ['parallele', 'k1', 'J', k], pk: ['parallele', 'k4', 'K', k], but1: ['intersection', 'pi', 'pk', k], but2: ['intersection', 'pi', 'pj', k], but3: ['intersection', 'pj', 'pk', k] });
      }
      const vus = n === 1 ? ['A', 'butB', 'butC'] : n === 3 ? ['K', 'butI', 'butJ'] : ['I', 'J', 'K', 'but1', 'but2', 'but3'];
      return { objets: o, mobiles: [n === 1 ? 'A' : 'K'], deformer: n === 1 ? ['A', 'ux', 'uy'] : ['K', 'ux', 'uy', 'uz'], accepte: function (g) {
        const V = vus.map(function (c) { return g.point(c); });
        return V.every(function (p) { return T.dedans(p, 10); }) && V.every(function (p, i) { return V.every(function (s, j) { return j <= i || MEP.fig4G6.dist(p, s) > 25; }); }) && T.mesures(V[0], V[1], V[2]).hauteurs.every(function (h) { return h > 20; });
      } };
    },
    condition: function (q) {
      const n = q.numero;
      return function (g) {
        const T = MEP.tep4G6s3;
        if (n === 1) return T.deuxPoints(g, ['B', 'C'], ['butB', 'butC'], ['b_faux', 'c_faux', false]);
        if (n === 3) return T.deuxPoints(g, ['I', 'J'], ['butI', 'butJ'], ['i_faux', 'j_faux', false]);
        const l = ['A', 'B', 'C'];
        if (!l.every(function (c) { return g.existe(c); })) return 'absent';
        return ['but1', 'but2', 'but3'].every(function (b) { return l.some(function (c) { return g.confondus(c, b); }); }); // dans n'importe quel ordre
      };
    },
    construction: function (q) {
      return { 1: { B: ['symetrique', 'A', 'd1'], C: ['symetrique', 'A', 'd2'] },
        3: { d4: ['perpendiculaire', 'd1', 'K'], I: ['intersection', 'd4', 'd3'], d5: ['perpendiculaire', 'd3', 'K'], J: ['intersection', 'd5', 'd1'] },
        5: { d4: ['parallele', 'JK', 'I'], d5: ['parallele', 'IK', 'J'], d6: ['parallele', 'IJ', 'K'], A: ['intersection', 'd4', 'd6'], B: ['intersection', 'd4', 'd5'], C: ['intersection', 'd5', 'd6'] } }[q.numero];
    },
    outilsDe: function (q) { return { 1: ['symetrique'], 3: ['perpendiculaire', 'intersection'], 5: ['parallele', 'intersection'] }[q.numero].concat('nommer'); },
    nomsDe: function (q) { return { 1: ['B', 'C'], 3: ['I', 'J'], 5: ['A', 'B', 'C'] }[q.numero]; },
    enonce: function (q) {
      return { 1: ['Les droites (d₁) et (d₂) sont sécantes en O.', 'Construis le point B, symétrique du point A par rapport à la droite (d₁), et le point C, symétrique du point A par rapport à la droite (d₂).'],
        3: ['Les droites (d₁), (d₂) et (d₃) sont concourantes en O. K est un point de la droite (d₂).', 'La droite passant par K et perpendiculaire à (d₁) coupe (d₃) en I.', 'La droite passant par K et perpendiculaire à (d₃) coupe (d₁) en J.', 'Construis les points I et J.'],
        5: ['Les droites (d₁), (d₂) et (d₃) sont les hauteurs du triangle IJK.', 'Trace les droites parallèles aux côtés du triangle IJK et passant par un sommet. Tu obtiens alors un triangle : nomme-le ABC.'] }[q.numero];
    },
    erreur: function (q) { return { 1: 'Les points B et C sont faux !', 3: 'Les points I et J sont faux !', 5: 'Ce n’est pas le triangle demandé ! Chaque droite passe par un sommet et est parallèle au côté opposé.' }[q.numero]; },
    remarques: { vide: function (q) { return exo.fiche(q) ? MEP.trous4G6.REMARQUES.vide : 'Il faut construire quelque chose !'; }, incomplet: function () { return MEP.trous4G6.REMARQUES.incomplet; }, ecriture: function () { return MEP.trous4G6.REMARQUES.ecriture; }, absent: function (q) { return { 1: 'Je ne vois pas les deux points B et C !', 3: 'Je ne vois pas les deux points I et J !', 5: 'Je ne vois pas les trois points A, B et C !' }[q.numero]; } },
    messages: { faux: function (q, r) { const f = exo.fiche(q); return f ? MEP.trous4G6.message(f, r) : exo.erreur(q); }, deforme: 'C’est juste à l’œil, mais ta construction se défait quand on déplace les points.', i_faux: 'Le point I est faux !', j_faux: 'Le point J est faux !', b_faux: 'Le point B est faux !', c_faux: 'Le point C est faux !', echange: function (q) { return 'Tu as inversé les points ' + exo.nomsDe(q).join(' et ') + ' !'; } },
    verifier: function (q, r) { const f = exo.fiche(q); return f ? MEP.trous4G6.verifier(f, r) : MEP.verifierConstruction(exo.depart(q), r.figure, exo.condition(q)); },
    fautes: function (q, r) { const f = exo.fiche(q); return f ? MEP.trous4G6.fautes(f, r) : ['figure']; },
    solution: function (q) { const f = exo.fiche(q); return f ? MEP.trous4G6.solution(f) : { figure: MEP.ecrireConstruction(exo.construction(q)) }; },
    exemples: function (q) { const f = exo.fiche(q); return f ? MEP.trous4G6.exemples(f) : []; },
    autresJustes: function (q) { const f = exo.fiche(q); return f ? MEP.trous4G6.autres(f) : []; },
    consigne: function (q) { const f = exo.fiche(q); return f ? MEP.trous4G6.consigne(f) : exo.enonce(q).map(function (t) { return MEP.html('p', {}, t); }); },
    saisie: function (q) { const f = exo.fiche(q); return f ? MEP.trous4G6.saisie(f) : { type: 'figure-dynamique:outils', outils: exo.outilsDe(q), noms: exo.nomsDe(q), depart: exo.depart(q) }; },
    figure: function (q, zone, champ) { const f = exo.fiche(q); if (f) MEP.trous4G6.texte(f, zone, champ); else zone.append(champ('figure')); },
    explication: function (q) {
      return ['(d₁) est la médiatrice du segment [AB] et (d₂) est la médiatrice du segment [AC].', 'Le point de concours des médiatrices d’un triangle est le centre de son cercle circonscrit.', 'On trace les deux perpendiculaires passant par K, puis leurs points d’intersection avec (d₃) et (d₁).', 'O est le point de concours de deux hauteurs du triangle IJK : c’est son orthocentre.', 'Chaque droite passe par un sommet et est parallèle au côté opposé. Les noms A, B et C peuvent être donnés dans n’importe quel ordre.',
        'Les côtés opposés d’un parallélogramme ont la même longueur.', '(d₁) est la hauteur issue de J dans le triangle IJK.', 'La médiatrice de [BC] est la perpendiculaire à [BC] passant par son milieu.', '(d₃) passe par I, milieu de [AB]. (d₂) passe par K, milieu de [AC].', 'Les hauteurs du triangle IJK sont les médiatrices du triangle ABC.'][q.numero - 1];
    },
    aide: function (zone, c) {
      const n = c && c.question ? c.question.numero : 1, R = MEP.trous4G6;
      R.aide(zone, [['axe'], ['axe'], [], ['hauteur'], [], ['opposes'], ['equerre'], ['mediatrice'], ['mediatrice'], ['mediatrice']][n - 1], { 2: ['circonscrit'], 4: ['orthocentre'], 10: ['circonscrit'] }[n] || [],
        { 3: ['Commence par la perpendiculaire à (d₁) qui passe par K.'], 5: ['Par le sommet I, trace la parallèle au côté [JK]. Fais de même pour les deux autres sommets.'], 6: ['Les côtés opposés d’un parallélogramme ont la même longueur.'], 9: ['Reprends le raisonnement fait pour (d₁) et le segment [BC] : par quel milieu passe chaque droite ?'] }[n]);
      if (n === 1 || n === 3 || n === 5) MEP.tep4G6s3.aideOutils(zone, exo.outilsDe({ numero: n }));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
