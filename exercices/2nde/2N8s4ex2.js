/*
 * 2N8s4ex2.js — « Localiser les signes »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const E = function () { return MEP.courbes2N8s4; };
  const combien = function (q) { return q.choix ? morceaux(q).length : q.F.z.length; };
  const bon = function (q) { return q.choix % 2 ? '−' : '+'; }; // 1 et 3 : négative ; 2 et 4 : positive
  const morceaux = function (q) { const b = E().bornes(q), l = []; if (q.choix) E().signes(q.F).forEach(function (s, i) { if (s === bon(q)) l.push([b[i], b[i + 1]]); }); return l; };
  const crochets = function (q, i, n) { // imprimés : ouverts là où la fonction s'annule
    if (q.choix < 3) return ['[', ']'];
    const m = morceaux(q), b = E().bornes(q);
    return n === m.length ? [m[i][0] === b[0] ? '[' : ']', m[i][1] === b[b.length - 1] ? ']' : '['] : [i ? ']' : '[', i < n - 1 ? '[' : ']'];
  };
  const attendu = function (q) { const m = morceaux(q); return m.map(function (p, i) { const c = crochets(q, i, m.length); return c[0] + p[0] + ';' + p[1] + c[1]; }).join(' ∪ '); };
  const noms = function (q, n) { const l = []; for (let i = 1; i <= n; i++) if (q.choix) l.push('a' + i, 'b' + i); else l.push('x' + i); return l; };
  const tousNoms = function (q) { return noms(q, 4); };
  const lus = function (q, r) { return noms(q, Number(r.nb)).map(function (n) { return r[n]; }); };
  const ecrit = function (q, r) { const n = Number(r.nb), l = []; for (let i = 0; i < n; i++) { const c = crochets(q, i, n); l.push(c[0] + r['a' + (i + 1)] + ';' + r['b' + (i + 1)] + c[1]); } return l.join(' ∪ '); };
  const selon = function (q) {
    const v = {};
    [1, 2, 3, 4].forEach(function (n) {
      v[n] = function (champ) {
        const l = [];
        for (let i = 0; i < n; i++) {
          if (i) l.push(q.choix || i === n - 1 ? ' et ' : ' ; ');
          if (!q.choix) { l.push(champ('x' + (i + 1))); continue; }
          const c = crochets(q, i, n);
          l.push(MEP.html('span', { style: 'white-space: nowrap' }, [c[0] + ' ', champ('a' + (i + 1)), ' ; ', champ('b' + (i + 1)), ' ' + c[1]]));
        }
        return l;
      };
    });
    return { champ: 'nb', valeurs: v };
  };

  const exo = {
    id: '2N8s4ex2',
    titre: 'Localiser les signes',
    essais: 2,
    toujoursExpliquer: true, // comme l'original
    modules: ['champs', 'deroulement', 'nombres-reels', 'equations', 'repere', 'exercices/communs/2N8s4courbes'],
    remarques: { vide: 'Il faut compléter les zones de saisie !', incomplet: 'Il reste des zones à compléter !', ecriture: 'Ton écriture n’est pas correcte. Vérifie les nombres, les crochets et les points-virgules.', zeros: 'Supprime les zéros inutiles !', double: 'Tu as écrit deux fois le même nombre !' },
    messages: {
      faux: 'Faux !', bornes: 'Faux ! Vérifie les bornes.', crochets: 'Les bornes sont justes, mais regarde bien le sens des crochets !', echange: 'Dans un intervalle, on écrit d’abord la plus petite borne !', manque: 'Il manque des valeurs !', trop: 'Il y a trop de valeurs !',
      nombre: function (q) { return q.choix ? 'Ce n’est pas le bon nombre d’intervalles !' : 'Ce n’est pas le bon nombre de valeurs !'; }
    },
    tirer: function (numero, alea) {
      const m = numero % 5;
      return Object.assign({ numero: numero, choix: alea.entier(0, 4), f: alea.un(['f', 'g', 'h']), F: E().tirer(m === 1 ? 'aff' : m === 2 || m === 3 ? 'quad' : 'cub', alea) }, E().unites(numero, alea));
    },
    verifier: function (q, r) {
      if (q.numero > 5) return !q.choix ? MEP.comparerListe(r, E().zeros(q)) : r === '∅' ? 'nombre' : MEP.comparerIntervalles(r, attendu(q));
      const e = MEP.etatSelon(selon(q), r);
      if (e) return e;
      const l = lus(q, r);
      if (l.some(function (v) { return !E().lireNombre(v); })) return 'ecriture';
      if (Number(r.nb) !== combien(q)) return 'nombre';
      return q.choix ? MEP.comparerIntervalles(ecrit(q, r), attendu(q)) : MEP.comparerListe(l.join(';'), E().zeros(q));
    },
    fautes: function (q, r) {
      if (q.numero > 5) return ['reponse'];
      if (Number(r.nb) !== combien(q)) return ['nb'];
      const s = exo.solution(q), z = E().zeros(q);
      return noms(q, Number(r.nb)).filter(function (n) { const v = E().lireNombre(r[n]); return !v || (q.choix ? !v.egale(E().lireNombre(s[n])) : !z.some(function (t) { return v.egale(E().lireNombre(t)); })); });
    },
    solution: function (q) {
      if (q.numero > 5) return q.choix ? attendu(q).replace(' ∪ ', '∪') : E().zeros(q).join(';');
      const s = { nb: String(combien(q)) }, l = q.choix ? [].concat.apply([], morceaux(q)) : E().zeros(q);
      tousNoms(q).forEach(function (n, i) { s[n] = l[i] || ''; });
      return s;
    },
    exemples: function (q) {
      const s = exo.solution(q), a = morceaux(q)[0] || [];
      if (q.numero > 5) return q.choix ? [['[' + a[0] + ';' + a[1], 'ecriture'], ['[' + a[1] + ';' + a[0] + ']', 'echange'], [s.replace(/[[\]]/g, function (c) { return c === '[' ? ']' : '['; }), 'crochets'], [s + '∪[900;901]', 'nombre'], [s.replace(/(.*);.*?([[\]])$/, '$1;999$2'), 'bornes'], ['∅', 'nombre']]
        : [[s + ';999', 'trop'], [s.replace(/[^;]*$/, '999'), 'faux'], [s + ';' + E().zeros(q)[0], 'double']].concat(q.F.z.length > 1 ? [[E().zeros(q)[0], 'manque']] : []);
      const t = Object.assign({}, s), u = Object.assign({}, s), n = tousNoms(q), autre = s.nb === '1' ? '2' : '1';
      n.forEach(function (c, i) { t[c] = noms(q, Number(autre)).indexOf(c) >= 0 ? String(i) : ''; });
      t.nb = autre; u[noms(q, Number(s.nb)).pop()] = '999';
      const l = [[t, 'nombre'], [u, q.choix ? 'bornes' : 'faux']];
      if (q.choix) l.push([Object.assign({}, s, { a1: s.b1, b1: s.a1 }), 'echange']);
      return l;
    },
    autresJustes: function (q) {
      const s = exo.solution(q);
      if (q.numero > 5) return q.choix ? [s.replace('∪', 'et')] : [E().zeros(q).reverse().join(';')];
      return !q.choix && s.nb === '2' ? [Object.assign({}, s, { x1: s.x2, x2: s.x1 })] : [];
    },
    consigne: function (q, champ) {
      const d = [E().presentation(q), MEP.html('br'), 'La fonction ' + q.f + ' ' + ['s’annule en', 'est négative (' + q.f + '(x) ≤ 0) sur', 'est positive (' + q.f + '(x) ≥ 0) sur', 'est strictement négative (' + q.f + '(x) < 0) sur', 'est strictement positive (' + q.f + '(x) > 0) sur'][q.choix]];
      const grands = q.choix ? 'Donne le ou les intervalles les plus grands possible.' : '';
      if (q.numero > 5) return d.concat(' ', champ('reponse'), MEP.html('br'), q.choix ? grands + ' S’il y en a plusieurs, sépare-les par « et » ou par ∪.' : 'S’il y a plusieurs valeurs, sépare-les par un point-virgule.');
      return d.concat(' … (choisis d’abord le nombre ' + (q.choix ? 'd’intervalles' : 'de valeurs') + ')', MEP.html('br'), champ('nb'), ' ', champ('zone:selon'), MEP.html('br'), grands);
    },
    saisie: function (q) {
      const t = function () { return q.numero < 6 ? MEP.touchesReel(',−') : MEP.touchesReel(',−').concat(q.choix ? ['[', ']', ';', '∪', ['et', 'et', 'et']] : [';']); };
      if (q.numero > 5) return { type: 'champs', touches: t, max: 30, classe: 'long' };
      const c = { nb: { choix: [['1', '1'], ['2', '2'], ['3', '3'], ['4', '4']], boutons: true, etiquette: q.choix ? 'Nombre d’intervalles' : 'Nombre de valeurs' } };
      tousNoms(q).forEach(function (n) { c[n] = { max: 6 }; });
      return { type: 'champs', touches: t, selon: selon(q), champs: c };
    },
    figure: function (q, zone) {
      const d = MEP.dessinerRepere(zone, E().repere(q));
      return { corriger: function () {
        d.ajouter(q.choix ? morceaux(q).map(function (m) { return E().surAxe(q, E().nombre(m[0]), E().nombre(m[1])); }) : q.F.z.map(function (z) { return ['point', z * q.kx / 2, 0]; }), 'correction');
      } };
    },
    explication: function (q) {
      const z = E().zeros(q), t = attendu(q);
      if (!q.choix) return 'On lit les abscisses des points où la courbe coupe l’axe des abscisses. ' + (z.length > 1 ? z.length + ' solutions : ' + z.slice(0, -1).join(' ; ') + ' et ' + z[z.length - 1] + '.' : 'Une solution unique : ' + z[0] + '.');
      const n = q.choix % 2 === 1;
      return 'On cherche les points de la courbe situés ' + (n ? 'en dessous' : 'au-dessus') + ' de l’axe des abscisses' + (q.choix < 3 ? ' ou sur cet axe' : ', sans ceux qui sont sur cet axe : les crochets sont ouverts là où ' + q.f + ' s’annule') + '. '
        + (combien(q) > 1 ? 'Deux intervalles : ' : 'Un intervalle unique : ') + MEP.montrerIntervalles(t).replace(' ∪ ', ' et ') + '.';
    },
    aide: function (zone) {
      MEP.dessinerRepere(zone, { x: { min: -4, max: 5, pas: 1 }, y: { min: -2, max: 3, pas: 1 }, objets: [['courbe', [[-4, 2], [-1, 0], [1, -1.5], [3, 0], [5, 2.5]], 'C_k'], ['point', -1, 0], ['point', 3, 0]] });
      zone.append(E().p('La fonction k s’annule là où sa courbe coupe l’axe des abscisses : en −1 et en 3.'), E().p('Elle est positive là où sa courbe est au-dessus de cet axe : k est positive (ou nulle : k(x) ≥ 0) sur [−4 ; −1] et sur [3 ; 5], et strictement positive (k(x) > 0) sur [−4 ; −1[ et sur ]3 ; 5].'),
        E().p('Attention à la valeur d’une graduation : si l’on lit 10 sur la première graduation, la troisième correspond à 30.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
