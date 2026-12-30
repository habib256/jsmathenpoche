/*
 * 4N6problemes.js — problèmes de proportionnalité, pourcentages et vitesses (4N6)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « nombres », « 6N4fractions » et « 6N5problemes » (et « tableaux » si une question en montre un).
// L'exercice donne sa liste de problèmes (exo.liste) ; q.rang choisit le problème. Un problème :
//   tirer(alea, partie)   données simples : des entiers, les décimaux sont fabriqués avec MEP.decimal
//   texte(q)              liste de paragraphes ; {nom} devient le champ
//   reponses(q)           { nom: [valeur, étiquette, genre, choix] } ; genre : rien, 'prix' (6,30 accepté), 'choix' (liste [[code, libellé], …])
//                         'duree' : la valeur est un nombre entier de secondes, le 4e élément { formes, heure } (paquet deroulement) ;
//                         'forme' : la valeur est { num, den }, réponse décimale ou fraction irréductible
//   normaliser(q, r)      facultatif : ramène une autre écriture juste (mètres au lieu de kilomètres) à celle de la solution
//   brouillon(q)          facultatif : [grandeur 1, grandeur 2], tableau à la disposition de l'élève, jamais contrôlé
//   dire(q)               correction : liste de paragraphes, chacun texte, nœud, ou liste des deux
//   pieges(q)             facultatif : [[réponse, code], …], erreurs reconnues
//   juger(q, r)           facultatif : un code à donner avant tout, quand les nombres sont bien écrits ; sinon rien
//   manque(noms remplis)  facultatif : code d'une réponse incomplète
//   exemples(q)           facultatif : cas de test de plus ; libre: true : ce sont les seuls
// Codes d'une durée ou d'une forme, en plus : soixante ; zero, entier, simplifie, approche.
// Codes : vide, incomplet, ecriture, zeros ; faux (une seule réponse), e1, e2, e3, ou faux_<nom> si l'exercice a ce message.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const BLANC = String.fromCharCode(160);
  const copie = function (o, c) { return Object.assign({}, o, c); };

  const N = MEP.n6 = {
    T: function (n) { return MEP.nb(n).texte(); },
    d: function (n, r) { return MEP.decimal(n, r); },
    fr: function (a, b) { return MEP.fractions.fr(a, b); },
    // Arrondi exact de a/b (entiers) : sens 0 au plus proche, −1 par défaut, 1 par excès ; r chiffres après la virgule.
    arrondi: function (a, b, r, sens) {
      const n = a * Math.pow(10, r || 0), k = sens < 0 ? Math.floor(n / b) : sens > 0 ? Math.ceil(n / b) : Math.floor((2 * n + b) / (2 * b));
      return MEP.decimal(k, r || 0);
    },
    // Erreurs d'arrondi reconnues, sauf celles qui donnent la bonne réponse : excès, défaut, mauvais rang.
    approches: function (a, b, r, autre) {
      const bon = N.arrondi(a, b, r), vus = [];
      return [[N.arrondi(a, b, r, 1), 'exces'], [N.arrondi(a, b, r, -1), 'defaut'], [N.arrondi(a, b, autre), 'rang']].filter(function (x) {
        const t = MEP.saisi(x[0]), garde = !x[0].egale(bon) && vus.indexOf(t) < 0;
        vus.push(t);
        return garde;
      }).map(function (x) { return [MEP.saisi(x[0]), x[1]]; });
    },
    // Tableau de deux grandeurs proportionnelles : colonnes [[a, b], [c, d]] ; coef : ce qui fait passer de la première ligne à la seconde.
    tableau: function (grandeurs, colonnes, coef) {
      const ligne = function (i) { return [grandeurs[i]].concat(colonnes.map(function (c) { return typeof c[i] === 'string' ? c[i] : N.T(c[i]); })); };
      return coef === undefined ? MEP.tableauDonnees([ligne(0), ligne(1)], { entetes: 'colonne' }) : MEP.tableauProportionnel([ligne(0), ligne(1)], { gauche: typeof coef === 'object' && !(coef instanceof MEP.Nombre) ? coef : N.T(coef) });
    },

    // Textes de l'aide : « 25 000 » et « 2,75 × 10 » ne se coupent pas en fin de ligne.
    lier: function (t) {
      return [].concat(t).map(function (x) { return typeof x !== 'string' ? x : x.replace(/(\d) (?=\d{3}(?!\d))/g, '$1' + BLANC).replace(/ ([×÷]) (?=[\d?])/g, BLANC + '$1' + BLANC); });
    },
    // « {reponse} km » : le champ et son unité restent sur la même ligne.
    unites: function (t, champ) {
      return [].concat(t).reduce(function (l, x) {
        if (typeof x !== 'string') return l.concat(x);
        return l.concat(x.split(/(\{\w+\} [^\s{]+)/).map(function (m) {
          const c = /^\{(\w+)\} ([^\s{]+)$/.exec(m);
          return c ? MEP.html('span', { style: 'white-space:nowrap' }, [champ(c[1]), BLANC + c[2]]) : m;
        }).filter(function (m) { return m !== ''; }));
      }, []);
    },
    p: function (t) { return MEP.problemes6N5.p(N.lier(t)); },
    liste: function (l) { return MEP.problemes6N5.liste(l.map(N.lier)); },

    /* ---------- Durées, et nombre décimal ou fraction ---------- */

    // Nombre entier de secondes -> « 2 h 05 min » ; les nombres nuls ne s'écrivent pas.
    hm: function (s) { return MEP.ecrireDuree(s).replace(/ /g, BLANC); },
    // Fraction réduite, à partir de deux entiers.
    reduite: function (a, b) { const g = function (x, y) { return y ? g(y, x % y) : x; }, k = g(a, b); return { num: a / k, den: b / k }; },
    decimale: function (f) { return MEP.nb(f.num).divise(f.den); },
    comparerForme: function (reponse, f) {
      const c = String(reponse).split('/');
      if (MEP.incomplet(reponse)) return 'incomplet';
      const n = c.map(MEP.lireNombre);
      if (n.some(function (x) { return x.code === 'zeros'; })) return 'zeros';
      if (n.some(function (x) { return x.code || !x.valeur; })) return 'ecriture';
      if (c.length === 1) {
        if (n[0].valeur.fois(f.den).egale(f.num)) return 'juste';
        const rang = (c[0].split(',')[1] || '').length; // valeur arrondie ou coupée
        return rang && [0, 1, -1].some(function (s) { return N.arrondi(f.num, f.den, rang, s).egale(n[0].valeur); }) ? 'approche' : 'faux';
      }
      if (n[1].valeur.egale(0)) return 'zero';
      const a = Number(c[0].replace(/\s/g, '')), b = Number(c[1].replace(/\s/g, '')), r = N.reduite(a, b);
      if (a % 1 !== 0 || b % 1 !== 0) return 'ecriture'; // « 10,5/2 » : les deux termes sont des entiers
      return r.den === 1 ? 'entier' : r.den !== b ? 'simplifie' : r.num === f.num && r.den === f.den ? 'juste' : 'faux';
    },
    comparerSpecial: function (r, texte) { return r[2] === 'duree' ? MEP.comparerDuree(texte, r[0], { heure: r[3].heure }) : N.comparerForme(texte, r[0]); },
    solutionSpeciale: function (r) {
      if (r[2] === 'duree') return MEP.ecrireDuree(r[0], r[3].formes.length === 1 ? r[3].formes[0] : undefined);
      const d = N.decimale(r[0]);
      return d ? MEP.saisi(d) : r[0].num + '/' + r[0].den;
    },
    exemplesSpeciaux: function (r) {
      if (r[2] === 'duree') {
        const f = r[3].formes[0], un = { h: 3600, min: 60, s: 1 }, gros = un[f[0]], petit = gros / 60, ecrire = function (s) { return MEP.ecrireDuree(s, f); }, reste = Math.floor(r[0] % gros / petit);
        const l = [[ecrire(r[0] + un[f[f.length - 1]]), 'faux'], [ecrire(r[0]).replace(/^\d+/, '012'), 'ecriture'], [ecrire(r[0]), 'juste']];
        if (f.length > 1) l.push([ecrire(r[0]).replace(/\d+(?= \D+$)/, '…'), 'incomplet']);
        if (f.length > 1 && r[0] >= gros && reste < 40) l.push([ecrire(r[0]).replace(/^\d+ (\D+) \d+/, (Math.floor(r[0] / gros) - 1) + ' $1 ' + (reste + 60)), 'soixante']);
        return l;
      }
      const f = r[0], l = [[f.num + '/' + f.den, 'juste'], [2 * f.num + '/' + 2 * f.den, 'simplifie'], [2 * f.den + '/' + f.den, 'entier'], [f.num + '/0', 'zero'], [f.num + '/…', 'incomplet'], ['012/' + f.den, 'zeros'], ['1/97', 'faux'], ['97', 'faux']];
      return N.decimale(f) ? l : l.concat([[MEP.saisi(N.arrondi(f.num, f.den, 2)), 'approche']]);
    },
    special: function (r) { return r[2] === 'duree' || r[2] === 'forme'; },

    /* ---------- Déroulement ---------- */

    de: function (exo, q) { return exo.liste[q.rang]; },
    tirer: function (exo, rang, alea, partie) { const t = exo.liste[rang].tirer; return Object.assign({ rang: rang }, t ? t(alea, partie) : {}); },
    CASES: ['ta1', 'ta2', 'ta3', 'tb1', 'tb2', 'tb3'],
    consigne: function (exo, q, champ) {
      const pb = N.de(exo, q), P = MEP.problemes6N5, l = pb.texte(q, champ).map(function (t) { return typeof t === 'string' || Array.isArray(t) ? P.p(N.unites(t, champ), champ) : t; });
      if (!pb.brouillon) return l;
      const g = pb.brouillon(q), ligne = function (a, i) { return [g[i]].concat([1, 2, 3].map(function (c) { return champ('t' + a + c); })); };
      return l.concat(P.p('Ce tableau est à ta disposition : il n’est pas contrôlé.'), MEP.tableauDonnees([ligne('a', 0), ligne('b', 1)], { entetes: 'colonne' }));
    },
    saisie: function (exo, q) {
      const pb = N.de(exo, q), rep = pb.reponses(q), champs = {}, autres = [];
      Object.keys(rep).forEach(function (n) {
        const r = rep[n];
        if (N.special(r)) {
          autres.push(Object.assign({ nom: n, etiquette: r[1] || 'Ta réponse' }, r[2] === 'duree' ? { type: 'deroulement:duree', formes: r[3].formes, depart: r[3].formes[0].join('_') } : { type: 'deroulement:forme', formes: ['decimal', 'fraction'], touches: '1234567890,'.split('') }));
          return;
        }
        champs[n] = r[2] === 'choix' ? { choix: r[3], etiquette: r[1] } : { max: 9, etiquette: r[1] || 'Ta réponse' };
      });
      if (pb.brouillon) {
        const g = pb.brouillon(q);
        N.CASES.forEach(function (c) { champs[c] = { max: 9, facultatif: true, etiquette: 'Brouillon, ' + g[c[1] === 'a' ? 0 : 1] + ', colonne ' + c[2] }; });
      }
      const c = { type: 'champs', touches: MEP.TOUCHES.decimalEspaces, champs: champs };
      return !autres.length ? c : autres.concat(Object.keys(champs).length ? c : []);
    },
    solution: function (exo, q) {
      const rep = N.de(exo, q).reponses(q), noms = Object.keys(rep), s = {};
      noms.forEach(function (n) { const r = rep[n]; s[n] = N.special(r) ? N.solutionSpeciale(r) : r[2] === 'choix' ? r[0] : r[2] === 'prix' ? MEP.fractions.saisirPrix(r[0]) : MEP.saisi(r[0]); });
      return N.seul(exo, q) ? s.reponse : s;
    },
    // Un seul champ dans la question : le moteur donne alors une chaîne.
    seul: function (exo, q) { const pb = N.de(exo, q), noms = Object.keys(pb.reponses(q)); return noms.length === 1 && noms[0] === 'reponse' && !pb.brouillon; },
    explication: function (exo, q) { return MEP.problemes6N5.blocs(N.de(exo, q).dire(q)); },
    verifier: function (exo, q, reponse) {
      const pb = N.de(exo, q), rep = pb.reponses(q), noms = Object.keys(rep), nombres = {}, codes = {};
      let r = typeof reponse === 'string' ? { reponse: reponse } : reponse;
      const donnes = noms.filter(function (n) { return (r[n] || '').trim(); }), liste = noms.filter(function (n) { return rep[n][2] === 'choix'; });
      if (!donnes.length) return 'vide';
      if (donnes.length < noms.length) return pb.manque && pb.manque(donnes) || 'incomplet';
      if (pb.normaliser) r = pb.normaliser(q, r);
      noms.forEach(function (n) { if (N.special(rep[n])) codes[n] = N.comparerSpecial(rep[n], r[n]); else if (liste.indexOf(n) < 0) nombres[n] = rep[n]; });
      const gene = ['incomplet', 'ecriture', 'zeros', 'zero', 'entier', 'simplifie'].filter(function (c) { return noms.some(function (n) { return codes[n] === c; }); })[0];
      if (gene) return gene;
      const avis = Object.keys(nombres).length ? MEP.problemes6N5.comparer(nombres, r) : { code: 'juste', fautes: [] };
      if (/^(ecriture|zeros)$/.test(avis.code)) return avis.code;
      if (pb.juger && pb.juger(q, r)) return pb.juger(q, r);
      const fautes = noms.filter(function (n) { return codes[n] ? codes[n] !== 'juste' : liste.indexOf(n) < 0 ? avis.fautes.indexOf(n) >= 0 : r[n] !== rep[n][0]; });
      if (!fautes.length) return 'juste';
      const net = function (x) { return noms.map(function (n) { return (typeof x === 'string' ? x : x[n]).trim(); }).join('|'); };
      const piege = pb.pieges ? pb.pieges(q).filter(function (x) { return net(x[0]) === net(typeof reponse === 'string' ? reponse : r); })[0] : null;
      if (piege) return piege[1];
      if (noms.length === 1) return codes[noms[0]] || 'faux';
      return fautes.length === 1 && exo.messages['faux_' + fautes[0]] ? 'faux_' + fautes[0] : 'e' + fautes.length;
    },
    exemples: function (exo, q) {
      const pb = N.de(exo, q), rep = pb.reponses(q), noms = Object.keys(rep), s = N.solution(exo, q);
      const l = (pb.pieges ? pb.pieges(q) : []).concat(pb.exemples ? pb.exemples(q) : []);
      if (pb.libre) return l;
      if (typeof s === 'string' && N.special(rep.reponse)) return l.concat(N.exemplesSpeciaux(rep.reponse));
      if (typeof s === 'string') return (rep.reponse[2] === 'choix' ? [] : MEP.fractions.exemplesNombre(s).filter(function (x) { return l.every(function (y) { return x[0] !== y[0]; }); })).concat(l);
      const autre = function (n) { return N.special(rep[n]) ? N.exemplesSpeciaux(rep[n]).filter(function (x) { return x[1] === 'faux'; })[0][0] : rep[n][2] === 'choix' ? rep[n][3].filter(function (c) { return c[0] !== s[n]; })[0][0] : MEP.saisi(MEP.nb(s[n]).plus(1)); };
      const tout = {}, premier = noms.filter(function (n) { return rep[n][2] !== 'choix' && !N.special(rep[n]); })[0], avec = function (n, v) { const o = {}; o[n] = v; return copie(s, o); };
      noms.forEach(function (n, i) {
        tout[n] = autre(n);
        l.push([avec(n, autre(n)), exo.messages['faux_' + n] ? 'faux_' + n : noms.length === 1 ? 'faux' : 'e1']);
        if (i) l.push([copie(s, tout), 'e' + (i + 1)]);
        if (noms.length > 1) l.push([avec(n, ''), 'incomplet']);
      });
      if (premier) l.push([avec(premier, '1234'), 'ecriture'], [avec(premier, '012'), 'zeros']);
      if (pb.brouillon) l.push([copie(s, { ta1: '5', tb1: '1234' }), 'juste']);
      return l;
    },
    figure: function (exo, q, zone, champ) {
      const f = N.de(exo, q).figure;
      if (f) return f(q, zone, champ);
      zone.hidden = true;
      return null;
    },

    /* ---------- Pourcentages ---------- */

    OUI: [['oui', 'OUI'], ['non', 'NON']],
    // t % de v : fraction, produit et tableau. t et v : nombres exacts ; res : t × v ÷ 100
    appliquer: function (t, v, grandeurs, unite, phrase) {
      const r = MEP.nb(t).fois(v).divise(100), dit = /€/.test(unite) ? MEP.problemes6N5.prix(r) : N.T(r);
      return [[N.fr(t, 100), ' × ' + N.T(v) + ' = ' + N.T(r) + '. ' + phrase + ' ' + dit + unite + '.'],
        'On peut aussi utiliser un tableau de proportionnalité :', N.tableau(grandeurs, [[MEP.nb(100), MEP.nb(t)], [MEP.nb(v), r]], MEP.nb(t).divise(100))];
    },
    // p sur v : quel pourcentage ?
    taux: function (p, v, grandeurs, phrase) {
      const c = MEP.nb(p).divise(v), t = c.fois(100);
      return [N.T(p) + ' ÷ ' + N.T(v) + ' = ' + N.T(c) + ', et ' + N.T(c) + ' = ' + N.T(t) + ' ÷ 100. ' + phrase + ' ' + N.T(t) + ' %.',
        'On peut aussi utiliser un tableau de proportionnalité :', N.tableau(grandeurs, [[MEP.nb(v), MEP.nb(p)], [MEP.nb(100), t]], c), N.T(p) + ' × 100 ÷ ' + N.T(v) + ' = ' + N.T(t) + '.'];
    },
    // p représente t % de quoi ?
    depart: function (p, t, grandeurs, unite, phrase) {
      const c = MEP.nb(t).divise(100), v = MEP.nb(p).fois(100).divise(t);
      return ['On cherche le nombre qui, multiplié par ' + N.T(c) + ', donne ' + N.T(p) + ' : ' + N.T(p) + ' ÷ ' + N.T(c) + ' = ' + N.T(v) + '. ' + phrase + ' ' + N.T(v) + unite + '.',
        'On peut aussi utiliser un tableau de proportionnalité :', N.tableau(grandeurs, [[MEP.nb(100), MEP.nb(t)], [v, MEP.nb(p)]], c), N.T(p) + ' × 100 ÷ ' + N.T(t) + ' = ' + N.T(v) + '.'];
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
