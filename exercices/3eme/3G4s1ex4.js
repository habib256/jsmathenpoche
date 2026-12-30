/*
 * 3G4s1ex4.js — « Angles au centre et angles inscrits »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/3G4s1cercle']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const C = MEP.cercle3G4;
    const autour = function (premier, l) { return [premier].concat(l.filter(function (x) { return x !== premier && x !== C.retourne(premier); })); };
    return C.exercice({
      id: '3G4s1ex4',
      titre: 'Angles au centre et angles inscrits',
      questions: 10,
      tirer: function (numero, alea) {
        const q = { numero: numero, pts: numero === 1 ? { A: alea.entier(0, 40), B: alea.entier(80, 130), C: alea.entier(190, 215), D: alea.entier(270, 320) } : numero === 2 ? { A: 10, B: 75, C: 150, D: 215, E: 300 } : C.six(alea) };
        if (numero === 2) {
          const n = alea.entier(3, 5);
          q.angles = alea.melange(alea.parmi(n, C.centres(q.pts)).concat(alea.parmi(8 - n, C.tousInscrits(q.pts))).map(function (a) { return alea.un([a, C.retourne(a)]); }));
        } else if (numero > 8) { const b = alea.entier(20, 70); q.pts = { A: 0, B: b, C: alea.entier(110, 160), D: b + 150, E: 270 }; } else if (numero > 2) {
          const l = C.centres(q.pts).filter(function (x) { const e = Math.abs(q.pts[x[0]] - q.pts[x[2]]); return Math.abs(e - 180) > 4; });
          q.centre = alea.un(l);
          q.inscrit = alea.un(C.duCentre(q.pts, q.centre[0], q.centre[2]));
          if (alea.entier(0, 1)) { q.centre = C.retourne(q.centre); q.inscrit = C.retourne(q.inscrit); }
        }
        return q;
      },
      page: function (q) {
        const n = q.numero, pts = q.pts, L = Object.keys(pts), lettres = L.concat('O').sort(), fig = function (o) { return C.cercle(pts, o); }, avec = function (a, b) { return Object.assign({}, a, C.si(b)); };
        if (n === 1) return { fig: fig(C.si(Object.assign({}, C.marque('AOB', '1'), C.marque('ACD', '2')))), lettres: lettres, texte: ['A, B, C et D sont quatre points du cercle de centre O.', 'Nomme un angle au centre et un angle inscrit.', '{a} est un angle au centre.', '{b} est un angle inscrit.'],
          att: { a: C.angle(C.centres(pts)), b: C.angle(['ACD'].concat(C.tousInscrits(pts))) }, exp: 'Par exemple, ^AOB^ est un angle au centre et ^ACD^ est un angle inscrit. Il y avait 6 angles au centre et 12 angles inscrits possibles.' };
        if (n === 2) {
          const att = {}, noms = {}, choix = [['centre', 'au centre'], ['inscrit', 'inscrit']];
          q.angles.forEach(function (a, i) { att['c' + i] = Object.assign(C.liste(a[1] === 'O' ? 'centre' : 'inscrit', choix), { boutons: true }); noms['c' + i] = 'Angle ' + a; });
          return { fig: fig({}), texte: ['Les points A, B, C, D et E sont sur le cercle de centre O. Indique si chaque angle est un angle au centre ou un angle inscrit.'].concat(q.angles.map(function (a, i) { return '^' + a + '^ : {c' + i + '}'; })), att: att, noms: noms,
            exp: 'Un angle au centre a pour sommet O, la lettre du milieu de son nom. Les autres angles ont pour sommet un point du cercle : ce sont des angles inscrits.' };
        }
        const tous = q.centre && C.duCentre(pts, q.centre[0], q.centre[2]);
        if (n === 3 || n === 5) return { fig: fig(avec(C.marque(q.centre, '1'), C.marque(q.inscrit, '2'))), lettres: lettres, texte: ['Les points A, B, C, D, E et F sont sur le cercle de centre O. Complète la phrase :', '{a} est un angle inscrit qui intercepte le même arc que l’angle au centre ^' + q.centre + '^.'], att: { a: C.angle(autour(q.inscrit, tous)) },
          exp: 'Une réponse possible : ^' + q.inscrit + '^. Il y avait ' + (tous.length > 1 ? tous.length + ' réponses possibles.' : 'une seule réponse possible.') };
        if (n === 4 || n === 6) return { fig: fig(avec(C.marque(q.inscrit, '1'), C.marque(q.centre, '2'))), lettres: lettres, texte: ['Les points A, B, C, D, E et F sont sur le cercle de centre O. Complète la phrase :', '{a} est l’angle au centre associé à l’angle inscrit ^' + q.inscrit + '^.'], att: { a: C.angle(q.centre) },
          exp: 'L’angle inscrit ^' + q.inscrit + '^ intercepte l’arc d’extrémités ' + q.inscrit[0] + ' et ' + q.inscrit[2] + '. L’angle au centre qui intercepte le même arc est ^' + q.centre + '^.' };
        if (n < 9) {
          const autres = tous.filter(function (x) { return x !== q.inscrit && x !== C.retourne(q.inscrit); });
          return { fig: fig(avec(C.marque(q.inscrit, '1'), C.marque(autres[0], '2'))), lettres: lettres, texte: ['Les points A, B, C, D, E et F sont sur le cercle de centre O. Complète la phrase :', 'L’angle inscrit {a} intercepte le même arc que l’angle inscrit ^' + q.inscrit + '^.'], att: { a: C.angle(autres) },
            juger: function (r) { return r.a === q.inscrit || r.a === C.retourne(q.inscrit) ? 'meme' : ''; }, plus: [[{ a: q.inscrit }, 'meme']],
            exp: 'Une réponse possible : ^' + autres[0] + '^. ' + (autres.length > 1 ? 'Il y a ' + autres.length + ' autres angles inscrits qui interceptent le même arc que ^' + q.inscrit + '^.' : 'Il n’y a qu’un seul autre angle inscrit qui intercepte le même arc que ^' + q.inscrit + '^.') };
        }
        const trois = n === 10, sol = trois ? ['ACB', 'ADB', 'AEB'] : ['ACB', 'ADB'], att = {}, noms = ['a', 'b', 'c'].slice(0, sol.length), T = C.tousInscrits(pts), o = {};
        sol.forEach(function (s, i) { att[noms[i]] = C.angle(autour(s, T)); Object.assign(o, C.marque(s, String(i + 1))); });
        return { fig: fig(C.si(o)), lettres: lettres, texte: ['Les points A, B, C, D et E sont sur le cercle de centre O. Complète la phrase :', trois ? 'Les angles inscrits {a}, {b} et {c} interceptent le même arc de cercle.' : 'Les angles inscrits {a} et {b} interceptent le même arc de cercle.'], att: att,
          juger: function (r) {
            const l = noms.map(function (x) { return r[x][0] > r[x][2] ? C.retourne(r[x]) : r[x]; });
            if (l.some(function (x, i) { return l.indexOf(x) !== i; })) return 'distincts';
            if (l.some(function (x) { return T.indexOf(x) < 0; })) return '';
            const m = C.memeArc(pts, l[0]);
            return l.some(function (x) { return m.indexOf(x) < 0; }) ? 'faux' : '';
          },
          plus: [[Object.assign({ a: 'ACB', b: 'BCA' }, trois ? { c: 'ADB' } : {}), 'distincts'], [Object.assign({ a: 'ACB', b: 'CAB' }, trois ? { c: 'ADB' } : {}), 'faux']],
          exp: trois ? 'Une réponse possible : ^ACB^, ^ADB^ et ^AEB^ interceptent l’arc d’extrémités A et B. Il y avait quatre autres réponses, une par arc entre deux points voisins.' : 'Une réponse possible : ^ACB^ et ^ADB^ interceptent l’arc d’extrémités A et B. Il y avait beaucoup d’autres réponses.' };
      },
      remarques: { meme: 'Tu as choisi le même angle !', distincts: 'Les angles doivent être différents ! ^ABC^ et ^CBA^ désignent le même angle.'.replace(/\^/g, '') },
      aide: function (zone, c) {
        C.vocabulaire(zone);
        if (c && c.question && c.question.numero > 6) { C.schema(zone, Object.assign({}, C.marque('PLK', '1'), C.marque('PMK', '2'))); zone.append(C.p('Les angles inscrits ^PLK^ et ^PMK^ interceptent le même arc : leurs côtés passent par P et K, et leurs sommets sont du même côté de la corde [PK].')); }
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
