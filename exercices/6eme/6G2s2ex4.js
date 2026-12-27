/*
 * 6G2s2ex4.js — « Construction de la parallèle ou de la perpendiculaire en 1 point »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G2figures', 'exercices/communs/6G2tracer']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const MODULES = ['figures'].concat(COMMUNS);
    // Les quatre figures d'origine, retrouvées par la direction de leurs droites. lignes : points alignés, par rang.
    const SERIES = [
      { questions: [1, 2], lignes: [[0, 1], [1, 2], [0, 2]] }, { questions: [3, 4], lignes: [[0, 1], [1, 2], [0, 2]] },
      { questions: [5, 6, 7], lignes: [[0, 3, 1], [1, 2, 4], [0, 4], [2, 3]] }, { questions: [8, 9, 10], lignes: [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]] }
    ];
    const points = function (serie) {
      const g = MEP.geo, coin = function (p, c1, q, c2) { return MEP.g2.croisement({ a: p, b: g.polaire(p, 100, c1) }, { a: q, b: g.polaire(q, 100, c2) }); };
      if (serie === 0) { const a = [250, 150], c = g.polaire(a, 225, -10); return [a, coin(a, 45, c, -60), c]; }
      if (serie === 1) { const a = [260, 170], c = g.polaire(a, 200, -20); return [a, coin(a, 90, c, -50), c]; }
      if (serie === 2) { const a = [190, 90], b = g.polaire(a, 340, 20), e = coin(a, 55, b, -40), c = g.milieu(b, e); return [a, b, c, coin(a, 20, c, -80), e]; }
      const a = [200, 170], d = g.polaire(a, 110, 100), c = coin(a, 20, d, 0); // rangs 0, 1, 2, 3 : points 1, 2, 3, 4
      return [a, coin(a, -20, d, -40), c, d];
    };

    const exo = {
      id: '6G2s2ex4',
      titre: 'Construction de la parallèle ou de la perpendiculaire en 1 point',
      modules: MODULES.concat('instruments'),
      messages: {
        point: function (q) { return 'Ta droite a la bonne direction, mais elle ne passe pas par le point ' + q.demandes[0].point + ' !'; },
        confusion: 'Tu confonds parallèle et perpendiculaire !',
        faux: 'Faux !'
      },
      tirer: function (numero, alea, partie) {
        const g2 = MEP.g2, geo = MEP.geo, serie = SERIES.map(function (s) { return s.questions.indexOf(numero) >= 0; }).indexOf(true), s = SERIES[serie], debut = numero === s.questions[0];
        const avant = partie && partie.precedentes || [], derniere = avant[avant.length - 1];
        // Dans une même série, la parallèle et la perpendiculaire alternent, et le point change.
        const rel = !debut && derniere ? (derniere.demandes[0].rel === 'par' ? 'perp' : 'par') : alea.un(['par', 'perp']);
        const pris = debut ? [] : avant.slice(-(numero - s.questions[0])).map(function (q) { return q.rang; });
        const P = points(serie).map(function (p) { return p.map(function (v) { return Math.round(v * 100) / 100; }); });
        const lettres = alea.lettres(P.length), choix = [], dernier = pris[pris.length - 1];
        const chercher = function (sauf) { P.forEach(function (p, i) {
          if (sauf.indexOf(i) >= 0) return;
          s.lignes.forEach(function (l, k) {
            if (l.indexOf(i) >= 0) return;
            const pied = geo.projete(p, P[l[0]], P[l[l.length - 1]]), d = geo.distance(p, pied);
            if (d > 25 && (rel === 'perp' ? d < 190 && g2.dans(pied, 25) && P.every(function (x) { return geo.distance(x, pied) > 18; }) : d < 300)) choix.push([i, k]);
          });
        }); };
        chercher(pris);
        if (!choix.length) chercher([dernier]); // tous les points restants sont trop loin des droites
        const c = alea.un(choix), deux = alea.parmi(2, s.lignes[c[1]]), noms = {};
        P.forEach(function (p, i) { noms[lettres[i]] = p; });
        const lignes = s.lignes.map(function (l) { return { a: P[l[0]], b: P[l[l.length - 1]] }; });
        return { rang: c[0], outils: ['crayon', 'gomme', 'equerre', 'requerre'], lignes: lignes.map(function (l) { return [l.a, l.b]; }), objets: g2.objetsPlan(noms, lignes),
          demandes: [{ rel: rel, P: P[c[0]], a: P[deux[0]], b: P[deux[1]], point: lettres[c[0]], droite: '(' + lettres[deux[0]] + lettres[deux[1]] + ')' }] };
      },
      aide: function (zone) {
        const h = MEP.html;
        zone.append(h('p', {}, 'Lis bien la consigne : parallèle ou perpendiculaire ? Repère la droite avec ses deux points, puis choisis l’instrument.'), h('p', {}, h('strong', {}, 'Une perpendiculaire, avec l’équerre :')));
        MEP.g2.schemaPerpendiculaire(zone);
        zone.append(h('p', {}, h('strong', {}, 'Une parallèle, avec la règle-équerre :')));
        MEP.g2.schemaParallele(zone, false);
        exo.regles(zone);
      }
    };
    Object.assign(exo, MEP.g2.exerciceTracer('libre', exo));
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
