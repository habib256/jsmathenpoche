/*
 * 4N2s2ex7.js — « Ranger dans l'ordre »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const LETTRES = ['A', 'B', 'C', 'D', 'E'], PLACES = ['r1', 'r2', 'r3', 'r4', 'r5'];
  const bloc = function (contenu) { return MEP.html('span', { style: 'display:inline-block;white-space:nowrap;margin:8px 24px 8px 0' }, contenu); };
  const suivre = function (l, entre) { return l.reduce(function (t, x, i) { return t.concat(i ? [entre, x] : [x]); }, []); };
  const CASES = [].concat.apply([], LETTRES.map(function (l) { return ['n' + l, 'd' + l]; }));

  const exo = {
    id: '4N2s2ex7',
    titre: 'Ranger dans l\'ordre',
    questions: 5,
    essais: 2,
    modules: ['deroulement', 'etiquettes', 'champs', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/4N2s1fractions'],
    styles: ['exercices/communs/5N2fractions'],
    messages: { faux: 'Faux !' },
    // q.b[i]/q.h : valeur du nombre de rang i ; q.dits : son écriture, [haut, bas] ou [entier].
    tirer: function (numero, alea) {
      const R = alea.entier, P = MEP.fractions.pgcd, neg = numero > 3;
      const suite = function () { const e = R(2, 20), d = e + R(2, 19), c = d + R(2, 20), b = c + R(2, 20); return [b + R(2, 20), b, c, d, e]; };
      let a = suite(), h = R(2, 100), entier = 0;
      if (numero === 3) while (true) { a = suite(); h = 6 * R(2, 10); if (a.every(function (n, i) { return (P(n, h) === 1) === (i === 3); })) break; }
      if (neg) { entier = R(2, 7); do { a = suite(); h = a[2] / entier; } while (a[2] % entier || h < 3 || h === 10 || a.indexOf(h) >= 0); }
      const b = neg ? alea.melange([a[0], a[1], a[3], a[4]]).concat(a[2]) : alea.melange(a);
      // Haut et bas en dixièmes ; un signe « − » en haut ou en bas pour un nombre négatif.
      const ecrit = function (haut, bas) { const s = neg ? R(0, 1) : 2; return [MEP.decimal(s === 0 ? -haut : haut, 1).texte(), MEP.decimal(s === 1 ? -bas : bas, 1).texte()]; };
      const simple = function (n) { const g = P(n, h) === h ? 1 : P(n, h); return ecrit(10 * n / g, 10 * h / g); };
      return { numero: numero, sens: numero % 2 ? 'décroissant' : 'croissant', h: h, b: neg ? b.map(function (n) { return -n; }) : b,
        dits: [simple(b[0]), ecrit(b[1], h), ecrit(5 * b[2], 5 * h), ecrit(20 * b[3], 20 * h), neg ? [MEP.nb(-entier).texte()] : simple(b[4])] };
    },
    ordre: function (q) { return LETTRES.slice().sort(function (x, y) { const d = q.b[LETTRES.indexOf(x)] - q.b[LETTRES.indexOf(y)]; return q.sens === 'croissant' ? d : -d; }); },
    ecrit: function (q, i) { const d = q.dits[i]; return d.length === 1 ? d[0] : MEP.fraction(d[0], d[1]); },
    consigne: function (q) { return MEP.fractions.p(suivre(LETTRES.map(function (l, i) { return bloc([l + ' = ', exo.ecrit(q, i)]); }), ' ')); },
    temps: function (q) {
      const R = MEP.fractions4N2, F = MEP.fractions, s = exo.ordre(q), signe = q.sens === 'croissant' ? ' < ' : ' > ';
      const reponse = function (k) { const o = {}; LETTRES.forEach(function (l, i) { o['n' + l] = R.n(k * q.b[i]); o['d' + l] = R.n(k * q.h); }); return o; };
      const bons = function (v) { return LETTRES.map(function (l, i) { return R.egales([v['n' + l], v['d' + l]], [q.b[i], q.h]); }); };
      return [{
        titre: 'Même dénominateur', echec: 'clore',
        remarques: Object.assign({}, R.REMARQUES, { autre: 'Correct, mais tu ne peux pas poursuivre ! Le dénominateur doit être commun à toutes les fractions !' }),
        messages: { zero: 'Faux ! Il est interdit de diviser par 0 !' },
        consigne: function (q, champ) { return [F.p('Écris chaque nombre sous la forme d’une fraction. Les cinq fractions doivent avoir le même dénominateur :'), MEP.html('p', { 'class': 'calcul5' }, suivre(LETTRES.map(function (l) { return bloc([l + ' = ', MEP.fraction(champ('n' + l), champ('d' + l))]); }), ' '))]; },
        saisie: function () { const c = {}; CASES.forEach(function (n) { c[n] = { max: 5, etiquette: n[1] + (n[0] === 'n' ? ', numérateur' : ', dénominateur') }; }); return { type: 'champs', touches: '1234567890−'.split(''), champs: c }; },
        verifier: function (q, r) {
          const lu = R.lire(r, CASES), v = lu.v;
          if (lu.code) return lu.code;
          if (LETTRES.some(function (l) { return v['d' + l] === 0; })) return 'zero';
          if (bons(v).indexOf(false) >= 0) return 'faux';
          return LETTRES.every(function (l) { return v['d' + l] === v.dA; }) ? 'juste' : 'autre';
        },
        fautes: function (q, r) { const b = bons(R.lire(r, CASES).v); return CASES.filter(function (n) { return !b[LETTRES.indexOf(n[1])]; }); },
        solution: function () { return reponse(1); },
        autresJustes: function () { return [reponse(2), reponse(-1)]; },
        explication: function (q) { return ['Le dénominateur ' + q.h + ' convient. On multiplie, ou on divise, le numérateur et le dénominateur par un même nombre : '].concat(suivre(LETTRES.map(function (l, i) { const d = q.dits[i], pareil = d[0] === R.n(q.b[i]) && d[1] === R.n(q.h); return F.ensemble([l + ' = ', exo.ecrit(q, i)].concat(pareil ? [] : [' = ', R.fr([q.b[i], q.h])])); }), ' ; '), '.'); },
        exemples: function (q) {
          const o = reponse(1), avec = function (x) { return Object.assign({}, o, x); };
          return [[avec({ nA: R.n(q.b[0] + 1) }), 'faux'], [avec({ nB: R.n(2 * q.b[1]), dB: String(2 * q.h) }), 'autre'], [avec({ dC: '0' }), 'zero'], [avec({ dC: '' }), 'incomplet'], [avec({ dC: '0' + q.h }), 'zeros'], [avec({ dC: '3−' }), 'ecriture']];
        }
      }, {
        titre: 'Ranger', echec: 'clore',
        remarques: { vide: 'Il faut placer les lettres !', incomplet: 'Ta réponse est incomplète !' },
        messages: { envers: 'Faux ! Tu as rangé dans l’autre ordre !', faux: function (q, r) { const n = PLACES.filter(function (p, i) { return r[p] !== s[i]; }).length; return 'Faux ! ' + n + ' lettres sont mal placées !'; } },
        consigne: function (q, champ) { return [F.p(['Range les nombres dans l’ordre ', MEP.html('strong', {}, q.sens), ', avec les lettres qui correspondent :']), F.p(suivre(PLACES.map(function (p) { return champ(p); }), signe))]; },
        saisie: { type: 'etiquettes', cibles: PLACES.reduce(function (o, p) { o[p] = { classe: 'petite' }; return o; }, {}), etiquettes: LETTRES.map(function (l) { return [l, l]; }) },
        verifier: function (q, r) {
          const vides = PLACES.filter(function (p) { return !r[p]; }).length, t = PLACES.map(function (p) { return r[p]; }).join('');
          return vides ? vides === 5 ? 'vide' : 'incomplet' : t === s.join('') ? 'juste' : t === s.slice().reverse().join('') ? 'envers' : 'faux';
        },
        fautes: function (q, r) { return PLACES.filter(function (p, i) { return r[p] !== s[i]; }); },
        solution: function () { const o = {}; PLACES.forEach(function (p, i) { o[p] = s[i]; }); return o; },
        explication: function (q) { return ['Avec le même dénominateur positif, le plus grand nombre est celui qui a le plus grand numérateur : ', F.ensemble(suivre(s.map(function (l) { return R.fr([q.b[LETTRES.indexOf(l)], q.h]); }), signe)), '.']; },
        exemples: function () {
          const o = {}, e = {}, z = {};
          PLACES.forEach(function (p, i) { o[p] = s[[1, 0, 2, 3, 4][i]]; e[p] = s[4 - i]; z[p] = i ? s[i] : ''; });
          return [[o, 'faux'], [e, 'envers'], [z, 'incomplet']];
        }
      }];
    },
    aide: function (zone) {
      const F = MEP.fractions, R = MEP.fractions4N2;
      zone.append(F.p('Pour ranger des fractions, on les écrit avec le même dénominateur positif, puis on range les numérateurs. Pour changer de dénominateur, on multiplie ou on divise le numérateur et le dénominateur par un même nombre.'),
        F.p(['Exemples avec le dénominateur 110 : ', F.ensemble([F.fr(2, 5), ' = ', F.fr(44, 110)]), ' ; ', F.ensemble([F.fr('1,7', 11), ' = ', F.fr(17, 110)]), ' ; ', F.ensemble([R.fr([8, -220]), ' = ', R.fr([-4, 110])]), ' ; ', F.ensemble(['−2 = ', R.fr([-220, 110])]), '.']),
        F.p('Attention avec les nombres négatifs : −8 est plus grand que −11.'), F.p('Ordre croissant : du plus petit au plus grand. Ordre décroissant : du plus grand au plus petit.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
