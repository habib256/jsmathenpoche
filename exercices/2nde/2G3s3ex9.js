/*
 * 2G3s3ex9.js — « Composée de deux symétries centrales »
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
    const V = MEP.vecteurs2G3;
    const LIBRE = [[0, 0], [7, 2], [-9, 31], [9, -31], [5, 35]]; // 1 et 2 : centres ; 4 symétrique de 3 par rapport à 1 ; 5 de 4 par rapport à 2
    return V.essaisSelon(V.exercice({
      id: '2G3s3ex9',
      titre: 'Composée de deux symétries centrales',
      styles: ['exercices/2nde/2Gphrases'],
      questions: 5,
      modules: V.MODULES.concat('pieces'),
      toujoursExpliquer: true, // l'original donne la notation du vecteur aussi après une réponse juste
      preparer: function (alea) { // une seule figure pour tout l'exercice
        for (;;) {
          const a = [alea.entier(3, 19), alea.entier(2, 7)], b = [alea.entier(3, 19), alea.entier(2, 7)], c = [alea.entier(1, 20), alea.entier(2, 8)], tourner = function (p, o) { return [2 * o[0] - p[0], 2 * o[1] - p[1]]; };
          const d = tourner(c, a), e = tourner(d, b);
          if (a[1] !== b[1] && a[0] !== b[0] && V.separes([c, d, e], [0, 1, 0], [a, b])) return { P: [a, b, c, d, e], l: alea.parmi(5, 'ABCDEFGHIJ'.split('')) };
        }
      },
      tirer: function (numero, alea, partie) { return { P: partie.serie.P, l: partie.serie.l, numero: numero, ordre: alea.melange([0, 1, 2]) }; },
      page: function (q) {
        const n = function (t) { return V.n(q, t).replace(/§/g, '2'); }, C = q.P.slice(2), k = q.numero, trois = [[C[0], 0, 1], [C[1], 1, 2], [C[2], 0, 3]], P = {}, l = q.l;
        l.forEach(function (x, i) { P[x] = LIBRE[i]; });
        if (k < 3) return {
          texte: ['Place la cocotte n° ' + (k + 1) + ', symétrique de la cocotte n° ' + k + n(' par rapport au point ' + k + '.')],
          items: [V.placerCocotte(q, { noms: '12', cocottes: trois.slice(0, k), but: C[k], tour: k === 1, numero: k + 1, boutons: ['gauche', 'retourner', 'basculer'] })],
          exp: [n('Le point ' + k + ' est le milieu du segment qui joint les pieds des deux cocottes.') + ' La cocotte a fait un demi-tour : elle est retournée de gauche à droite et de haut en bas.']
        };
        const fig = function (noms, fleches) { return V.scene(q, { noms: noms, cocottes: trois, fleches: fleches, teintes: [0, 1] }); }, apres = fig('12345', ['12', '35']);
        if (k === 3) return {
          texte: ['Par quelle transformation semble-t-on passer de la cocotte n° 1 à la cocotte n° 3 ?'], items: [V.choix('reponse', 'translation', q.ordre.map(function (i) { return V.TRANSFORMATIONS[i]; }), { groupes: undefined })],
          fig: fig('12', []), apres: apres, exp: ['Après deux demi-tours, la cocotte n° 3 est dans la même position que la cocotte n° 1. Il semble que ce soit une translation.']
        };
        const jeu = function (sol, justes, juger, faux) { return { sol: sol, justes: justes, juger: juger, faux: faux }; }, a = l[0], b = l[1], c = l[2], e = l[4], deux = function (x, y) { return [x + y, y + x]; };
        const lu = function (t) { return /^[A-Z]{2}$/.test(t) && t[0] !== t[1] && l.indexOf(t[0]) >= 0 && l.indexOf(t[1]) >= 0; }, est = function (t, x, y) { return deux(x, y).indexOf(t) >= 0; };
        if (k === 4) return {
          texte: [n('Complète la démonstration. Si 4 et 5 sont les symétriques respectifs de 3 et 4 par rapport à 1 et 2, alors, d’après le théorème des milieux, 5 est l’image de 3 dans la translation qui se fait :'),
            '– parallèlement à la droite ({d}),', '– dans le sens de {s} vers {t},', '– d’une longueur égale à {m}.'],
          items: [
            Object.assign({ genre: 'vec', champs: ['d'] }, jeu([a + b], [[b + a]], function (v) { return !lu(v[0]) ? 'ecriture' : est(v[0], a, b) ? 'juste' : est(v[0], c, e) ? 'utile' : 'faux'; }, [[a + c], [c + e], [a]])),
            Object.assign({ genre: 'lettre', un: true, champs: ['s', 't'] }, jeu([a, b], [], function (v) { return v.some(function (x) { return l.indexOf(x) < 0; }) ? 'ecriture' : v.join('') === a + b ? 'juste' : v.join('') === c + e ? 'utile' : 'faux'; }, [[b, a], [c, e]])),
            Object.assign({ genre: 'longueur', champs: ['m'] }, jeu(['2' + a + b], [['2' + b + a], ['2×' + a + b], [a + b + '×2'], [b + a + '2']], function (v) {
              const m = /^(?:(\d)×?)?([A-Z]{2})$/.exec(v[0].replace(/^([A-Z]{2})×?(\d)$/, '$2$1')); // « AB2 » : accepté aussi par l'original
              return !m || !lu(m[2]) ? 'longueur' : m[1] === '2' && est(m[2], a, b) ? 'juste' : (!m[1] || m[1] === '1') && est(m[2], c, e) ? 'utile' : 'faux';
            }, [[a + b], ['3' + a + b], [c + e], ['2'], ['2' + a + c]]))
          ],
          touches: l.slice().sort().concat('1', '2', '3', '×'),
          fig: fig('12345', []), apres: apres,
          exp: [n('Dans le triangle 345, 1 est le milieu de [34] et 2 est le milieu de [45] : (12) est parallèle à (35) et 35 = § × 12. Le vecteur de cette translation est $vec(12)+vec(12)$. On le note § $vec(12)$.')]
        };
        return {
          texte: ['Bilan', n('Si 4 et 5 sont les symétriques respectifs de 3 et 4 par rapport à 1 et 2, alors 5 est l’image de 3 dans la translation de vecteur $vec(12)+vec(12)$, que l’on note :'), '{k} $vec({v})$'],
          items: [Object.assign({ genre: 'chiffre', genres: ['chiffre', 'vec'], champs: ['k', 'v'] }, jeu(['2', a + b], [], function (v) {
            if (!/^\d$/.test(v[0]) || !lu(v[1])) return 'ecriture';
            return v[0] === '2' && v[1] === a + b ? 'juste' : v[0] === '1' && v[1] === c + e ? 'utile' : 'faux';
          }, [['2', b + a], ['3', a + b], ['1', c + e], ['2', c + e]]))],
          touches: l.slice().sort().concat('1', '2', '3'),
          fig: fig('12345', []), apres: apres,
          exp: [n('La composée des symétries de centre 1, puis de centre 2, est la translation de vecteur § $vec(12)$. Attention à l’ordre : de 1 vers 2.')]
        };
      },
      remarques: { vide: function (q) { return !q ? 'Il faut répondre !' : q.numero < 3 ? 'Il faut placer la cocotte n° ' + (q.numero + 1) + ' dans le quadrillage !' : q.numero === 3 ? 'Il faut choisir une réponse !' : 'Il faut compléter la phrase !'; }, ecriture: 'Ta réponse est mal écrite ! Utilise seulement les points de la figure : deux points pour une droite ou un vecteur, un seul pour un point.',
        utile: function (q) { return 'C’est vrai, mais utilise d’autres points que ' + (q ? q.l[2] + ' et ' + q.l[4] : 'ceux-là') + ' dans ta réponse !'; }, longueur: 'La longueur est mal écrite ! Écris-la avec un nombre et le nom d’un segment, sans crochets.' },
      messages: { place: 'Faux ! La cocotte est bien tournée, mais elle n’est pas au bon endroit.', tournee: 'Faux ! La cocotte n’est pas dans la bonne position : tourne-la avec les boutons.' },
      aide: function (zone) {
        V.dessiner(zone, { P: { R: [40, 130], S: [150, 30], T: [350, 130], U: [95, 80], K: [250, 80] }, taille: [390, 160], tour: 'RST', codes: { RU: 1, US: 1, SK: 2, KT: 2 }, fleches: ['UK', 'RT'], teintes: [0, 1], titre: 'Triangle RST, U milieu de [RS], K milieu de [ST]' });
        V.puces(zone, ['S est le symétrique de R par rapport à U : U est le milieu de [RS]. Une figure et sa symétrique se correspondent par un demi-tour.', 'Théorème des milieux : la droite qui joint les milieux de deux côtés d’un triangle est parallèle au troisième côté, et le segment qui les joint mesure la moitié de ce côté.', 'Ici, le trajet de R à T a la même direction et le même sens que le trajet de U à K, mais il est deux fois plus long.']);
      }
    }), function (q) { return q.numero === 3 ? 1 : 2; }); // question 3 : un seul essai, comme dans l'original
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
