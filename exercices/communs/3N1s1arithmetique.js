/*
 * 3N1s1arithmetique.js — division euclidienne, diviseurs, PGCD, PPCM (3N1)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « nombres » et « nombres-reels ». Tous les nombres sont des entiers naturels.
// Réponse attendue : { nom: [valeur, étiquette, options du champ] } ; valeur : un entier, une liste d'entiers croissante, ou un texte (choix).
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const h = function (b, a, c) { return MEP.html(b, a, c); };
  const CHIFFRES = '1234567890'.split('');

  const A = MEP.arithmetique3N1 = {
    CHIFFRES: CHIFFRES,

    /* ---------- Calculs ---------- */

    pgcd: function (a, b) { return b ? A.pgcd(b, a % b) : a; },
    ppcm: function (a, b) { return a / A.pgcd(a, b) * b; },
    diviseurs: function (n) { const l = []; for (let d = 1; d <= n; d++) if (n % d === 0) l.push(d); return l; },
    decompositions: function (n) { return A.diviseurs(n).filter(function (d) { return d * d <= n; }).map(function (d) { return [d, n / d]; }); },
    // Divisions successives : [dividende, diviseur, quotient, reste], le plus grand nombre d'abord, jusqu'au reste 0.
    euclide: function (n, m) {
      const l = [];
      let a = Math.max(n, m), b = Math.min(n, m);
      while (b) { const r = a % b; l.push([a, b, (a - r) / b, r]); a = b; b = r; }
      return l;
    },
    // Soustractions successives : [grand, petit, différence], jusqu'à la différence 0.
    soustractions: function (n, m) {
      const l = [];
      let a = Math.max(n, m), b = Math.min(n, m);
      while (b) { const d = a - b; l.push([a, b, d]); a = Math.max(b, d); b = Math.min(b, d); }
      return l;
    },
    // Nombre 2^a × 3^b × 5^c × 7^d, exposants de 0 à 2.
    produitPremiers: function (alea) { return [2, 3, 5, 7].reduce(function (n, p) { return n * Math.pow(p, alea.entier(0, 2)); }, 1); },
    divise: function (n, m) { return n % m === 0 || m % n === 0; },

    /* ---------- Textes ---------- */

    // 38416 -> « 38 416 »
    n: function (x) { return x < 10000 ? String(x) : String(x).replace(/\B(?=(\d{3})+$)/g, String.fromCharCode(160)); },
    // Texte où {nom} devient un champ et $…$ une formule.
    contenu: function (texte, champ) {
      return texte.split(/(\{[^}]+\}|\$[^$]+\$)/).filter(function (x) { return x; }).map(function (x) {
        return x[0] === '{' ? champ(x.slice(1, -1)) : x[0] === '$' ? h('span', { style: 'white-space:nowrap' }, [MEP.formule(x.slice(1, -1))]) : x;
      });
    },
    p: function (texte, champ) { return h('p', {}, A.contenu(texte + ' ', champ)); },
    ps: function (textes, champ) { return textes.map(function (t) { return typeof t === 'string' ? A.p(t, champ) : t; }); },
    ul: function (textes) { return h('ul', {}, textes.map(function (t) { return h('li', {}, A.contenu(t + ' ')); })); },
    liste: function (l) { return l.join(' ; '); },
    // Champ d'une case de tableau, moins large que les autres.
    petit: function (champ, nom, largeur) { const e = champ(nom); if (e.style) e.style.minWidth = (largeur || 74) + 'px'; return e; },
    // Division posée : dividende et diviseur, puis reste et quotient ; chaque case est un nombre ou un champ.
    posee: function (a, b, q, r) {
      const c = function (x, s) { return h('td', { style: 'padding:6px 12px;font-size:24px;font-weight:bold;text-align:center;' + s }, [typeof x === 'number' ? String(x) : x]); };
      return h('table', { style: 'border-collapse:collapse;margin:8px auto' }, [
        h('tr', {}, [c(a, ''), c(b, 'border-left:3px solid #1c2733;border-bottom:3px solid #1c2733')]),
        h('tr', {}, [c(r, ''), c(q, 'border-left:3px solid #1c2733')])]);
    },
    egalite: function (l) { return l[0] + ' = ' + l[1] + ' × ' + l[2] + ' + ' + l[3]; },
    // Police réduite : le tableau tient à côté de la calculatrice.
    tableauEuclide: function (lignes) {
      const t = MEP.tableauDonnees([['Dividende', 'Diviseur', 'Quotient', 'Reste']].concat(lignes), { entetes: 'ligne' });
      t.setAttribute('style', 'font-size:17px');
      return t;
    },
    texteSoustraction: function (l) { return l[0] + ' − ' + l[1] + ' = ' + l[2]; },
    // Démonstrations complètes du PGCD, pour les corrections.
    parEuclide: function (n, m) {
      return [A.p('Algorithme d’Euclide : on divise le plus grand nombre par le plus petit, puis on recommence avec le diviseur et le reste, jusqu’au reste 0.'),
        A.tableauEuclide(A.euclide(n, m)), A.p('Le PGCD est le dernier reste différent de 0 : PGCD(' + n + ' ; ' + m + ') = ' + A.pgcd(n, m) + '.')];
    },
    parSoustractions: function (n, m) {
      return [A.p('Soustractions successives : ' + A.soustractions(n, m).map(A.texteSoustraction).join(' ; ') + '. Le PGCD est la dernière différence autre que 0 : ' + A.pgcd(n, m) + '.')];
    },

    /* ---------- Réponses ---------- */

    REMARQUES: { vide: 'Il faut donner une réponse !', incomplet: 'Il faut compléter toutes les réponses !', ecriture: 'Ta liste est mal écrite : sépare les nombres par un point-virgule !', zeros: 'Supprime les zéros inutiles !', ordre: 'Écris les nombres dans l’ordre croissant !', double: 'Un nombre est écrit plusieurs fois !' },
    MESSAGES: { faux: 'Faux !', manque: 'Faux ! Il manque des nombres dans ta liste !', trop: 'Faux ! Il y a des nombres en trop dans ta liste !' },
    choisir: function (codes) { // extraits de REMARQUES ou de MESSAGES
      const o = {};
      codes.forEach(function (c) { o[c] = A.REMARQUES[c] || A.MESSAGES[c]; });
      return o;
    },
    saisie: function (att) {
      const champs = {};
      Object.keys(att).forEach(function (n) {
        const v = att[n][0], base = typeof v === 'string' ? {} : Array.isArray(v) ? { max: Math.max(24, v.join(';').length + 8), touches: CHIFFRES.concat(';') } : { max: 4 };
        champs[n] = Object.assign({ etiquette: att[n][1] }, base, att[n][2]);
      });
      return { type: 'champs', touches: CHIFFRES, champs: champs };
    },
    solution: function (att) {
      const s = {};
      Object.keys(att).forEach(function (n) { const v = att[n][0]; s[n] = Array.isArray(v) ? v.join(';') : String(v); });
      return s;
    },
    juger: function (r, att) {
      const noms = Object.keys(att), vides = noms.filter(function (n) { return !r[n]; }), codes = {};
      if (vides.length) return { code: vides.length === noms.length ? 'vide' : 'incomplet', fautes: [] };
      noms.forEach(function (n) {
        const v = att[n][0], x = r[n];
        codes[n] = Array.isArray(v) ? MEP.comparerListe(x, v.map(String), { ordre: true }) : typeof v === 'number' && /^0\d/.test(x) ? 'zeros' : x === String(v) ? 'juste' : 'faux';
      });
      const avec = function (c) { return noms.filter(function (n) { return codes[n] === c; }); };
      if (avec('vide').length) return { code: 'ecriture', fautes: [] }; // « ; » seul
      if (avec('ecriture').length) return { code: 'ecriture', fautes: [] };
      if (avec('zeros').length) return { code: 'zeros', fautes: [] };
      const fautes = noms.filter(function (n) { return codes[n] !== 'juste'; });
      return { code: !fautes.length ? 'juste' : fautes.length === 1 ? codes[fautes[0]] : 'faux', fautes: fautes };
    },
    exemples: function (att) {
      const bonne = A.solution(att), noms = Object.keys(att), l = [];
      const avec = function (n, v) { const r = Object.assign({}, bonne); r[n] = String(v); return r; };
      const nombre = noms.filter(function (n) { return typeof att[n][0] === 'number'; })[0], liste = noms.filter(function (n) { return Array.isArray(att[n][0]); })[0];
      if (nombre) l.push([avec(nombre, att[nombre][0] + 1), 'faux'], [avec(nombre, '0' + att[nombre][0]), 'zeros']);
      if (noms.length > 1) l.push([avec(noms[1], ''), 'incomplet']);
      if (liste) {
        const v = att[liste][0], fin = v[v.length - 1];
        l.push([avec(liste, v.concat(fin + 1).join(';')), 'trop'], [avec(liste, v.concat(fin).join(';')), 'double'], [avec(liste, v.join(';;')), 'ecriture'], [avec(liste, fin + 1), 'faux']);
        if (v.length > 1) l.push([avec(liste, v.slice(0, -1).join(';')), 'manque'], [avec(liste, v.slice().reverse().join(';')), 'ordre']);
      }
      return l;
    },
    autresListes: function (att) { // un « ; » final est accepté
      const s = A.solution(att), n = Object.keys(att).filter(function (x) { return Array.isArray(att[x][0]); })[0];
      if (!n) return [];
      s[n] += ';';
      return [s];
    },

    /* ---------- Aides ---------- */

    aideEuclide: function (zone) {
      zone.append(A.p('Algorithme d’Euclide : on divise le plus grand nombre par le plus petit. On recommence avec le diviseur et le reste, jusqu’à obtenir un reste égal à 0.'),
        A.p('Exemple avec 1911 et 1183 :'), A.tableauEuclide(A.euclide(1911, 1183)),
        A.p('Le PGCD est le dernier reste différent de 0 : PGCD(1911 ; 1183) = 91.'));
    },
    aideSoustractions: function (zone) {
      zone.append(A.p('Soustractions successives : on soustrait le plus petit nombre du plus grand. On recommence avec les deux plus petits des trois nombres écrits, jusqu’à obtenir une différence égale à 0.'),
        A.p('Exemple avec 65 et 26 :'), A.ul(A.soustractions(65, 26).map(A.texteSoustraction)),
        A.p('Le PGCD est la dernière différence autre que 0 : PGCD(65 ; 26) = 13.'));
    },
    aideDiviseurs: function (zone) {
      zone.append(A.p('Pour trouver tous les diviseurs d’un nombre, écris-le de toutes les façons possibles comme un produit de deux entiers. Essaie 1, puis 2, puis 3… et arrête-toi quand les facteurs se croisent.'),
        A.p('Exemple avec 44 : 44 = 1 × 44 ; 44 = 2 × 22 ; 44 = 4 × 11. Les diviseurs de 44 sont 1 ; 2 ; 4 ; 11 ; 22 ; 44.'),
        A.p('De même, les diviseurs de 110 sont 1 ; 2 ; 5 ; 10 ; 11 ; 22 ; 55 ; 110.'),
        A.p('Les diviseurs communs à 44 et à 110 sont dans les deux listes : 1 ; 2 ; 11 ; 22. Le plus grand est 22 : PGCD(44 ; 110) = 22.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
