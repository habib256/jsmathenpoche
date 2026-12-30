/*
 * 3N9s1stats.js — statistiques et probabilités de la 3e (3N9)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « nombres », « tableaux », « fonctions-et-donnees » et « 6N5problemes ». L'exercice donne sa liste de problèmes (exo.liste) ; q.rang choisit le problème.
// Un problème :
//   tirer(alea, partie, numero)   données simples
//   texte(q, champ)       paragraphes ou nœuds ; {nom} devient le champ ; « ᵉ » s'écrit en exposant
//   rep(q)                { nom: { v, genre, etiquette, de, a, classe, choix, bonne } } ; v : nombre exact, entier ou fraction
//     genres : 'entier' ; 'nombre' (décimal) ; 'quotient' (décimal ou fraction) ; 'libre' (décimal, fraction ou pourcentage) ; 'proba' (libre, entre 0 et 1)
//              'pourcent' (le signe % est imprimé après le champ) ; 'classe' ([a;b[) ; 'choix' (choix, bonne)
//     de, a : toute valeur de cet intervalle est acceptée (médiane), v est celle de la correction ; ouvert : a est refusé
//   variantes(q)          autres jeux de réponses justes : [{ nom: valeur }, …]
//   pieges(q)             [[réponse complète, code], …]
//   dire(q)               correction ; figure(q, zone, champ)
//   arbre(q)              { modele, attendu, solution, autres, touches, titres } : arbre à compléter
// Une seule réponse nommée « reponse » : la réponse de l'exercice est un texte, sinon un objet.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const cles = Object.keys;
  const CHIFFRES = '1234567890'.split(''), TOUCHES = { entier: CHIFFRES, nombre: CHIFFRES.concat(','), quotient: CHIFFRES.concat(',', '/'), libre: CHIFFRES.concat(',', '/', '%'), classe: CHIFFRES.concat(';', '[', ']') };
  TOUCHES.proba = TOUCHES.libre;
  TOUCHES.pourcent = TOUCHES.nombre;

  const D = MEP.donnees3N9 = {
    T: function (n, d) { return MEP.nb(n).texte(d); },
    somme: function (l) { return l.reduce(function (s, v) { return s + v; }, 0); },
    ranger: function (l) { return l.slice().sort(function (a, b) { return a - b; }); },
    suite: function (a, b, pas) { const l = []; for (let v = a; v <= b; v += pas || 1) l.push(v); return l; },
    // Nouveau tirage jusqu'à ce que la condition soit remplie.
    jusqua: function (tirage, condition) {
      for (let i = 0; i < 1000000; i++) { const t = tirage(); if (!condition || condition(t)) return t; }
      throw new Error('3N9 : tirage impossible');
    },
    // Effectifs de 0 (ou bas) à haut, le dernier complète le total : total() est retiré à chaque fois.
    effectifs: function (alea, o) {
      return D.jusqua(function () {
        const n = [];
        for (let i = 1; i < o.classes; i++) n.push(alea.entier(o.bas || 0, Array.isArray(o.haut) ? o.haut[i - 1] : o.haut));
        return n.concat(o.total() - D.somme(n));
      }, function (n) { const f = n[n.length - 1]; return f >= (o.min || 0) && f <= o.max && (!o.si || o.si(n)); });
    },
    // Série rangée d'après les valeurs et leurs effectifs.
    deplier: function (v, n) { return v.reduce(function (l, x, i) { for (let k = 0; k < n[i]; k++) l.push(x); return l; }, []); },
    cumuls: function (n) { let s = 0; return n.map(function (v) { s += v; return s; }); },
    // Les deux valeurs du milieu d'une série rangée (la même deux fois si l'effectif est impair).
    milieux: function (l) { return [l[Math.ceil(l.length / 2) - 1], l[Math.floor(l.length / 2)]]; },
    // Médiane : v est au milieu de l'intervalle [de ; a]. E : les valeurs sont données en E-ièmes (100 : des centièmes).
    mediane: function (l, E) {
      const m = D.milieux(l), e = E || 1;
      return { v: MEP.nb(m[0] + m[1]).divise(2 * e), de: MEP.nb(m[0]).divise(e), a: MEP.nb(m[1]).divise(e) };
    },
    produits: function (v, n) { return D.somme(v.map(function (x, i) { return x * n[i]; })); },
    calcul: function (v, n) { return v.map(function (x, i) { return n[i] ? n[i] + ' × ' + D.T(x) : ''; }).filter(Boolean).join(' + '); },
    exact: function (a, b, r) { return a * Math.pow(10, r) % b === 0; }, // a ÷ b s'écrit avec r chiffres après la virgule

    /* ---------- Affichage ---------- */

    ligne: function (t) { // « 7ᵉ » : le e en exposant
      return [].concat(t).reduce(function (l, c) {
        return l.concat(typeof c !== 'string' ? c : c.split('ᵉ').reduce(function (m, x, i) { return m.concat(i ? MEP.html('sup', {}, 'e') : [], x === '' ? [] : x); }, []));
      }, []);
    },
    // Le champ et le mot qui le suit (unité, %, ᵉ, point) restent sur la même ligne.
    p: function (t, champ) {
      const P = MEP.problemes6N5;
      return P.p(D.ligne([].concat(t).reduce(function (l, c) {
        return l.concat(typeof c !== 'string' ? c : c.split(/(\{\w+\} ?[^\s{]+)/).map(function (x, i) { return i % 2 ? MEP.html('span', { style: 'white-space:nowrap' }, P.contenu(D.ligne(x), champ)) : x; }).filter(function (x) { return x !== ''; }));
      }, [])), champ);
    },
    serie: function (l) { return MEP.html('p', { style: 'text-align:center;font-weight:bold;line-height:1.7' }, l.map(function (x) { return String(x).replace(/ /g, String.fromCharCode(160)); }).join(' ; ')); },
    debout: function (lignes) { return MEP.tableauDonnees(lignes, { debout: true }); },
    // Tableau debout coupé en deux moitiés côte à côte : moins de hauteur à côté d'un graphique.
    moities: function (lignes) {
      const m = Math.ceil((lignes[0].length + 1) / 2);
      return MEP.html('div', { style: 'display:flex;justify-content:center;align-items:flex-start' }, [[1, m], [m]].map(function (b) {
        const t = D.debout(lignes.map(function (l) { return [l[0]].concat(l.slice(b[0], b[1])); }));
        t.setAttribute('style', 'min-width:0;margin:8px 2px;font-size:.85em');
        return t;
      }));
    },
    // Tableau couché, coupé en plusieurs morceaux s'il est trop large.
    tableau: function (lignes) {
      const large = function (j) { return Math.max.apply(null, lignes.map(function (l) { return Math.max.apply(null, String(l[j]).split(' ').map(function (m) { return m.length; })); })) * 10 + 14; }, morceaux = [[]];
      const place = 345 - large(0); // colonne de la question quand la calculatrice est ouverte
      const n = lignes[0].length - 1;
      let total = 0;
      for (let j = 1; j <= n; j++) total += large(j);
      const parts = Math.ceil(total / place), par = Math.ceil(n / parts);
      for (let j = 1; j <= n; j++) { if (morceaux[morceaux.length - 1].length === par) morceaux.push([]); morceaux[morceaux.length - 1].push(j); }
      return MEP.html('div', {}, morceaux.map(function (m) { return MEP.tableauDonnees(lignes.map(function (l) { return [l[0]].concat(m.map(function (j) { return l[j]; })); })); }));
    },
    classes: function (b, crochets, separateur) { return b.slice(1).map(function (x, i) { return '[' + b[i] + (separateur || ' ; ') + x + (crochets && i === b.length - 2 ? ']' : '['); }); },
    // genre : 'batons', 'points' ou 'classes' (bornes en valeurs). Les effectifs sont écrits quand l'axe dépasse 20, ou si ecrits est vrai.
    graphe: function (zone, o) {
      const haut = Math.max.apply(null, o.n), graduation = haut <= 10 ? 1 : haut <= 40 ? 5 : 10, max = haut <= 10 ? Math.max(haut, 5) : Math.ceil(haut / graduation) * graduation, ecrits = o.ecrits || haut > 20;
      const d = { max: max, pas: max > 36 ? graduation : 1, graduation: graduation, titreX: o.titreX, titreY: o.titreY || 'Effectif' }, X0 = 64, LARGE = 552, Y0 = 322, HAUT = 256; // axes de fonctions-et-donnees-dessins.js
      let svg;
      if (o.genre === 'classes') svg = MEP.histogramme(Object.assign({ classes: o.n.map(function (v, i) { return [o.valeurs[i], o.valeurs[i + 1], v]; }), valeurs: ecrits }, d));
      else {
        svg = MEP.batons(Object.assign({ genre: o.genre, valeurs: o.n.map(function (v, i) { return [String(o.valeurs[i]), v]; }) }, d));
        if (ecrits) o.n.forEach(function (v, i) { if (v) MEP.texteSvg(svg, X0 + (i + .5) * LARGE / o.n.length, Y0 - v * HAUT / max - 16, v, 'lettre halo-blanc'); });
      }
      zone.append(svg);
      return null;
    },
    // a/b = fraction simplifiée = écriture décimale (= pourcentage) ; un tableau de textes et de nœuds
    quotient: function (a, b, cent) {
      const f = MEP.quotient(a, b), l = [MEP.fraction(D.T(a), D.T(b))], d = f.decimal();
      if (f.den !== BigInt(1) && !(f.num === MEP.nb(a).entier && f.den === MEP.nb(b).entier) && !MEP.nb(a).decimales) l.push(' = ', MEP.fraction(D.T(f.num), D.T(f.den)));
      if (d && d.decimales <= 6) l.push(' = ' + d.texte() + (cent ? ' = ' + d.fois(100).texte() + ' %' : ''));
      return l;
    },
    moyenne: function (haut, bas, a, b, unite) { return D.ligne(['Moyenne = ', MEP.fraction(haut, bas), ' = ']).concat(D.quotient(a, b), unite ? ' ' + unite : '', '.'); },
    // Phrase de correction pour une médiane. l : textes de la série rangée ; m : { v, de, a } ; u : unité
    direMediane: function (n, m, u, d) {
      const t = function (x) { return D.T(x, d) + (u ? ' ' + u : ''); }, k = Math.ceil(n / 2);
      if (n % 2) return 'Il y a ' + n + ' valeurs, donc la médiane est la ' + k + 'ᵉ valeur de la série ordonnée : il y a ' + (k - 1) + ' valeurs avant et ' + (k - 1) + ' valeurs après. La médiane est ' + t(m.v) + '.';
      return 'Il y a ' + n + ' valeurs, donc la médiane est comprise entre la ' + k + 'ᵉ et la ' + (k + 1) + 'ᵉ valeur de la série ordonnée. ' + (m.de.egale(m.a) ? 'Ces deux valeurs sont égales à ' + t(m.v) + ' : la médiane est ' + t(m.v) + '.' : 'Ces deux valeurs sont ' + t(m.de) + ' et ' + t(m.a) + ' : on peut prendre ' + t(m.v) + ' comme médiane.');
    },
    direEtendue: function (max, min, u, d) { return 'L’étendue est la différence entre la plus grande et la plus petite valeur : ' + D.T(max, d) + ' − ' + D.T(min, d) + ' = ' + D.T(MEP.nb(max).moins(min)) + (u ? ' ' + u : '') + '.'; },

    /* ---------- Lecture des réponses ---------- */

    // -> { code: '' | 'ecriture', valeur: fraction exacte, decimales, cent }
    lire: function (texte) {
      const rate = { code: 'ecriture' }, simple = function (t) { const l = MEP.lireNombre(t); return l.valeur && l.code !== 'espaces' ? l.valeur : null; };
      const t = texte.trim(), cent = /%$/.test(t), c = cent ? t.slice(0, -1) : t, m = c.split('/');
      if (m.length > 2 || /%/.test(c)) return rate;
      const a = simple(m[0]), b = m.length > 1 ? simple(m[1]) : MEP.nb(1);
      if (!a || !b || !b.signe()) return rate;
      return { code: '', valeur: MEP.quotient(a, b.fois(cent ? 100 : 1)), cent: cent, barre: m.length > 1, decimales: (m[0].split(',')[1] || '').trim().length };
    },
    // Valeur arrondie ou coupée au dernier rang écrit. Probabilité (coupee faux) : un seul chiffre coupé ne suffit pas, 0,5 n'est pas une valeur approchée de 5/9.
    approche: function (l, v, coupee) {
      if (l.barre || !l.cent && l.decimales < 1 || l.valeur.num === BigInt(0)) return false;
      const e = MEP.quotient(1, Math.pow(10, l.decimales) * (l.cent ? 100 : 1)), dessous = l.valeur.compare(v) < 0, d = dessous ? MEP.quotient(v).moins(l.valeur) : l.valeur.moins(v);
      return d.num !== BigInt(0) && (d.fois(2).compare(e) <= 0 || dessous && d.compare(e) < 0 && (coupee || l.cent || l.decimales > 1));
    },
    lireClasse: function (t) { const m = /^\s*([\[\]]?)\s*(\d+)\s*;\s*(\d+)\s*([\[\]]?)\s*$/.exec(t); return m ? { nombres: m[2] + ';' + m[3], tout: m[1] + m[2] + ';' + m[3] + m[4] } : null; },
    // code d'une seule réponse
    verifierUn: function (e, r) {
      if (!r) return 'vide';
      if (e.genre === 'choix') return r === e.bonne ? 'juste' : 'faux';
      if (e.genre === 'classe') {
        const c = D.lireClasse(r), b = D.lireClasse(e.v);
        return !c ? 'ecritureClasse' : c.tout === b.tout ? 'juste' : c.nombres === b.nombres ? 'crochets' : 'faux';
      }
      const l = D.lire(r);
      if (l.code) return l.code;
      const v = MEP.quotient(e.v);
      if (e.ouvert && l.valeur.egale(MEP.quotient(e.a))) return 'faux';
      if (e.de !== undefined ? l.valeur.compare(MEP.quotient(e.de)) >= 0 && l.valeur.compare(MEP.quotient(e.a)) <= 0 : l.valeur.egale(v)) return 'juste';
      if (e.genre === 'proba' && l.valeur.compare(MEP.quotient(1)) > 0) return 'borne';
      if (e.genre === 'pourcent' && l.valeur.egale(v.divise(100))) return 'proportion';
      return e.de === undefined && e.genre !== 'entier' && D.approche(l, v, e.genre !== 'proba') ? 'approche' : 'faux';
    },

    /* ---------- Fonctions de l'exercice ---------- */

    de: function (exo, q) { return exo.liste[q.rang]; },
    seul: function (rep) { const n = cles(rep); return n.length === 1 && n[0] === 'reponse'; },
    rendre: function (rep, o) { return D.seul(rep) ? o.reponse : o; },
    ecrire: function (e) { return e.genre === 'choix' ? e.bonne : e.genre === 'classe' ? e.v : D.ecrireNombre(e.texte || e.v); },
    ecrireNombre: function (v) { if (typeof v === 'string') return v; const f = v instanceof MEP.Nombre || typeof v === 'number' ? v : v.decimal() || v; return f.den ? f.num + '/' + f.den : MEP.nb(f).texte(0, false); },
    tirer: function (exo, numero, alea, partie) { return Object.assign({ rang: numero - 1 }, exo.liste[numero - 1].tirer(alea, partie)); },
    consigne: function (exo, q, champ) { return [].concat(D.de(exo, q).texte(q, champ)).map(function (t) { return typeof t === 'string' || Array.isArray(t) ? D.p(t, champ) : t; }); },
    explication: function (exo, q) { return MEP.problemes6N5.blocs([].concat(D.de(exo, q).dire(q)).map(D.ligne)); },
    figure: function (exo, q, zone, champ) {
      const pb = D.de(exo, q);
      if (pb.arbre) { zone.append(MEP.arbreProbabilites(pb.arbre(q).modele, champ, { titres: pb.arbre(q).titres || ['1er tirage', '2e tirage'] })); return null; }
      if (pb.figure) { pb.figure(q, zone, champ); return null; }
      zone.hidden = true;
      return null;
    },
    saisie: function (exo, q) {
      const pb = D.de(exo, q), champs = {}, groupes = {}, l = [];
      if (pb.arbre) { const a = pb.arbre(q); cles(a.solution).forEach(function (n, i) { champs[n] = { etiquette: 'Case ' + (i + 1) }; }); return { type: 'champs', champs: champs, touches: a.touches, max: 1, avance: true, majuscules: true }; }
      const rep = pb.rep(q);
      cles(rep).forEach(function (n) {
        const e = rep[n], nom = e.etiquette || 'Ta réponse';
        if (e.genre === 'choix') groupes[n] = { choix: e.choix, etiquette: nom }; else champs[n] = { max: e.genre === 'classe' ? 11 : e.genre === 'entier' ? 4 : 9, etiquette: nom, touches: TOUCHES[e.genre] };
      });
      if (cles(champs).length) l.push({ type: 'champs', champs: champs, touches: champs[cles(champs)[0]].touches });
      if (cles(groupes).length) l.push({ type: 'choix', groupes: groupes, colonnes: D.de(exo, q).colonnes });
      return l.length === 1 ? l[0] : l;
    },
    solution: function (exo, q) {
      const pb = D.de(exo, q);
      if (pb.arbre) return pb.arbre(q).solution;
      const rep = pb.rep(q), s = {};
      cles(rep).forEach(function (n) { s[n] = D.ecrire(rep[n]); });
      return D.rendre(rep, s);
    },
    juger: function (exo, q, r) {
      const pb = D.de(exo, q);
      if (pb.arbre) { const a = pb.arbre(q); return MEP.comparerArbre(a.modele, r, a.attendu); }
      const rep = pb.rep(q), noms = cles(rep), o = D.seul(rep) ? { reponse: r } : r;
      const codes = function (v) { return noms.map(function (n) { return D.verifierUn(v && v[n] !== undefined ? Object.assign({}, rep[n], { v: v[n] }) : rep[n], o[n]); }); };
      const c = codes(), avec = function (x) { return c.indexOf(x) >= 0; }, vides = c.filter(function (x) { return x === 'vide'; }).length;
      if (vides) return { code: vides === noms.length ? 'vide' : 'incomplet', fautes: [] };
      const gene = ['ecriture', 'ecritureClasse'].filter(avec)[0];
      if (gene) return { code: gene, fautes: [] };
      if ((pb.variantes ? pb.variantes(q) : []).some(function (v) { return codes(v).every(function (x) { return x === 'juste'; }); }) || c.every(function (x) { return x === 'juste'; })) return { code: 'juste', fautes: [] };
      const fautes = noms.filter(function (n, i) { return c[i] !== 'juste'; });
      const piege = (pb.pieges ? pb.pieges(q) : []).filter(function (p) { const v = D.seul(rep) ? { reponse: p[0] } : p[0]; return noms.every(function (n) { return v[n] === o[n]; }); })[0];
      if (piege) return { code: piege[1], fautes: fautes };
      return { code: avec('faux') ? 'faux' : c.filter(function (x) { return x !== 'juste'; })[0], fautes: fautes };
    },
    verifier: function (exo, q, r) { return D.juger(exo, q, r).code; },
    fautes: function (exo, q, r) { return D.juger(exo, q, r).fautes; },

    /* ---------- Pour les tests ---------- */

    completer: function (exo, q, changes) { // la solution, avec quelques champs changés
      const rep = D.de(exo, q).rep(q), s = D.solution(exo, q);
      return D.seul(rep) ? changes.reponse : Object.assign({}, s, changes);
    },
    autresJustes: function (exo, q) {
      const pb = D.de(exo, q), l = [];
      if (pb.arbre) return pb.arbre(q).autres;
      const rep = pb.rep(q), ajouter = function (n, t) { const c = {}; c[n] = t; l.push(D.completer(exo, q, c)); };
      cles(rep).forEach(function (n) {
        const e = rep[n];
        if (e.de !== undefined && !MEP.nb(e.de).egale(e.a)) { ajouter(n, MEP.nb(e.de).texte(0, false)); if (!e.ouvert) ajouter(n, MEP.nb(e.a).texte(0, false)); [D.ecrire(e).replace(/\d$/, function (c) { return (Number(c) + 1) % 10; }), D.ecrire(e) + '7'].forEach(function (t) { if (D.verifierUn(e, t) === 'juste') ajouter(n, t); }); }
        if (['quotient', 'libre', 'proba'].indexOf(e.genre) < 0) return;
        const f = MEP.quotient(e.v), d = f.decimal();
        ajouter(n, f.num + '/' + f.den);
        ajouter(n, f.num * BigInt(3) + '/' + f.den * BigInt(3));
        if (d) { ajouter(n, d.texte(0, false)); ajouter(n, d.texte(d.decimales + 1, false)); if (e.genre !== 'quotient') ajouter(n, d.fois(100).texte(0, false) + '%'); }
      });
      (pb.variantes ? pb.variantes(q) : []).forEach(function (v) { const c = {}; cles(v).forEach(function (n) { c[n] = D.ecrireNombre(v[n]); }); l.push(D.completer(exo, q, c)); });
      return l;
    },
    exemples: function (exo, q) {
      const pb = D.de(exo, q);
      if (pb.arbre) { const a = pb.arbre(q), n = cles(a.solution), c = {}, v = {}; c[n[2]] = a.solution[n[2]] === a.touches[0] ? a.touches[1] : a.touches[0]; v[n[0]] = ''; return [[Object.assign({}, a.solution, c), 'double'], [Object.assign({}, a.solution, v), 'incomplet']]; }
      const rep = pb.rep(q), noms = cles(rep), l = [], ajouter = function (n, t, code) { const c = {}; c[n] = t; l.push([D.completer(exo, q, c), code]); };
      noms.forEach(function (n) {
        const e = rep[n];
        if (noms.length > 1) ajouter(n, '', 'incomplet');
        if (e.genre === 'choix') { e.choix.forEach(function (c) { if (c[0] !== e.bonne) ajouter(n, c[0], 'faux'); }); return; }
        if (e.genre === 'classe') { const c = D.lireClasse(e.v); ajouter(n, '[1;2[', 'faux'); ajouter(n, c.nombres, 'crochets'); ajouter(n, c.nombres.split(';')[0], 'ecritureClasse'); return; }
        const v = MEP.quotient(e.v), d = v.decimal();
        if (e.genre === 'proba') { ajouter(n, v.num + '/' + v.den * BigInt(2), 'faux'); ajouter(n, '3/2', 'borne'); } else ajouter(n, MEP.nb(e.a === undefined ? d || 1 : e.a).plus(1).texte(0, false), 'faux');
        if (e.ouvert) ajouter(n, MEP.nb(e.a).texte(0, false), 'faux');
        if (e.genre !== 'entier') ajouter(n, '1,', 'ecriture');
        if (/libre|proba|quotient/.test(e.genre)) ajouter(n, '1/0', 'ecriture');
        if (/libre|proba/.test(e.genre) && (!d || d.decimales > 2)) ajouter(n, MEP.nb(v.num * BigInt(100) / v.den).divise(100).texte(2, false), 'approche');
        if (/nombre|quotient|pourcent/.test(e.genre) && e.de === undefined && d && d.decimales > 1) ajouter(n, d.tronque(1).texte(1, false), 'approche');
        if (e.genre === 'pourcent' && d && d.compare(100)) { const x = d.divise(100); if (!x.egale(d)) ajouter(n, x.texte(0, false), 'proportion'); }
      });
      return l.concat(pb.pieges ? pb.pieges(q) : []);
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
