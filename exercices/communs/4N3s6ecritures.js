/*
 * 4N3s6ecritures.js — écritures a × 10ⁿ et écriture scientifique (4N3, séries 6 et 7)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « exercices/communs/4N3s1puissances » (et ce qu'il demande).
// Les nombres sont des textes : '−2,5'. Les calculs s'écrivent comme dans syntaxe.js : '3,2×10^(−4)'.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const h = function (b, a, c) { return MEP.html(b, a, c); };
  const P = function () { return MEP.puissances4N3; };
  const CHIFFRES = '1234567890'.split('');
  const NOMBRES = ['', 'Une erreur !', 'Deux erreurs !', 'Trois erreurs !', 'Quatre erreurs !', 'Cinq erreurs !', 'Six erreurs !', 'Sept erreurs !', 'Huit erreurs !'];
  const rangs = function (k) { return k + ' rang' + (k > 1 ? 's' : ''); };

  // Tirages « nombre décimal × puissance de 10 » : bornes de l'exposant caché dans le nombre, bornes de l'exposant écrit,
  // chiffres du nombre (u : 2 à 9, d : 11 à 99, t : 101 à 999 sans 0 à la fin, T : 101 à 999), somme des exposants, signe.
  const LIGNES = {
    a1: [-2, 1, 2, 4, 'u'], a2: [-4, -1, 3, 6, 'd', -99, 3], a3: [1, 3, -3, -1, 'u'], a4: [-2, 3, -5, -2, 't', -4, 99], a5: [-1, 3, -5, -2, 't', -4, 99, true],
    a7: [-5, -2, 3, 6, 'd', -99, 3], a8: [-4, -1, -5, -2, 'T', -5, 99], a9: [-5, -2, -4, -1, 'T', -5, 99], a10: [-4, -1, -5, -2, 'T', -5, 99, true],
    b5: [-1, 3, -5, -2, 't', -3, 99, true], b8: [-5, -1, -4, -2, 'T', -5, 99]
  };
  const PASSAGES = [[-2, 1, 2, 5, 2, 6, 'u', 99], [-4, -1, 2, 6, 2, 6, 'd', 4], [1, 3, -4, -1, -4, -1, 'u', 4], [-2, 3, -5, -1, -5, -1, 't', 4], [-1, 3, -6, -2, -6, -2, 't', 4, true]];

  const E = MEP.ecritures4N3 = {
    dix: function (n) { return '10^(' + P().n(n) + ')'; },
    ecrire: function (facteur, n) { return facteur + '×' + E.dix(n); },
    // entier × 10^k, écrit en décimal.
    v: function (entier, k) { return E.fois(P().n(entier), k); },
    fois: function (texte, k) { return MEP.saisi(MEP.foisDix(texte, k)); },
    // Recommence un tirage tant qu'il ne convient pas.
    chercher: function (tirage, convient) { let q; do q = tirage(); while (!convient(q)); return q; },
    chiffres: function (genre, alea) {
      if (genre === 'u') return alea.entier(2, 9);
      if (genre === 'd') return alea.entier(11, 99);
      return genre === 't' ? alea.entier(10, 99) * 10 + alea.entier(1, 9) : alea.entier(101, 999);
    },
    // { f: nombre décimal, n: exposant, r: écriture décimale de f × 10^n }
    decimale: function (cle, alea) {
      const l = LIGNES[cle], x = E.chercher(function () { return [alea.entier(l[0], l[1]), alea.entier(l[2], l[3])]; }, function (e) { return l[5] === undefined || e[0] + e[1] >= l[5] && e[0] + e[1] <= l[6]; });
      return E.produit(E.chiffres(l[4], alea) * (l[7] ? -1 : 1), x[0], x[1]);
    },
    produit: function (m, k, n) { return { f: E.v(m, k), n: n, r: E.v(m, k + n) }; },
    // a × 10^p = b × 10^s
    passage: function (numero, alea) {
      const l = PASSAGES[Math.ceil(numero / 2) - 1], e = E.chercher(function () { return [alea.entier(l[0], l[1]), alea.entier(l[2], l[3]), alea.entier(l[4], l[5])]; }, function (x) { return x[1] !== x[2] && Math.abs(x[0] + x[1] - x[2]) <= l[7]; });
      const m = E.chiffres(l[6], alea) * (l[8] ? -1 : 1);
      return { a: E.v(m, e[0]), p: e[1], b: E.v(m, e[0] + e[1] - e[2]), s: e[2] };
    },
    // Question sur ce passage : l'exposant (questions impaires) ou le nombre décimal (questions paires).
    questionPassage: function (x, exposant) {
      const k = Math.abs(x.s - x.p), plus = x.s > x.p, d = E.dix(k), egalite = '$' + E.ecrire(x.a, x.p) + ' = ' + E.ecrire(x.b, x.s) + '$', cote = plus ? 'gauche' : 'droite', de = rangs(k);
      return {
        genre: 'cases', corps: [exposant ? 'Trouve l’exposant manquant :' : 'Trouve le nombre décimal manquant :', '$' + E.ecrire(x.a, x.p) + ' = ' + (exposant ? x.b + '×10^({reponse})' : '{reponse}×' + E.dix(x.s)) + '$'],
        t: { reponse: exposant ? P().n(x.s) : x.b }, plus: exposant ? '−' : ',− ', max: exposant ? 3 : 13,
        expl: exposant
          ? ['De ' + x.a + ' à ' + x.b + ', la virgule se déplace de ' + de + ' vers la ' + cote + ' : le nombre décimal est ' + (plus ? 'divisé' : 'multiplié') + ' par $' + d + '$. ', 'Pour garder l’égalité, l’exposant ' + (plus ? 'augmente' : 'diminue') + ' de ' + k + ' : $' + P().n(x.p) + (plus ? '+' : '−') + k + ' = ' + P().n(x.s) + '$. ', egalite]
          : ['L’exposant passe de ' + P().n(x.p) + ' à ' + P().n(x.s) + ' : il ' + (plus ? 'augmente' : 'diminue') + ' de ' + k + '. ', 'Pour garder l’égalité, on ' + (plus ? 'divise' : 'multiplie') + ' le nombre décimal par $' + d + '$ : la virgule se déplace de ' + de + ' vers la ' + cote + '.', egalite]
      };
    },
    // Phrase : effet d'une multiplication par 10^n.
    decalage: function (n) { return n ? 'Multiplier par $' + E.dix(n) + '$, c’est déplacer la virgule de ' + rangs(Math.abs(n)) + ' vers la ' + (n > 0 ? 'droite.' : 'gauche.') : 'Multiplier par $10^(0) = 1$ ne change pas le nombre.'; },
    scientifique: function (nombre) { const s = MEP.scientifique(nombre); return { m: MEP.saisi(s.mantisse), e: P().n(s.exposant) }; },
    DEFINITION: 'Définition : l’écriture scientifique d’un nombre est son écriture sous la forme $d×10^(n)$, où d est un nombre décimal qui s’écrit avec un seul chiffre avant la virgule, différent de 0, et où n est un nombre entier relatif.',
    ENTIER: 'Remarque : si d est un nombre entier, il s’écrit donc avec un seul chiffre.',

    erreurs: function (max) { return NOMBRES.reduce(function (o, t, i) { if (i && i <= max) o['e' + i] = t; return o; }, {}); },
    REMARQUES: { vide: 'Il faut compléter toutes les cases !', incomplet: 'Réponse incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },

    // Nombre exact m × 10^e écrit par l'élève, ou null.
    valeur: function (m, e) { const a = MEP.sommesRelatifs.lire(m, {}).valeur, b = MEP.sommesRelatifs.lire(e, {}).valeur; return a && b && b.decimales === 0 && Math.abs(Number(b.entier)) < 1000 ? MEP.foisDix(a, Number(b.entier)) : null; },
    egaux: function (m, e, n, f) { const x = E.valeur(m, e), y = E.valeur(n, f); return !!x && !!y && x.egale(y); },

    /* ---------- Calcul à compléter sur plusieurs lignes ----------
       q : { corps: textes, lignes: [[nom, formule avec {m1}, indication]], apres: textes, t: réponses (noms en e… : exposants ; signe : lt ou gt),
             libres: [['m1', 'e1']] couples acceptés dès que leur valeur est juste, sci: ['m2', 'e2'] écriture scientifique,
             echange: [['a'], ['b']] termes d'une addition, expl: textes, detail: lignes de la correction } */
    grille: {
      nombres: function (q) { return Object.keys(q.t).filter(function (k) { return k !== 'signe'; }); },
      examiner: function (q, r) {
        const noms = E.grille.nombres(q), attendus = {}, un = function (k) { return q.t[k]; };
        noms.forEach(function (k) { attendus[k] = q.t[k]; });
        if (q.t.signe && noms.every(function (k) { return r[k]; }) && !r.signe) return { code: 'comparer', fautes: [] };
        const x = P().controler(r, attendus);
        if (q.t.signe && x.code === 'vide' && r.signe) return { code: 'incomplet', fautes: x.fautes };
        if (x.code !== 'juste' && x.code !== 'faux') return x;
        if (noms.some(function (k) { return /^e/.test(k) && /,/.test(r[k]); })) return { code: 'ecriture', fautes: [] };
        let f = x.fautes;
        (q.libres || []).forEach(function (c) { if (E.egaux(r[c[0]], r[c[1]], un(c[0]), un(c[1]))) f = f.filter(function (k) { return c.indexOf(k) < 0; }); });
        if (q.echange) {
          const g = q.echange[0], d = q.echange[1], lu = function (k) { return MEP.sommesRelatifs.lire(r[k], {}).valeur; }, pareil = function (i, j) { return g.length === 1 ? lu(i[0]).egale(MEP.nb(un(j[0]))) : E.egaux(r[i[0]], r[i[1]], un(j[0]), un(j[1])); };
          if (pareil(g, d) && pareil(d, g)) f = f.filter(function (k) { return g.concat(d).indexOf(k) < 0; });
        }
        const sci = q.sci && f.length && q.sci.concat(f).length === f.length + 2 && f.every(function (k) { return q.sci.indexOf(k) >= 0; }) && E.egaux(r[q.sci[0]], r[q.sci[1]], un(q.sci[0]), un(q.sci[1]));
        if (q.t.signe && r.signe !== q.t.signe) f = f.concat('signe');
        return { code: !f.length ? 'juste' : sci ? 'pas_scientifique' : 'e' + f.length, fautes: f };
      },
      verifier: function (q, r) { return E.grille.examiner(q, r).code; },
      fautes: function (q, r) { return E.grille.examiner(q, r).fautes; },
      solution: function (q) { return Object.assign({}, q.t); },
      exemples: function (q) {
        const n = E.grille.nombres(q), s = Object.assign({}, q.t), l = [], a = function (o) { return Object.assign({}, q.t, o); }, un = function (k, v) { const o = {}; o[k] = v; return a(o); };
        n.forEach(function (k, i) { s[k] = P().decaler(q.t[k], 1); l.push([Object.assign({}, s), 'e' + (i + 1)]); });
        if (q.t.signe) { s.signe = q.t.signe === 'lt' ? 'gt' : 'lt'; l.push([Object.assign({}, s), 'e' + (n.length + 1)], [a({ signe: s.signe }), 'e1'], [a({ signe: '' }), 'comparer']); }
        if (q.sci) { const o = {}; o[q.sci[0]] = E.fois(q.t[q.sci[0]], 1); o[q.sci[1]] = P().decaler(q.t[q.sci[1]], -1); l.push([a(o), 'pas_scientifique']); }
        return l.concat([[un(n[0], '05'), 'zeros'], [un(n[0], '2,'), 'ecriture'], [un(n[0], ''), 'incomplet']]);
      },
      autresJustes: function (q) {
        const l = [], a = function (o) { return Object.assign({}, q.t, o); };
        (q.libres || []).forEach(function (c) { const o = {}; o[c[0]] = E.fois(q.t[c[0]], 2); o[c[1]] = P().decaler(q.t[c[1]], -2); l.push(a(o)); });
        if (q.echange) { const o = {}; q.echange[0].forEach(function (k, i) { const j = q.echange[1][i]; o[k] = q.t[j]; o[j] = q.t[k]; }); l.push(a(o)); }
        return l;
      },
      consigne: function (q, champ) { return P().corps(q.corps, champ).concat(q.lignes ? [MEP.lignesFormules(q.lignes, champ)] : [], P().corps(q.apres || [], champ)); },
      champ: function (k) { return k === 'signe' ? { choix: [['lt', '<'], ['gt', '>']], etiquette: 'Signe de comparaison' } : /^e/.test(k) ? { touches: CHIFFRES.concat('−'), max: 3, etiquette: 'Exposant de 10' } : { touches: CHIFFRES.concat(',', '−', ' '), max: 18, etiquette: 'Nombre décimal' }; },
      saisie: function (q) { return { type: 'champs', touches: CHIFFRES.concat(',', '−', ' '), champs: Object.keys(q.t).reduce(function (o, k) { o[k] = E.grille.champ(k); return o; }, {}) }; },
      explication: function (q) { return P().expliquer(q.expl || []).concat(q.detail ? [MEP.lignesFormules(q.detail)] : []); }
    },

    /* ---------- Fraction : N/D × 10^k, simplifiée ---------- */

    // Lignes de la correction, de N/D×10^(k) à la fraction simplifiée f.
    versFraction: function (N, D, k, f) {
      const q = function (a, b) { return a + '/' + b; }, l = [q(N, D) + '×' + E.dix(k)], a = k > 0 ? E.fois(N, k) : N, b = k < 0 ? E.fois(D, -k) : D;
      if (k) l.push(q(a, b));
      let i = 0;
      while (/,/.test(E.fois(a, i)) || /,/.test(E.fois(b, i))) i++;
      if (i) l.push(q(E.fois(a, i), E.fois(b, i)));
      const fin = q(MEP.saisi(MEP.nb(f[0])), MEP.saisi(MEP.nb(f[1])));
      if (l[l.length - 1] !== fin) l.push(fin);
      return l;
    },

    /* ---------- Aides ---------- */

    aideDecimale: function (zone) {
      zone.append.apply(zone, P().corps(['Remplace d’abord la puissance de 10 par son écriture décimale.', 'Exposant positif : l’exposant est le nombre de zéros après le 1.']));
      zone.append(P().liste(['$0,0078×10^(4) = 0,0078×10 000 = 78$ : la virgule se déplace de 4 rangs vers la droite ;', '$625×10^(1) = 625×10 = 6 250$ et $8,49×10^(0) = 8,49×1 = 8,49$.']));
      zone.append(P().p('Exposant négatif : l’exposant sans son signe est le nombre de zéros avant le 1, avec celui qui est devant la virgule.'));
      zone.append(P().liste(['$94,8×10^(−3) = 94,8×0,001 = 0,0948$ : la virgule se déplace de 3 rangs vers la gauche ;', '$−7 410×10^(−5) = −7 410×0,00001 = −0,0741$ : le signe ne change pas.']));
    },
    aidePassage: function (zone) {
      zone.append(P().p('Pour que le nombre reste le même, une multiplication d’un côté est compensée par une division de l’autre.'), P().liste(['L’exposant augmente de 1 : le nombre décimal est divisé par 10, sa virgule se déplace d’un rang vers la gauche.', 'L’exposant diminue de 1 : le nombre décimal est multiplié par 10, sa virgule se déplace d’un rang vers la droite.']), P().p('Exemples :'));
      zone.append(P().liste(['$7,653×10^(6) = 76,53×10^(5) = 765,3×10^(4) = 7 653×10^(3)$ ;', '$17 500×10^(−6) = 1 750×10^(−5) = 175×10^(−4) = 17,5×10^(−3)$ : −5 est plus grand que −6.']));
    },
    aideScientifique: function (zone) {
      zone.append(P().p(E.DEFINITION), P().p('Autrement dit, la distance à zéro du nombre d est comprise entre 1 et 10 ; elle peut être égale à 1, mais pas à 10.'), P().liste(['$350×10^(3)$ n’est pas une écriture scientifique : 350 est plus grand que 10 ;', '$0,84×10^(8)$ n’en est pas une : 0,84 est plus petit que 1 ;', '$7,6×10^(−3)$ et $−5,61×10^(6)$ sont des écritures scientifiques.']));
    },
    aideTrouver: function (zone) {
      E.aideScientifique(zone);
      zone.append(P().p('Pour la trouver, on place la virgule après le premier chiffre différent de 0, puis on compte les rangs :'), P().liste(['$61 300 = 6,13×10^(4)$ : on a divisé par $10^(4)$, on compense avec $10^(4)$ ;', '$0,0025 = 2,5×10^(−3)$ : on a multiplié par $10^(3)$, on compense avec $10^(−3)$ ;', '$253 000×10^(−2) = 2,53×10^(5)×10^(−2) = 2,53×10^(3)$ : on ajoute les exposants, 5 + (−2) = 3.']));
    },
    aideCalcul: function (zone) {
      zone.append(P().p('On regroupe d’un côté les puissances de 10, de l’autre les autres nombres. Rappels :'), P().liste(['$10^(m)×10^(n) = 10^(m+n)$', '$(10^(m))/(10^(n)) = 10^(m−n)$', '$(10^(m))^(n) = 10^(m×n)$', '$(a×10^(m))^(n) = a^(n)×10^(m×n)$']), P().p('Exemple :'),
        MEP.lignesFormules([['K', '(600×10^(5)×(10^(−2))^(3))/(3×10^(4))'], ['', '600/3×(10^(5)×10^(−6))/(10^(4))', 'on regroupe'], ['', '200×10^(−1−4)'], ['', '200×10^(−5)'], ['', '0,002', 'écriture décimale'], ['', '2×10^(−3)', 'écriture scientifique']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
