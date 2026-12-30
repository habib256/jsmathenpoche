/*
 * 4G3s3ex2.js — « Cercle inscrit (découverte) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/6G3deplacer', 'exercices/communs/4G3commun', 'exercices/communs/4G3cercles', 'exercices/communs/4G3schemas'];
  const autre = function (s, i) { return 'ABC'.replace(s, '')[i]; };
  const paire = function (q, s) { return [0, 1].map(function (i) { return '(' + MEP.q3.dire(q, s + autre(s, i)) + ')'; }).join(' et à '); };
  const commun = function (s, t) { return s + t; }; // côté commun aux angles de sommets s et t
  // Point K à placer à égale distance de deux côtés, ou des trois.
  const deplacer = function (trois) {
    const Q = MEP.q3, G = MEP.g3, sommets = function (q) { return trois ? [q.s, q.t] : [q.s]; };
    return {
      vide: function (q) { return 'Il faut déplacer le point ' + q.n.K + ' !'; },
      consigne: function (q) {
        const K = q.n.K, t = Q.dire(q, 'ABC');
        return q.trois ? 'Place le point ' + K + ' à égale distance des trois côtés du triangle ' + t + '.' :
          'Place le point ' + K + ', à l’intérieur du triangle ' + t + ', ' + (trois ? 'pour qu’il soit à la fois à égale distance de ' : 'à égale distance de ') + sommets(q).map(function (s) { return paire(q, s).replace(' et à ', ' et de '); }).join(', et à égale distance de ') + '.';
      },
      mobile: function (q) {
        const K = q.n.K, T = Q.nomme(q, { A: q.P.A, B: q.P.B, C: q.P.C }), but = {}, depart = {};
        but[K] = Q.inscrit(q.P).c;
        depart[K] = q.depart;
        return Q.mobile({ etat: depart, but: but, mobiles: [K], bouger: Q.bougerDans(24),
          points: function (e) { const P = Object.assign({}, T); P[K] = e[K]; return P; },
          dessin: function () { return { polygones: [Q.dire(q, 'ABC')], croix: [K] }; },
          mesures: function (P) { return cotes(q).map(function (c) { return K + ' à (' + Q.dire(q, c) + ') : ' + Q.lu(Q.ecart(P[K], q.P[c[0]], q.P[c[1]])); }); },
          ecarts: function () { return cotes(q).map(function (c) { return [K, q.P[c[0]], q.P[c[1]], false]; }); } });
      },
      jugerMobile: function (q, P) {
        const p = P[q.n.K], d = cotes(q).map(function (c) { return Q.ecart(p, q.P[c[0]], q.P[c[1]]); }), plus = Math.max.apply(null, d);
        if (!Q.dedansTriangle(p, q.P)) return 'dehors';
        const egales = d.every(function (v) { return Math.round(v / 3) === Math.round(d[0] / 3); }); // les distances affichées sont égales
        return egales || plus - Math.min.apply(null, d) <= Math.min(4, 0.15 * plus) ? 'juste' : 'faux';
      },
      etapes: function (q) { return [{ texte: trois ? q.n.K + ' est sur les bissectrices des angles du triangle : ses distances aux trois côtés sont égales.' : 'Un point à égale distance de ' + paire(q, q.s).replace(' et à ', ' et de ') + ' est sur la bissectrice de l’angle de sommet ' + q.n[q.s] + '. En voici un.' }]; },
      explication: function (q) { return trois ? q.n.K + ' est le point commun aux bissectrices du triangle.' : 'Tous les points de cette bissectrice conviennent.'; }
    };
    function cotes(q) { return trois ? ['AB', 'BC', 'AC'] : [q.s + autre(q.s, 0), q.s + autre(q.s, 1)]; }
  };
  // Question 8 : cercle inscrit, cercle circonscrit, petit cercle de même centre, cercle tangent à deux côtés seulement.
  const cercles = function (q) {
    const Q = MEP.q3, P = q.P, k = Q.inscrit(P), c = [0, 1].map(function (i) { return P.A[i] + 0.62 * (k.c[i] - P.A[i]); });
    const l = { inscrit: k, circonscrit: Q.circonscrit(P), petit: { c: k.c, r: k.r * 0.5 }, deux: { c: c, r: k.r * 0.62 } };
    return q.ordre.map(function (n) { return l[n]; });
  };
  // Un numéro sur chaque cercle, loin des autres traits.
  const numeroter = function (q) {
    const G = MEP.g3, l = cercles(q), P = q.P, places = [];
    l.forEach(function (c, i) {
      let choix = null, mieux = -1;
      for (let a = 0; a < 360; a += 10) {
        const p = MEP.polaire(c.c[0], c.c[1], c.r, a);
        const d = Math.min.apply(null, l.map(function (x, j) { return j === i ? 99 : Math.abs(G.distance(x.c, p) - x.r); }).concat([['A', 'B'], ['B', 'C'], ['A', 'C']].map(function (s) { return MEP.geo.distanceObjet({ type: 'segment', a: P[s[0]], b: P[s[1]] }, p); }), places.map(function (x) { return G.distance(x, p) - 12; })));
        if (d > mieux) { mieux = d; choix = p; }
      }
      places.push(choix);
    });
    return places;
  };

  const definir = function () {
    const Q = MEP.q3, G = MEP.g3;
    return Q.mixte({
      id: '4G3s3ex2',
      titre: 'Cercle inscrit (découverte)',
      questions: 10,
      codes: ['centre', 'rayon'],
      remarques: { dehors: function (q) { return 'Le point ' + q.n.K + ' doit être à l’intérieur du triangle !'; } },
      preparer: function (alea) { // le même triangle sert de la question 1 à la question 4, puis de la question 5 à la question 7
        return [0, 1].map(function () { const n = Q.noms(alea, 4).sort(); return { P: Q.triangleInscrit(alea, 'quelconque'), n: Q.nommer('ABCK', n), s: alea.melange(['A', 'B', 'C']) }; });
      },
      tirer: function (numero, alea, partie) {
        const f = partie.serie[numero < 5 ? 0 : 1], k = Q.inscrit(f.P), MOTS = ['bissectrices', 'médiatrices', 'hauteurs', 'médianes'];
        const q = { genre: ['deux', 'centreDeplace', 'compare', 'mot', 'centreDeplace', 'donne', 'mot', 'choix', 'trace', 'trace'][numero - 1], P: f.P, n: f.n, s: f.s[0], t: f.s[1] };
        if (numero === 1 || numero === 2 || numero === 5) { do q.depart = Q.polaire(k.c, alea.entier(30, 90), alea.entier(0, 359)); while (!Q.dedansTriangle(q.depart, f.P) || Math.abs(Q.ecart(q.depart, f.P[q.s], f.P[autre(q.s, 0)]) - Q.ecart(q.depart, f.P[q.s], f.P[autre(q.s, 1)])) < 12); }
        if (numero === 5) q.trois = true;
        if (numero === 3) q.ordre = alea.melange(['<', '>', '=']);
        if (numero === 4 || numero === 7) { q.ordre = alea.melange(MOTS); q.deux = numero === 4; }
        if (numero === 8) { q.P = Q.triangleCirconscrit(alea, 'quelconque'); q.ordre = alea.melange(['inscrit', 'circonscrit', 'petit', 'deux']); }
        if (numero > 8) { q.P = Q.triangleInscrit(alea, 'quelconque'); q.n = Q.nommer('ABC', Q.noms(alea, 3)); }
        return q;
      },
      genres: {
        deux: deplacer(false),
        centreDeplace: deplacer(true),
        compare: {
          consigne: function (q, champ) {
            const K = q.n.K;
            return ['On note x la distance commune de ' + K + ' à ' + paire(q, q.s) + ', et y la distance commune de ' + K + ' à ' + paire(q, q.t) + '. Compare x et y :', MEP.html('p', {}, ['x ', champ('reponse'), ' y'])];
          },
          saisie: function (q) { return { type: 'champs', champs: { reponse: { etiquette: 'Signe', choix: q.ordre.map(function (s) { return [s, s]; }) } } }; },
          solution: function () { return '='; },
          ecrits: function (q) { return q.ordre.map(function (s) { return [s, s === '=' ? 'juste' : 'faux']; }).concat([['', 'vide']]); },
          verifier: function (q, r) { return Q.jugerMots({ reponse: '=' }, r.texte); },
          plan: function (q) { return { outils: [], modes: [], objets: Q.triangle(q).concat(Q.point(Q.inscrit(q.P).c, q.n.K, q.P.A)) }; },
          etapes: function (q) { const c = commun(q.s, q.t); return [{ texte: 'La droite (' + Q.dire(q, c) + ') est dans les deux cas : x et y sont toutes les deux la distance de ' + q.n.K + ' à (' + Q.dire(q, c) + ').' }]; },
          explication: function (q) { return 'Donc x = y : le point ' + q.n.K + ' est à égale distance des trois côtés.'; }
        },
        mot: {
          consigne: function (q, champ) {
            return q.deux ? ['Complète : « Si ' + q.n.K + ' est le point de concours des ', champ('reponse'), ' de deux angles d’un triangle, alors ' + q.n.K + ' est équidistant des trois côtés de ce triangle. »'] :
              ['Complète : « Le point de concours des trois ', champ('reponse'), ' d’un triangle est le centre du cercle inscrit dans ce triangle. »'];
          },
          saisie: function (q) { return { type: 'champs', champs: { reponse: Q.liste(q.ordre) } }; },
          solution: function () { return 'bissectrices'; },
          ecrits: function (q) { return q.ordre.filter(function (m) { return m !== 'bissectrices'; }).map(function (m) { return [m, 'faux']; }).concat([['', 'vide']]); },
          verifier: function (q, r) { return Q.jugerMots({ reponse: 'bissectrices' }, r.texte); },
          plan: function (q) { return { outils: [], modes: [], objets: Q.triangle(q).concat(Q.point(Q.inscrit(q.P).c, q.n.K, q.P.A)) }; },
          etapes: function (q) { const c = Q.inscrit(q.P).c; return [{ texte: 'Les bissectrices des angles du triangle se coupent en ' + q.n.K + '.', objets: ['A', 'B', 'C'].map(function (s) { return G.droite(q.P[s], c); }) }]; },
          explication: function () { return 'Un point de la bissectrice d’un angle est à égale distance des côtés de cet angle.'; }
        },
        donne: {
          consigne: function (q) { return q.n.K + ' est le point de concours des bissectrices du triangle ' + Q.dire(q, 'ABC') + '. La distance commune de ' + q.n.K + ' aux trois côtés est égale à ' + Q.lu(Q.inscrit(q.P).r) + '. Trace le cercle de centre ' + q.n.K + ' et de rayon cette distance. ' + Q.DERNIER; },
          plan: function (q) { return { outils: ['crayon', 'gomme', 'regle', 'equerre', 'compas'], modes: ['segment', 'droite'], objets: Q.triangle(q).concat(Q.point(Q.inscrit(q.P).c, q.n.K, q.P.A)) }; },
          cible: function (q) { return { cercles: [Q.inscrit(q.P)] }; },
          etapes: function (q) {
            const k = Q.inscrit(q.P), H = Q.pied(k.c, q.P.A, q.P.B), r = Math.round(k.r / 3) * 3, m = [k.c[0] + r, k.c[1]];
            return [{ texte: 'On pose la règle graduée, avec le zéro en ' + q.n.K + ', et on écarte le compas de ' + Q.lu(k.r) + '.', instruments: { regle: G.regle(k.c, m), compas: G.compas(k.c, m) } },
              { texte: 'On trace le cercle. Il touche chaque côté en un seul point : c’est le cercle inscrit dans le triangle.', cacher: ['regle'], instruments: { compas: G.compas(k.c, H) }, objets: [G.cercle(k.c, H)] }];
          },
          explication: function (q) { return 'Ce cercle est tangent aux trois côtés du triangle ' + Q.dire(q, 'ABC') + '.'; }
        },
        choix: {
          vide: 'Il faut sélectionner un cercle !',
          consigne: function () { return 'Quel cercle semble être le cercle inscrit dans le triangle ?'; },
          saisie: function () { return { type: 'choix', choix: [1, 2, 3, 4].map(function (n) { return [String(n), 'Cercle ' + n]; }), colonnes: 2 }; },
          solution: function (q) { return String(q.ordre.indexOf('inscrit') + 1); },
          ecrits: function (q) { return q.ordre.map(function (c, i) { return [String(i + 1), c === 'inscrit' ? 'juste' : 'faux']; }).concat([['', 'vide']]); },
          verifier: function (q, r) { return !r.texte ? 'vide' : q.ordre[Number(r.texte) - 1] === 'inscrit' ? 'juste' : 'faux'; },
          plan: function (q) { const P = q.P; return { outils: [], modes: [], objets: [G.seg(P.A, P.B), G.seg(P.B, P.C), G.seg(P.A, P.C)].concat(cercles(q).map(function (c) { return { type: 'cercle', centre: c.c, rayon: c.r }; })) }; },
          decor: function (q, sous, sur) { numeroter(q).forEach(function (p, i) { MEP.svg('circle', { cx: p[0].toFixed(1), cy: p[1].toFixed(1), r: 11, fill: '#fff', stroke: '#1c2733' }, sur); G.ecrire(p, String(i + 1), sur); }); },
          etapes: function (q) { return [{ texte: 'Le cercle ' + (q.ordre.indexOf('inscrit') + 1) + ' touche chacun des trois côtés en un seul point.' }]; },
          explication: function () { return 'Le cercle inscrit est à l’intérieur du triangle et tangent à ses trois côtés.'; }
        },
        trace: {
          consigne: function (q) { return 'Trace le cercle inscrit dans le triangle ' + Q.dire(q, 'ABC') + '. ' + Q.DERNIER; },
          plan: function (q) { return { outils: ['crayon', 'gomme', 'equerre', 'compas'], modes: ['droite', 'segment'], objets: Q.triangle(q) }; },
          cible: function (q) { return { cercles: [Q.inscrit(q.P)] }; },
          etapes: Q.etapesInscrit,
          explication: function () { return 'Le centre du cercle inscrit est le point commun aux bissectrices.'; }
        }
      },
      aide: function (zone) {
        Q.aide(zone, Q.schemas.inscrit(), 'Un point situé dans un angle, à égale distance de ses deux côtés, est sur la bissectrice de cet angle.',
          ['Une distance à une droite se mesure sur la perpendiculaire : ici, IH.', 'I est sur la bissectrice de chaque angle du triangle EFG : il est à égale distance des trois côtés.', 'Le cercle de centre I qui passe par H touche alors les trois côtés : il est inscrit dans le triangle.', 'Pour tracer une bissectrice au compas : un arc centré au sommet coupe les deux côtés, puis deux arcs de même rayon centrés sur ces points se croisent sur la bissectrice.'], Q.PRATIQUE);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
