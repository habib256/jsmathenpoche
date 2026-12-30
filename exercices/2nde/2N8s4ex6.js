/*
 * 2N8s4ex6.js — « Localiser les variations »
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
  const noms = function (n) { return ['a1', 'b1', 'a2', 'b2', 'a3', 'b3'].slice(0, 2 * n); };
  const bloc = function (i) { return function (champ) { return MEP.html('span', { style: 'white-space: nowrap' }, ['[ ', champ('a' + i), ' ; ', champ('b' + i), ' ]']); }; };
  const SELON = { champ: 'nb', valeurs: {
    1: function (c) { return [bloc(1)(c)]; }, 2: function (c) { return [bloc(1)(c), ' et sur ', bloc(2)(c)]; }, 3: function (c) { return [bloc(1)(c), ', sur ', bloc(2)(c), ' et sur ', bloc(3)(c)]; } } };
  const morceaux = function (q) { // la première variation a le sens de a (cub, aff), le sens contraire pour quad
    const b = [E().nb(-6 * q.kx)].concat(E().sommets(q), E().nb(6 * q.kx)), haut = q.F.a > 0 !== (q.F.t === 'quad'), l = [];
    for (let i = 1; i < b.length; i++) if ((i % 2 === 1 ? haut : !haut) === !!q.monte) l.push([b[i - 1], b[i]]);
    return l;
  };
  const attendu = function (q) { return morceaux(q).map(function (m) { return '[' + m[0] + ';' + m[1] + ']'; }).join(' ∪ '); };

  const exo = {
    id: '2N8s4ex6',
    titre: 'Localiser les variations',
    essais: 2,
    toujoursExpliquer: true, // comme l'original
    modules: ['champs', 'deroulement', 'nombres-reels', 'equations', 'repere', 'exercices/communs/2N8s4courbes'],
    remarques: { vide: 'Il faut compléter les zones de saisie !', incomplet: 'Il reste des zones à compléter !', ecriture: 'Ton écriture n’est pas correcte. Vérifie les nombres, les crochets et les points-virgules.' },
    messages: { faux: 'Faux !', bornes: 'Faux ! Vérifie les bornes.', crochets: 'Les bornes sont justes, mais regarde bien le sens des crochets !', echange: 'Dans un intervalle, on écrit d’abord la plus petite borne !', nombre: 'Ce n’est pas le bon nombre d’intervalles !' },
    tirer: function (numero, alea) {
      const m = numero % 5, q = Object.assign({ numero: numero, monte: alea.entier(0, 1), f: alea.un(['f', 'g', 'h']), F: E().tirer(m === 1 ? 'aff' : m === 2 || m === 3 ? 'quad' : 'cub', alea) }, E().unites(numero, alea));
      if (m === 1) q.F.a = (q.monte ? 1 : -1) * Math.abs(q.F.a);
      return q;
    },
    verifier: function (q, r) {
      if (q.numero > 5) return r === '∅' ? 'nombre' : MEP.comparerIntervalles(r, attendu(q));
      const e = MEP.etatSelon(SELON, r), n = Number(r.nb);
      if (e) return e;
      if (noms(n).some(function (c) { return !E().lireNombre(r[c]); })) return 'ecriture';
      if (n !== morceaux(q).length) return 'nombre';
      const l = [];
      for (let i = 1; i <= n; i++) l.push('[' + r['a' + i] + ';' + r['b' + i] + ']');
      return MEP.comparerIntervalles(l.join(' ∪ '), attendu(q));
    },
    fautes: function (q, r) {
      if (q.numero > 5) return ['reponse'];
      const s = exo.solution(q);
      return r.nb !== s.nb ? ['nb'] : noms(Number(r.nb)).filter(function (n) { const v = E().lireNombre(r[n]); return !v || !v.egale(E().lireNombre(s[n])); });
    },
    solution: function (q) {
      if (q.numero > 5) return attendu(q).replace(' ∪ ', 'et'); // jamais ∪ : croissante sur deux intervalles ne veut pas dire croissante sur leur réunion
      const l = [].concat.apply([], morceaux(q)), s = { nb: String(l.length / 2) };
      noms(3).forEach(function (n, i) { s[n] = l[i] || ''; });
      return s;
    },
    exemples: function (q) {
      const s = exo.solution(q), a = morceaux(q)[0];
      if (q.numero > 5) return [['[' + a[0] + ';' + a[1], 'ecriture'], ['[' + a[1] + ';' + a[0] + ']', 'echange'], [s.replace(/[[\]]/g, function (c) { return c === '[' ? ']' : '['; }), 'crochets'], [s + 'et[900;901]', 'nombre'], [s.replace(/(.*);.*?([[\]])$/, '$1;999$2'), 'bornes'], ['∅', 'nombre']];
      const autre = s.nb === '1' ? 2 : 1, t = { nb: String(autre) }, u = Object.assign({}, s);
      noms(3).forEach(function (c, i) { t[c] = i < 2 * autre ? String(i) : ''; });
      u['b' + s.nb] = '999';
      return [[t, 'nombre'], [u, 'bornes'], [Object.assign({}, s, { a1: s.b1, b1: s.a1 }), 'echange'], [Object.assign({}, s, { a1: '−' }), 'ecriture']];
    },
    consigne: function (q, champ) {
      const d = [E().presentation(q) + (q.F.t === 'cub' ? 'Les abscisses écrites sur le graphique sont arrondies au dixième. ' : ''), MEP.html('br'), 'La fonction ' + q.f + ' est ' + (q.monte ? 'croissante' : 'décroissante') + ' sur '], aide = 'Donne le ou les intervalles les plus grands possible, bornes comprises.';
      if (q.numero > 5) return d.concat(champ('reponse'), MEP.html('br'), aide + ' S’il y en a plusieurs, sépare-les par « et ».');
      return d.concat('… (choisis d’abord le nombre d’intervalles)', MEP.html('br'), champ('nb'), ' ', champ('zone:selon'), MEP.html('br'), aide);
    },
    saisie: function (q) {
      if (q.numero > 5) return { type: 'champs', touches: function () { return MEP.touchesReel(',−').concat('[', ']', ';', [['et', 'et', 'et']]); }, max: 30, classe: 'long' };
      const c = { nb: { choix: [['1', '1'], ['2', '2'], ['3', '3']], boutons: true, etiquette: 'Nombre d’intervalles' } };
      noms(3).forEach(function (n) { c[n] = { max: 6 }; });
      return { type: 'champs', touches: function () { return MEP.touchesReel(',−'); }, selon: SELON, champs: c };
    },
    figure: function (q, zone) {
      const f = E().f(q.F), s = E().sommets(q), l = MEP.creerLecture(zone, {
        repere: E().repere(q, E().lieux(q.F).map(function (x, i) { return ['pointilles', E().nombre(s[i]), q.ky * f(x), { vers: 'x', valeurs: x !== 0 && x !== 1 }]; })), finesse: q.kx / 10, depart: -6 * q.kx });
      return { corriger: function () { morceaux(q).forEach(function (m) { const a = E().nombre(m[0]), b = E().nombre(m[1]); l.corriger([E().surAxe(q, a, b), E().dessin(q, { de: a, a: b })]); }); }, bloquer: l.bloquer };
    },
    explication: function (q) {
      const m = morceaux(q);
      return 'On suit la courbe de gauche à droite et on cherche où elle ' + (q.monte ? 'monte' : 'descend') + '. ' + (m.length > 1 ? 'Deux intervalles : ' : 'Un intervalle unique : ') + m.map(function (i) { return '[' + i[0] + ' ; ' + i[1] + ']'; }).join(' et ') + '.';
    },
    aide: function (zone) {
      MEP.dessinerRepere(zone, { x: { min: -4, max: 5, pas: 1 }, y: { min: -2, max: 3, pas: 1 }, objets: [['courbe', [[-4, -1], [-1, 2], [2, -1], [5, 2.5]], 'C_k'], ['pointilles', -1, 2, { vers: 'x' }], ['pointilles', 2, -1, { vers: 'x' }]] });
      zone.append(E().p('On suit la courbe de gauche à droite : là où elle monte, la fonction est croissante ; là où elle descend, elle est décroissante. On lit les intervalles sur l’axe des abscisses.'),
        E().p('Ici, k est croissante sur [−4 ; −1] et sur [2 ; 5] ; elle est décroissante sur [−1 ; 2].'), E().p('Tu peux déplacer le point sur la courbe de la question pour voir ses variations.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
