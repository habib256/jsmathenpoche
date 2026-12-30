/*
 * 4N7s3ex3.js — « Moyenne pondérée (découverte) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Fabriqués au premier usage : les modules communs ne sont pas encore chargés à la lecture de ce fichier.
  let problemes = null;
  const fabriquer = function () {
    const S = MEP.stats, V = MEP.series4N7, T = S.T;
    const serie = function (alea, partie) { return partie.serie.serie; }, couples = function (q) { return q.v.map(function (v, i) { return [v, q.n[i]]; }); }, un = function (q) { return q.l.map(function (v) { return [v, 1]; }); };
    const tableau = function (q, legende, champ) { return V.tab([[legende].concat(q.v), ['Effectif'].concat(champ ? q.n.map(function (x, i) { return champ('r' + i); }) : q.n)]); };
    const barrer = function (q, zone) { zone.append(S.liste(q.l)); return null; };
    // Le tableau va à côté de l'énoncé, sous la liste quand il y en a une : la question tient sur un écran large.
    const montrer = function (legende, liste, remplir) { return function (q, zone, champ) { if (liste) zone.append(S.liste(q.l)); zone.append(tableau(q, legende, remplir ? champ : null)); return null; }; };
    const moyenne = function (q) { return S.arrondi(V.total(couples(q)), V.effectif(couples(q)), 1); };
    return [
      V.moyenne({ libre: true, tirer: serie, couples: un, somme: 'Somme de toutes les tailles', dit: 'Somme de toutes les tailles', nombre: 'le nombre d’élèves', figure: barrer,
        texte: function (q) { return ['Voici les tailles, en cm, des ' + q.l.length + ' élèves d’une classe de quatrième. Effectue la somme de toutes les tailles et calcule ensuite la taille moyenne des élèves de cette classe.', 'Somme de toutes les tailles : {s} cm', 'Taille moyenne : {m} cm']; } }),
      { tirer: serie, figure: montrer('Taille T (cm)', true, true), texte: function (q) { return ['Voici de nouveau les tailles des ' + q.l.length + ' élèves. Complète le tableau : combien de fois chaque taille apparaît-elle dans cette série ?']; },
        reponses: function (q) { const r = {}; q.n.forEach(function (n, i) { r['r' + i] = [n, q.v[i] + ' cm, effectif']; }); return r; }, dire: function (q) { return ['On compte chaque taille dans la liste, puis on vérifie le total : ' + q.n.join(' + ') + ' = ' + q.l.length + '.']; } },
      { tirer: serie, termes: couples, figure: montrer('Taille T (cm)'), texte: function (q) { return ['Voici le tableau des ' + q.l.length + ' élèves.', 'Écris un calcul, utilisant les données de ce tableau, qui permet d’obtenir la somme de toutes les tailles.', 'Calcul : {calcul}', 'Déduis-en la taille moyenne de ce groupe d’élèves.', 'Taille moyenne : {m} cm']; },
        reponses: function (q) { return { m: [moyenne(q), 'Taille moyenne'] }; }, dire: function (q) { const c = couples(q), t = T(V.total(c)); return ['On multiplie chaque taille par son effectif, puis on additionne : ' + V.calcul(c) + ' = ' + t + '.', 'On divise par l’effectif total : ' + t + ' ÷ ' + q.l.length + ' = ' + T(moyenne(q)) + '.']; } },
      { tirer: function (alea, partie) { return partie.serie.ages; }, termes: couples, produits: true, figure: montrer('Âge (ans)', true),
        texte: function (q) { return ['La liste donne les âges, en années, des ' + q.l.length + ' élèves d’une classe de quatrième. On a regroupé les effectifs dans le tableau.', [MEP.html('strong', {}, 'Avec la liste')], 'Somme de tous les âges : {s} ans', 'Âge moyen : {m} ans', [MEP.html('strong', {}, 'Avec le tableau')], 'Calcul de la somme de tous les âges : {calcul}', 'Résultat : {s2} ans', 'Âge moyen : {m2} ans']; },
        reponses: function (q) { const t = V.total(couples(q)); return { s: [t, 'Somme des âges, avec la liste'], m: [moyenne(q), 'Âge moyen, avec la liste'], s2: [t, 'Somme des âges, avec le tableau'], m2: [moyenne(q), 'Âge moyen, avec le tableau'] }; },
        dire: function (q) { const c = couples(q), t = V.total(c); return ['Avec la liste : ' + q.l.join(' + ') + ' = ' + t + '.', 'Avec le tableau : ' + V.calcul(c) + ' = ' + t + '.', 'Dans les deux cas : ' + t + ' ÷ ' + q.l.length + ' = ' + T(moyenne(q)) + '.']; } },
      V.moyenne({ libre: true, tirer: function (alea, partie) { return partie.serie.fin; }, couples: couples, dit: 'On multiplie chaque âge par son effectif, puis on additionne', texte: function (q) { return ['Le tableau donne les âges des ' + q.l.length + ' élèves d’une classe de quatrième.', tableau(q, 'Âge (ans)'), 'L’âge moyen d’un élève de cette classe est de {reponse} ans.']; } })
    ];
  };

  const exo = {
    id: '4N7s3ex3',
    titre: 'Moyenne pondérée (découverte)',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'expressions', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun', 'exercices/communs/4N7s1stats'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ta réponse est mal écrite !', zeros: 'Supprime les zéros inutiles !', effectue: 'Écris le calcul, et pas seulement son résultat !', autre: 'Ce calcul donne le bon résultat, mais il doit utiliser les nombres du tableau !' },
    messages: { faux: 'Faux !', e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', e4: 'Quatre erreurs !', e5: 'Cinq erreurs !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    // v : valeurs ; n : effectifs, tous supérieurs à 1 ; l : liste mélangée ; la moyenne s'écrit avec un chiffre après la virgule au plus
    preparer: function (alea) {
      const V = MEP.series4N7, S = MEP.stats, regrouper = function (v, a, b, parts, condition) {
        return MEP.fractions.jusqua(function () {
          const n = V.repartir(alea, alea.entier(a, b), parts);
          return { v: v, n: n, l: S.remplir(alea, n, v.map(function (x) { return function () { return x; }; })) };
        }, function (q) { return q.n.every(function (x) { return x > 1; }) && V.exacte(q.v.map(function (x, i) { return [x, q.n[i]]; }), 1) && (!condition || condition(q)); });
      };
      const AGES = [13, 14, 15], P = [[5, 10], [50, 70]];
      return {
        serie: regrouper([alea.un([155, 160]), alea.entier(166, 167), alea.entier(172, 173), alea.entier(178, 179)], 16, 20, [[10, 20], [25, 40], [25, 40]]),
        ages: regrouper(AGES, 16, 20, P, function (q) { return S.distincts(q.n.map(function (n, i) { return n * AGES[i]; })); }),
        fin: regrouper(AGES, 20, 26, P)
      };
    },
    regles: function (zone) { MEP.stats.regles(zone); },
    aide: function (zone) {
      const V = MEP.series4N7, p = V.p;
      zone.append(p('Exemple : voici les distances, en m, parcourues par dix élèves : 800 ; 600 ; 800 ; 1 000 ; 600 ; 800 ; 800 ; 1 000 ; 800 ; 600.'), V.liste(['Avec la liste, on additionne les dix distances : 7 800 m. La distance moyenne est 7 800 ÷ 10 = 780 m.']),
        p('On peut aussi regrouper les distances égales.'), V.tab([['Distance (m)', '600', '800', '1 000'], ['Effectif', '3', '5', '2']]), V.liste(['600 apparaît 3 fois : au lieu d’écrire 600 + 600 + 600, on écrit 3 × 600.', 'Somme : 3 × 600 + 5 × 800 + 2 × 1 000 = 7 800.', 'L’effectif total est 3 + 5 + 2 = 10, et 7 800 ÷ 10 = 780 m.', 'Attention : on ne divise pas par 3, le nombre de colonnes du tableau, mais par l’effectif total.']));
    }
  };

  // Les fonctions de l'exercice sont celles de 5N6commun.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.stats[n](exo, a, b, c); };
  });
  // Questions 3 et 4 : un champ « calcul » s'ajoute aux nombres. Ordre des termes et des facteurs libre.
  const commun = { verifier: exo.verifier, fautes: exo.fautes, solution: exo.solution, saisie: exo.saisie, exemples: exo.exemples };
  const de = function (q) { return exo.liste[q.rang]; };
  const juger = function (termes, texte, produits) { // produits : un produit déjà effectué est permis dans la somme
    const t = texte.replace(/\s/g, '');
    if (!t) return 'vide';
    if (!/^[1-9]\d*(×[1-9]\d*)?(\+[1-9]\d*(×[1-9]\d*)?)*$/.test(t)) return 'ecriture';
    if (/^\d+$/.test(t)) return 'effectue';
    const l = t.split('+').map(function (m) { return m.split('×').map(Number); }), reste = termes.slice(), valeur = function (m) { return m.length > 1 ? m[0] * m[1] : m[0]; };
    l.forEach(function (m) {
      for (let i = 0; i < reste.length; i++) {
        const x = reste[i];
        if (m.length > 1 ? m[0] === x[0] && m[1] === x[1] || m[0] === x[1] && m[1] === x[0] : produits && m[0] === x[0] * x[1]) { reste.splice(i, 1); return; }
      }
    });
    if (!reste.length && l.length === termes.length) return 'juste';
    return MEP.stats.somme(l.map(valeur)) === MEP.series4N7.total(termes) ? 'autre' : 'faux';
  };
  const examiner = function (q, r) {
    const pb = de(q), lu = {}, c = juger(pb.termes(q), r.calcul, pb.produits), rep = pb.reponses(q);
    Object.keys(rep).forEach(function (n) { lu[n] = r[n]; });
    const a = MEP.problemes6N5.comparer(rep, MEP.grandeurs.lisser(lu));
    if (a.code === 'vide' && c === 'vide') return { code: 'vide', fautes: [] };
    if (/^(vide|incomplet)$/.test(a.code) || c === 'vide') return { code: 'incomplet', fautes: [] };
    if (/^(ecriture|effectue|autre)$/.test(c)) return { code: c, fautes: [] };
    if (/^(ecriture|zeros)$/.test(a.code)) return { code: a.code, fautes: [] };
    const f = a.fautes.concat(c === 'faux' ? 'calcul' : []);
    return { code: f.length ? 'e' + f.length : 'juste', fautes: f };
  };
  const ecrire = function (termes) { return termes.map(function (x) { return x[1] + '×' + x[0]; }).join('+'); };
  exo.verifier = function (q, r) { return de(q).termes ? examiner(q, r).code : commun.verifier(q, r); };
  exo.fautes = function (q, r) { return de(q).termes ? examiner(q, r).fautes : commun.fautes(q, r); };
  exo.solution = function (q) {
    const pb = de(q);
    if (!pb.termes) return commun.solution(q);
    const s = { calcul: ecrire(pb.termes(q)) }, rep = pb.reponses(q);
    Object.keys(rep).forEach(function (n) { s[n] = MEP.saisi(rep[n][0]); });
    return s;
  };
  exo.saisie = function (q) {
    const pb = de(q);
    if (!pb.termes) return commun.saisie(q);
    const champs = {}, rep = pb.reponses(q);
    Object.keys(rep).forEach(function (n) { champs[n] = { max: 9, etiquette: rep[n][1] }; });
    const l = [{ type: 'expressions', touches: '1234567890+×'.split(''), champs: { calcul: { max: 40, etiquette: 'Calcul' } } }, { type: 'champs', touches: MEP.TOUCHES.decimalEspaces, champs: champs }];
    return pb.produits ? l.reverse() : l; // dans l'ordre de lecture
  };
  exo.exemples = function (q) {
    const pb = de(q);
    if (!pb.termes) return commun.exemples(q);
    const s = exo.solution(q), t = pb.termes(q), avec = function (o) { return Object.assign({}, s, o); }, plus = function (n) { return MEP.saisi(MEP.nb(s[n]).plus(1)); };
    const l = [[avec({ m: plus('m') }), 'e1'], [avec({ calcul: ecrire(t.slice(1)) }), 'e1'], [avec({ calcul: ecrire(t.slice(1)), m: plus('m') }), 'e2'], [avec({ calcul: '' }), 'incomplet'], [avec({ m: '' }), 'incomplet'],
      [avec({ calcul: s.calcul + '+' }), 'ecriture'], [avec({ calcul: String(MEP.series4N7.total(t)) }), 'effectue'], [avec({ calcul: ecrire(t).replace(/^(\d+)×(\d+)/, '$2×$1').split('+').reverse().join('+') }), 'juste'],
      [avec({ calcul: ecrire(t.map(function (x) { return [x[0] + (x === t[0] ? 1 : 0), x[1]]; })) + '+1' }), 'e1'], [avec({ calcul: '1×' + t[0][0] + '+' + ecrire([[t[0][0], t[0][1] - 1]].concat(t.slice(1))) }), 'autre']];
    if (pb.produits) l.push([avec({ calcul: ecrire(t.slice(1)) + '+' + t[0][0] * t[0][1] }), 'juste'], [avec({ s: plus('s'), m: plus('m'), s2: plus('s2') }), 'e3'], [avec({ s: plus('s'), m: plus('m'), s2: plus('s2'), m2: plus('m2') }), 'e4'], [avec({ calcul: ecrire(t.slice(1)), s: plus('s'), m: plus('m'), s2: plus('s2'), m2: plus('m2') }), 'e5']);
    return l;
  };
  exo.autresJustes = function (q) { return de(q).termes ? [Object.assign(exo.solution(q), { calcul: ecrire(de(q).termes(q).map(function (x) { return [x[1], x[0]]; }).reverse()) })] : []; };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
