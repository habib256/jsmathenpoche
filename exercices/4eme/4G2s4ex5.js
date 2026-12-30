/*
 * 4G2s4ex5.js — « Distance d’un point à une droite, tangente »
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
    id: '4G2s4ex5',
    titre: 'Distance d’un point à une droite, tangente',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'figures', 'champs', 'formules', 'nombres-reels', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2cosinus'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { sans: ['sin', 'tan', 'asin', 'atan', 'π', '^', 'inverse', '×10^'] },
    remarques: { vide: 'Il faut tout compléter !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: {
      faux: 'Faux !', tronque: 'Faux ! Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Faux ! Regarde bien l’arrondi demandé !',
      nombre: function (q, r) { return MEP.g3.erreurs(exo.juger(q, r).fautes.length); }
    },
    // A sur la droite, B le point, C le pied de la perpendiculaire ; Q5 : E et son pied D
    tirer: function (numero, alea) {
      const T = MEP.t4;
      for (;;) {
        const q = { rang: numero, n: T.lettres(alea, []), cote: alea.signe(), sens: alea.signe(), tour: alea.entier(-8, 8) }, l = alea.parmi(2, 'KLMNRS'.split(''));
        if (numero === 1) { q.h = alea.entier(7, 23); q.m = alea.entier(21, 27); }
        else if (numero === 2) { q.h = alea.entier(17, 23); q.m = alea.entier(35, 41); }
        else if (numero === 3) { q.r = alea.entier(20, 35); q.m = alea.entier(25, 65); }
        else if (numero === 4) { q.h = alea.entier(7, 22); q.m = alea.entier(18, 26); }
        else { q.n.D = l[0]; q.n.E = l[1]; q.h = alea.entier(6, 7); q.h2 = q.h + alea.entier(1, 2); q.m = alea.entier(40, 55); q.m2 = alea.entier(20, 35); }
        const c = exo.calculs(q);
        if (!Object.keys(c).every(function (k) { return T.net(c[k].calcul, c[k].rang); })) continue;
        if (numero === 5) {
          const d = Number(MEP.arrondiReel(c.d1.calcul, 2).texte().replace(',', '.')) - Number(MEP.arrondiReel(c.d2.calcul, 2).texte().replace(',', '.'));
          if (Math.abs(d) < 0.1) continue; // deux distances nettement différentes
          q.proche = d < 0 ? 'B' : 'E';
        }
        return q;
      }
    },
    calculs: function (q) {
      if (q.rang === 3) return { d: { calcul: q.r + '/cos(' + q.m + ')', rang: 1 } };
      if (q.rang === 5) return { d1: { calcul: q.h + '×cos(' + (90 - q.m) + ')', rang: 2 }, d2: { calcul: q.h2 + '×cos(' + (90 - q.m2) + ')', rang: 2 } };
      return { d: { calcul: q.h + '×cos(' + (90 - q.m) + ')', rang: 1 } };
    },
    attendus: function (q) {
      const T = MEP.t4, noms = function (s) { const n = T.nom(q, s); return { noms: [n, n[1] + n[0]] }; }, a = exo.calculs(q);
      if (q.rang === 1) return { b: { calcul: String(90 - q.m), rang: 0 }, n1: noms('BC'), n2: noms('AB'), h: { calcul: String(q.h), rang: 0 }, b2: { calcul: String(90 - q.m), rang: 0 }, d: a.d };
      return q.rang === 5 ? Object.assign(a, { p: { noms: [q.n[q.proche]] } }) : a;
    },
    juger: function (q, r) { return MEP.t4.controler(r, exo.attendus(q)); },
    fautes: function (q, r) { return exo.juger(q, r).fautes; },
    verifier: function (q, r) {
      const j = exo.juger(q, r);
      if (j.code !== 'faux') return j.code;
      if (q.rang === 1 || q.rang === 5) return 'nombre';
      return j.codes.d === 'tronque' || j.codes.d === 'rang' ? j.codes.d : 'faux';
    },
    solution: function (q) {
      const s = {}, a = exo.attendus(q);
      Object.keys(a).forEach(function (k) { s[k] = a[k].noms ? a[k].noms[0] : MEP.t4.arrondiSaisi(a[k].calcul, a[k].rang); });
      return s;
    },
    exemples: function (q) {
      const s = exo.solution(q), avec = function (o) { return Object.assign({}, s, o); }, n = function (x) { return MEP.t4.nom(q, x); };
      if (q.rang === 1) return [[avec({ n1: n('CB'), n2: n('BA') }), 'juste'], [avec({ n1: n('AC') }), 'nombre'], [avec({ b: String(q.m), b2: String(q.m) }), 'nombre'], [avec({ d: '' }), 'incomplet'], [avec({ d: '3,' }), 'ecriture']];
      if (q.rang === 5) return [[avec({ p: q.n[q.proche === 'B' ? 'E' : 'B'] }), 'nombre'], [avec({ d1: '1', d2: '1' }), 'nombre'], [avec({ d2: '' }), 'incomplet']];
      const autre = q.rang === 3 ? q.r + '×cos(' + q.m + ')' : q.h + '×cos(' + q.m + ')', c = exo.calculs(q).d.calcul, v = MEP.reel(c), t = v.tronque(1), l = [[{ d: MEP.t4.arrondiSaisi(autre, 1) }, 'faux'], [{ d: '' }, 'vide'], [{ d: '7,' }, 'ecriture']];
      if (!t.egale(v.arrondi(1))) l.push([{ d: MEP.saisi(t) }, 'tronque']);
      return l;
    },
    consigne: function (q, champ) {
      const T = MEP.t4, n = function (s) { return T.nom(q, s); }, h = MEP.html, ligne = function (c) { return h('p', {}, c); }, cm = T.enCm;
      if (q.rang === 1) return [T.p('Complète pour trouver la distance d entre le point ' + q.n.B + ' et la droite (' + n('AC') + '), sachant que ' + T.egal(n('AB'), cm(q.h)) + '.'),
        ligne(T.f('ang(' + n('ABC') + ') = {b}"°"', champ)), ligne(T.f('cos(ang(' + n('ABC') + ')) = {n1}/{n2}', champ)), ligne(T.f('d = {h}×cos({b2}"°")', champ)), ligne([T.f('d ≈ {d} "cm"', champ), ' (au millimètre près)'])];
      if (q.rang === 5) return [T.p('Quel est le point le plus proche de la droite (d) : ' + q.n.B + ' ou ' + q.n.E + ' ?'), T.p('Arrondis les distances au centième.'),
        ligne(['Distance de ' + q.n.B + ' à (d) : ', T.unite(champ('d1'))]), ligne(['Distance de ' + q.n.E + ' à (d) : ', T.unite(champ('d2'))]), ligne(['Le point ', champ('p'), ' est le plus proche de (d).'])];
      const texte = q.rang === 2 ? 'Trouve la distance d entre le point ' + q.n.B + ' et la droite (d′), sachant que ' + T.egal(n('AB'), cm(q.h)) + '.'
        : q.rang === 3 ? 'La droite (d) est tangente en ' + q.n.C + ' au cercle de centre ' + q.n.B + ' et de rayon ' + cm(q.r) + '. Trouve la longueur ' + n('AB') + '.'
          : 'La droite (d) est tangente en ' + q.n.C + ' au cercle de centre ' + q.n.B + ', et ' + T.egal(n('AB'), cm(q.h)) + '. Trouve le rayon ' + n('BC') + ' de ce cercle.';
      return [T.p(texte), ligne([T.f((q.rang === 2 ? 'd' : n(q.rang === 3 ? 'AB' : 'BC')) + ' ≈ {d} "cm"', champ), ' (au millimètre près)'])];
    },
    saisie: { type: 'champs', max: 5, majuscules: true,
      touches: function (q) { return MEP.t4.DECIMAL.concat(q.rang === 1 ? [q.n.A, q.n.B, q.n.C].sort() : q.rang === 5 ? [q.n.B, q.n.E].sort() : []); },
      champs: function (q) {
        if (q.rang === 1) return { b: { etiquette: 'Mesure de l’angle' }, n1: { etiquette: 'Numérateur' }, n2: { etiquette: 'Dénominateur' }, h: { etiquette: 'Longueur' }, b2: { etiquette: 'Angle dans le cosinus' }, d: { etiquette: 'Distance d' } };
        return q.rang === 5 ? { d1: { etiquette: 'Première distance' }, d2: { etiquette: 'Deuxième distance' }, p: { etiquette: 'Point le plus proche' } } : { d: { etiquette: 'Longueur cherchée' } };
      } },
    explication: function (q) {
      const T = MEP.t4, n = function (s) { return T.nom(q, s); }, c = exo.calculs(q), val = function (k) { return T.arrondiSaisi(c[k].calcul, c[k].rang); };
      const compl = function (nom, m) { return T.f('ang(' + nom + ') = 90 − ' + m + ' = ' + (90 - m)); }, l = [];
      if (q.rang === 5) l.push(['Dans le triangle ' + n('ABC') + ' rectangle en ' + q.n.C + ', ', compl(n('ABC'), q.m), ' (en degrés) et ', T.f(n('BC') + ' = ' + c.d1.calcul + ' ≈ ' + val('d1')), '.'],
        ['Dans le triangle ' + n('AED') + ' rectangle en ' + q.n.D + ', ', compl(n('AED'), q.m2), ' et ', T.f(n('ED') + ' = ' + c.d2.calcul + ' ≈ ' + val('d2')), '.']);
      else {
        if (q.rang === 1) l.push(['Le triangle ' + n('ABC') + ' est rectangle en ' + q.n.C + ' : ses angles aigus sont complémentaires.']);
        else if (q.rang === 2) l.push(['On appelle ' + q.n.C + ' le pied de la perpendiculaire à (d′) passant par ' + q.n.B + ' : d = ' + n('BC') + ', et le triangle ' + n('ABC') + ' est rectangle en ' + q.n.C + '.']);
        else l.push(['La tangente (d) est perpendiculaire au rayon [' + n('BC') + '], donc le triangle ' + n('ABC') + ' est rectangle en ' + q.n.C + '.']);
        if (q.rang !== 3) l.push([compl(n('ABC'), q.m), ' (en degrés).']);
        l.push([T.f((q.rang < 3 ? 'd' : n(q.rang === 3 ? 'AB' : 'BC')) + ' = ' + c.d.calcul + ' ≈ ' + val('d')), '.']);
      }
      return l.map(T.ligne);
    },
    figure: function (q, zone) {
      const T = MEP.t4, G = MEP.g3, svg = G.feuille(zone, [0, 0, 600, 400], 'Figure de l’énoncé'), rad = Math.PI / 180, s = q.sens, k = q.cote;
      const point = function (r, m, cote) { return [r * Math.cos(m * rad) * s, r * Math.sin(m * rad) * cote]; };
      let P, ronds = [];
      if (q.rang === 5) {
        const B = point(q.h, q.m, k), E = [-point(q.h2, q.m2, k)[0], point(q.h2, q.m2, k)[1]];
        P = { A: [0, 0], B: B, C: [B[0], 0], E: E, D: [E[0], 0] };
      } else {
        const ab = q.rang === 3 ? q.r / Math.cos(q.m * rad) : q.h, B = point(ab, q.rang === 3 ? 90 - q.m : q.m, k);
        P = { A: [0, 0], B: B, C: [B[0], 0] };
        if (q.rang > 2) ronds = [['B', Math.abs(B[1])]];
      }
      P = T.tourner(P, q.tour);
      const f = T.cadrer(P, ronds, [80, 80, 440, 240]), W = f.P, bas = T.dehors(W.A, W.C, W.B, 22), oter = function (p) { return [-p[0], -p[1]]; };
      const nommer = function (r, v) { MEP.svg('text', { 'class': 'lettre', x: W[r][0] + v[0], y: W[r][1] + v[1], dy: '.35em', stroke: '#fff', 'stroke-width': 4, 'paint-order': 'stroke' }, svg, q.n[r]); };
      ronds.forEach(function (o) { T.cercle(svg, W[o[0]], o[1] * f.k); });
      const nomDroite = { 1: '', 2: '(d′)', 3: '(d)', 4: '(d)', 5: '(d)' }[q.rang];
      if (q.rang === 5) T.droite(svg, W.C, W.D, 60, 70, nomDroite, bas); else T.droite(svg, W.A, W.C, 55, 70, nomDroite, bas);
      const seg = function (a, b, t) { MEP.svg('path', Object.assign({ 'class': 'trait', d: 'M' + W[a].join(' ') + 'L' + W[b].join(' ') }, t ? { 'stroke-dasharray': '6 5' } : {}), svg); };
      seg('A', 'B');
      if (q.rang !== 2) { seg('B', 'C'); G.dessiner(svg, { points: T.renommer(q, W), lettres: false, droits: [T.nom(q, 'ACB')] }); }
      if (q.rang === 5) { seg('A', 'E'); seg('E', 'D'); G.dessiner(svg, { points: T.renommer(q, W), lettres: false, droits: [T.nom(q, 'ADE')] }); }
      Object.keys(W).forEach(function (r) { if (r !== 'C' || q.rang !== 2) MEP.croix(W[r][0], W[r][1], svg); });
      nommer('A', bas); nommer('B', q.rang > 2 && q.rang < 5 ? T.bout(W.A, W.B, 24) : oter(bas));
      if (q.rang !== 2) nommer('C', bas);
      if (q.rang === 5) { nommer('E', oter(bas)); nommer('D', bas); }
      if (q.rang === 3) { T.angle(svg, W.A, W.B, W.C, q.m + '°'); T.cotePlace(svg, W.B, W.C, W.A, T.enCm(q.r)); }
      else { T.angle(svg, W.B, W.A, W.C, q.m + '°'); T.cotePlace(svg, W.A, W.B, W.C, T.enCm(q.h)); }
      if (q.rang === 1) T.cotePlace(svg, W.B, W.C, W.A, 'd');
      if (q.rang === 5) { T.angle(svg, W.E, W.A, W.D, q.m2 + '°'); T.cotePlace(svg, W.A, W.E, W.D, T.enCm(q.h2)); }
    },
    aide: function (zone) {
      const T = MEP.t4, G = MEP.g3, P = { R: [50, 140], S: [270, 30], T: [270, 140] }, svg = G.feuille(zone, [0, 0, 400, 180], 'Triangle RST rectangle en T ; la droite (d) passe par R et T', 'schema');
      T.droite(svg, P.R, P.T, 40, 90, '(d)', [0, 20]);
      G.dessiner(svg, { points: P, polygones: ['RST'], droits: ['RTS'], lettres: { R: [0, 22], S: [0, -16], T: [0, 22] } });
      zone.append(MEP.html('ul', {}, [
        ['La distance du point S à la droite (d) est la longueur ST, où T est le point de (d) tel que (ST) soit perpendiculaire à (d).'],
        ['Si une droite est tangente en T à un cercle de centre S, alors elle est perpendiculaire au rayon [ST].'],
        ['Dans le triangle RST rectangle en T : ', T.f('cos(ang(RST)) = ST/RS'), ' (côté adjacent sur hypoténuse).'],
        ['Les deux angles aigus d’un triangle rectangle sont complémentaires : leur somme est égale à 90°.']].map(function (t) { return MEP.html('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
