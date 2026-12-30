/*
 * 4G3s5ex2.js — « Distance, Pythagore »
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
    const K = MEP.calculs43, n = K.nom;
    // Deux triangles rectangles de même hauteur AH, toutes les longueurs exactes au centième.
    const paires = function () {
      const l = [], t = K.triplets();
      t.forEach(function (u) { [0, 1].forEach(function (i) {
        const h = u[i], b = u[1 - i];
        if (h < 420 || h > 720 || b < 120 || b > 620) return;
        t.forEach(function (v) { [0, 1].forEach(function (j) { const c = v[1 - j]; if (v[j] === h && c >= 120 && c <= 620 && Math.abs(u[2] - v[2]) >= 40 && u[2] < 1000 && v[2] < 1000) l.push({ AH: h, AB: u[2], BH: b, AC: v[2], CH: c }); }); });
      }); });
      return l;
    };
    let PAIRES = null;
    const racine2 = function (a, b) { return '√(' + K.s(a) + '²−' + K.s(b) + '²)'; };
    return K.exercice({
      id: '4G3s5ex2',
      titre: 'Distance, Pythagore',
      calculatrice: { avec: ['√', '²'] },
      tirer: function (numero, alea) {
        const pose = function (q) { return Object.assign(q, { genre: 'nombre', miroir: alea.un([false, true]), tour: q.type === 'hauteur' ? alea.un([0, 180]) + alea.entier(-6, 6) : alea.un([0, 90, 180, 270]) + alea.entier(-20, 20) }); };
        for (;;) {
          if (numero < 3) { // on cherche AC
            const t = numero === 1 ? K.grandTriplet(alea) : K.grandTriangle(alea), i = alea.entier(0, 1), q = pose({ type: 'triangle', n: K.lettres(alea, 'ABC'), l: { BC: t[2], AB: t[i] }, tol: numero === 1 ? '' : '0,1' });
            q.calcul = racine2(t[2], t[i]); q.pieges = [K.s(t[2]) + '−' + K.s(t[i]), '√(' + K.s(t[2]) + '²+' + K.s(t[i]) + '²)'];
            if (numero === 1 || K.net(q)) return q;
            continue;
          }
          const q = pose({ type: 'hauteur', n: Object.assign({ H: 'H' }, K.lettres(alea, 'ABC')), tol: numero === 5 ? '' : '0,1' });
          if (numero === 5) {
            PAIRES = PAIRES || paires();
            const p = alea.un(PAIRES);
            q.l = { AB: p.AB, AC: p.AC, CH: p.CH }; q.ah = p.AH; q.calcul = racine2(p.AB, p.AH); q.pieges = [racine2(p.AC, p.CH), K.s(p.CH)];
            if (p.CH === p.BH) continue;
            return q;
          }
          let ab, ac, ah;
          if (numero === 3) {
            ah = 10 * alea.entier(50, 70);
            ab = 10 * Math.round(Math.sqrt(ah * ah + Math.pow(10 * alea.entier(20, 60), 2)) / 10); ac = 10 * Math.round(Math.sqrt(ah * ah + Math.pow(10 * alea.entier(20, 60), 2)) / 10);
          } else { // rectangle en A : la hauteur, arrondie au millimètre, reste en accord avec les deux autres longueurs
            const t = K.grandTriangle(alea), i = alea.entier(0, 1), bc = Math.sqrt(t[0] * t[0] + t[1] * t[1]);
            ab = t[i]; ac = t[1 - i]; ah = 10 * Math.round(ab * ac / bc / 10);
            if ([ab, ac].some(function (v) { return Math.abs(Math.sqrt(v * v - ah * ah) - v * v / bc) > 2; })) continue;
            q.droit = true;
          }
          if (Math.abs(ab - ac) < 50) continue;
          q.l = { AB: ab, AH: ah, AC: ac }; q.calcul = racine2(ab, ah); q.pieges = [racine2(ac, ah), K.s(ab) + '−' + K.s(ah)];
          if (K.net(q) && !MEP.comparerReels(MEP.saisi(MEP.arrondiReel(q.pieges[1], 1)), q.calcul, { tolerance: '0,1' }).match(/juste/)) return q;
        }
      },
      consigne: function (q, champ) {
        const N = function (r) { return n(q, r); }, d = K.donne(q, Object.keys(q.l));
        if (q.type === 'triangle') return [K.phrase(N('ABC') + ' est un triangle rectangle en ' + q.n.A + ' tel que ' + d.join(' et ') + '.'), K.distance(q, champ, 'C', 'AB'), K.precision(q)];
        return [K.phrase(q.ah ? N('BAH') + ' et ' + N('CAH') + ' sont deux triangles rectangles en H. On donne ' + d[1] + ', ' + d[0] + ' et ' + d[2] + '.'
          : '(' + N('AH') + ') est la hauteur issue de ' + q.n.A + ' du triangle ' + N('ABC') + (q.droit ? ', rectangle en ' + q.n.A : '') + '. On sait que ' + d[0] + ', ' + d[1] + ' et ' + d[2] + '.'),
          K.distance(q, champ, 'B', 'AH'), K.precision(q)];
      },
      explication: function (q) {
        const N = function (r) { return n(q, r); };
        if (q.type === 'triangle') return K.lignes([['La distance cherchée est ' + N('AC') + '.']].concat(K.pythagore(q, 'BAC', 'AC')));
        const l = [['La distance cherchée est ' + N('BH') + ', car (' + N('BH') + ') est perpendiculaire à (' + N('AH') + ').']];
        if (!q.ah) return K.lignes(l.concat(K.pythagore(q, 'AHB', 'BH')));
        const suite = Object.assign({}, q, { l: Object.assign({ AH: q.ah }, q.l) });
        return K.lignes(l.concat(K.pythagore(q, 'AHC', 'AH', ' = ' + K.s(q.ah)), K.pythagore(suite, 'AHB', 'BH')));
      },
      aide: function (zone) { K.aidePythagore(zone, [K.aideDistance + ' Ici, la distance de Z à la droite (LO) est LZ.'], [['S’il y a plusieurs triangles rectangles, commence par celui dont tu connais deux côtés.']]); }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/4G3s1calculs.js').then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
