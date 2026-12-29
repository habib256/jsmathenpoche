/*
 * 5N5tableau.js — ranger les nombres d’un énoncé dans un tableau, puis calculer (5N5, série 2)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « deroulement », « tableaux », « 6N4fractions », « 6N5problemes » et « 5N5problemes ».
// Un problème : { tirer(alea), enonce(q) -> phrases, lignes: [grandeur 1, grandeur 2], colonnes(q) -> [[a, b], …], cherche: ['b2', …], unites: ['€', …],
//   dire(q), coef(q) facultatif -> [phrase, nombre] : opérateur que l'élève peut noter, sans contrôle }. Les cases cherchées sont marquées « ? ».
// Premier temps : les nombres de l'énoncé dans le tableau ; second temps : les réponses r1, r2.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const p = function (c) { return MEP.html('p', {}, c); };

  const N = MEP.tableauEnonce = {
    valeur: function (pb, q, c) { return pb.colonnes(q)[c[1] - 1][c[0] === 'a' ? 0 : 1]; },
    placer: function (pb, q) { // cases données par l'énoncé
      const rep = {};
      pb.colonnes(q).forEach(function (x, i) { ['a', 'b'].forEach(function (l, j) { const c = l + (i + 1); if (pb.cherche.indexOf(c) < 0) rep[c] = [x[j], 'Tableau, ' + pb.lignes[j] + ', colonne ' + (i + 1)]; }); });
      return rep;
    },
    trouver: function (pb, q) {
      const rep = {};
      pb.cherche.forEach(function (c, i) { rep['r' + (i + 1)] = [N.valeur(pb, q, c), pb.cherche.length > 1 ? 'Réponse à la question ' + (i + 1) : 'Ta réponse']; });
      return rep;
    },
    dessiner: function (pb, q, donnee) {
      return MEP.tableauDonnees(['a', 'b'].map(function (l, j) { return [pb.lignes[j]].concat(pb.colonnes(q).map(function (x, i) { const c = l + (i + 1); return pb.cherche.indexOf(c) < 0 ? donnee(c, x[j]) : '?'; })); }), { entetes: 'colonne' });
    },
    // Un temps où l'on écrit des nombres : rep = { champ: [valeur, étiquette] }
    nombres: function (rep, o) {
      const P = MEP.problemes6N5, noms = Object.keys(rep), comparer = function (r) { const s = {}; noms.forEach(function (n) { s[n] = r[n]; }); return P.comparer(rep, MEP.grandeurs.lisser(s)); };
      const champs = {}, bon = {}, libres = o.libres || {};
      noms.forEach(function (n) { champs[n] = { max: 7, etiquette: rep[n][1] }; bon[n] = MEP.saisi(rep[n][0]); });
      Object.keys(libres).forEach(function (n) { champs[n] = { max: 5, facultatif: true, etiquette: libres[n][1] }; bon[n] = MEP.saisi(libres[n][0]); });
      return Object.assign({
        saisie: { type: 'champs', touches: MEP.TOUCHES.decimalEspaces, champs: champs },
        verifier: function (q, r) { return comparer(r).code; },
        fautes: function (q, r) { return comparer(r).fautes; },
        solution: function () { return Object.assign({}, bon); },
        exemples: function () {
          const l = [], tout = {}, a = noms[0], avec = function (x) { return Object.assign({}, bon, x); };
          noms.forEach(function (n, i) { tout[n] = MEP.saisi(MEP.nb(rep[n][0]).plus(1)); l.push([avec(tout), 'e' + (i + 1)]); });
          const un = function (t) { const x = {}; x[a] = t; return avec(x); };
          l.push([un('1 23'), 'ecriture'], [un('0' + bon[a]), 'zeros']);
          if (noms.length > 1) l.push([un(''), 'incomplet']);
          Object.keys(libres).forEach(function (n) { const x = {}; x[n] = ''; l.push([avec(x), 'juste']); });
          return l;
        }
      }, o.temps);
    },
    temps: function (pb, q) {
      const T = function (n) { return MEP.nb(n).texte(); }, coef = pb.coef ? pb.coef(q) : null, rep = N.trouver(pb, q);
      return [
        N.nombres(N.placer(pb, q), { temps: {
          titre: 'Les nombres de l’énoncé',
          messages: Object.assign({ e1: 'Une erreur ! Il faut remplir le tableau avec les nombres de l’énoncé.', e2: 'Deux erreurs ! Il faut remplir le tableau avec les nombres de l’énoncé.', e3: 'Trois erreurs ! Il faut remplir le tableau avec les nombres de l’énoncé.' }, pb.cherche.length > 1 ? { e4: 'Quatre erreurs ! Il faut remplir le tableau avec les nombres de l’énoncé.' } : {}),
          consigne: function (q, champ) { return [p('Complète le tableau avec les nombres de l’énoncé. Les valeurs à calculer plus tard sont marquées « ? ».'.replace(pb.cherche.length > 1 ? '' : 'Les valeurs à calculer plus tard sont marquées', pb.cherche.length > 1 ? '' : 'La valeur à calculer plus tard est marquée')), N.dessiner(pb, q, champ)]; },
          explication: function () { return 'Chaque colonne réunit deux nombres qui vont ensemble : ' + pb.colonnes(q).map(function (x, i) { return ['a', 'b'].map(function (l, j) { return pb.cherche.indexOf(l + (i + 1)) < 0 ? T(x[j]) : '?'; }).join(' et '); }).join(' ; ') + '.'; }
        } }),
        N.nombres(rep, { libres: coef ? { coef: [coef[1], 'Coefficient, facultatif'] } : null, temps: {
          titre: pb.cherche.length > 1 ? 'Les réponses' : 'La réponse',
          consigne: function (q, champ) {
            return (coef ? [p([coef[0] + ' ', champ('coef'), ' . Cette case peut t’aider, elle n’est pas contrôlée.'])] : []).concat(pb.cherche.map(function (c, i) { return p([(pb.cherche.length > 1 ? 'Réponse à la question ' + (i + 1) : 'Réponse') + ' : ', champ('r' + (i + 1)), ' ' + pb.unites[i]]); }));
          },
          explication: function () { return MEP.problemes6N5.blocs(pb.dire(q)); }
        } })
      ];
    },
    // Aide : un énoncé d'exemple et son tableau
    exemple: function (zone, phrases, lignes) { zone.append.apply(zone, phrases.map(p).concat(MEP.grandeurs.montrer(lignes))); }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
