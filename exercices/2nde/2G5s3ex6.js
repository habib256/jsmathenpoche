/*
 * 2G5s3ex6.js — « Angle de 90° et quadrillages »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/2G5s3rotations']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const R = MEP.rot2G5, CHAMPS = ['p1', 'p2', 'p3'], TYPES = [1, 2, 3, 3, 4, 4, 5, 5, 6, 6];
    const lire = function (r, i) { return r[CHAMPS[i]] ? MEP.lirePoints(r[CHAMPS[i]])[0] : null; }, meme = function (a, b) { return R.dist(a, b) < 0.01; };
    const tourner = function (O, p, sens) { const x = p[0] - O[0], y = p[1] - O[1]; return sens === 'direct' ? [O[0] + y, O[1] - x] : [O[0] - y, O[1] + x]; };
    const essai = function (numero, alea) {
      const t = TYPES[numero - 1], e = alea.entier, O = t === 5 ? [e(6, 7), e(5, 6)] : [e(5, 8), e(4, 7)], p = function () { return [e(0, 12), e(0, 9)]; }, sens = R.sens(alea);
      let P = [p(), p()];
      if (t === 1) P[1] = [P[1][0], P[0][1]];
      if (t === 2) P[1] = [P[0][0], P[1][1]];
      const dx = Math.abs(P[0][0] - P[1][0]), dy = Math.abs(P[0][1] - P[1][1]);
      if (t < 4) {
        if (t !== 2 && dx < 2 || t !== 1 && dy < 2 || R.loin(O, P[0], P[1]) <= 4 / 3) return null;
      } else if (t === 4) { // angle droit en A, côtés sur le quadrillage
        P = [P[0], [P[1][0], P[0][1]], [P[0][0], e(0, 9)]];
        if (dx < 3 || Math.abs(P[2][1] - P[0][1]) < 3 || P.some(function (a, i) { return R.auSegment(O, a, P[(i + 1) % 3]) <= 4 / 3; })) return null;
      } else {
        P.push(p());
        const c = P.map(function (a, i) { return [a, P[(i + 1) % 3]]; });
        if (c.some(function (s) { return Math.abs(s[0][0] - s[1][0]) < 2 && Math.abs(s[0][1] - s[1][1]) < 2; }) || P.some(function (a, i) { return R.loin(a, P[(i + 1) % 3], P[(i + 2) % 3]) <= 7 / 3; })) return null;
        if (P.some(function (a, i) { const b = P[(i + 1) % 3], d = P[(i + 2) % 3]; return (b[0] - a[0]) * (d[0] - a[0]) + (b[1] - a[1]) * (d[1] - a[1]) === 0; })) return null;
        if (t === 5) { const k = R.circonscrit(P); if (R.dist(O, k.centre) <= k.rayon + 0.5) return null; }
        if (t === 6 && (!R.dedans(O, P) || c.some(function (s) { return R.loin(O, s[0], s[1]) <= 2 / 3; }) || P.some(function (a, i) { const b = P[(i + 1) % 3]; return Math.abs(a[0] - b[0]) < 2 || Math.abs(a[1] - b[1]) < 2; }))) return null;
      }
      const I = P.map(function (a) { return tourner(O, a, sens); }), bas = t === 5 ? 11 : 10;
      if (!I.every(function (a) { return a[0] >= 0 && a[0] <= 13 && a[1] >= 0 && a[1] <= bas; }) || P.concat(I, [O]).some(function (a) { return R.dist(a, [13, 0]) <= 3; })) return null;
      const l = alea.lettres(P.length + 1);
      return { type: t, O: O, sens: sens, pts: P, images: I, nomO: l[0], noms: l.slice(1), nomsImages: l.slice(1).map(function (n) { return n + '’'; }) };
    };
    const exo = {
      id: '2G5s3ex6',
      titre: 'Angle de 90° et quadrillages',
      questions: 10,
      essais: 2,
      modules: ['quadrillage', 'transformations', 'exercices/communs/6G5', 'exercices/communs/2G5s3rotations'],
      remarques: { vide: function (q) { return 'Il faut placer les ' + (q.pts.length === 2 ? 'deux' : 'trois') + ' points !'; }, incomplet: function (q) { return 'Il faut placer les ' + (q.pts.length === 2 ? 'deux' : 'trois') + ' points !'; } },
      messages: { sens: 'Tu n’as pas tourné dans le bon sens !', noms: 'Tu as échangé les noms des points !', un: 'Un seul point est bien placé !', deux: 'Deux points sont bien placés !', faux: 'Faux !' },
      // Q1 : segment horizontal ; Q2 : vertical ; Q3-4 : oblique ; Q5-6 : triangle rectangle ; Q7-8 : triangle quelconque ; Q9-10 : centre dans le triangle
      tirer: function (numero, alea) { for (;;) { const q = essai(numero, alea); if (q) return q; } },
      verifier: function (q, r) {
        const p = q.pts.map(function (a, i) { return lire(r, i); }), n = p.filter(Boolean).length;
        if (!n) return 'vide';
        if (n < p.length) return 'incomplet';
        const b = p.filter(function (a, i) { return meme(a, q.images[i]); }).length;
        if (b === p.length) return 'juste';
        if (p.every(function (a, i) { return meme(a, tourner(q.O, q.pts[i], q.sens === 'direct' ? 'indirect' : 'direct')); })) return 'sens';
        if (q.images.every(function (a) { return p.some(function (c) { return meme(a, c); }); })) return 'noms';
        return b === 1 ? 'un' : b === 2 ? 'deux' : 'faux';
      },
      fautes: function (q, r) { return CHAMPS.slice(0, q.pts.length).filter(function (c, i) { const p = lire(r, i); return p && !meme(p, q.images[i]); }); },
      solution: function (q) { return q.images.reduce(function (s, p, i) { s[CHAMPS[i]] = MEP.ecrirePoints([p]); return s; }, {}); },
      explication: function (q) {
        const d = [q.pts[0][0] - q.O[0], q.pts[0][1] - q.O[1]], c = function (n) { return n + (n > 1 ? ' carreaux' : ' carreau'); }, l = [];
        const dire = function (x, y) { return [x ? c(Math.abs(x)) + (x > 0 ? ' vers la droite' : ' vers la gauche') : '', y ? c(Math.abs(y)) + (y > 0 ? ' vers le bas' : ' vers le haut') : ''].filter(Boolean).join(' et '); }, i = [q.images[0][0] - q.O[0], q.images[0][1] - q.O[1]];
        l.push('De ' + q.nomO + ' à ' + q.noms[0] + ' : ' + dire(d[0], d[1]) + '. Après un quart de tour dans le sens ' + q.sens + ', de ' + q.nomO + ' à ' + q.nomsImages[0] + ' : ' + dire(i[0], i[1]) + '.');
        l.push(q.pts.length === 2 ? 'On fait de même pour ' + q.nomsImages[1] + '.' : 'On fait de même pour ' + q.nomsImages[1] + ' et ' + q.nomsImages[2] + '.');
        return l.map(function (t) { return MEP.html('p', {}, t); });
      },
      consigne: function (q) {
        const deux = q.pts.length === 2, n = q.noms, i = q.nomsImages, fin = ' par la rotation de centre ' + q.nomO + ', d’angle 90°, dans le sens ' + q.sens + ' (indiqué par la flèche).';
        return [MEP.html('p', {}, deux ? 'Place les points ' + i.join(' et ') + ' pour que le segment [' + i.join('') + '] soit l’image du segment [' + n.join('') + ']' + fin : 'Place les points ' + i[0] + ', ' + i[1] + ' et ' + i[2] + ' pour que le triangle ' + i.join('') + ' soit l’image du triangle ' + n.join('') + fin),
          MEP.html('p', {}, i.slice(0, -1).join(', ') + ' et ' + i[i.length - 1] + ' sont les images respectives de ' + n.slice(0, -1).join(', ') + ' et ' + n[n.length - 1] + '.')];
      },
      saisie: function (q) {
        const tri = q.pts.length === 3, noms = q.pts.map(function (p, i) { return { p: p, nom: q.noms[i] }; }).concat([{ p: q.O, nom: q.nomO }]);
        const base = MEP.g5.fondGrille([], noms, tri, q.images, { colonnes: 13, lignes: 11, traits: tri ? [] : [[q.pts[0], q.pts[1]]] });
        return { type: 'quadrillage', colonnes: 13, lignes: 11, champs: q.nomsImages.reduce(function (s, n, i) { s[CHAMPS[i]] = { genre: 'point', etiquette: n }; return s; }, {}),
          fond: function (g, place) { base.apply(this, arguments); R.fleche(g, place(12, 1.1), q.sens); } };
      },
      figure: function (q, zone, champ) { zone.append(champ('quadrillage')); },
      aide: function (zone) {
        const d = MEP.html('div', { style: 'max-width:420px;margin:0 auto' });
        zone.append(d);
        MEP.dessinerQuadrillage(d, { colonnes: 9, lignes: 7, titre: 'F est l’image de E par la rotation de centre I, d’angle 90°, dans le sens direct',
          fond: MEP.formes([['segment', [3, 5], [7, 5]], ['segment', [7, 5], [7, 4]], ['segment', [3, 5], [3, 1]], ['segment', [3, 1], [2, 1]], ['point', [3, 5]], ['point', [7, 4]], ['point', [2, 1]], ['texte', [2.5, 5.5], 'I'], ['texte', [7.5, 3.6], 'E'], ['texte', [1.5, 0.6], 'F']]) });
        R.puces(zone, ['De I à E : 4 carreaux vers la droite et 1 carreau vers le haut.', 'Quart de tour dans le sens direct : « vers la droite » devient « vers le haut », « vers le haut » devient « vers la gauche ».', 'De I à F : 4 carreaux vers le haut et 1 carreau vers la gauche.']);
        R.aideSens(zone);
      }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
