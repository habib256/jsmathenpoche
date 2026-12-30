/*
 * 4G2s5ex5.js — « Le compas de Galilée »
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
    id: '4G2s5ex5',
    titre: 'Le compas de Galilée',
    questions: 5,
    essais: 2,
    modules: ['transformations', 'nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves'],
    outils: ['calculatrice'],
    remarques: {
      vide: function (q) { return !q || q.numero < 3 ? 'Il faut saisir une réponse !' : 'Il faut régler le compas !'; },
      incomplet: 'Il faut aussi placer le segment à tracer !', ecriture: 'Le nombre est mal écrit !'
    },
    messages: {
      faux: 'Faux !', inverse: 'Faux ! Regarde bien lequel des deux segments est le plus long !',
      ecartement: 'Faux ! Les extrémités du segment donné doivent toucher les deux branches !'
    },
    // Graduations de 10 en 10 jusqu'à 120. Le segment [BC] est sur 120 et [DE] sur 10 × k ; une question sur deux demande DE, l'autre BC.
    preparer: function (alea) { return alea.entier(0, 1); },
    tirer: function (numero, alea, partie) {
      const l = alea.parmi(4, 'ABCDEFGH'.split('')), q = { numero: numero, n: { B: l[0], C: l[1], D: l[2], E: l[3] } };
      q.k = alea.un(numero < 5 ? [2, 3, 4, 5, 7, 8, 9, 10] : [5, 7, 8, 9, 10]);
      if (numero < 3) { q.cherche = (partie.serie + numero) % 2 ? 'BC' : 'DE'; q.bc = 12 * alea.entier(3, 9); q.unite = alea.un(['cm', 'dm', 'mm', 'm']); return q; } // bc : dixièmes
      // Longueurs en dixièmes, exactes ; q.donne : segment donné, q.cible : segment à tracer
      if (numero < 5) { q.donne = 12 * alea.entier(4, 9); q.cible = q.donne * q.k / 12; } else { q.donne = q.k * alea.entier(6, 9); q.cible = q.donne * 12 / q.k; }
      return q;
    },
    nom: function (q, t) { return t.split('').map(function (r) { return q.n[r]; }).join(''); },
    fraction: function (q) { const f = function (a, b) { return b ? f(b, a % b) : a; }, p = f(q.k, 12), r = [q.k / p, 12 / p]; return q.numero < 5 ? r : [r[1], r[0]]; },
    but: function (q) { return MEP.decimal(q.cherche === 'DE' ? q.bc * q.k / 12 : q.bc, 1); },
    solution: function (q) {
      if (q.numero < 3) return { r: MEP.saisi(exo.but(q)) };
      // Le segment donné se pose sur 120 (fraction plus petite que 1) ou sur 10 × k.
      return { compas: q.numero < 5 ? MEP.decimal(q.donne, 1).texte().replace(',', '.') + ';120;' + 10 * q.k : MEP.decimal(q.cible, 1).texte().replace(',', '.') + ';' + 10 * q.k + ';120' };
    },
    verifier: function (q, r) {
      if (q.numero > 2) return MEP.verifierCompas(r, { longueur: q.donne / 10, cible: q.cible / 10, max: 120 });
      if (!r.r) return 'vide';
      const l = MEP.lireNombre(r.r);
      if (!l.valeur) return 'ecriture';
      if (l.valeur.egale(exo.but(q))) return 'juste';
      const connu = MEP.decimal(q.cherche === 'DE' ? q.bc : q.bc * q.k / 12, 1);
      return (q.cherche === 'DE') === (l.valeur.compare(connu) > 0) ? 'inverse' : 'faux';
    },
    fautes: function (q) { return q.numero < 3 ? ['r'] : ['compas']; },
    exemples: function (q) {
      if (q.numero < 3) { const b = exo.but(q), un = MEP.decimal(q.cherche === 'DE' ? -1 : 1, 1); return [[{ r: MEP.saisi(b.plus(un)) }, 'faux'], [{ r: q.cherche === 'DE' ? '200' : '0,1' }, 'inverse'], [{ r: ',' }, 'ecriture']]; }
      const s = exo.solution(q).compas.split(';'), autre = Number(s[2]) === 120 ? '110' : String(Number(s[2]) + 10);
      return [[{ compas: [s[0], s[1], autre].join(';') }, 'faux'], [{ compas: [s[0], s[1] === '120' ? '60' : '30', s[2]].join(';') }, 'ecartement'], [{ compas: s[0] + ';' + s[1] + ';' }, 'incomplet']];
    },
    explication: function (q) {
      const T = MEP.t4, n = function (r) { return exo.nom(q, r); }, h = MEP.html, f = MEP.fraction, r = exo.fraction(q), v = function (x) { return MEP.decimal(x, 1).texte(); }, g = 10 * q.k, nb = String.fromCharCode(160);
      if (q.numero < 3) {
        const de = v(q.bc * q.k / 12), bc = v(q.bc);
        return h('div', {}, [h('p', {}, [n('DE') + ' est sur la graduation ' + g + ' et ' + n('BC') + ' sur la graduation 120. D’après la propriété de Thalès : ', f(n('DE'), n('BC')), ' = ', f(g, 120), ' = ', f(r[0], r[1]), '.']),
          h('p', {}, q.cherche === 'DE' ? [n('DE') + ' = ', f(r[0], r[1]), ' × ' + bc + ' = ' + de + nb + q.unite + '.'] : [n('BC') + ' = ' + de + ' × ', f(r[1], r[0]), ' = ' + bc + nb + q.unite + '.'])]);
      }
      const base = q.numero < 5 ? 120 : g, trace = q.numero < 5 ? g : 120;
      return h('div', {}, [h('p', {}, ['On pose le segment donné sur la graduation ' + base + ' et on ouvre le compas jusqu’à ce que ses extrémités touchent les branches. On trace le nouveau segment sur la graduation ' + trace + ', car ', f(trace, base), ' = ', f(r[0], r[1]), '.']),
        h('p', {}, ['Longueur obtenue : ', f(r[0], r[1]), ' × ' + v(q.donne) + ' = ' + v(q.cible) + nb + 'cm. D’autres réglages donnent le même résultat.'])]);
    },
    consigne: function (q, champ) {
      const T = MEP.t4, n = function (r) { return exo.nom(q, r); }, h = MEP.html, r = exo.fraction(q);
      const presente = T.p('Les branches du compas de Galilée sont graduées de 10 en 10, de 0 (au sommet) à 120. Les segments posés sur deux mêmes graduations sont parallèles.');
      if (q.numero < 3) {
        const de = q.cherche === 'DE';
        return [presente, T.p('On sait que ' + T.egal(n(de ? 'BC' : 'DE'), T.mesure(de ? q.bc : q.bc * q.k / 12, 1, q.unite)) + '. En utilisant le compas de Galilée, calcule ' + n(q.cherche) + '.'), h('p', {}, [n(q.cherche) + ' = ', T.unite(champ('r'), q.unite), '.'])];
      }
      const nom = q.numero < 5 ? n('BC') : n('DE');
      return [presente, T.p('On a construit un segment [' + nom + '] : ' + T.egal(nom, T.mesure(q.donne, 1)) + '. Il est posé sur le compas.'),
        T.p(['Règle le compas, puis place un segment dont la longueur vaut ', MEP.fraction(r[0], r[1]), ' de ' + nom + '.']),
        q.numero === 3 ? T.p('Conseil : laisse [' + nom + '] sur la graduation 120 et ouvre le compas jusqu’à ce que ses extrémités touchent les deux branches.') : T.p('Choisis toi-même la graduation du segment [' + nom + '].')];
    },
    saisie: function (q) { return q.numero < 3 ? { type: 'champs', touches: MEP.t4.DECIMAL, max: 6, champs: { r: { etiquette: 'Longueur' } } } : { type: 'transformations:compas-de-proportion', longueur: q.donne / 10, max: 120 }; },
    // Compas ouvert : [BC] sur la graduation 120, [DE] sur la graduation g ; o donne les noms et l'écartement.
    dessiner: function (zone, o) {
      const G = MEP.g3, svg = G.feuille(zone, [0, 0, 420, 400], o.titre, o.classe), O = [210, 26], R = 330, d = Math.asin(o.ecart / 2 / R) * 180 / Math.PI, T = MEP.t4;
      const sur = function (cote, g) { return MEP.polaire(O[0], O[1], R * g / 120, 90 + cote * d); }; // cote 1 : branche de gauche
      [1, -1].forEach(function (c) {
        const a = sur(c, 0), b = sur(c, 126), v = MEP.polaire(0, 0, 1, 90 + c * d + c * 90), p = function (m, e) { return (m[0] + v[0] * e).toFixed(1) + ' ' + (m[1] + v[1] * e).toFixed(1); };
        MEP.svg('path', { 'class': 'trait', fill: '#f3ead2', d: 'M' + p(a, 0) + 'L' + p(b, 0) + 'L' + p(b, 44) + 'L' + p(a, 44) + 'Z' }, svg);
        for (let g = 10; g <= 120; g += 10) { const m = sur(c, g); MEP.svg('path', { 'class': 'trait codage', d: 'M' + p(m, 0) + 'L' + p(m, 8) }, svg); if (g % 20 === 0 || g === o.g) G.ecrire([m[0] + v[0] * 25, m[1] + v[1] * 25], String(g), svg); }
      });
      MEP.svg('circle', { 'class': 'trait', cx: O[0], cy: O[1], r: 7, fill: '#fff' }, svg);
      [[120, o.bc], [o.g, o.de]].forEach(function (x) {
        const a = sur(1, x[0]), b = sur(-1, x[0]);
        MEP.svg('path', { 'class': 'trait', 'stroke-width': 4, d: 'M' + T.arrondi(a).join(' ') + 'L' + T.arrondi(b).join(' ') }, svg);
        [a, b].forEach(function (p, i) { MEP.svg('circle', { cx: p[0].toFixed(1), cy: p[1].toFixed(1), r: 5 }, svg); G.ecrire([p[0] + (i ? -13 : 13), p[1] + 17], x[1][i], svg, 'lettre'); });
      });
    },
    figure: function (q, zone, champ) {
      if (q.numero > 2) { zone.append(champ('compas')); return; }
      exo.dessiner(zone, { ecart: 190 + (q.bc % 5) * 14, g: 10 * q.k, bc: exo.nom(q, 'BC'), de: exo.nom(q, 'DE'), titre: 'Compas de Galilée ouvert : [' + exo.nom(q, 'BC') + '] sur la graduation 120, [' + exo.nom(q, 'DE') + '] sur la graduation ' + 10 * q.k });
    },
    aide: function (zone) {
      const T = MEP.t4, f = MEP.fraction;
      exo.dessiner(zone, { ecart: 220, g: 60, bc: 'RS', de: 'UV', classe: 'schema', titre: 'Compas de Galilée : [RS] sur la graduation 120, [UV] sur la graduation 60' });
      zone.append(T.p('Avec le sommet du compas, le segment du haut et celui du bas forment deux triangles : les segments posés sur deux mêmes graduations sont parallèles. On peut donc utiliser la propriété de Thalès.'),
        T.p(['Exemple : [RS] est sur la graduation 120 et [UV] sur la graduation 60. Alors ', f('UV', 'RS'), ' = ', f('60', '120'), ' = ', f('1', '2'), ' : UV est la moitié de RS.']),
        T.p('Pour obtenir une longueur plus grande que le segment donné, pose celui-ci sur une petite graduation et trace l’autre sur une plus grande.'),
        T.p('Pour régler le compas : fais glisser une branche pour l’ouvrir ou le fermer, puis fais glisser les segments vers le haut ou vers le bas, ou utilise les boutons.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
