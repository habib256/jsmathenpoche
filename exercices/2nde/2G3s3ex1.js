/*
 * 2G3s3ex1.js — « Composée de deux translations (découverte) »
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
    const P9 = [[0, 0], [14, 2], [18, 12], [-5, 23], [9, 25], [13, 35]]; // 1, 2, 3, puis leurs images 4, 5, 6 par une même translation
    const points = function (q) { const o = {}; q.l.forEach(function (n, i) { o[n] = P9[i]; }); return o; };
    return V.essaisSelon(V.exercice({
      id: '2G3s3ex1',
      titre: 'Composée de deux translations (découverte)',
      styles: ['exercices/2nde/2Gphrases'],
      questions: 5,
      modules: V.MODULES.concat('pieces'),
      preparer: function (alea) { // une seule figure pour tout l'exercice
        for (;;) {
          const p = [[alea.entier(1, 21), alea.entier(1, 8)]];
          const u = [alea.signe() * alea.entier(2, 7), alea.entier(-4, 4)], v = [alea.signe() * alea.entier(2, 7), alea.entier(-4, 4)], c = [alea.entier(1, 20), alea.entier(2, 8)];
          const plus = function (a, b) { return [a[0] + b[0], a[1] + b[1]]; };
          p.push(plus(p[0], u)); p.push(plus(p[1], v)); p.push(c); p.push(plus(c, u)); p.push(plus(p[4], v));
          if (Math.abs(u[0] * v[1] - u[1] * v[0]) >= 5 && V.separes(p.slice(3), [], p.slice(0, 3))) return { P: p, l: alea.parmi(6, 'ABCDEFGHIJ'.split('')) };
        }
      },
      tirer: function (numero, alea, partie) { return { P: partie.serie.P, l: partie.serie.l, numero: numero, ordre: alea.melange([0, 1, 2]), n: [alea.un(V.noms8('1254')), alea.un(V.noms8('2365'))] }; },
      page: function (q) {
        const n = function (t) { return V.n(q, t); }, C = q.P.slice(3), k = q.numero, trois = [[C[0], 0, 1], [C[1], 0, 2], [C[2], 0, 3]], P = points(q);
        if (k < 3) return {
          texte: ['Place la cocotte n° ' + (k + 1) + ', image de la cocotte n° ' + k + n(' dans la translation de vecteur $vec(' + (k === 1 ? '12' : '23') + ')$.')],
          items: [V.placerCocotte(q, { noms: '123', cocottes: trois.slice(0, k), fleches: [k === 1 ? '12' : '23'], but: C[k], numero: k + 1 })],
          exp: [n('Compte les carreaux pour aller de ' + (k === 1 ? '1 à 2' : '2 à 3')) + ', puis fais le même déplacement à partir du pied de la cocotte n° ' + k + '. La cocotte ne tourne pas.']
        };
        const fig = function (noms, fleches, teintes) { return V.scene(q, { noms: noms, cocottes: trois, fleches: fleches, teintes: teintes }); };
        if (k === 3) return {
          texte: ['Par quelle transformation semble-t-on passer de la cocotte n° 1 à la cocotte n° 3 ?'], items: [V.choix('reponse', 'translation', q.ordre.map(function (i) { return V.TRANSFORMATIONS[i]; }), { groupes: undefined })],
          fig: fig('123', []), apres: fig('123456', ['46'], [1]), exp: ['La cocotte n° 3 est dans la même position que la cocotte n° 1 : elle a glissé, sans tourner ni se retourner. Il semble que ce soit une translation.']
        };
        if (k === 5) return {
          texte: ['Bilan', n('Si 5 est l’image de 4 dans la translation de vecteur $vec(12)$ et si 6 est l’image de 5 dans la translation de vecteur $vec(23)$,'), n('alors 6 est l’image de 4 dans la translation de vecteur $vec({v})$.')],
          items: [V.vec(P, 'v', n('13'), n('46'))], fig: fig('123456', ['12', '23'], [0, 0]), apres: fig('123456', ['12', '23', '13', '46'], [0, 0, 1, 1]),
          exp: [n('La translation de vecteur $vec(12)$, suivie de la translation de vecteur $vec(23)$, est la translation de vecteur $vec(13)$.')]
        };
        const egale = V.egal(P, 'e', 'f', [n('13'), n('46')]), juger = egale.juger, utiles = ['13,46', '46,13', '31,64', '64,31'].map(n);
        const utile = Object.assign({}, egale, { justes: utiles.slice(1).map(function (t) { return t.split(','); }), faux: egale.faux.concat([[n('14'), n('36')]]), juger: function (v) { const c = juger(v); return c === 'juste' && utiles.indexOf(v.join()) < 0 ? 'utile' : c; } });
        return {
          texte: [n('Complète la démonstration.'), n('5 est l’image de 4 dans la translation de vecteur $vec(12)$ :'), n('on en déduit que {a} est un parallélogramme.'), n('Ainsi (14) // (25), 14 = 25, et le déplacement de 1 vers 4 se fait dans le même sens que celui de 2 vers 5.'),
            n('De même, 6 est l’image de 5 dans la translation de vecteur $vec(23)$,'), n('donc {b} est un parallélogramme.'), n('Ainsi (36) // (25), 36 = 25, et le déplacement de 3 vers 6 se fait dans le même sens que celui de 2 vers 5.'),
            n('On en déduit que (14) // (36), 14 = 36, et que le déplacement de 1 vers 4 se fait dans le même sens que celui de 3 vers 6.'), n('Autrement dit, {c} est un parallélogramme.'),
            n('Ainsi, $vec({e}) = vec({f})$'), n('et 6 est l’image de 4 dans la translation de vecteur $vec(13)$.')],
          items: [V.nom('a', n('1254')), V.nom('b', n('2365')), V.nom('c', n('1364')), utile],
          fig: fig('123456', []), apres: fig('123456', ['12', '45', '23', '56', '13', '46'], [0, 0, 1, 1, 2, 2]),
          exp: [n('Les trois parallélogrammes sont 1254, 2365 et 1364. Dans le dernier, $vec(13) = vec(46)$.')]
        };
      },
      remarques: { vide: function (q) { return !q ? 'Il faut répondre !' : q.numero < 3 ? 'Il faut placer la cocotte n° ' + (q.numero + 1) + ' dans le quadrillage !' : q.numero === 3 ? 'Il faut choisir une réponse !' : 'Il faut compléter la phrase !'; }, utile: 'Cette égalité est vraie, mais ce n’est pas celle qui sert ici : regarde la fin de la phrase !', facile: 'Oui, mais ce serait trop facile ! Utilise les points des deux translations données !' },
      messages: { place: 'Faux ! La cocotte n’est pas au bon endroit.' },
      aide: function (zone) {
        V.aideTranslation(zone);
        V.dire(zone, 'Sur le quadrillage, compte les carreaux du déplacement, puis refais le même chemin à partir du point repère. Un objet qui glisse ne tourne pas.');
      }
    }), function (q) { return q.numero === 3 ? 1 : 2; }); // question 3 : un seul essai, comme dans l'original
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
