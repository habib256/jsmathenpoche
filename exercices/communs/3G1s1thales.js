/*
 * exercices/communs/3G1s1thales.js — propriété de Thalès, triangles emboîtés et papillon : tirage exact, figure, situation, calculs (3G1s1, 3G1s2)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const U = MEP.thales3G1 = MEP.thales3G1 || {};
  const T = function () { return MEP.t4; }, H = function () { return MEP.thales4G2; };

  // Mêmes rôles que MEP.thales4G2 : A sommet, I sur (AB), J sur (AC), (IJ) // (BC). L en centièmes, tous exacts et différents.
  // papillon : A est entre B et I (et entre C et J) ; le rapport va de 0,6 à 1,5.
  U.tirer = function (alea, papillon) {
    if (!papillon) return H().tirer(alea);
    const t = T();
    for (;;) {
      const n = alea.un([6, 7, 8, 9, 11, 12, 13, 14, 15]), l = t.cotes(alea, 50, 120, 1), L = { AB: l[0] * 10, AC: l[1] * 10, BC: l[2] * 10, AI: l[0] * n, AJ: l[1] * n, IJ: l[2] * n };
      L.IB = L.AB + L.AI; L.JC = L.AC + L.AJ;
      const v = Object.keys(L).map(function (c) { return L[c]; });
      if (v.some(function (x, i) { return v.indexOf(x) !== i; })) continue;
      const B = [0, 0], C = MEP.polaire(0, 0, l[2], alea.un([0, 90, 180, 270]) + alea.entier(-8, 8)), A = MEP.g3.sommet(B, C, l[0], l[1], 1);
      const p = MEP.g3.cadrer([A, B, C, t.sur(A, B, -n / 10), t.sur(A, C, -n / 10)], [0, 0, 340, 270]);
      return { n: t.lettres(alea, ['I', 'J']), k: [n, 10], L: L, P: { A: p[0], B: p[1], C: p[2], I: p[3], J: p[4] }, papillon: true, unite: alea.un(['dm', 'm']) };
    }
  };
  U.figure = function (q, zone) {
    const t = T(), n = function (r) { return t.nom(q, r); };
    MEP.preuves4G2.figure(zone, { points: t.renommer(q, q.P), droites: (q.papillon ? ['BI', 'CJ'] : ['AB', 'AC']).concat('IJ', 'BC').map(n), depasse: 26, titre: 'Deux droites sécantes en ' + n('A') + ', coupées par les droites (' + n('IJ') + ') et (' + n('BC') + ')' });
  };
  // « Les droites (BI) et (CJ) sont sécantes en A. De plus, les droites (…) et (…) sont parallèles. » ; champs : p1 et p2 à écrire
  U.situation = function (q, champ, champs) {
    const t = T(), n = function (r) { return t.nom(q, r); }, d = function (r) { return '(' + n(r) + ')'; };
    return [t.p('Les droites ' + d('BI') + ' et ' + d('CJ') + ' sont sécantes en ' + n('A') + '.'),
      t.p(champs ? ['De plus, les droites ', H().serrer('(', champ('p1'), ')'), ' et ', H().serrer('(', champ('p2'), ')'), ' sont parallèles.'] : 'De plus, les droites ' + d('IJ') + ' et ' + d('BC') + ' sont parallèles.')];
  };

  /* ---------- Calcul détaillé ---------- */

  const RESTES = [['AI', 'AB', 'IB'], ['AJ', 'AC', 'JC']];
  // Lignes de calcul, de proche en proche, des données aux longueurs cherchées.
  U.calcul = function (q, cherche, donnees) {
    const n = function (r) { return T().nom(q, r); }, v = function (r) { return H().nombre(q.L[r]); }, connu = donnees.slice(), l = [], sait = function (r) { return connu.indexOf(r) >= 0; };
    const ligne = function (m, a, signe, b) { l.push(n(m) + ' = ' + n(a) + ' ' + signe + ' ' + n(b) + ' = ' + v(a) + ' ' + signe + ' ' + v(b) + ' = ' + H().mesure(q, m)); connu.push(m); };
    const restes = function () {
      RESTES.forEach(function (x) {
        const manque = x.filter(function (r) { return !sait(r); }), p = x[0], g = x[1], e = x[2];
        if (manque.length !== 1) return;
        if (q.papillon) { if (manque[0] === e) ligne(e, p, '+', g); else ligne(manque[0], e, '−', manque[0] === p ? g : p); }
        else if (manque[0] === g) ligne(g, p, '+', e); else ligne(manque[0], g, '−', manque[0] === p ? e : p);
      });
    };
    if (sait('IB') || sait('JC')) restes();
    const ref = H().PAIRES.filter(function (x) { return sait(x[0]) && sait(x[1]); })[0], voulus = cherche.concat(cherche.indexOf('IB') >= 0 ? ['AI', 'AB'] : [], cherche.indexOf('JC') >= 0 ? ['AJ', 'AC'] : []);
    H().PAIRES.forEach(function (x) {
      if (sait(x[0]) === sait(x[1])) return;
      const petit = !sait(x[0]), m = petit ? x[0] : x[1];
      if (voulus.indexOf(m) < 0) return;
      l.push(H().regle(q, m, petit ? x[1] : x[0], ref[petit ? 0 : 1], ref[petit ? 1 : 0])); connu.push(m);
    });
    if (cherche.some(function (r) { return !sait(r); })) restes();
    return l;
  };

  /* ---------- Aide ---------- */

  // Les deux configurations, avec les mêmes lettres : O, A, M alignés et O, B, N alignés deviennent R, U, S et R, V, T.
  U.aide = function (zone, plus) {
    const t = T(), h = MEP.html, f = MEP.fraction, d = h('div', { style: 'display:flex;flex-wrap:wrap;justify-content:center' });
    const un = function (titre, P, droites) { const z = h('div', { style: 'flex:1 1 240px;max-width:340px;text-align:center' }, [t.p(titre)]); MEP.preuves4G2.figure(z, { points: P, droites: droites, depasse: 22, large: 300, classe: 'schema', titre: titre }); d.append(z); };
    un('Triangles emboîtés', { R: [110, 0], S: [0, 150], T: [230, 150], U: [66, 60], V: [158, 60] }, ['RS', 'RT', 'UV', 'ST']);
    un('Papillon', { R: [110, 60], S: [0, 150], T: [230, 150], U: [165, 15], V: [50, 15] }, ['SU', 'TV', 'UV', 'ST']);
    zone.append(d, h('p', {}, ['Propriété de Thalès : si les droites (US) et (VT) sont sécantes en R et si les droites (UV) et (ST) sont parallèles, alors ', h('span', { style: 'white-space:nowrap' }, [f('RU', 'RS'), ' = ', f('RV', 'RT'), ' = ', f('UV', 'ST')]), '.']));
    [].concat(plus || []).forEach(function (x) { zone.append(t.p(x)); });
  };
  // Un quotient écrit deux fois ; deux dénominateurs croisés.
  U.pieges = function (s) { const a = Object.assign({}, s), b = Object.assign({}, s), x = s.d3; a.n3 = a.n2; a.d3 = a.d2; b.d3 = b.d2; b.d2 = x; return [[a, 'double'], [b, 'rapports']]; };
  U.places = function (q, donnees, cherche, debut) { // quotients avec les données remplacées, puis résultats
    return debut.concat(donnees ? { genre: 'rapports', p: debut.length ? 'v' : '', pose: H().PAIRES, valeurs: donnees } : [], cherche.map(function (r, i) { return { genre: 'resultat', nom: 'r' + (i + 1), vaut: q.L[r] }; }));
  };
  // Réponses sans « Donc » : « AI = … cm et BC = … cm. »
  U.libres = function (q, champ, l) { const m = []; l.forEach(function (r, i) { m.push((i ? ' et ' : '') + T().nom(q, r) + String.fromCharCode(160) + '= ', T().unite(champ('r' + (i + 1)), q.unite)); }); return T().p(m.concat('.')); };
  U.resultats = function (q, champ) { return H().resultats(q, champ, q.cherche.map(function (r, i) { return ['r' + (i + 1), r]; })); };
  // « AI/AB = AJ/AC = IJ/BC », avec les noms affichés
  U.egaux = function (q) { const t = T(), l = []; H().PAIRES.forEach(function (x, i) { if (i) l.push(' = '); l.push(MEP.fraction(t.nom(q, x[0]), t.nom(q, x[1]))); }); return MEP.html('span', { style: 'white-space:nowrap' }, l); };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
