/*
 * 4N6s2ex7.js — « Problèmes « pièges » »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.problemes6N5.T(n); };
  const d = function (n, r) { return MEP.decimal(n, r); };
  // Les questions vont par deux : la seconde repart du résultat de la première.
  // v : valeur de départ ; t et u : premier et second pourcentages ; s et z : 1 pour une hausse, −1 pour une baisse
  const varier = function (v, t, s) { return MEP.nb(v).fois(100 + s * t).divise(100); };
  const milieu = function (q) { return varier(q.v, q.t, q.s); };
  const fin = function (q) { return varier(milieu(q), q.u, q.z); };
  const suite = function (i) { return function (alea, partie) { return Object.assign({}, partie.serie[i]); }; };
  const calcul = function (q, u, avant, apres, t, s) {
    const n = 100 + s * t;
    return [n + ' % de ' + T(avant) + ' ' + u + ' : ', MEP.fractions.fr(n, 100), ' × ' + T(avant) + ' = ' + T(apres) + '. '];
  };
  const premiere = function (o) {
    return {
      tirer: suite(o.paire),
      texte: function (q) { return o.enonce(q).concat('Réponse : {reponse} ' + o.unite); },
      reponses: function (q) { return { reponse: [milieu(q), 'Ta réponse', o.unite === '€' ? 'prix' : ''] }; },
      dire: function (q) { return ['100 ' + (q.s > 0 ? '+ ' : '− ') + q.t + ' = ' + (100 + q.s * q.t) + ' : on calcule ' + (100 + q.s * q.t) + ' % de la quantité de départ.', calcul(q, o.unite, MEP.nb(q.v), milieu(q), q.t, q.s).concat(o.phrase + ' ' + (o.unite === '€' ? MEP.problemes6N5.prix(milieu(q)) : T(milieu(q))) + ' ' + o.unite + '.')]; }
    };
  };
  const seconde = function (o) {
    return {
      tirer: suite(o.paire),
      texte: function (q) { const e = o.enonce(q); return [e[0], '1) ' + e[1] + ' {un} ' + o.unite, '2) ' + e[2] + ' {deux}']; },
      reponses: function (q) { return { un: [fin(q), 'Réponse à la première question', o.unite === '€' ? 'prix' : ''], deux: ['non', 'Réponse à la deuxième question', 'choix', MEP.n6.OUI] }; },
      dire: function (q) { return [['1) '].concat(calcul(q, o.unite, milieu(q), fin(q), q.u, q.z), 'La réponse est ' + (o.unite === '€' ? MEP.problemes6N5.prix(fin(q)) : T(fin(q))) + ' ' + o.unite + '.'), '2) NON. ' + o.raison(q)]; }
    };
  };
  // Deux groupes réunis : a élèves dont t %, puis b élèves dont u %
  const compter = function (q) { return (q.a * q.t + q.b * q.u) / 100; };
  const reunir = function (o) {
    return {
      tirer: o.tirer, texte: o.texte,
      reponses: function (q) { return { reponse: [MEP.n6.arrondi(100 * compter(q), q.a + q.b, 1)] }; },
      pieges: function (q) {
        const bon = MEP.saisi(MEP.n6.arrondi(100 * compter(q), q.a + q.b, 1)), l = MEP.n6.approches(100 * compter(q), q.a + q.b, 1, 0);
        [MEP.nb(q.t + q.u), d(5 * (q.t + q.u), 1)].forEach(function (n) { const t = MEP.saisi(n); if (t !== bon && l.every(function (x) { return x[0] !== t; })) l.push([t, 'piege']); });
        return l;
      },
      dire: function (q) {
        const n = compter(q), v = q.a + q.b, r = MEP.n6.arrondi(100 * n, v, 1), exact = 1000 * n % v === 0;
        return [q.t + ' × ' + q.a + ' ÷ 100 = ' + q.a * q.t / 100 + ' et ' + q.u + ' × ' + q.b + ' ÷ 100 = ' + q.b * q.u / 100 + '.', o.total + ' : ' + q.a * q.t / 100 + ' + ' + q.b * q.u / 100 + ' = ' + n + ', sur ' + v + ' élèves.',
          n + ' ÷ ' + v + ' × 100 ' + (exact ? '= ' : '≈ ') + T(r) + ' : le pourcentage est ' + T(r) + ' %' + (exact ? '.' : ', en arrondissant au dixième.'), 'Attention : on ne peut ni ajouter les deux pourcentages, ni prendre leur moyenne, car ils ne portent pas sur le même nombre d’élèves.'];
      }
    };
  };

  const PROBLEMES = [
    premiere({ paire: 0, unite: 'élèves', phrase: 'Il y a cette année', enonce: function (q) { return ['L’an dernier, un collège avait ' + q.v + ' élèves. Cette année, l’effectif a augmenté de ' + q.t + ' %.', 'Combien y a-t-il d’élèves cette année dans ce collège ?']; } }),
    seconde({ paire: 0, unite: 'élèves', enonce: function (q) { return ['Ce collège a donc maintenant ' + T(milieu(q)) + ' élèves. Le principal prévoit une baisse de ' + q.u + ' % pour la prochaine rentrée.', 'Combien d’élèves sont prévus à la prochaine rentrée ?', 'Une baisse de ' + q.u + ' % annule-t-elle une hausse de ' + q.t + ' % ?']; },
      raison: function (q) { return 'Au départ, il y avait ' + q.v + ' élèves, et non ' + T(fin(q)) + '. La baisse de ' + q.u + ' % porte sur un nombre plus grand que la hausse.'; } }),
    premiere({ paire: 1, unite: '€', phrase: 'La veste coûte en novembre', enonce: function (q) { return ['En octobre, une veste coûtait ' + q.v + ' €. En novembre, tous les prix du magasin ont baissé de ' + q.t + ' %.', 'Quel est le prix de cette veste en novembre ?']; } }),
    seconde({ paire: 1, unite: '€', enonce: function (q) { return ['En novembre, la veste coûte donc ' + MEP.problemes6N5.prix(milieu(q)) + ' €. En décembre, le magasin augmentera tous ses prix de ' + q.u + ' %.', 'Quel sera le prix de la veste en décembre ?', 'Une hausse de ' + q.u + ' % annule-t-elle une baisse de ' + q.t + ' % ?']; },
      raison: function (q) { return 'En octobre, la veste coûtait ' + q.v + ' €, et non ' + MEP.problemes6N5.prix(fin(q)) + ' €. La hausse de ' + q.u + ' % porte sur un prix plus petit que la baisse.'; } }),
    premiere({ paire: 2, unite: 'cm', phrase: 'Le dessin agrandi a une longueur de', enonce: function (q) { return ['Le dessin de Simon a une longueur de ' + q.v + ' cm. Il l’agrandit de ' + q.t + ' % avec une photocopieuse.', 'Quelle est la longueur du dessin agrandi ?']; } }),
    seconde({ paire: 2, unite: 'cm', enonce: function (q) { return ['Le dessin agrandi a donc une longueur de ' + T(milieu(q)) + ' cm. Simon l’agrandit encore, de ' + q.u + ' %.', 'Quelle est la nouvelle longueur du dessin ?', 'Agrandir de ' + q.t + ' %, puis de ' + q.u + ' %, revient-il à agrandir de ' + (q.t + q.u) + ' % ?']; },
      raison: function (q) { return 'Un seul agrandissement de ' + (q.t + q.u) + ' % donnerait ' + T(varier(q.v, q.t + q.u, 1)) + ' cm, car ' + (100 + q.t + q.u) + ' % de ' + q.v + ' cm font ' + T(varier(q.v, q.t + q.u, 1)) + ' cm.'; } }),
    premiere({ paire: 3, unite: 'km', phrase: 'Pendant la deuxième heure, il a parcouru', enonce: function (q) { return ['Pendant la première heure d’un marathon, Simon a couru ' + q.v + ' km. Pendant la deuxième heure, la distance parcourue a baissé de ' + q.t + ' %.', 'Quelle distance a-t-il parcourue pendant la deuxième heure ?']; } }),
    seconde({ paire: 3, unite: 'km', enonce: function (q) { return ['Pendant la deuxième heure, Simon a donc couru ' + T(milieu(q)) + ' km. Pendant la troisième heure, la distance parcourue a encore baissé, de ' + q.u + ' %.', 'Quelle distance a-t-il parcourue pendant la troisième heure ?', 'Diminuer de ' + q.t + ' %, puis de ' + q.u + ' %, revient-il à diminuer de ' + (q.t + q.u) + ' % ?']; },
      raison: function (q) { return 'Une seule diminution de ' + (q.t + q.u) + ' % donnerait ' + T(varier(q.v, q.t + q.u, -1)) + ' km, car ' + (100 - q.t - q.u) + ' % de ' + q.v + ' km font ' + T(varier(q.v, q.t + q.u, -1)) + ' km.'; } }),
    reunir({ total: 'Élèves qui pratiquent un sport',
      tirer: function (alea) { return MEP.fractions.jusqua(function () { const e = alea.melange([20, 25]); return { a: e[0], b: e[1], t: alea.un([40, 60]), u: 10 * alea.entier(3, 7) }; }, function (q) { return q.b * q.u % 100 === 0 && q.t !== q.u; }); },
      texte: function (q) { return ['Dans la classe A, il y a ' + q.a + ' élèves : ' + q.t + ' % des élèves pratiquent un sport.', 'Dans la classe B, il y a ' + q.b + ' élèves : ' + q.u + ' % des élèves pratiquent un sport.', 'Dans l’ensemble des deux classes, quel est le pourcentage d’élèves qui pratiquent un sport ? Arrondis, si nécessaire, au dixième.', 'Réponse : {reponse} %']; } }),
    reunir({ total: 'Garçons',
      tirer: function (alea) { return MEP.fractions.jusqua(function () { const e = alea.parmi(2, [40, 50, 60]); return { a: e[0], b: e[1], t: 5 * alea.entier(8, 12), u: 5 * alea.entier(8, 14) }; }, function (q) { return q.a * q.t % 100 === 0 && q.b * q.u % 100 === 0 && q.t !== q.u; }); },
      texte: function (q) { return ['Des élèves partent en voyage scolaire dans deux bus.', 'Bus A : ' + q.a + ' élèves, dont ' + q.t + ' % de garçons.', 'Bus B : ' + q.b + ' élèves, dont ' + q.u + ' % de garçons.', 'Dans l’ensemble des deux bus, quel est le pourcentage de garçons ? Arrondis, si nécessaire, au dixième.', 'Réponse : {reponse} %']; } })
  ];

  const exo = {
    id: '4N6s2ex7',
    titre: 'Problèmes « pièges »',
    questions: 10,
    essais: 2,
    modules: ['champs', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/4N6problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Il faut répondre aux deux questions !', ecriture: 'Ce nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', e2: 'Tes deux réponses sont fausses !', faux_un: 'La réponse à la première question est fausse !', faux_deux: 'La réponse à la deuxième question est fausse !', exces: 'Tu as donné la valeur approchée à 0,1 près par excès !', defaut: 'Tu as donné la valeur approchée à 0,1 près par défaut !', rang: 'Tu as arrondi à l’unité !', piege: 'Tu es tombé dans le piège !' },
    liste: PROBLEMES,
    preparer: function (alea) {
      const agrandir = alea.parmi(2, [20, 25, 30]);
      const course = MEP.fractions.jusqua(function () { return { v: 2 * alea.entier(6, 8), t: 5 * alea.entier(1, 3), s: -1, u: alea.un([20, 25, 30]), z: -1 }; }, function (c) { return c.v * (100 - c.t) * (100 - c.u) % 100 === 0; });
      const t = 2 * alea.entier(3, 5);
      return [{ v: 100 * alea.entier(4, 7), t: 10, s: 1, u: 10, z: -1 }, { v: 100 * alea.entier(1, 3) + 50, t: t, s: -1, u: t, z: 1 }, { v: alea.un([10, 20]), t: agrandir[0], s: 1, u: agrandir[1], z: 1 }, course];
    },
    tirer: function (numero, alea, partie) { return MEP.n6.tirer(exo, numero - 1, alea, partie); },
    verifier: function (q, r) { return MEP.n6.verifier(exo, q, r); },
    solution: function (q) { return MEP.n6.solution(exo, q); },
    explication: function (q) { return MEP.n6.explication(exo, q); },
    consigne: function (q, champ) { return MEP.n6.consigne(exo, q, champ); },
    exemples: function (q) { return MEP.n6.exemples(exo, q); },
    saisie: function (q) { return MEP.n6.saisie(exo, q); },
    regles: function (zone) { MEP.fractions.regles(zone, true); },
    aide: function (zone) {
      const p = MEP.n6.p, liste = MEP.n6.liste, h = function (t) { return MEP.html('h3', {}, t); };
      zone.append(h('Deux variations à la suite'), p('Chaque pourcentage se calcule sur la quantité obtenue juste avant.'),
        liste(['Un rectangle mesure 20 m de long. On augmente sa longueur de 40 % : 20 × 1,4 = 28, soit 28 m.', 'On diminue ensuite de 40 % : 28 × 0,6 = 16,8, soit 16,8 m. Compare avec la longueur de départ !', 'Si, au lieu de diminuer, on augmente encore de 50 % : 28 × 1,5 = 42, soit 42 m. Compare avec une seule augmentation de 90 % : 20 × 1,9 = 38, soit 38 m.']),
        h('Un pourcentage sur deux groupes réunis'), p('Un terrain de 200 m² est cultivé en blé à 20 %. Un autre, de 300 m², l’est à 55 %.'),
        liste(['Aires en blé : 200 × 0,2 = 40 et 300 × 0,55 = 165, soit 40 + 165 = 205 m² en tout.', 'Aire totale : 200 + 300 = 500 m².', '205 ÷ 500 = 0,41 : le blé occupe 41 % de l’ensemble des deux terrains.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
