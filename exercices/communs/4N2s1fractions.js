/*
 * 4N2s1fractions.js — ce que partagent les séries 1 et 2 sur les fractions relatives (4N2)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « nombres », « 6N4fractions » et « 5N2fractions ». Une fraction est une paire [numérateur, dénominateur] d'entiers relatifs.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const F = MEP.fractions, h = function (b, a, c) { return MEP.html(b, a, c); };

  const R = MEP.fractions4N2 = {
    n: function (x) { return MEP.nb(x).texte(); },
    // Nombre écrit dans un calcul, après un signe d'opération : un négatif est entre parenthèses.
    par: function (x) { return x < 0 ? '(' + R.n(x) + ')' : R.n(x); },
    fr: function (f) { return MEP.fraction(R.n(f[0]), R.n(f[1])); },
    fois: function (a, b) { return R.n(a) + ' × ' + R.par(b); },
    signe: function (a, b) { return ['<', '=', '>'][Math.sign((a[0] * b[1] - b[0] * a[1]) * Math.sign(a[1] * b[1])) + 1]; },
    ppcm: function (l) { return l.reduce(function (a, b) { return a * b / F.pgcd(a, b); }, 1); },
    egales: function (a, b) { return a[1] !== 0 && b[1] !== 0 && a[0] * b[1] === a[1] * b[0]; },
    CALCULATRICE: { avec: ['²'] },

    // Entier relatif tapé par l'élève : { code: '' vide ecriture zeros, valeur }.
    entier: function (texte) {
      const m = /^([−-]?)(\d+)$/.exec((texte || '').trim());
      if (!m) return { code: (texte || '').trim() ? 'ecriture' : 'vide' };
      return { code: /^0\d/.test(m[2]) ? 'zeros' : '', valeur: (m[1] ? -1 : 1) * Number(m[2]) || 0 };
    },
    // Entier ou produit non effectué : « −7×5 ».
    calcul: function (texte) {
      const l = (texte || '').split('×').map(R.entier), mauvais = l.filter(function (x) { return x.code; })[0];
      if (!(texte || '').trim()) return { code: 'vide' };
      if (mauvais || l.slice(1).some(function (x, i) { return /^[−-]/.test(texte.split('×')[i + 1]); })) return { code: mauvais && mauvais.code === 'zeros' ? 'zeros' : 'ecriture' };
      return { code: '', valeur: l.reduce(function (p, x) { return p * x.valeur; }, 1) };
    },
    // Toutes les cases d'une réponse : { code: '' vide incomplet ecriture zeros, v: { nom: valeur } }.
    lire: function (r, noms, lecture) {
      const lus = noms.map(function (n) { return (lecture || R.entier)(r[n]); }), a = function (c) { return lus.some(function (x) { return x.code === c; }); }, v = {};
      noms.forEach(function (n, i) { v[n] = lus[i].valeur; });
      return { code: lus.every(function (x) { return x.code === 'vide'; }) ? 'vide' : a('vide') ? 'incomplet' : a('ecriture') ? 'ecriture' : a('zeros') ? 'zeros' : '', v: v };
    },
    REMARQUES: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !', ecriture: 'Ce nombre est mal écrit !' },

    /* ---------- Multiples communs ---------- */

    et: function (l) { return l.map(R.n).slice(0, -1).join(', ') + ' et ' + R.n(l[l.length - 1]); },
    multiples: {
      REMARQUES: { vide: 'Il faut écrire une réponse !', zeros: 'Supprime les zéros inutiles !', ecriture: 'Ce nombre est mal écrit !', nul: '0 est multiple de tous les nombres. Cherche un autre multiple commun !' },
      MESSAGES: {
        partiel: function (q, r) { const l = q.l.filter(function (n) { return Number(r) % n; }); return 'Faux ! ' + R.n(Number(r)) + (l.length > 1 ? ' n’est multiple ni de ' + l.map(R.n).join(' ni de ') : ' n’est pas un multiple de ' + R.n(l[0])) + '.'; },
        diviseur: 'Faux ! Tu as donné un diviseur commun, pas un multiple commun.', faux: 'Faux !'
      },
      saisie: { type: 'champs', touches: '1234567890'.split(''), max: 8 },
      verifier: function (l, r) {
        const lu = R.entier(r), v = lu.valeur;
        if (lu.code) return lu.code;
        if (v === 0) return 'nul';
        if (v % R.ppcm(l) === 0) return 'juste';
        if (l.some(function (n) { return v % n === 0; })) return 'partiel';
        return v > 1 && l.every(function (n) { return n % v === 0; }) ? 'diviseur' : 'faux';
      },
      autres: function (l) { const p = R.ppcm(l), t = l.reduce(function (a, b) { return a * b; }, 1); return [2 * p, 3 * p].concat(t < 1e7 ? t : []).map(String); },
      expliquer: function (l) {
        const p = R.ppcm(l);
        return 'Une réponse possible est ' + R.n(p) + ' : ' + l.map(function (n) { return R.n(p / n) + ' × ' + R.n(n) + ' = ' + R.n(p); }).join(' ; ') + '.';
      },
      // Liste montrée quand la question est finie, juste ou fausse.
      liste: function (l) {
        const p = R.ppcm(l);
        return h('div', {}, [h('p', {}, 'Les multiples communs de ' + R.et(l) + ' :'), F.liste([h('strong', {}, R.n(p))].concat([2, 3, 4, 5].map(function (k) { return k + ' × ' + R.n(p) + ' = ' + R.n(k * p); }), 'et ainsi de suite : il y en a une infinité.'))]);
      },
      figure: function (q, zone) { zone.hidden = true; return { bloquer: function () { zone.append(R.multiples.liste(q.l)); zone.hidden = false; } }; },
      exemples: function (l) {
        const p = R.ppcm(l), e = [['0', 'nul'], ['0' + p, 'zeros'], [String(p), 'juste']], g = l.reduce(F.pgcd);
        l.forEach(function (n) { if (n % p) e.push([String(n), 'partiel']); });
        if (g > 1 && l.indexOf(g) < 0) e.push([String(g), 'diviseur']);
        return e.concat([[String(p * 2 + 1), l.some(function (n) { return n === 1; }) ? 'partiel' : 'faux']]);
      },
      aide: function (zone) {
        zone.append(F.p('Un multiple commun à deux nombres est dans la table de l’un et dans la table de l’autre. Le produit des deux nombres convient toujours.'),
          F.p('Exemple avec 45 et 105 : 45 × 105 = 4 725 est un multiple commun.'),
          F.p('On trouve parfois un multiple commun plus petit en décomposant les nombres : 45 = 3 × 15 et 105 = 7 × 15. On garde une seule fois le facteur commun 15 : 3 × 7 × 15 = 315. En effet, 315 = 7 × 45 et 315 = 3 × 105.'),
          F.p('Les multiples de 315 sont aussi des multiples communs : 630, 945…'));
      }
    },

    /* ---------- Produits en croix ---------- */

    croix: {
      // q : { a: [e, f], b: [g, h] }
      verifier: function (q, r) { return !r ? 'vide' : r === R.croix.solution(q) ? 'juste' : 'faux'; },
      solution: function (q) { return R.egales(q.a, q.b) ? '=' : '≠'; },
      explication: function (q) {
        const e = q.a[0], f = q.a[1], g = q.b[0], k = q.b[1], s = R.croix.solution(q);
        return ['Les produits en croix ' + (s === '=' ? 'sont égaux' : 'ne sont pas égaux') + ' : ' + R.fois(e, k) + ' = ' + R.n(e * k) + ' et ' + R.fois(f, g) + ' = ' + R.n(f * g) + '. Donc ', F.ensemble([R.fr(q.a), ' ' + s + ' ', R.fr(q.b)]), '.'];
      },
      consigne: function (q, texte) { return [F.p(texte), h('p', { 'class': 'bilan' }, F.ensemble([R.fr(q.a), ' … ', R.fr(q.b)]))]; },
      saisie: { type: 'choix', colonnes: 2, choix: [['=', '='], ['≠', '≠']] },
      aide: function (zone, relatifs) {
        zone.append(F.p('Si les produits en croix sont égaux, alors les fractions sont égales. Sinon, elles ne sont pas égales.'),
          F.liste([[F.fr(35, 49), ' et ', F.fr(160, 224), ' : 35 × 224 = 7 840 et 49 × 160 = 7 840. Les produits sont égaux : ', F.ensemble([F.fr(35, 49), ' = ', F.fr(160, 224)]), '.'],
            [F.fr(13, 65), ' et ', F.fr(80, 401), ' : 13 × 401 = 5 213 et 65 × 80 = 5 200. Les produits sont différents : ', F.ensemble([F.fr(13, 65), ' ≠ ', F.fr(80, 401)]), '.']]));
        if (relatifs) zone.append(F.p('Avec des nombres relatifs, n’oublie pas la règle des signes : le produit de deux nombres négatifs est positif.'));
        zone.append(F.p('Le signe ≠ se lit « n’est pas égal à ».'));
      }
    },

    /* ---------- Comparer deux fractions ---------- */

    // La fraction avec le dénominateur D (positif).
    avec: function (f, D) { return [f[0] * D / f[1], D]; },
    chaine: function (nom, l) { return F.ensemble((nom ? [nom + ' = '] : []).concat(l.reduce(function (t, x, i) { return t.concat(i ? [' = ', x] : [x]); }, []))); },
    expliquerSigne: function (q) {
      const D = R.ppcm([Math.abs(q.a[1]), Math.abs(q.b[1])]), x = R.avec(q.a, D)[0], y = R.avec(q.b, D)[0], s = R.signe(q.a, q.b);
      return 'Avec le même dénominateur positif ' + R.n(D) + ', on compare les numérateurs : ' + R.n(x) + ' ' + s + ' ' + R.n(y) + ', donc A ' + s + ' B.';
    },
    // Second temps : le symbole, un seul essai.
    tempsSigne: function (q) {
      return {
        titre: 'Comparer', essais: 1, remarques: { vide: 'Il faut choisir une réponse !' },
        consigne: function () { return F.p('Compare maintenant A et B :'); },
        saisie: { type: 'choix', colonnes: 3, choix: [['<', 'A < B'], ['>', 'A > B'], ['=', 'A = B']] },
        verifier: function (q, r) { return !r ? 'vide' : r === R.signe(q.a, q.b) ? 'juste' : 'faux'; },
        solution: function (q) { return R.signe(q.a, q.b); },
        explication: function (q) { return R.expliquerSigne(q); }
      };
    },
    enonce: function (q) { return F.p([F.ensemble(['A = ', R.fr(q.a)]), h('span', { style: 'display:inline-block;width:2em' }, ''), F.ensemble(['B = ', R.fr(q.b)])]); },
    MESSAGES: {
      zero: 'Faux ! Il est interdit de diviser par 0 !', denominateurs: 'Les dénominateurs des fractions sont différents !',
      A: 'La fraction A n’a pas été correctement réécrite !', B: 'La fraction B n’a pas été correctement réécrite !', AB: 'Les fractions A et B n’ont pas été correctement réécrites !'
    },
    aideComparer: function (zone) {
      zone.append(F.p('Pour comparer deux fractions, on les écrit avec le même dénominateur positif, puis on compare les numérateurs.'),
        F.liste([['120 est un multiple de 40 : ', F.ensemble([F.fr(39, 40), ' = ', F.produits(39, 3, 40, 3), ' = ', F.fr(117, 120)]), '. Comme 119 > 117, ', F.ensemble([F.fr(119, 120), ' > ', F.fr(39, 40)]), '.'],
          ['42 est un multiple de 14 et de 21 : ', F.ensemble([R.fr([-55, 14]), ' = ', F.produits(-55, 3, 14, 3), ' = ', R.fr([-165, 42])]), ' et ', F.ensemble([R.fr([-83, 21]), ' = ', F.produits(-83, 2, 21, 2), ' = ', R.fr([-166, 42])]), '. Comme −165 > −166, ', F.ensemble([R.fr([-55, 14]), ' > ', R.fr([-83, 21])]), '.'],
          ['On rend d’abord les dénominateurs positifs : ', F.ensemble([R.fr([188, -85]), ' = ', R.fr([-188, 85])]), '.']]),
        F.p('Le signe < se lit « est plus petit que », le signe > se lit « est plus grand que ».'));
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
