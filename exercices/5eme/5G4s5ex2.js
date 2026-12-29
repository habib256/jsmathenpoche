/*
 * 5G4s5ex2.js — « Aires ou périmètres (valeurs exactes) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const LONGUEURS = ['', 'dam', 'm', 'dm', 'cm'], AIRES = ['', 'dam²', 'm²', 'dm²', 'cm²'];

  const exo = {
    id: '5G4s5ex2',
    titre: 'Aires ou périmètres (valeurs exactes)',
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'surface', 'figures', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G7volumes', 'exercices/communs/6G8aires', 'exercices/communs/5G4aires'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', non_simplifie: 'C’est juste, mais effectue le calcul devant π !' },
    messages: {
      exacte: 'La valeur exacte s’écrit avec π !', diametre: 'As-tu bien utilisé le rayon ?', unite: function (q) { return 'Regarde bien l’unité demandée : ' + exo.unite(q) + ' !'; },
      grandeur: function (q) { return 'On cherche ' + (q.aire ? 'l’aire, pas le périmètre !' : 'le périmètre, pas l’aire !'); }
    },
    // r : rayon en centièmes de l'unité donnée ; de, vers : rangs des unités (1 dam … 4 cm) ; diametre : c'est le diamètre qui est donné.
    tirer: function (numero, alea) {
      const e = alea.entier, r = numero === 3 ? 10 * e(10, 100) : numero === 5 ? e(100, 1000) : numero === 6 || numero === 10 ? 10 * e(100, 1000) : numero === 8 ? 500 * alea.un([1, 10]) : 100 * e(2, 10);
      const vers = e(1, 4);
      let de = vers;
      if (numero > 6) while (de === vers) de = e(1, 4);
      return { r: r, de: de, vers: vers, diametre: [4, 5, 6, 9, 10].indexOf(numero) >= 0, aire: e(0, 1) === 1, figure: numero % 2 === 0 };
    },
    unite: function (q) { return (q.aire ? AIRES : LONGUEURS)[q.vers]; },
    rayon: function (q) { return MEP.decimal(q.r, 2); }, // dans l'unité donnée
    convertir: function (q, n) { return q.vers > q.de ? n.fois(Math.pow(10, q.vers - q.de)) : n.fois(MEP.decimal(1, q.de - q.vers)); },
    coefficient: function (aire, r) { return aire ? r.fois(r) : r.fois(2); }, // nombre placé devant π
    attendu: function (q) { return exo.coefficient(q.aire, exo.convertir(q, exo.rayon(q))); },
    pi: function (n) { return MEP.saisi(n) + 'π'; },
    pieges: function (q) {
      const r = exo.convertir(q, exo.rayon(q)), p = { grandeur: exo.pi(exo.coefficient(!q.aire, r)), diametre: exo.pi(exo.coefficient(q.aire, r.fois(2))) };
      if (q.de !== q.vers) p.unite = exo.pi(exo.coefficient(q.aire, exo.rayon(q)));
      return p;
    },
    verifier: function (q, r) { return MEP.comparerReels(r, exo.pi(exo.attendu(q)), { forme: 'exacte', confusions: exo.pieges(q), renommer: { valeur_exacte: 'exacte', pi_oublie: 'exacte', signe: 'ecriture' } }); },
    solution: function (q) { return exo.pi(exo.attendu(q)); },
    autresJustes: function (q) { const n = MEP.saisi(exo.attendu(q)); return [n + '×π', 'π×' + n, n.replace(/ /g, '') + 'π']; },
    exemples: function (q) {
      const n = exo.attendu(q), p = exo.pieges(q), bon = exo.solution(q);
      const l = [[MEP.saisi(n), 'exacte'], [MEP.saisi(MEP.reel(bon).arrondi(2)), null], [bon + ',', 'ecriture'], ['05π', 'zeros'], [exo.pi(n.fois(7)), 'faux'], [MEP.saisi(n.fois('0,5')) + '×2×π', 'non_simplifie']];
      Object.keys(p).forEach(function (k) { if (p[k] !== bon) l.push([p[k], null]); });
      return l.map(function (x) { return x[1] ? x : [x[0], exo.verifier(q, x[0])]; });
    },
    explication: function (q) {
      const t = MEP.aires.texte, r = exo.rayon(q), c = exo.convertir(q, r), n = t(exo.attendu(q)), u = LONGUEURS[q.de], v = LONGUEURS[q.vers];
      return (q.diametre ? 'Le rayon est la moitié du diamètre : ' + t(r.fois(2)) + ' ÷ 2 = ' + t(r) + ', donc r = ' + t(r) + ' ' + u + '. ' : 'r = ' + t(r) + ' ' + u + '. ') +
        (u === v ? '' : 'On convertit : ' + t(r) + ' ' + u + ' = ' + t(c) + ' ' + v + '. ') +
        (q.aire ? 'Aire = π × r × r = π × ' + t(c) + ' × ' + t(c) : 'Périmètre = 2 × π × r = 2 × π × ' + t(c)) + ' = ' + n + ' × π, donc la valeur exacte est ' + n + ' × π ' + exo.unite(q) + '.';
    },
    donnee: function (q) { return MEP.aires.texte(exo.rayon(q).fois(q.diametre ? 2 : 1)) + ' ' + LONGUEURS[q.de]; },
    consigne: function (q, champ) {
      const p = MEP.aires.p, n = q.aire ? 'de l’aire' : 'du périmètre';
      return [q.figure ? null : p('Un disque a pour ' + (q.diametre ? 'diamètre ' : 'rayon ') + exo.donnee(q) + '.'),
        p('Calcule la valeur exacte ' + n + (q.figure ? ' du disque représenté' : ' de ce disque') + ', en ' + exo.unite(q) + '.'), p([(q.aire ? 'Aire' : 'Périmètre') + ' = ', champ('reponse'), ' ' + exo.unite(q)])].filter(Boolean);
    },
    saisie: { type: 'champs', touches: function () { return MEP.touchesReel(',×π '); }, max: 20, etiquette: 'Valeur exacte, avec π' },
    outils: ['calculatrice'],
    figure: function (q, zone) { MEP.aires5.disque(zone, exo.donnee(q), q.diametre); },
    aide: function (zone) {
      const A = MEP.aires;
      zone.append(A.p('π n’est pas un nombre décimal : si on le remplace par 3,14, le résultat est seulement approché. Pour une valeur exacte, on garde π dans le résultat.'),
        A.liste(['Périmètre d’un disque de rayon r = 2 × π × r. Aire de ce disque = π × r × r.', 'Exemple : pour un rayon de 11 cm, le périmètre est 2 × π × 11 = 22 × π, donc 22 × π cm. L’aire est π × 11 × 11 = 121 × π, donc 121 × π cm².',
          'Si le diamètre est donné, calcule d’abord le rayon : c’est la moitié du diamètre.', 'Pour écrire π, utilise la touche π. Tu peux écrire 22π ou 22 × π.', 'Si l’unité demandée est différente, convertis d’abord le rayon. Exemple : 11 cm = 1,1 dm, donc l’aire est 1,21 × π dm².']));
      A.aideTableau(zone, false);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
