/*
 * 4N2s6ex1.js — « Priorités opératoires »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const exo = {
    id: '4N2s6ex1',
    titre: 'Priorités opératoires',
    essais: 1,
    toujoursExpliquer: true, // comme dans l'original, la solution suit aussi une réponse juste
    modules: ['deroulement', 'champs', 'choix', 'zones', 'nombres', 'nombres-reels', 'formules', 'exercices/communs/6N4fractions', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N2s5etapes'],
    remarques: { vide: 'Il faut toucher un signe opératoire !' },
    messages: { faux: 'Faux !', barre: 'Faux ! La grande barre de fraction indique la dernière opération !' },

    // Arbre du calcul, opérations prioritaires, explication. s, t : + et −, ou l'inverse ; m, n : × et ÷, ou l'inverse.
    calcul: function (n, v, s) {
      const E = MEP.etapes4N2, t = s === '+' ? '−' : '+', m = s === '+' ? '÷' : '×', w = s === '+' ? '×' : '÷';
      const a = v[0], b = v[1], c = v[2], d = v[3], e = v[4], f = v[5], g = v[6], op = function (o, x, y) { return { o: o, g: x, d: y }; };
      const NOMS = { '+': 'l’addition', '−': 'la soustraction', '×': 'La multiplication', '÷': 'La division' };
      const avant = function (o, p) { return NOMS[o] + ' est prioritaire sur ' + NOMS[p] + '.'; }, PAR = 'L’opération entre parenthèses est prioritaire.', LIGNE = 'Dans une fraction, on calcule d’abord ';
      return [
        function () { return [E.somme([a, b], s, op('×', [c, b], [d, e])), ['1'], avant('×', s)]; },
        function () { return [E.somme(op('÷', [a, b], [c, d]), s, [e, d]), ['0'], avant('÷', s)]; },
        function () { return [E.somme([a, b], s, op('÷', [c, b], [d, e])), ['1'], avant('÷', s)]; },
        function () { return [E.somme(op('×', [a, b], [c, d]), s, [e, d]), ['0'], avant('×', s)]; },
        function () { return [op(m, [a, b], E.somme([c, b], s, [d, e])), ['1'], PAR]; },
        function () { return [E.somme(op(m, [a, b], [c, d]), s, op(w, [e, d], [f, g])), ['0', '2'], 'La multiplication et la division sont prioritaires sur ' + NOMS[s] + ' : on peut commencer par l’une ou par l’autre.']; },
        function () { return [E.somme([a, b], s, op(m, [c, b], E.somme([d, e], t, [f, g]))), ['2'], PAR]; },
        function () { return [E.somme(op('÷', E.somme([a, b], s, [c, b]), [d, 1]), t, [f, 1]), ['0'], PAR]; },
        function () { return [op('/', E.somme([a, b], s, [c, d]), [a, b]), ['haut'], LIGNE + 'au numérateur.']; },
        function () { return [op('/', E.somme([a, b], s, [c, d]), E.somme([a, b], t, [c, d])), ['haut', 'bas'], LIGNE + 'au numérateur et au dénominateur : on peut commencer par l’un ou par l’autre.']; }
      ][n - 1]();
    },
    tirer: function (numero, alea, partie) {
      const E = MEP.etapes4N2, D = MEP.divisions4N2, n = numero, s = alea.un(['+', '−']), g = D.pgcd;
      const bon = function (v) {
        const a = v[0], b = v[1], c = v[2], d = v[3], e = v[4], f = v[5], h = v[6];
        if (n === 1 || n === 3 || n === 5) return g(a, b) === 1 && g(c, b) === 1 && g(c, e) === 1 && g(d, e) === 1 && c !== d && b !== e && (n !== 3 || (a * d + (s === '+' ? 1 : -1) * c * e) % (b * d) !== 0);
        if (n > 8) return g(a, b) === 1 && g(c, d) === 1 && b !== d && a > 1;
        return g(a, b) === 1 && g(a, c) === 1 && g(b, d) === 1 && g(c, d) === 1 && g(d, e) === 1 && g(f, h) === 1 && a * c !== b * e && a !== c && b !== c && a !== d && e !== f && e !== h;
      };
      let v;
      do v = [alea.entier(1, 10)].concat([1, 2, 3, 4, 5, 6].map(function () { return alea.entier(2, 11); })); while (!bon(v) || !E.valeur(exo.calcul(n, v, s)[0]));
      const c = exo.calcul(n, v, s);
      return { nom: D.lettre(alea), numero: n, x: c[0], bons: c[1], raison: c[2] };
    },
    consigne: function (q, champ) {
      const deux = q.bons.length > 1;
      return [MEP.divisions4N2.p('Parmi les signes opératoires, sélectionne ' + (deux ? 'un de ceux qui indiquent' : 'celui qui indique') + ' le calcul à effectuer en priorité' + (q.numero > 8 ? '. La grande barre de fraction compte aussi' : '') + '.'), MEP.html(q.numero > 8 ? 'div' : 'p', {}, [champ('zones')])];
    },
    // Fractions, signes et barre des deux dernières questions.
    plan: function (q) {
      const f = [], s = [], rang = function (x, y, id) {
        if (Array.isArray(x)) { f.push([x, 380, y]); return; }
        f.push([x.t[0], 310, y], [x.t[1], 450, y]); s.push([id, x.s[1], 380, y]);
      };
      rang(q.x.g, 85, 'haut'); rang(q.x.d, 275, 'bas');
      return { fractions: f, signes: s };
    },
    saisie: function (q) {
      if (q.numero < 9) return { type: 'zones:expression', avant: q.nom + '=', texte: MEP.etapes4N2.ecrire(q.x), toucher: 'signes', nombre: 1 };
      const s = exo.plan(q);
      return {
        type: 'zones', nombre: 1, largeur: 720, hauteur: 360,
        zones: s.signes.map(function (z) { return { id: z[0], forme: ['chemin', 'M' + (z[2] - 28) + ' ' + (z[3] - 28) + 'h56v56h-56v-56'], etiquette: 'signe ' + z[1] + (z[0] === 'haut' ? ' du numérateur' : ' du dénominateur'), dessin: false, coche: [z[2], z[3] - 48] }; })
          .concat([{ id: 'barre', forme: ['segment', [250, 180], [510, 180]], etiquette: 'grande barre de fraction', coche: [540, 180] }]),
        fond: function (svg) {
          const ecrire = function (t, x, y) { MEP.svg('text', { x: x, y: y + 13, 'text-anchor': 'middle', 'font-size': 38, fill: '#1c2733' }, svg).textContent = t; };
          s.fractions.forEach(function (f) { ecrire(f[0][0], f[1], f[2] - 32); ecrire(f[0][1], f[1], f[2] + 32); MEP.svg('path', { d: 'M' + (f[1] - 32) + ' ' + f[2] + 'h64', stroke: '#1c2733', 'stroke-width': 3 }, svg); });
          s.signes.forEach(function (z) { ecrire(z[1], z[2], z[3]); });
          MEP.svg('path', { d: 'M250 180h260', stroke: '#1c2733', 'stroke-width': 4 }, svg);
          ecrire(q.nom + ' =', 190, 180);
        }
      };
    },
    verifier: function (q, r) {
      const z = r && (typeof r === 'string' ? r : r.zones);
      return !z ? 'vide' : q.bons.indexOf(z) >= 0 ? 'juste' : z === 'barre' ? 'barre' : 'faux';
    },
    solution: function (q) { return { zones: q.bons[0] }; },
    autresJustes: function (q) { return q.bons.slice(1).map(function (b) { return { zones: b }; }); },
    exemples: function (q) {
      const l = q.numero > 8 ? ['barre'] : MEP.elementsExpression(MEP.etapes4N2.ecrire(q.x), 'signes').map(function (z) { return z.id; });
      return l.filter(function (id) { return q.bons.indexOf(id) < 0; }).map(function (id) { return [{ zones: id }, id === 'barre' ? 'barre' : 'faux']; });
    },
    explication: function (q) { return [MEP.divisions4N2.p(q.raison), MEP.etapes4N2.lignes(q.nom, q.x)]; },
    aide: function (zone) {
      const p = MEP.divisions4N2.p, l = MEP.lignesFormules;
      zone.append(p('On effectue d’abord les calculs entre parenthèses.'), l([['K', '13/14×(15/16+17/14)', 'On commence par l’addition.']]),
        p('Sans parenthèses, on effectue les multiplications et les divisions avant les additions et les soustractions.'), l([['L', '13/14+15/16×17/14', 'On commence par la multiplication.']]),
        p('Dans une fraction, on calcule le numérateur, on calcule le dénominateur, puis on effectue la division.'), l([['M', '(13+14)/15', 'On commence par l’addition.']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
