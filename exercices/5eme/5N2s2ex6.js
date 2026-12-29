/*
 * 5N2s2ex6.js — « Ranger dans l'ordre »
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
  const num = function (l) { return 'n' + l; }, den = function (l) { return 'd' + l; };
  // Un nombre et sa lettre, avec de la place autour.
  const bloc = function (contenu) { return MEP.html('span', { style: 'display:inline-block;white-space:nowrap;margin:8px 24px 8px 0' }, contenu); };
  // Une suite de morceaux, séparés.
  const suivre = function (l, entre) { return l.reduce(function (t, x, i) { return t.concat(i ? [entre, x] : [x]); }, []); };

  const exo = {
    id: '5N2s2ex6',
    titre: 'Ranger dans l\'ordre',
    essais: 2,
    modules: ['deroulement', 'etiquettes', 'champs', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/5N2simplifier'],
    styles: ['exercices/communs/5N2fractions'],
    // q.b[i]/q.h : valeur du nombre de rang i ; q.dits : son écriture, [haut, bas] ou [entier] ; q.libre : dénominateur commun au choix.
    tirer: function (numero, alea) {
      const R = alea.entier;
      const suite = function () { const e = R(2, 20), d = e + R(2, 19), c = d + R(2, 20), b = c + R(2, 20); return [b + R(2, 20), b, c, d, e]; };
      const simple = function (n, h) { const g = MEP.fractions.pgcd(n, h); return g === h ? [String(n), String(h)] : [String(n / g), String(h / g)]; };
      const dix = function (n) { return MEP.decimal(n, 1).texte(); };
      const sens = [2, 5, 8, 10].indexOf(numero) >= 0 ? 'décroissant' : 'croissant';
      if (numero < 7) {
        const h = R(2, 100), b = alea.melange(suite());
        const dits = numero < 4 ? b.map(function (n) { return [String(n), String(h)]; }) : [simple(b[0], h), [dix(b[1]), dix(h)], [dix(5 * b[2]), dix(5 * h)], [String(2 * b[3]), String(2 * h)], simple(b[4], h)];
        return { numero: numero, sens: sens, h: h, b: b, dits: dits, libre: false };
      }
      if (numero < 10) {
        const t = MEP.fractions.jusqua(function () { return { a: suite(), h: 6 * R(2, 10) }; }, function (t) { return t.a.every(function (n, i) { return (MEP.fractions.pgcd(n, t.h) === 1) === (i === 3); }); }), b = alea.melange(t.a);
        return { numero: numero, sens: sens, h: t.h, b: b, dits: b.map(function (n) { return simple(n, t.h); }), libre: true };
      }
      const entier = R(2, 7), a = MEP.fractions.jusqua(suite, function (a) { return a[2] % entier === 0 && a[2] > entier && a[2] !== entier * a[3] && a[2] !== entier * a[4]; });
      const b = alea.melange([a[0], a[1], a[3], a[4]]).concat(a[2]), h = a[2] / entier;
      return { numero: numero, sens: sens, h: h, b: b, dits: b.slice(0, 4).map(function (n) { return simple(n, h); }).concat([[String(entier)]]), libre: true };
    },
    ordre: function (q) { return LETTRES.slice().sort(function (x, y) { const d = q.b[LETTRES.indexOf(x)] - q.b[LETTRES.indexOf(y)]; return q.sens === 'croissant' ? d : -d; }); },
    ecrit: function (q, i) { const d = q.dits[i]; return d.length === 1 ? d[0] : MEP.fraction(d[0], d[1]); },
    consigne: function (q) { return MEP.fractions.p(suivre(LETTRES.map(function (l, i) { return bloc([l + ' = ', exo.ecrit(q, i)]); }), ' ')); },
    temps: function (q) {
      const s = exo.ordre(q), signe = q.sens === 'croissant' ? ' < ' : ' > ', liste = [];
      if (q.numero > 3) liste.push({
        titre: 'Même dénominateur', echec: 'clore',
        remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !', autre: q.libre ? 'Correct, mais tu ne peux pas poursuivre ! Le dénominateur doit être commun à toutes les fractions !' : 'Correct, mais le dénominateur doit être ' + q.h + ' partout !' },
        messages: { zero: 'Faux ! Il est interdit de diviser par 0 !' },
        consigne: function (q, champ) {
          return [MEP.fractions.p(q.libre ? 'Écris ces nombres sous la forme de fractions qui ont toutes le même dénominateur, pour pouvoir les comparer ensuite :' : 'Écris chaque nombre sous la forme d’une fraction de dénominateur ' + q.h + ' :'),
            MEP.fractions.p(suivre(LETTRES.map(function (l) { return bloc([l + ' = ', MEP.fraction(champ(num(l)), champ(den(l)))]); }), ' '))];
        },
        saisie: function () { const c = {}; LETTRES.forEach(function (l) { c[num(l)] = { max: 4, etiquette: l + ', numérateur' }; c[den(l)] = { max: 4, etiquette: l + ', dénominateur' }; }); return { type: 'champs', touches: '1234567890'.split(''), champs: c }; },
        verifier: function (q, r) {
          const noms = Object.keys(r), vides = noms.filter(function (n) { return !r[n]; }).length;
          if (vides) return vides === noms.length ? 'vide' : 'incomplet';
          if (noms.some(function (n) { return /^0\d/.test(r[n]); })) return 'zeros';
          if (LETTRES.some(function (l) { return Number(r[den(l)]) === 0; })) return 'zero';
          if (!LETTRES.every(function (l, i) { return Number(r[num(l)]) * q.h === Number(r[den(l)]) * q.b[i]; })) return 'faux';
          const D = q.libre ? r.dA : String(q.h);
          return LETTRES.every(function (l) { return r[den(l)] === D; }) ? 'juste' : 'autre';
        },
        fautes: function (q, r) { return [].concat.apply([], LETTRES.map(function (l, i) { return MEP.fractions5.fin({ n: Number(r[num(l)]), d: Number(r[den(l)]) }, 'n', 'd', q.b[i], q.h).map(function (x) { return x + l; }); })); },
        solution: function (q) { const o = {}; LETTRES.forEach(function (l, i) { o[num(l)] = String(q.b[i]); o[den(l)] = String(q.h); }); return o; },
        autresJustes: function (q) { if (!q.libre) return []; const o = {}; LETTRES.forEach(function (l, i) { o[num(l)] = String(2 * q.b[i]); o[den(l)] = String(2 * q.h); }); return [o]; },
        explication: function (q) { return ['On multiplie, ou on divise, le numérateur et le dénominateur par un même nombre : ', MEP.fractions.p(suivre(LETTRES.map(function (l, i) { return MEP.fractions.ensemble([l + ' = ', exo.ecrit(q, i), ' = ', MEP.fractions.fr(q.b[i], q.h)]); }), ' ; '))]; },
        exemples: function (q) {
          const o = {}, avec = function (x) { return Object.assign({}, o, x); };
          LETTRES.forEach(function (l, i) { o[num(l)] = String(q.b[i]); o[den(l)] = String(q.h); });
          return [[avec({ nA: String(q.b[0] + 1) }), 'faux'], [avec({ nB: String(2 * q.b[1]), dB: String(2 * q.h) }), 'autre'], [avec({ dC: '0' }), 'zero'], [avec({ dC: '' }), 'incomplet'], [avec({ nC: '0' + o.nC }), 'zeros']];
        }
      });
      liste.push({
        titre: 'Ranger', echec: 'clore',
        remarques: { vide: 'Il faut placer les lettres !', incomplet: 'Ta réponse est incomplète !' },
        messages: { envers: 'Faux ! Tu as rangé dans l’autre ordre !' },
        consigne: function (q, champ) {
          return [MEP.fractions.p('Range ces nombres dans l’ordre ' + q.sens + ', avec les lettres qui correspondent :'), MEP.fractions.p(suivre(PLACES.map(function (p) { return champ(p); }), signe))];
        },
        saisie: { type: 'etiquettes', cibles: PLACES.reduce(function (o, p) { o[p] = { classe: 'petite' }; return o; }, {}), etiquettes: LETTRES.map(function (l) { return [l, l]; }) },
        verifier: function (q, r) {
          const vides = PLACES.filter(function (p) { return !r[p]; }).length, t = PLACES.map(function (p) { return r[p]; }).join('');
          return vides ? vides === 5 ? 'vide' : 'incomplet' : t === s.join('') ? 'juste' : t === s.slice().reverse().join('') ? 'envers' : 'faux';
        },
        solution: function () { const o = {}; PLACES.forEach(function (p, i) { o[p] = s[i]; }); return o; },
        explication: function (q) { return ['Quand le dénominateur est le même, le plus grand nombre est celui qui a le plus grand numérateur : ', MEP.fractions.ensemble(suivre(s.map(function (l) { return MEP.fractions.fr(q.b[LETTRES.indexOf(l)], q.h); }), signe)), '.']; },
        exemples: function () {
          const o = {}, e = {}, z = {};
          PLACES.forEach(function (p, i) { o[p] = s[[1, 0, 2, 3, 4][i]]; e[p] = s[4 - i]; z[p] = i ? s[i] : ''; });
          return [[o, 'faux'], [e, 'envers'], [z, 'incomplet']];
        }
      });
      return liste;
    },
    aide: function (zone) {
      zone.append(MEP.fractions.p('Quand plusieurs fractions ont le même dénominateur, la plus grande est celle qui a le plus grand numérateur.'),
        MEP.fractions.p('Si les dénominateurs sont différents, on écrit d’abord les nombres avec le même dénominateur, en multipliant ou en divisant le numérateur et le dénominateur par un même nombre.'),
        MEP.fractions.p(['Exemples avec le dénominateur 30 : ', MEP.fractions.ensemble([MEP.fractions.fr(2, 5), ' = ', MEP.fractions.fr(12, 30)]), ' ; ', MEP.fractions.ensemble([MEP.fractions.fr('1,7', 3), ' = ', MEP.fractions.fr(17, 30)]), ' ; ', MEP.fractions.ensemble([MEP.fractions.fr(8, 60), ' = ', MEP.fractions.fr(4, 30)]), ' ; ', MEP.fractions.ensemble(['2 = ', MEP.fractions.fr(60, 30)]), '.']),
        MEP.fractions.p('Ordre croissant : du plus petit au plus grand. Ordre décroissant : du plus grand au plus petit.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
