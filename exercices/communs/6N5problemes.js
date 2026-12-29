/*
 * 6N5problemes.js — problèmes à énoncé : lecture des nombres, plusieurs réponses, correction (6N5)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « nombres » et « 6N4fractions ». L'exercice donne sa liste de problèmes (exo.liste) ; q.rang choisit le problème.
// Un problème : { tirer(alea, partie), texte(q, champ), reponses(q) -> { nom: [valeur, étiquette, 'prix' ou rien] }, dire(q), figure(q, zone, champ) }
//   ou un choix unique : { tirer, texte, choix(q) -> [[code, libellé], …], bonne(q), dire(q) }
//   texte et dire renvoient une liste de paragraphes : texte (où {nom} devient le champ), nœud, ou liste des deux.
//   ou une grille de deux lignes et trois colonnes à remplir : { tirer, enonce(q) -> phrases, grille(q), dire(q) }
//     grille : { lignes: [grandeur 1, grandeur 2], colonnes: [[a, b], [a, b], [a, b]], trous: ['b2', 'a3'], prix: 'a' ou 'b' }
//     champs a1 b1 a2 b2 a3 b3 ; les colonnes peuvent être données dans un autre ordre. trous : ce que l'élève calcule, le reste vient de l'énoncé.
//   valeur de type fraction : k: [numérateur, étiquette, 'fraction', dénominateur], champs kn et kd ; toute fraction égale convient.
//   juger(q, valeurs) facultatif : remplace la comparaison ; renvoie un code. pieges(q) -> [[réponse, code], …] : erreurs reconnues.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const BLANC = String.fromCharCode(160);

  // Réponse comparable : 6,30 et 6,3 sont le même prix.
  const sansZeros = function (r) { return JSON.stringify(r).replace(/(,\d*[1-9])0+(?=")/g, '$1'); };

  const P = MEP.problemes6N5 = {
    T: function (n) { return MEP.nb(n).texte(); },
    prix: function (n) { return MEP.fractions.prix(n); }, // 1,5 -> « 1,50 »
    euros: function (n) { return P.prix(n) + BLANC + '€'; }, // 1,5 -> « 1,50 € »
    // « 12 km » ne se coupe pas en fin de ligne.
    coller: function (t) { return t.replace(/(\d|\}) (?=(€|%|cm|mm|km|kg|g|L|cL|m|min|h|s|ha|cm²|cm³|mm³)(?![\wÀ-ÿ²³]))/g, '$1' + BLANC); },
    duree: function (min) { // 135 -> « 2 h 15 min »
      const m = min % 60, h = (min - m) / 60;
      return (h ? h + BLANC + 'h' : '') + (h && m ? ' ' : '') + (m || !h ? m + BLANC + 'min' : '');
    },
    heure: function (min) { const m = min % 60; return (min - m) / 60 + BLANC + 'h' + (m ? BLANC + (m < 10 ? '0' : '') + m : ''); }, // 545 -> « 9 h 05 »
    contenu: function (t, champ) {
      return [].concat(t).reduce(function (l, c) {
        return l.concat(typeof c !== 'string' ? c : P.coller(c).split(/\{(\w+)\}/).map(function (x, i) { return i % 2 ? champ(x) : x; }).filter(function (x) { return x !== ''; }));
      }, []);
    },
    p: function (t, champ) { return MEP.html('p', {}, P.contenu(t, champ)); },
    liste: function (l) { return MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, P.contenu(t)); })); },
    blocs: function (l) { return [].concat(l).map(function (t) { return MEP.html('span', { style: 'display:block;margin-top:4px' }, P.contenu(t)); }); },

    de: function (exo, q) { return exo.liste[q.rang]; },
    tirer: function (exo, rang, alea, partie) { return Object.assign({ rang: rang }, exo.liste[rang].tirer ? exo.liste[rang].tirer(alea, partie) : {}); },
    consigne: function (exo, q, champ) {
      const pb = P.de(exo, q);
      if (pb.grille) return pb.enonce(q).map(function (t) { return P.p(t); }).concat(P.p('Place d’abord les quatre nombres de l’énoncé dans le tableau. Calcule ensuite les deux valeurs manquantes.'), P.tableauGrille(pb.grille(q), champ));
      return [].concat(pb.texte(q, champ)).map(function (t) { return typeof t === 'string' || Array.isArray(t) ? P.p(t, champ) : t; });
    },
    explication: function (exo, q) { return P.blocs(P.de(exo, q).dire(q)); },
    saisie: function (exo, q) {
      const pb = P.de(exo, q);
      if (pb.choix) return { type: 'choix', choix: pb.choix(q) };
      if (pb.grille) return P.saisieGrille(pb.grille(q));
      const rep = pb.reponses(q), champs = {};
      Object.keys(rep).forEach(function (n) {
        if (rep[n][2] === 'fraction') { champs[n + 'n'] = { max: 6, etiquette: rep[n][1] + ', numérateur' }; champs[n + 'd'] = { max: 6, etiquette: rep[n][1] + ', dénominateur' }; }
        else champs[n] = { max: 9, etiquette: rep[n][1] || 'Ta réponse' };
      });
      return { type: 'champs', touches: MEP.TOUCHES.decimalEspaces, champs: champs };
    },
    solution: function (exo, q) {
      const pb = P.de(exo, q);
      if (pb.choix) return pb.bonne(q);
      if (pb.grille) return P.solutionGrille(pb.grille(q));
      const rep = pb.reponses(q), noms = Object.keys(rep), s = {};
      noms.forEach(function (n) {
        if (rep[n][2] === 'fraction') { s[n + 'n'] = MEP.saisi(rep[n][0]); s[n + 'd'] = MEP.saisi(rep[n][3]); } else s[n] = rep[n][2] === 'prix' ? MEP.fractions.saisirPrix(rep[n][0]) : MEP.saisi(rep[n][0]);
      });
      return noms.length === 1 && noms[0] === 'reponse' ? s.reponse : s;
    },
    // Compare des nombres écrits { nom: texte } aux valeurs attendues. code : vide, incomplet, ecriture, zeros, zero, juste, ou e1, e2… (nombre d'erreurs)
    // fautes : noms des valeurs fausses ; inverses : fractions écrites à l'envers.
    comparer: function (rep, r) {
      const F = MEP.fractions, noms = Object.keys(rep), codes = {}, inverses = [];
      noms.forEach(function (n) {
        const v = rep[n];
        if (v[2] !== 'fraction') { codes[n] = F[v[2] === 'prix' ? 'verifierPrix' : 'verifierNombre'](r[n], v[0]); return; }
        const c = F.verifierFraction({ num: r[n + 'n'], den: r[n + 'd'] }, v[0], v[3]);
        codes[n] = /^sans/.test(c) ? 'moitie' : c.replace(/(Num|Den)$/, '');
        if (c === 'faux' && F.verifierFraction({ num: r[n + 'n'], den: r[n + 'd'] }, v[3], v[0]) === 'juste') inverses.push(n);
      });
      const avec = function (c) { return noms.filter(function (n) { return codes[n] === c; }); }, vides = avec('vide').length;
      if (vides === noms.length) return { code: 'vide', fautes: [], inverses: [] };
      const gene = vides || avec('moitie').length ? 'incomplet' : ['ecriture', 'zeros', 'zero'].filter(function (c) { return avec(c).length; })[0];
      if (gene) return { code: gene, fautes: [], inverses: [] };
      const fautes = avec('faux');
      return { code: fautes.length ? 'e' + fautes.length : 'juste', fautes: fautes, inverses: inverses };
    },

    /* ---------- Grille de deux lignes et trois colonnes ---------- */

    CASES: ['a1', 'b1', 'a2', 'b2', 'a3', 'b3'],
    ORDRES: [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]],
    saisieGrille: function (g) {
      const champs = {};
      P.CASES.forEach(function (c) { champs[c] = { max: 7, etiquette: g.lignes[c[0] === 'a' ? 0 : 1] + ', colonne ' + c[1] }; });
      return { type: 'champs', touches: MEP.TOUCHES.decimalEspaces, champs: champs };
    },
    solutionGrille: function (g, ordre) {
      const s = {};
      P.CASES.forEach(function (c) { s[c] = (g.prix === c[0] ? MEP.fractions.saisirPrix : MEP.saisi)(g.colonnes[(ordre || P.ORDRES[0])[c[1] - 1]][c[0] === 'a' ? 0 : 1]); });
      return s;
    },
    tableauGrille: function (g, champ) {
      const ligne = function (l, i) { return [g.lignes[i]].concat([1, 2, 3].map(function (c) { return champ(l + c); })); };
      return MEP.tableauDonnees([ligne('a', 0), ligne('b', 1)], { entetes: 'colonne' });
    },
    // place : les quatre nombres de l'énoncé sont bien placés, le reste est vide ; mal : ils sont mal placés ; placement : tout est rempli, mais ils sont mal placés
    verifierGrille: function (g, r) {
      const F = MEP.fractions, lus = {}, pleines = P.CASES.filter(function (c) { return r[c].trim(); });
      if (!pleines.length) return 'vide';
      const codes = pleines.map(function (c) { lus[c] = F.lire(r[c]); return lus[c].code === 'zeros' && g.prix === c[0] && F.verifierPrix(r[c], 0) !== 'zeros' ? '' : lus[c].code; });
      if (codes.indexOf('ecriture') >= 0) return 'ecriture';
      if (codes.indexOf('zeros') >= 0) return 'zeros';
      let place = false, moins = 3;
      P.ORDRES.forEach(function (o) {
        const faux = { donnees: 0, trous: 0 };
        P.CASES.forEach(function (c) {
          const j = o[c[1] - 1], sorte = g.trous.indexOf(c[0] + (j + 1)) >= 0 ? 'trous' : 'donnees';
          if (sorte === 'donnees' && !lus[c] || lus[c] && !lus[c].valeur.egale(g.colonnes[j][c[0] === 'a' ? 0 : 1])) faux[sorte]++;
        });
        if (!faux.donnees) { place = true; moins = Math.min(moins, faux.trous); }
      });
      if (pleines.length === 4) return place ? 'place' : 'mal';
      if (pleines.length < 6) return 'incomplet';
      return !place ? 'placement' : moins ? 'e' + moins : 'juste';
    },
    exemplesGrille: function (g) {
      const s = P.solutionGrille(g), avec = function (o) { return Object.assign({}, s, o); }, plus = function (c) { return MEP.saisi(MEP.nb(s[c]).plus(1)); };
      const un = {}, deux = {}, vides = {}, moitie = {}, donnee = P.CASES.filter(function (c) { return g.trous.indexOf(c) < 0; })[0], faux = {};
      un[g.trous[0]] = deux[g.trous[0]] = plus(g.trous[0]);
      deux[g.trous[1]] = plus(g.trous[1]);
      vides[g.trous[0]] = vides[g.trous[1]] = moitie[g.trous[0]] = '';
      faux[donnee] = plus(donnee);
      return [[avec(un), 'e1'], [avec(deux), 'e2'], [avec(vides), 'place'], [avec(moitie), 'incomplet'], [avec(faux), 'placement'], [avec(Object.assign({}, vides, faux)), 'mal'], [avec({ a1: '1234' }), 'ecriture'], [avec({ a1: '012' }), 'zeros']]
        .concat(P.ORDRES.slice(1).map(function (o) { return [P.solutionGrille(g, o), 'juste']; }));
    },

    verifier: function (exo, q, r) {
      const pb = P.de(exo, q);
      if (pb.choix) return !r ? 'vide' : r === pb.bonne(q) ? 'juste' : 'faux';
      if (pb.grille) return P.verifierGrille(pb.grille(q), r);
      const seul = typeof r === 'string', rep = pb.reponses(q), avis = P.comparer(rep, seul ? { reponse: r } : r), code = avis.code;
      if (exo.messages.inverse && avis.fautes.length && avis.inverses.length === avis.fautes.length) return 'inverse';
      if (pb.juger && /^(juste|e\d)$/.test(code)) {
        const v = {};
        Object.keys(rep).forEach(function (n) { v[n] = MEP.lireNombre(r[n]).valeur; });
        return pb.juger(q, v);
      }
      const piege = /^e\d$/.test(code) && pb.pieges ? pb.pieges(q).filter(function (x) { return sansZeros(x[0]) === sansZeros(r); })[0] : null;
      return piege ? piege[1] : code === 'e1' && seul ? 'faux' : code;
    },
    exemples: function (exo, q) {
      const pb = P.de(exo, q), juste = P.solution(exo, q);
      if (pb.choix) return pb.choix(q).filter(function (c) { return c[0] !== juste; }).map(function (c) { return [c[0], 'faux']; });
      if (pb.grille) return P.exemplesGrille(pb.grille(q));
      if (pb.exemples) return pb.exemples(q);
      const pieges = pb.pieges ? pb.pieges(q) : [];
      if (typeof juste === 'string') return MEP.fractions.exemplesNombre(juste).concat(pieges);
      const l = [], noms = Object.keys(juste), tout = Object.assign({}, juste), rep = pb.reponses(q);
      Object.keys(rep).forEach(function (n, i) {
        const c = rep[n][2] === 'fraction' ? n + 'n' : n;
        tout[c] = MEP.saisi(MEP.nb(juste[c]).plus(1));
        l.push([Object.assign({}, tout), 'e' + (i + 1)]);
        if (rep[n][2] === 'fraction') {
          const o = Object.assign({}, juste);
          o[n + 'd'] = '0'; l.push([Object.assign({}, o), 'zero']);
          o[n + 'n'] = MEP.saisi(MEP.nb(rep[n][0]).fois(2)); o[n + 'd'] = MEP.saisi(MEP.nb(rep[n][3]).fois(2)); l.push([o, 'juste']);
        }
      });
      const avec = function (v) { const o = Object.assign({}, juste); o[noms[0]] = v; return o; };
      return l.concat([[avec(''), 'incomplet'], [avec('1234'), 'ecriture'], [avec('012'), 'zeros']], pieges);
    },
    figure: function (exo, q, zone, champ) {
      const f = P.de(exo, q).figure;
      if (f) return f(q, zone, champ);
      zone.hidden = true;
      return null;
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
