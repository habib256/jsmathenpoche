/*
 * 5N4s3ex7.js — « Développer puis réduire »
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
    id: '5N4s3ex7',
    titre: 'Développer puis réduire',
    essais: 2,
    modules: ['expressions', 'exercices/communs/5N4litteral'],
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Il faut compléter toutes les cases !', ecriture: 'Ta réponse est mal écrite ! Relis-la.', parenthese: 'Il manque une parenthèse !', signes: 'Il y a deux signes à la suite !', non_reduite: 'Correct, mais il faut réduire l’expression dans la dernière case !', zero: 'Correct, mais on n’écrit pas un terme égal à 0 !' },
    gratuites: { non_reduite: 2, zero: 2 },
    messages: { faux: 'Faux !', envers: 'Écriture incorrecte ! Le nombre s’écrit avant la lettre.', non_reduite: 'L’expression n’est pas réduite !', zero: 'On n’écrit pas un terme égal à 0 !' },
    tirer: function (numero, alea) {
      const L = MEP.litteral5N4, n = function () { return alea.entier(2, 9); }, l = alea.parmi(3, L.LETTRES), x = l[0], y = l[1], z = l[2], E = L.nom(alea);
      const t = L.jusqua(function () { return { a: n(), b: n(), c: n(), d: n(), e: n(), f: n() }; }, function (t) {
        return t.a !== t.b && (numero !== 6 || t.c !== t.a * t.b) && (numero !== 10 || t.a * t.b - t.d >= 2 && t.d * t.e - t.a >= 2 && t.a * t.c - t.d * t.f >= 2);
      });
      const a = t.a, b = t.b, c = t.c, d = t.d, e = t.e, f = t.f;
      // Morceaux : un terme [coefficient, lettre], ou un produit { k, dans }.
      const m = [
        [{ k: a, dans: [[b, ''], [1, x]] }, [c, '']], [{ k: a, dans: [[b, ''], [1, x]], apres: true }, [c, '']], [[c, ''], { k: a, dans: [[b, ''], [-1, x]] }], [{ k: a, dans: [[b, ''], [-d, x]] }, [c, '']],
        [[c, ''], { k: a, dans: [[b, ''], [d, x]] }], [[c, ''], { k: a, dans: [[d, x], [-b, '']] }], [{ k: a, dans: [[d, x], [b, '']] }, [e, x], [c, '']], [[c, ''], [e, x], { k: a, dans: [[b, ''], [d, x]] }],
        [{ k: a, dans: [[1, x], [b, y], [c, z]] }, { k: d, dans: [[e, z], [f, x], [1, y]] }], [{ k: a, dans: [[b, x], [-1, y], [c, z]] }, { k: d, dans: [[e, y], [-f, z], [-1, x]] }]
      ][numero - 1];
      const depart = m.map(function (p, i) { const s = p.dans ? (p.apres ? '(' + L.somme(p.dans) + ')×' + p.k : p.k + '(' + L.somme(p.dans) + ')') : L.somme([p]); return (i ? '+' : '') + s; }).join('');
      const termes = [].concat.apply([], m.map(function (p) { return p.dans ? p.dans.map(function (u) { return [p.k * u[0], u[1]]; }) : [p]; }));
      const lettres = numero < 9 ? [x] : l, somme = lettres.concat(numero < 9 ? [''] : []).map(function (g) { return [termes.reduce(function (s, u) { return s + (u[1] === g ? u[0] : 0); }, 0), g]; });
      const etape = L.somme(termes), v = L.somme(somme), champs = {};
      if (numero < 3) ['s1', 's2', 's3'].forEach(function (k, i) { champs[k] = { v: L.somme([termes[i]]), genre: 'facteur', titre: 'Terme ' + (i + 1) }; });
      else if (numero < 9) champs.s1 = { v: etape, genre: 'libre', titre: 'Expression développée' };
      champs[numero < 9 ? 's4' : 'reponse'] = { v: v, titre: 'Expression réduite' };
      return {
        numero: numero, enonce: 'Développe et réduis ' + E + ' :', lettres: lettres, sans: ['×', '(', ')', '²'], max: 26, champs: champs, somme: somme, etape: etape,
        lignes: [E + ' = ' + depart].concat(numero < 3 ? [E + ' = {s1}+{s2}+{s3}'] : numero < 9 ? [E + ' = {s1}'] : [], [E + ' = {' + (numero < 9 ? 's4' : 'reponse') + '}']),
        ensemble: numero < 3 ? [{ noms: ['s1', 's2', 's3'], calcul: '{s1}+{s2}+{s3}', v: etape }] : [],
        note: (numero > 8 ? 'Développe d’abord au brouillon, puis note directement le résultat réduit. ' : '') + L.designe(lettres),
        correction: ['On développe d’abord, puis on réduit :', '$' + E + ' = ' + etape, '$' + E + ' = ' + v]
      };
    },
    verifier: function (q, r) { return MEP.litteral5N4.verifier(q, r); },
    fautes: function (q, r) { return MEP.litteral5N4.fautes(q, r); },
    solution: function (q) { return MEP.litteral5N4.solution(q); },
    explication: function (q) { return MEP.litteral5N4.explication(q); },
    consigne: function (q, champ) { return MEP.litteral5N4.consigne(q, champ); },
    saisie: function (q) { return MEP.litteral5N4.saisie(q); },
    autresJustes: function (q) { const c = {}, L = MEP.litteral5N4; c[q.champs.s4 ? 's4' : 'reponse'] = L.somme(q.somme.slice().reverse()); return [L.avec(q, c)]; },
    exemples: function (q) {
      const L = MEP.litteral5N4, n = q.champs.s4 ? 's4' : 'reponse', v = q.champs[n].v, l = q.lettres[0], avec = function (n, t) { const c = {}; c[n] = t; return L.avec(q, c); };
      return [[avec(n, v + '+' + l + '−' + l), 'non_reduite'], [avec(n, q.etape), 'non_reduite'], [avec(n, v + '+1'), 'faux'], [avec(n, v + '+0'), 'zero'], [avec(n, l + '2'), 'envers'], [avec(n, v + '−'), 'ecriture']]
        .concat(n === 's4' ? [[avec('s1', '99'), 'faux'], [avec('s1', ''), 'incomplet']] : []);
    },
    outils: ['brouillon'],
    outilsPour: function (q) { return q.numero > 2 ? ['brouillon'] : []; }, // comme dans l’original, qui n’a pas de calculatrice
    brouillon: function (q) { return { lettres: q.lettres, sans: ['√'] }; },
    aide: function (zone) {
      const L = MEP.litteral5N4;
      L.aide(zone, ['On développe d’abord les produits, puis on regroupe les termes semblables et on réduit.', 'Exemples :']);
      zone.append(MEP.lignesFormules([['R', '4(3t+2)+5t+1'], ['', '12t+8+5t+1', 'on développe'], ['', '17t+9', 'on réduit']]));
      zone.append(MEP.lignesFormules([['S', '3(s−2t)+2(7t+4s)'], ['', '3s−6t+14t+8s', 'on développe'], ['', '11s+8t', 'on réduit']]));
      L.aide(zone, ['Garde bien le signe placé devant chaque terme.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
