/*
 * 4N7s1stats.js — moyennes, classes et tableaux de la 4e, à la suite de 5N6commun.js
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  // À charger après « 5N6commun » et ses modules. V.moyenne et V.nombre fabriquent des problèmes pour MEP.stats (exo.liste).
  const V = MEP.series4N7 = {
    p: function (t) { return MEP.problemes6N5.p(t); },
    liste: function (l) { return MEP.problemes6N5.liste(l); },
    tab: function (lignes) { return MEP.tableauDonnees(lignes, { debout: true }); },
    // Classes de même forme : [0, 20, 40] -> « 0 ≤ T < 20 », « 20 ≤ T < 40 » ; gauche : « 0 < T ≤ 20 » ; lettre à la place de T.
    classes: function (bornes, lettre, gauche) { return bornes.slice(1).map(function (b, i) { return MEP.stats.T(bornes[i]) + (gauche ? ' < ' : ' ≤ ') + lettre + (gauche ? ' ≤ ' : ' < ') + MEP.stats.T(b); }); },
    centres: function (bornes) { return bornes.slice(1).map(function (b, i) { return (b + bornes[i]) / 2; }); }, // toujours des entiers dans ces exercices
    centre: function (a, b) { return '(' + MEP.stats.T(a) + ' + ' + MEP.stats.T(b) + ') ÷ 2 = ' + MEP.stats.T((a + b) / 2); },
    // Effectifs d'un total : bornes des premiers pourcentages, le reste pour la dernière classe ; aucun effectif égal à 0.
    repartir: function (alea, total, bornes) {
      return MEP.fractions.jusqua(function () {
        const n = bornes.map(function (b) { return Math.round(total * alea.entier(b[0], b[1]) / 100); });
        return n.concat(total - MEP.stats.somme(n));
      }, function (l) { return l.every(function (v) { return v > 0; }); });
    },
    // Questions à choix, chacune suivie de ses réponses ; groupes : ceux du problème.
    questions: function (groupes, champ) { return Object.keys(groupes).reduce(function (l, n) { return l.concat(V.p(groupes[n].etiquette), champ(n)); }, []); },
    // Total et effectif d'une liste de couples [valeur, effectif].
    total: function (c) { return MEP.stats.somme(c.map(function (x) { return x[0] * x[1]; })); },
    effectif: function (c) { return MEP.stats.somme(c.map(function (x) { return x[1]; })); },
    exacte: function (c, r) { return V.total(c) * Math.pow(10, r) % V.effectif(c) === 0; },
    // Arrondis d'une autre façon que demandé (a ÷ b, r chiffres après la virgule), pour un message précis. faire(texte) : réponse complète.
    approches: function (a, b, r, faire) {
      const S = MEP.stats, n = a * Math.pow(10, r), autre = r ? r - 1 : 1, vus = [S.arrondi(a, b, r)];
      return [[MEP.decimal(Math.floor(n / b), r), 'defaut'], [MEP.decimal(Math.ceil(n / b), r), 'exces'], [S.arrondi(a, b, autre), autre ? 'dixieme' : 'unite']].filter(function (x) {
        const neuf = !vus.some(function (v) { return v.egale(x[0]); });
        vus.push(x[0]);
        return neuf;
      }).map(function (x) { return [faire ? faire(MEP.saisi(x[0])) : MEP.saisi(x[0]), x[1]]; });
    },
    // « 2 × 15 + 13 + 4 × 8 » ; d : chiffres après la virgule des valeurs, données sans virgule
    calcul: function (c, d) {
      return c.map(function (x) { const v = MEP.stats.T(MEP.decimal(x[0], d || 0)); return x[1] === 1 ? v.replace(/^−(.*)$/, '(−$1)') : x[1] + ' × ' + v; }).join(' + ').replace(/^\((−[\d,]+)\)/, '$1');
    },
    // o : { tirer, texte, couples(q) -> [[valeur, effectif], …], rang (1), decimales des valeurs, approche: moyenne à arrondir, somme: étiquette (le total est demandé aussi),
    //       genre, dit: « Somme des notes », nombre: « le nombre de notes », figure, verifie(q), libre: tirage déjà vérifié }
    moyenne: function (o) {
      const S = MEP.stats, d = o.decimales || 0, E = Math.pow(10, d), r = o.rang === undefined ? 1 : o.rang;
      return {
        tirer: o.libre ? o.tirer : function (alea, partie) {
          return MEP.fractions.jusqua(function () { return o.tirer(alea, partie); }, function (q) {
            const c = o.couples(q), t = V.total(c), n = V.effectif(c) * E;
            return (!o.verifie || o.verifie(q)) && (o.approche ? S.net(t, n, r) : t * Math.pow(10, r) % n === 0);
          });
        },
        texte: o.texte,
        reponses: function (q) {
          const c = o.couples(q), t = V.total(c), m = [S.arrondi(t, V.effectif(c) * E, r), 'Moyenne', o.genre];
          return o.somme ? { s: [MEP.decimal(t, d), o.somme], m: m } : { reponse: m };
        },
        pieges: function (q) {
          if (!o.approche) return [];
          const c = o.couples(q), t = V.total(c);
          return V.approches(t, V.effectif(c) * E, r, o.somme ? function (x) { return { s: MEP.saisi(MEP.decimal(t, d)), m: x }; } : null);
        },
        dire: function (q) {
          const c = o.couples(q), t = V.total(c), n = V.effectif(c), s = S.T(MEP.decimal(t, d));
          return [(o.dit || 'Somme de toutes les valeurs') + ' : ' + V.calcul(c, d) + ' = ' + s + '.', 'On divise par ' + (o.nombre || 'l’effectif total') + ' : ' + s + ' ÷ ' + n + S.signe(t, n * E, r) + '.'].concat(o.fin ? o.fin(q) : []);
        },
        figure: o.figure
      };
    },
    // Un seul nombre. o : { tirer, texte, valeur(q), dire(q), genre, pieges, figure }
    nombre: function (o) { return { tirer: o.tirer, texte: o.texte, reponses: function (q) { return { reponse: [o.valeur(q), 'Ta réponse', o.genre] }; }, pieges: o.pieges, dire: o.dire, figure: o.figure }; },
    // Un choix. o : { tirer, texte, choix: liste de libellés ou fonction, bonne(q) -> rang, dire(q), figure }
    choix: function (o) {
      return { tirer: o.tirer, texte: o.texte, dire: o.dire, figure: o.figure, colonnes: o.colonnes, essais: o.essais,
        choix: function (q) { return { reponse: { choix: (typeof o.choix === 'function' ? o.choix(q) : o.choix).map(function (t, i) { return ['c' + i, t]; }), bonne: 'c' + o.bonne(q) } }; } };
    },
    // Exercice où certains problèmes (essais: 1) n'ont qu'un essai : un seul temps par question.
    temps: function (exo, q) {
      const S = MEP.stats, pb = S.de(exo, q), t = { essais: pb.essais || exo.essais };
      t.consigne = function (x, champ) { return S.consigne(exo, x, champ); };
      if (pb.figure) t.figure = function (x, zone, champ) { return S.figure(exo, x, zone, champ); };
      ['verifier', 'fautes'].forEach(function (n) { t[n] = function (x, r) { return S[n](exo, x, r); }; });
      ['saisie', 'solution', 'explication', 'exemples'].forEach(function (n) { t[n] = function (x) { return S[n](exo, x); }; });
      if (pb.relatif) V.relatif(t, pb);
      return [t];
    },
    // Une seule réponse, qui peut être négative : V.temps complète 5N6commun.js, prévu pour les nombres positifs.
    relatif: function (t, pb) {
      const F = MEP.fractions, attendu = function (q) { return Number(MEP.saisi(pb.reponses(q).reponse[0]).replace('−', '-')); }; // toujours un entier
      t.saisie = function () { return { type: 'champs', touches: MEP.TOUCHES.decimalEspaces.concat('−'), champs: { reponse: { max: 9, etiquette: 'Ta réponse' } } }; };
      t.verifier = function (q, r) {
        const s = r.trim(), v = attendu(q), moins = /^[−-]/.test(s), c = F.verifierNombre(s.replace(/^[−+-]\s*/, ''), Math.abs(v));
        if (!s) return 'vide';
        if (c === 'vide') return 'ecriture';
        return c === 'juste' && v && moins !== (v < 0) ? 'faux' : c;
      };
      t.fautes = function () { return ['reponse']; };
      t.exemples = function (q) { const v = attendu(q); return [[MEP.saisi(v + 1), 'faux'], ['−', 'ecriture'], ['1 23', 'ecriture'], ['012', 'zeros']].concat(v ? [[MEP.saisi(-v), 'faux']] : []); };
    },
    // Série regroupée en classes, étape par étape. o : { tirer -> { n: effectifs }, bornes, noms, legende, effectif: titre de la ligne,
    //   centres et totaux: 'demande' ou 'donne', titreTotaux, premier: le premier total est imprimé, avant(q), apres(q) : phrases où {s} est le total et {m} la moyenne,
    //   total: étiquette du total demandé, moyenne: étiquette de la moyenne demandée, rang, approche, genre }
    parClasses: function (o) {
      const S = MEP.stats, T = S.T, centres = V.centres(o.bornes), r = o.rang === undefined ? 1 : o.rang, rangs = centres.map(function (c, i) { return i; });
      const couples = function (q) { return q.n.map(function (n, i) { return [centres[i], n]; }); }, montre = function (sorte, i) { return o[sorte] === 'demande' && !(sorte === 'totaux' && o.premier && !i); };
      const pb = {
        tirer: o.tirer,
        // Le tableau est dans la figure, à côté de l'énoncé : la question tient sur un écran large.
        texte: function (q) { return o.avant(q).concat(o.apres ? o.apres(q) : []); },
        figure: function (q, zone, champ) {
          const lignes = [[o.legende].concat(o.noms), [o.effectif || 'Effectif'].concat(q.n.map(T))];
          if (o.centres) lignes.push(['Centre de la classe'].concat(rangs.map(function (i) { return montre('centres', i) ? champ('c' + i) : T(centres[i]); })));
          if (o.totaux) lignes.push([o.titreTotaux].concat(rangs.map(function (i) { return montre('totaux', i) ? champ('t' + i) : T(centres[i] * q.n[i]); })));
          zone.append(V.tab(lignes));
          return null;
        },
        reponses: function (q) {
          const rep = {}, c = couples(q);
          rangs.forEach(function (i) { if (montre('centres', i)) rep['c' + i] = [centres[i], o.noms[i] + ', centre']; });
          rangs.forEach(function (i) { if (o.totaux && montre('totaux', i)) rep['t' + i] = [centres[i] * q.n[i], o.noms[i] + ', total']; });
          if (o.total) rep.s = [V.total(c), o.total];
          if (o.moyenne) rep.m = [S.arrondi(V.total(c), V.effectif(c), r), o.moyenne, o.genre];
          return rep;
        },
        pieges: function (q) {
          if (!o.approche) return [];
          const rep = pb.reponses(q), c = couples(q);
          return V.approches(V.total(c), V.effectif(c), r, function (x) { const s = {}; Object.keys(rep).forEach(function (n) { s[n] = MEP.saisi(rep[n][0]); }); s.m = x; return s; });
        },
        dire: function (q) {
          const l = [], c = couples(q), t = V.total(c), n = V.effectif(c), b = o.bornes;
          if (o.centres === 'demande') l.push('Le centre d’une classe est la moyenne des deux valeurs qui la délimitent. Pour les deux premières classes : ' + V.centre(b[0], b[1]) + ' ; ' + V.centre(b[1], b[2]) + '.');
          if (o.totaux === 'demande') l.push('On multiplie chaque effectif par le centre de la classe : ' + rangs.map(function (i) { return T(q.n[i]) + ' × ' + T(centres[i]) + ' = ' + T(q.n[i] * centres[i]); }).join(' ; ') + '.');
          if (o.total || o.moyenne && !(o.moyenne && o.totaux === 'donne')) l.push(o.totaux ? 'Total : ' + rangs.map(function (i) { return T(q.n[i] * centres[i]); }).join(' + ') + ' = ' + T(t) + '.' : 'On multiplie chaque effectif par le centre de la classe, puis on additionne : ' + rangs.map(function (i) { return T(q.n[i]) + ' × ' + T(centres[i]); }).join(' + ') + ' = ' + T(t) + '.');
          if (o.moyenne) l.push('On divise par l’effectif total : ' + T(t) + ' ÷ ' + T(n) + S.signe(t, n, r) + '.');
          return l.concat(o.fin ? o.fin(q) : []);
        }
      };
      return pb;
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
