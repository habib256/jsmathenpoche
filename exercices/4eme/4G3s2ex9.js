/*
 * 4G3s2ex9.js — « Placer à distance de deux droites sécantes »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/6G3deplacer', 'exercices/communs/4G3commun', 'exercices/communs/4G3cercles', 'exercices/communs/4G3schemas', 'exercices/communs/4G3distances'];
  const lignes = function (q) { return [[q.C, q.cap, '(d1)'], [q.C, q.cap + q.e, '(d2)']]; };
  const ecarts = function (q, p) { return lignes(q).map(function (l) { const u = MEP.q3.surLigne(l); return MEP.q3.ecart(p, u[0], u[1]); }); };
  const quatre = function (q) { // points à a mm de (d1) et b mm de (d2)
    const s = Math.sin(q.e * Math.PI / 180), u = MEP.polaire(0, 0, 3 * q.b / s, q.cap), v = MEP.polaire(0, 0, 3 * q.a / s, q.cap + q.e);
    return [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(function (k) { return [q.C[0] + k[0] * u[0] + k[1] * v[0], q.C[1] + k[0] * u[1] + k[1] * v[1]]; });
  };
  const bis = function (q, a) { return MEP.polaire(q.C[0], q.C[1], 120, q.cap + q.e / 2 + a); };
  const bouger = function (q) { return 'Le point ' + q.n.A + ' doit être déplacé !'; };
  const mobile = function (q, but, montrer, bissectrices) {
    const Q = MEP.q3, a = q.n.A, e = {}, b = { fini: true };
    e[a] = q.depart; b[a] = but;
    return Q.mobile({ etat: e, but: b, mobiles: [a], bouger: Q.bougerDans(24),
      points: function (x) { const P = {}; P[a] = x[a]; if (x.fini) montrer(P); return P; },
      lignes: function (P) { return Q.etiqueter(lignes(q), [P[a]]).concat(P.s && bissectrices ? [[q.C, q.cap + q.e / 2], [q.C, q.cap + q.e / 2 + 90]] : []); },
      ecarts: function () { return lignes(q).map(function (l) { const u = Q.surLigne(l); return [a, u[0], u[1], false]; }); },
      mesures: function (P) { return lignes(q).map(function (l) { return Q.direEcart(a, P[a], l); }); },
      dessin: function (P) { return { croix: [a].concat(P.t ? ['s', 't', 'u', 'v'] : []), lettres: { s: null, t: null, u: null, v: null } }; } });
  };
  const secteur = function (svg, q, tour) { // angle marqué : zone teintée et arc
    const C = q.C, c = q.cap + tour, p = function (r, a) { return MEP.polaire(C[0], C[1], r, c + a).map(function (v) { return v.toFixed(1); }).join(' '); };
    MEP.svg('path', { 'class': 'secteur', d: 'M' + C.join(' ') + 'L' + p(150, 0) + 'A150 150 0 0 1 ' + p(150, q.e) + 'Z' }, svg);
    MEP.svg('path', { 'class': 'trait', fill: 'none', d: 'M' + p(34, 0) + 'A34 34 0 0 1 ' + p(34, q.e) }, svg);
  };
  const tracer = function (q, autre, type) { // au compas ; autre : l'angle voisin
    const C = q.C, u = MEP.polaire(C[0], C[1], 100, q.cap + q.e), v = MEP.polaire(C[0], C[1], 100, autre ? q.cap + 180 : q.cap);
    return MEP.q3.etapesBissectrice(C, v, u, autre ? 'Bissectrice de l’angle voisin' : 'Bissectrice de l’angle', type, 70);
  };
  const commun = function (modes) {
    return {
      plan: function (q) { return { modes: modes, objets: MEP.q3.donneesDroites(lignes(q), []) }; },
      explication: function () { return 'Un point situé à égale distance des deux droites est sur la bissectrice d’un des angles qu’elles forment.'; }
    };
  };

  const definir = function () {
    const Q = MEP.q3, G = MEP.g3;
    return Q.mixte({
      id: '4G3s2ex9',
      titre: 'Placer à distance de deux droites sécantes',
      questions: 10,
      codes: ['une', 'deux'],
      modules: Q.modules.concat('exercices/communs/4G3distances'),

      messages: { premiere: 'Faux ! La distance à (d1) n’est pas la bonne.', seconde: 'Faux ! La distance à (d2) n’est pas la bonne.', demi: 'Faux ! Ta demi-droite n’est pas dans l’angle marqué.' },
      tirer: function (numero, alea) {
        const g = numero < 3 ? 'deux' : numero < 5 ? 'egale' : numero === 5 ? 'mot' : numero < 8 ? 'demi' : numero < 10 ? 'une' : 'toutes';
        for (;;) {
          const q = { genre: g, C: [360 + alea.entier(-50, 50), 210 + alea.entier(-15, 15)], cap: alea.entier(0, 359), e: alea.entier(60, 120), n: { A: alea.un('ABCEFGKLMN'.split('')) } };
          if (Math.abs(q.e - 90) < 4) continue;
          if (g === 'deux') { q.a = alea.entier(12, 32); q.b = alea.entier(12, 32); if (Math.abs(q.a - q.b) < 5 || !G.dedans(quatre(q), 34)) continue; }
          if (g === 'egale' && !G.dedans([80, -80].map(function (k) { return Q.polaire(q.C, k, q.cap + q.e / 2); }), 34)) continue;
          if (numero < 5) { q.depart = [alea.entier(80, 640), alea.entier(60, 360)]; const d = ecarts(q, q.depart); if (Math.min(d[0], d[1]) < 24 || Math.abs(d[0] - d[1]) < 15 || g === 'deux' && (Math.abs(d[0] - 3 * q.a) < 9 || Math.abs(d[1] - 3 * q.b) < 9)) continue; }
          if (g === 'mot') q.ordre = alea.melange(['bissectrice', 'médiatrice', 'hauteur', 'médiane']);
          return q;
        }
      },
      genres: {
        deux: {
          vide: bouger,
          consigne: function (q) { return 'Déplace le point ' + q.n.A + ' pour qu’il soit à ' + Q.cm(q.a) + ' de (d1) et à ' + Q.cm(q.b) + ' de (d2).'; },
          mobile: function (q) { return mobile(q, quatre(q)[0], function (P) { quatre(q).forEach(function (p, i) { P['stuv'[i]] = p; }); }); },
          jugerMobile: function (q, P) { const d = ecarts(q, P[q.n.A]), u = Math.abs(d[0] - 3 * q.a) <= 1.5, v = Math.abs(d[1] - 3 * q.b) <= 1.5; /* les distances affichées, au millimètre, sont les bonnes */ return u && v ? 'juste' : u ? 'seconde' : v ? 'premiere' : 'faux'; },
          etapes: function (q) { return [{ texte: 'Voici les quatre points situés à ' + Q.cm(q.a) + ' de (d1) et à ' + Q.cm(q.b) + ' de (d2) : un dans chaque angle.' }]; },
          explication: function () { return 'Ces points sont aux croisements des parallèles à (d1) et des parallèles à (d2) situées aux distances demandées.'; }
        },
        egale: {
          vide: bouger,
          consigne: function (q) { return 'Déplace le point ' + q.n.A + ' pour qu’il soit à égale distance des droites (d1) et (d2).'; },
          mobile: function (q) { return mobile(q, Q.polaire(q.C, 80, q.cap + q.e / 2), function (P) { P.s = q.C; }, true); },
          jugerMobile: function (q, P) { const d = ecarts(q, P[q.n.A]); return Math.abs(d[0] - d[1]) <= 3 || Math.round(d[0] / 3) === Math.round(d[1] / 3) ? 'juste' : 'faux'; },
          etapes: function () { return [{ texte: 'Les points situés à égale distance de (d1) et de (d2) sont tous les points des deux droites tracées en plus.' }]; },
          explication: function () { return 'Ces deux droites sont les bissectrices des angles formés par (d1) et (d2).'; }
        },
        mot: {
          consigne: function (q, champ) { return ['Complète : « Si un point ' + q.n.A + ' est à égale distance de deux droites sécantes, alors il appartient à la ', champ('reponse'), ' d’un des angles formés par ces deux droites. »']; },
          saisie: function (q) { return { type: 'champs', champs: { reponse: Q.liste(q.ordre) } }; },
          solution: function () { return 'bissectrice'; },
          ecrits: function () { return [['médiatrice', 'faux'], ['hauteur', 'faux'], ['', 'vide']]; },
          verifier: function (q, r) { return Q.jugerMots({ reponse: 'bissectrice' }, r.texte); },
          plan: function (q) { return { outils: [], modes: [], objets: Q.donneesDroites(lignes(q), []) }; },
          etapes: function (q) { return [{ texte: 'Les points situés à égale distance des deux droites forment les bissectrices des angles.', objets: [G.droite(q.C, bis(q, 0)), G.droite(q.C, bis(q, 90))] }]; },
          explication: function () { return 'La bissectrice d’un angle partage cet angle en deux angles égaux : elle est aussi formée des points à égale distance de ses côtés.'; }
        },
        demi: Object.assign({
          consigne: function () { return 'Trace, à l’aide du compas et du crayon, l’ensemble des points situés à égale distance des deux droites et à l’intérieur de l’angle marqué : c’est une demi-droite. Seule la dernière demi-droite tracée compte.'; },
          cible: function (q) { return { type: 'demi-droite', droites: [[q.C, bis(q, 0)]] }; },
          verifier: function (q, r) {
            const juger = function (a) { return Q.juger(r, { type: 'demi-droite', droites: [[q.C, bis(q, a)]] }); }, code = juger(0);
            return code === 'faux' && [90, 180, 270].some(function (a) { return juger(a) === 'juste'; }) ? 'demi' : code;
          },
          decor: function (q, sous) { secteur(sous, q, 0); },
          etapes: function (q) { return tracer(q, 0, 'demi-droite'); }
        }, commun(['demi-droite'])),
        une: Object.assign({
          consigne: function () { return 'Trace, à l’aide du compas et du crayon, l’ensemble des points situés à égale distance des deux droites et à l’intérieur des deux angles marqués. ' + Q.SEULE; },
          cible: function (q) { return { droites: [[q.C, bis(q, 0)]] }; },
          decor: function (q, sous) { secteur(sous, q, 0); secteur(sous, q, 180); },
          etapes: function (q) { return tracer(q, 0, 'droite'); }
        }, commun(['droite'])),
        toutes: Object.assign({
          consigne: function () { return 'Trace, à l’aide du compas et du crayon, l’ensemble de tous les points situés à égale distance des deux droites. Seules les deux dernières droites tracées comptent.'; },
          cible: function (q) { return { droites: [[q.C, bis(q, 0)], [q.C, bis(q, 90)]], n: 2 }; },
          etapes: function (q) { return tracer(q, 0, 'droite').concat(tracer(q, 1, 'droite')); }
        }, commun(['droite']))
      },
      aide: function (zone) {
        Q.aide(zone, Q.schemas.bissectrice(), 'Les points situés à égale distance des deux côtés d’un angle forment la bissectrice de cet angle.',
          ['Pointe sur le sommet de l’angle : un arc coupe les deux côtés.', 'Pointe sur chacun de ces croisements, avec le même écartement : les deux arcs se croisent.', 'La bissectrice passe par le sommet et par ce croisement.', 'Deux droites sécantes forment quatre angles : pense à tous les angles demandés.'], 'Pour une distance donnée : les points situés à 5 cm d’une droite forment deux droites parallèles à cette droite.');
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
