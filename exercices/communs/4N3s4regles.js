/*
 * 4N3s4regles.js — règles de calcul sur les puissances (4N3, séries 4 et 5)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « nombres », « formules » et « expressions » (MEP.reglesPuissances : tout s'appelle dans les fonctions).
// Une base est écrite avec ses parenthèses : '5', '0,3', '(−4)', '(2/3)'. Les exposants sont des entiers relatifs JavaScript.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const h = function (b, a, c) { return MEP.html(b, a, c); };
  const CHIFFRES = '1234567890'.split('');
  const litteral = function (t) { return /[a-z]/.test(t); };
  const operateur = function (t) { return /^[+−×÷]$/.test(t); };

  const R = MEP.reglesPuissances = {
    n: function (x) { return (x < 0 ? '−' : '') + Math.abs(x); },
    par: function (x) { return x < 0 ? '(' + R.n(x) + ')' : String(x); },
    pu: function (base, x) { return base + '^(' + (typeof x === 'number' ? R.n(x) : x) + ')'; },
    repete: function (x, k) { const l = []; for (let i = 0; i < k; i++) l.push(x); return l; },
    produit: function (n, k) { return R.repete(n, k).join('×'); },
    // v × 10^k, écrit comme l'élève le tape : '0,000 32'
    ecrire: function (v, k) { return MEP.saisi(k < 0 ? MEP.decimal(v, -k) : MEP.nb(v + R.repete('0', k).join(''))); },
    somme: function (a, b) { return R.n(a) + ' + ' + R.par(b) + ' = ' + R.n(a + b); },
    difference: function (a, b) { return R.n(a) + ' − ' + R.par(b) + (b < 0 ? ' = ' + R.n(a) + ' + ' + -b : '') + ' = ' + R.n(a - b); },
    multiplier: function (a, b) { return R.n(a) + ' × ' + R.par(b) + ' = ' + R.n(a * b); },

    /* ---------- Tirages ---------- */

    tant: function (tirer, refuser) { let x; do x = tirer(); while (refuser(x)); return x; },
    // Entier de min à max, avec un signe au hasard.
    signe: function (alea, min, max) { return alea.signe() * alea.entier(min, max); },
    contraires: function (alea, max) { const s = alea.signe(); return [s * alea.entier(1, max), -s * alea.entier(1, max)]; },
    decimale: function (alea) { return alea.entier(0, 9) + ',' + alea.entier(1, 9); },
    negatif: function (alea) { return '(−' + alea.entier(2, 9) + ')'; },
    fraction: function (alea) {
      const pgcd = function (a, b) { return b ? pgcd(b, a % b) : a; };
      return R.tant(function () { const a = alea.entier(2, 9), b = alea.entier(2, 9), g = pgcd(a, b); return [a / g, b / g]; }, function (f) { return f[1] === 1; });
    },

    /* ---------- Textes : les formules sont entre deux signes $, les cases s'écrivent {r1} ; « = » en tête : égalité seule sur sa ligne ---------- */

    morceaux: function (texte, champ) {
      return texte.split('$').reduce(function (l, t, i) {
        if (!t) return l;
        return l.concat(i % 2 ? h('span', { style: 'white-space:nowrap' }, [MEP.formule(t, champ)]) : champ ? MEP.remplir(t, champ) : t);
      }, []);
    },
    ligne: function (t, champ) { return h('p', {}, /^=/.test(t) ? [MEP.formule(t.slice(1), champ)] : R.morceaux(t, champ)); },
    corps: function (lignes, champ) { return lignes.map(function (t) { return R.ligne(t, champ); }); },
    liste: function (textes) { return h('ul', {}, textes.map(function (t) { return h('li', {}, R.morceaux(t)); })); },
    // f : { n, haut, bas, barres } ; fraction de produits de facteurs n, dont les premiers sont barrés en haut et en bas.
    simplifiee: function (f) {
      const l = function (k) {
        return !k ? '1' : R.repete(0, k).reduce(function (t, x, i) { return t.concat(i ? ['×'] : [], h('span', i < f.barres ? { style: 'padding:0 2px;background:linear-gradient(to bottom right,transparent 47%,currentColor 47%,currentColor 53%,transparent 53%)', 'aria-label': f.n + ' barré' } : {}, String(f.n))); }, []);
      };
      return MEP.fraction(l(f.haut), l(f.bas));
    },

    /* ---------- Une expression à une seule base ---------- */

    // genre, base, p : exposants -> { texte, s : exposant du résultat, expl }. trou : rang de l'exposant remplacé par la case.
    calcul: function (genre, base, p, trou) {
      const e = p.map(function (x, i) { return i === trou ? '{reponse}' : R.n(x); });
      const a = function (i) { return base + '^(' + e[i] + ')'; }, aa = function (i, j) { return '(' + a(i) + ')^(' + e[j] + ')'; };
      const plus = 'On additionne les exposants : ', moins = 'On soustrait les exposants : ', fois = 'On multiplie les exposants : ';
      const rendre = function (texte, s, expl) { return { texte: texte, s: s, expl: expl.map(function (t) { return t + '.'; }) }; };
      const haut = 'Au numérateur, on additionne les exposants : ', bas = 'Au dénominateur, on additionne les exposants : ';
      switch (genre) {
        case 'produit': return rendre(p.map(function (x, i) { return a(i); }).join('×'), p.reduce(function (t, x) { return t + x; }, 0), [plus + R.n(p[0]) + p.slice(1).map(function (x) { return ' + ' + R.par(x); }).join('') + ' = ' + R.n(p.reduce(function (t, x) { return t + x; }, 0))]);
        case 'quotient': return rendre('(' + a(0) + ')/(' + a(1) + ')', p[0] - p[1], [moins + R.difference(p[0], p[1])]);
        case 'puissance': {
          const s = p.reduce(function (t, x) { return t * x; }, 1);
          return rendre(p.length > 2 ? '(' + aa(0, 1) + ')^(' + e[2] + ')' : aa(0, 1), s, [fois + R.n(p[0]) + p.slice(1).map(function (x) { return ' × ' + R.par(x); }).join('') + ' = ' + R.n(s)]);
        }
        case 'produit/': return rendre('(' + a(0) + '×' + a(1) + ')/(' + a(2) + ')', p[0] + p[1] - p[2], [haut + R.somme(p[0], p[1]), 'Puis on soustrait l’exposant du dénominateur : ' + R.difference(p[0] + p[1], p[2])]);
        case '/produit': return rendre('(' + a(0) + ')/(' + a(1) + '×' + a(2) + ')', p[0] - p[1] - p[2], [bas + R.somme(p[1], p[2]), 'Puis on soustrait cet exposant de celui du numérateur : ' + R.difference(p[0], p[1] + p[2])]);
        case '(produit)': return rendre('(' + a(0) + '×' + a(1) + ')^(' + e[2] + ')', (p[0] + p[1]) * p[2], ['Dans la parenthèse, on additionne les exposants : ' + R.somme(p[0], p[1]), 'Puis on multiplie les exposants : ' + R.multiplier(p[0] + p[1], p[2])]);
        case '()×': return rendre(aa(0, 1) + '×' + a(2), p[0] * p[1] + p[2], [fois + R.multiplier(p[0], p[1]), 'Puis on les additionne : ' + R.somme(p[0] * p[1], p[2])]);
        case '()×()': return rendre(aa(0, 1) + '×' + aa(2, 3), p[0] * p[1] + p[2] * p[3], [fois + R.multiplier(p[0], p[1]) + ' et ' + R.multiplier(p[2], p[3]), 'Puis on les additionne : ' + R.somme(p[0] * p[1], p[2] * p[3])]);
        case '×()/': return rendre('(' + a(0) + '×' + aa(1, 2) + ')/(' + a(3) + ')', p[0] + p[1] * p[2] - p[3], ['Pour la puissance de puissance, on multiplie les exposants : ' + R.multiplier(p[1], p[2]), haut + R.somme(p[0], p[1] * p[2]), 'Puis on soustrait l’exposant du dénominateur : ' + R.difference(p[0] + p[1] * p[2], p[3])]);
        // p[0] : exposant caché dans le nombre écrit en premier (25 = 5²)
        case 'nombre': {
          const n = R.ecrire(Math.pow(Number(base), p[0]), 0);
          return rendre('(' + n + '×' + a(1) + ')/(' + a(2) + ')', p[0] + p[1] - p[2], ['On remarque que $' + n + ' = ' + a(0) + '$', haut + R.somme(p[0], p[1]), 'Puis on soustrait l’exposant du dénominateur : ' + R.difference(p[0] + p[1], p[2])]);
        }
      }
    },
    // Question « Complète par l'exposant qui convient ».
    exposant: function (genre, base, p) {
      const c = R.calcul(genre, base, p);
      return { genre: 'cases', corps: ['Complète par l’exposant qui convient :', '$' + c.texte + ' = ' + base + '^({reponse})$'], t: { reponse: R.n(c.s) }, expl: c.expl };
    },
    // La même, avec une puissance de 10 et son écriture décimale.
    dix: function (genre, p) {
      const c = R.calcul(genre, '10', p), d = R.ecrire('1', c.s);
      return { genre: 'cases', corps: ['Écris le résultat sous la forme d’une puissance de 10, puis donne son écriture décimale :', '$' + c.texte + ' = 10^({r1})$ $ = {r2}$'], t: { r1: R.n(c.s), r2: d }, decimales: ['r2'], plus: '−, ', max: 14, expl: c.expl.concat('Écriture décimale : $10^(' + R.n(c.s) + ') = ' + d + '$') };
    },
    // La même, où il manque un exposant du calcul.
    manquant: function (genre, base, p, trou) {
      const c = R.calcul(genre, base, p, trou);
      return { genre: 'cases', corps: ['Retrouve l’exposant qui manque :', '$' + c.texte + ' = ' + R.pu(base, c.s) + '$'], t: { reponse: R.n(p[trou]) }, expl: ['L’exposant qui manque est ' + R.n(p[trou]) + '. On vérifie :'].concat(c.expl) };
    },

    /* ---------- Aides ---------- */

    REGLES: {
      produit: ['Produit de puissances d’un même nombre : on additionne les exposants. $a^(m)×a^(n) = a^(m+n)$.', 'Exemple : $11^(8)×11^(−13) = 11^(8+(−13)) = 11^(−5)$.'],
      quotient: ['Quotient de puissances d’un même nombre différent de 0 : on soustrait les exposants. $(a^(m))/(a^(n)) = a^(m−n)$.', 'Exemple : $(11^(8))/(11^(−13)) = 11^(8−(−13)) = 11^(8+13) = 11^(21)$.'],
      puissance: ['Puissance d’une puissance : on multiplie les exposants. $(a^(m))^(n) = a^(m×n)$.', 'Exemple : $(11^(8))^(−3) = 11^(8×(−3)) = 11^(−24)$.']
    },
    aideRegles: function (zone, noms, plus) {
      noms.forEach(function (n) { zone.append.apply(zone, R.corps(R.REGLES[n])); });
      zone.append.apply(zone, R.corps(plus || []));
    },
    ZERO_UN: 'Rappel : $a^(1) = a$ et, pour a différent de 0, $a^(0) = 1$.'
  };

  /* ---------- Une question par genre : même forme qu'un exercice ---------- */

  const seul = function (q) { return !!q.t.reponse; };
  const enObjet = function (r) { return typeof r === 'string' ? { reponse: r } : r; };
  const vides = function (r, noms) { const v = noms.filter(function (n) { return !r[n]; }); return v.length === noms.length ? 'vide' : v.length ? 'incomplet' : ''; };
  // Une case : code d'écriture, 'juste' ou 'faux'.
  const lireCase = function (q, nom, r) {
    const bon = q.t[nom];
    if (operateur(bon)) return r === bon ? 'juste' : 'faux';
    if (litteral(bon)) {
      if (/÷[a-z]{2}/.test(r)) return 'ecriture'; // « m÷mn » peut se lire de deux façons
      const code = MEP.comparerExpressions(r, bon, { forme: 'libre' }).code;
      // Sans touche de parenthèse, on ne demande pas d'en ajouter une.
      return (code === 'signes' || code === 'parenthese') && (q.touches || '').indexOf('(') < 0 ? 'ecriture' : code;
    }
    if ((q.decimales || []).indexOf(nom) >= 0) {
      const lu = MEP.lireNombre(r);
      return lu.code && lu.code !== 'colle' ? lu.code === 'zeros' ? 'zeros' : 'ecriture' : lu.valeur.egale(MEP.nb(bon)) ? 'juste' : 'faux';
    }
    return !/^−?\d+$/.test(r) || r === '−0' ? 'ecriture' : /^−?0\d/.test(r) ? 'zeros' : r === bon ? 'juste' : 'faux';
  };
  const G = R.genres = {
    // q : { corps, t: { r1: '−2' | 'm+n' | '+' }, touches (texte), plus, max, frac, expl }
    cases: {
      examiner: function (q, reponse) {
        const r = enObjet(reponse), noms = Object.keys(q.t), v = vides(r, noms);
        if (v) return { code: v === 'incomplet' && q.decimales && r.r1 ? 'decimale' : v, fautes: [] };
        const codes = noms.map(function (n) { return lireCase(q, n, r[n]); }), avec = function (c) { return noms.filter(function (n, i) { return codes[i] === c; }); };
        const remarque = ['ecriture', 'parenthese', 'signes', 'zeros'].filter(function (c) { return avec(c).length; })[0];
        if (remarque) return { code: remarque, fautes: avec(remarque) };
        const f = noms.filter(function (n, i) { return codes[i] !== 'juste'; });
        return { code: !f.length ? 'juste' : seul(q) ? 'faux' : 'e' + f.length, fautes: f };
      },
      verifier: function (q, r) { return G.cases.examiner(q, r).code; },
      fautes: function (q, r) { return G.cases.examiner(q, r).fautes; },
      solution: function (q) { return seul(q) ? q.t.reponse : Object.assign({}, q.t); },
      autresJustes: function (q) {
        const l = [], avec = function (n, v) { const o = Object.assign({}, q.t); o[n] = v; l.push(seul(q) ? v : o); };
        Object.keys(q.t).forEach(function (n) {
          if ((q.decimales || []).indexOf(n) >= 0 && / /.test(q.t[n])) avec(n, q.t[n].replace(/ /g, ''));
          if (q.t[n] === 'm+n') avec(n, 'n+m');
          if (q.t[n] === 'm×n') ['n×m', 'mn', 'nm'].forEach(function (t) { avec(n, t); });
          if (q.t[n] === '−m×n') ['−mn', '−n×m', '(−m)×n', '(−n)×m', 'm×(−n)', 'n×(−m)', '−(m×n)', '−(n×m)', '(−m)n', 'm(−n)', 'n(−m)', '−(mn)', '−(nm)'].forEach(function (t) { avec(n, t); });
        });
        return l;
      },
      exemples: function (q) {
        const noms = Object.keys(q.t), s = Object.assign({}, q.t), l = [], un = function (o) { return seul(q) ? o.reponse : o; };
        const avec = function (n, v) { const o = Object.assign({}, q.t); o[n] = v; return un(o); };
        noms.forEach(function (n, i) {
          const t = q.t[n];
          s[n] = operateur(t) ? '×' : litteral(t) ? ['m', 'n', 'a', '−n'].filter(function (x) { return x !== t && (q.touches || '').indexOf(x.slice(-1)) >= 0; })[0] : t === '3' ? '4' : '3';
          l.push([un(Object.assign({}, s)), seul(q) ? 'faux' : 'e' + (i + 1)]);
          if (!litteral(t) && !operateur(t)) l.push([avec(n, '05'), 'zeros'], [avec(n, '−'), 'ecriture']);
          if (/^.×.$/.test(t)) l.push([avec(n, 'm×'), 'ecriture'], [avec(n, 'm+n'), seul(q) ? 'faux' : 'e1']);
          if (t === 'm+n') l.push([avec(n, 'm×n'), 'faux'], [avec(n, 'm+'), 'ecriture']);
          if (t === 'm−n') l.push([avec(n, 'n−m'), 'faux']);
          if (t === '−m×n') l.push([avec(n, 'm×−n'), 'signes'], [avec(n, '(m×n'), 'parenthese'], [avec(n, 'm×n'), 'faux'], [avec(n, 'm−n'), 'faux']);
        });
        if (!seul(q)) l.push([avec(noms[noms.length - 1], ''), q.decimales ? 'decimale' : 'incomplet'], [avec(noms[0], ''), 'incomplet']);
        return l;
      },
      consigne: function (q, champ) {
        // De l'air autour d'une case serrée entre deux nombres ou contre une parenthèse.
        const serree = function (n) { return operateur(q.t[n]) || q.corps.some(function (t) { return t.indexOf('{' + n + '}))^') >= 0; }); };
        return R.corps(q.corps, function (n) { return n === 'frac' ? R.simplifiee(q.frac) : serree(n) ? h('span', { style: 'margin:0 5px' }, [champ(n)]) : champ(n); });
      },
      saisie: function (q) {
        const noms = Object.keys(q.t);
        return { type: 'champs', touches: q.touches ? q.touches.split('') : CHIFFRES.concat((q.plus || '−').split('')), max: q.max || (q.touches ? 8 : 5),
          champs: noms.reduce(function (o, n, i) { o[n] = { etiquette: (operateur(q.t[n]) ? 'Opération' : (q.decimales || []).indexOf(n) >= 0 ? 'Écriture décimale' : 'Exposant ou nombre') + (noms.length > 1 ? ', case ' + (i + 1) : '') }; if (operateur(q.t[n])) o[n].max = 1; return o; }, {}) };
      },
      explication: function (q) { return R.corps(q.expl, function (n) { return n === 'frac' ? R.simplifiee(q.frac) : ''; }); }
    },

    // Produits de facteurs à écrire. q : { corps, f: { r1: [5, 5, 5] }, bases: [5], total : seule compte la liste de tous les facteurs, rapport : r1 / r2, uns : cases d'un seul nombre, expl }
    facteurs: {
      examiner: function (q, reponse) {
        const r = enObjet(reponse), noms = Object.keys(q.f), v = vides(r, noms);
        if (v) return { code: v, fautes: [] };
        const l = noms.map(function (n) { return r[n].split('×'); }), qui = function (f) { return noms.filter(function (n, i) { return l[i].some(f); }); };
        const mal = qui(function (x) { return !/^\d+$/.test(x); }), zeros = qui(function (x) { return /^0/.test(x); }), autres = q.bases.length > 1 ? qui(function (x) { return q.bases.indexOf(Number(x)) < 0; }) : [];
        if (mal.length) return { code: 'ecriture', fautes: mal };
        if (zeros.length) return { code: 'zeros', fautes: zeros };
        if (autres.length) return { code: 'etranger', fautes: autres };
        const cle = function (x) { return x.map(String).sort().join('×'); }, tous = function (x) { return x.reduce(function (a, b) { return a.concat(b); }, []); };
        const bons = noms.map(function (n) { return q.f[n]; }), manques = function (b) { return noms.filter(function (n, i) { return cle(l[i]) !== cle(b[i]); }); };
        let f = manques(bons);
        if (q.total) {
          if (cle(tous(l)) === cle(tous(bons))) return { code: 'juste', fautes: [] };
          const g = manques(bons.slice().reverse());
          if (g.length < f.length) f = g;
        }
        if (!f.length) return { code: 'juste', fautes: [] };
        if (q.bases.length === 1) {
          const val = function (x) { return x.reduce(function (a, b) { return a.fois(MEP.nb(b)); }, MEP.nb(1)); };
          if (q.rapport ? val(l[0]).fois(val(bons[1])).egale(val(l[1]).fois(val(bons[0]))) : val(tous(l)).egale(val(tous(bons)))) return { code: 'autre', fautes: f };
        }
        return { code: 'e' + f.length, fautes: f };
      },
      verifier: function (q, r) { return G.facteurs.examiner(q, r).code; },
      fautes: function (q, r) { return G.facteurs.examiner(q, r).fautes; },
      solution: function (q) { return Object.keys(q.f).reduce(function (o, n) { o[n] = q.f[n].join('×'); return o; }, {}); },
      autresJustes: function (q) {
        if (!q.total) return [];
        const s = G.facteurs.solution(q), noms = Object.keys(q.f), a = noms[0], b = noms[1], x = Object.assign({}, s), y = Object.assign({}, s), premier = q.f[a].slice();
        x[a] = s[b]; x[b] = s[a];
        const passe = premier.pop();
        y[a] = premier.join('×'); y[b] = s[b] + '×' + passe;
        return [x, y];
      },
      exemples: function (q) {
        const s = G.facteurs.solution(q), noms = Object.keys(q.f), a = noms[0], z = noms[noms.length - 1], n = q.bases[0], l = [], o = Object.assign({}, s);
        const avec = function (nom, v) { const x = Object.assign({}, s); x[nom] = v; return x; };
        noms.forEach(function (nom, i) { o[nom] = q.bases.length > 1 ? String(q.f[nom][0] === n ? q.bases[1] : n) : q.rapport ? i ? R.produit(n, 9) : s[nom] + '×' + n : R.produit(n, i + 1); l.push([Object.assign({}, o), 'e' + (i + 1)]); });
        if (q.bases.length > 1) l.push([avec(z, '1'), 'etranger']);
        else l.push([avec(a, s[a] + '×1'), 'autre']);
        return l.concat([[avec(z, ''), 'incomplet'], [avec(z, s[z] + '×'), 'ecriture'], [avec(z, '0' + n), 'zeros']]);
      },
      consigne: function (q, champ) {
        return R.corps(q.corps, champ);
      },
      saisie: function (q) {
        return { type: 'champs', touches: CHIFFRES.concat('×'), max: 17, champs: Object.keys(q.f).reduce(function (o, n, i) { o[n] = { etiquette: 'Case ' + (i + 1) }; if ((q.uns || []).indexOf(n) >= 0) o[n].max = 1; return o; }, {}) };
      },
      explication: function (q) { return R.corps(q.expl); }
    },

    // q : { corps, choix: [[code, formule]], expl } ; la bonne réponse a le code 'ok'.
    choix: {
      verifier: function (q, r) { return !r ? 'vide_choix' : r === 'ok' ? 'juste' : 'faux'; },
      fautes: function () { return ['reponse']; },
      solution: function () { return 'ok'; },
      autresJustes: function () { return []; },
      exemples: function (q) { return q.choix.filter(function (c) { return c[0] !== 'ok'; }).map(function (c) { return [c[0], 'faux']; }); },
      consigne: function (q) { return R.corps(q.corps); },
      saisie: function (q) { return { type: 'choix', choix: q.choix.map(function (c) { return [c[0], MEP.formule(c[1])]; }) }; },
      explication: function (q) { return R.corps(q.expl); }
    }
  };
  // Un choix n'a qu'un essai, une réponse écrite en a deux.
  R.temps = function (q) {
    const t = { essais: q.genre === 'choix' ? 1 : 2 };
    ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'saisie', 'explication'].forEach(function (nom) { t[nom] = function (question, x) { return G[q.genre][nom](question, x); }; });
    return [t];
  };

  /* ---------- Questions communes aux découvertes de la série 4 ---------- */

  // Choix de l'opération : la première formule est la bonne.
  R.operations = function (alea, corps, formules, expl) {
    return { genre: 'choix', corps: corps, choix: alea.melange(formules.map(function (f, i) { return [i ? 'x' + i : 'ok', f]; })), expl: expl };
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
