/*
 * 5N2s2ex1.js — « Règles de comparaison »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Rectangle de 400 sur 120 partagé en c colonnes et l lignes, n parts coloriées colonne par colonne.
  const rectangle = function (svg, y, c, l, n) {
    for (let i = 0; i < c; i++) for (let j = 0; j < l; j++) MEP.fractions5.part(svg, 40 + i * 400 / c, y + j * 120 / l, 400 / c, 120 / l, i * l + j < n ? 'orange' : '', '/');
  };

  const exo = {
    id: '5N2s2ex1',
    titre: 'Règles de comparaison',
    essais: 1,
    modules: ['choix', 'etiquettes', 'nombres', 'surface', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions'],
    outils: ['calculatrice'],
    outilsPour: function (q) { return q.genre === 'calcul' ? ['calculatrice'] : []; }, // questions 1 et 2, comme dans l’original
    remarques: { vide: 'Il faut choisir une réponse !', videPhrase: 'Tu dois placer deux étiquettes !', incompletPhrase: 'La phrase est incomplète !' },
    // e/f à comparer à g/h
    tirer: function (numero, alea) {
      const F = MEP.fractions, D = F.pgcd, genre = numero < 3 ? 'calcul' : numero < 5 ? 'rectangles' : numero < 7 ? 'droite' : numero === 7 ? 'partages' : numero === 8 ? 'graduations' : 'phrase';
      if (genre === 'phrase') return { genre: genre, inverse: numero === 10, ordre: alea.melange(Object.keys(MEP.fractions5.NOMS)) };
      if (genre === 'graduations') {
        const t = F.jusqua(function () { return [alea.entier(1, 20), alea.entier(12, 20), alea.entier(1, 20)]; }, function (c) {
          const a = D(c[0], c[1]), b = D(c[2], c[1]);
          return c[0] < c[1] && c[2] < c[1] && a > 1 && b > 1 && a !== b;
        });
        const a = D(t[0], t[1]), b = D(t[2], t[1]);
        return { genre: genre, commun: t[1], e: t[0] / a, f: t[1] / a, g: t[2] / b, h: t[1] / b };
      }
      const max = numero === 2 ? 999 : numero === 1 || genre === 'droite' ? 99 : 21, bas = numero === 1 || numero === 2 || genre === 'droite' ? 99 : 21;
      const t = F.jusqua(function () { const f = alea.entier(2, bas); return [alea.entier(1, max), f, alea.entier(1, max), genre === 'partages' ? f : alea.entier(2, bas)]; }, function (c) {
        const e = c[0], f = c[1], g = c[2], k = c[3], ecart = Math.abs(e * k - g * f), communs = D(e, f) > 1 && D(g, k) > 1;
        if (e === f || g === k || !ecart) return false;
        if (genre === 'calcul') return 10 * ecart <= f * k;
        if (genre === 'droite') return communs && 2 * e <= 7 * f && 2 * g <= 7 * k && 5 * ecart >= f * k;
        return communs && e < f && g < k && 5 * ecart <= f * k;
      });
      return { genre: genre, e: t[0], f: t[1], g: t[2], h: t[3], dixiemes: numero === 2 };
    },
    solution: function (q) {
      if (q.genre === 'phrase') return q.inverse ? { x: 'num', y: 'den' } : { x: 'den', y: 'num' };
      const s = q.e * q.h - q.g * q.f;
      return s < 0 ? '<' : s > 0 ? '>' : '=';
    },
    verifier: function (q, r) {
      if (q.genre === 'phrase') return MEP.fractions5.verifierPhrase(r, exo.solution(q));
      return !r ? 'vide' : r === exo.solution(q) ? 'juste' : 'faux';
    },
    fautes: function (q, r) { const s = exo.solution(q); return q.genre === 'phrase' ? ['x', 'y'].filter(function (p) { return r[p] !== s[p]; }) : []; },
    nombre: function (q, n) { return q.dixiemes ? MEP.decimal(n, 1) : n; },
    deux: function (q, milieu) { const F = MEP.fractions, n = function (x) { return exo.nombre(q, x); }; return MEP.html('span', { style: 'white-space:nowrap' }, [F.fr(n(q.e), n(q.f)), milieu, F.fr(n(q.g), n(q.h))]); },
    explication: function (q) {
      const F = MEP.fractions, s = exo.solution(q);
      if (q.genre === 'phrase') return q.inverse ? ['Même numérateur : plus le dénominateur est grand, plus la fraction est petite. Exemple : ', F.ensemble([F.fr(2, 9), ' < ', F.fr(2, 3)]), ', car 9 > 3.']
        : ['Même dénominateur : plus le numérateur est grand, plus la fraction est grande. Exemple : ', F.ensemble([F.fr(3, 7), ' < ', F.fr(5, 7)]), ', car 3 < 5.'];
      const fin = ['Donc ', exo.deux(q, ' ' + s + ' '), '.'];
      if (q.genre === 'calcul') {
        // Assez de décimales pour voir la différence.
        const v = function (a, b, k) { const p = a * Math.pow(10, k), n = MEP.decimal((p - p % b) / b, k); return p % b ? n.texte(k) + '…' : n.texte(); };
        let k = 2;
        while (k < 6 && v(q.e, q.f, k) === v(q.g, q.h, k)) k++;
        const t = function (n) { return F.texte(exo.nombre(q, n)); };
        return ['On calcule les quotients : ' + t(q.e) + ' ÷ ' + t(q.f) + ' = ' + v(q.e, q.f, k + 1) + ' et ' + t(q.g) + ' ÷ ' + t(q.h) + ' = ' + v(q.g, q.h, k + 1) + ', donc ', exo.deux(q, ' ' + s + ' '), '.'];
      }
      if (q.genre === 'rectangles') return ['Les deux rectangles sont identiques. La plus grande surface coloriée est celle du rectangle ' + (s === '>' ? 'du haut' : 'du bas') + '. '].concat(fin);
      if (q.genre === 'droite') return ['Sur la droite graduée, les nombres sont rangés du plus petit au plus grand, de gauche à droite. '].concat(fin);
      if (q.genre === 'partages') return ['Les deux rectangles sont partagés en ' + q.f + ' parts égales : on colorie ' + q.e + (q.e > 1 ? ' parts' : ' part') + ' dans le premier et ' + q.g + ' dans le deuxième. ' + q.e + ' ' + s + ' ' + q.g + '. '].concat(fin);
      const a = q.commun / q.f, b = q.commun / q.h;
      return ['La droite est partagée en ' + q.commun + ' : ', F.ensemble([F.fr(q.e, q.f), ' = ', F.fr(q.e * a, q.commun)]), ' et ', F.ensemble([F.fr(q.g, q.h), ' = ', F.fr(q.g * b, q.commun)]), '. '].concat(fin);
    },
    consigne: function (q, champ) {
      const F = MEP.fractions;
      if (q.genre === 'phrase') return [F.p('Complète la phrase avec les étiquettes :'),
        MEP.html('p', { 'class': 'phrase' }, ['Si deux fractions (ou écritures fractionnaires) ont le même ', champ('x'), ', alors elles sont rangées dans l’ordre ' + (q.inverse ? 'inverse ' : '') + 'de leurs ', champ('y'), '.'])];
      const l = [F.p('Choisis le bon symbole pour comparer les deux ' + (q.dixiemes ? 'nombres en écriture fractionnaire' : 'fractions') + ' :'), MEP.html('p', { 'class': 'bilan' }, exo.deux(q, ' … '))];
      if (q.genre === 'partages') l.push(F.p('Aide-toi des deux rectangles, partagés en ' + q.f + ' parts égales : imagine les parts à colorier pour chaque fraction.'));
      if (q.genre === 'rectangles') l.push(F.p(['Rectangle du haut : ', F.fr(q.e, q.f), '. Rectangle du bas : ', F.fr(q.g, q.h), '.']));
      if (q.genre === 'graduations') l.push(F.p('Aide-toi de l’axe : le segment de 0 à 1 est partagé en ' + q.f + ' parts égales en haut, et en ' + q.h + ' parts égales en bas.'));
      return l;
    },
    saisie: function (q) {
      if (q.genre === 'phrase') return MEP.fractions5.etiquettes(q.ordre, { x: false, y: true });
      return { type: 'choix', colonnes: 3, choix: ['<', '=', '>'].map(function (s) { return [s, s]; }) };
    },
    figure: function (q, zone) {
      zone.hidden = q.genre === 'calcul' || q.genre === 'phrase';
      const S = MEP.svg, trait = function (svg, x, a, b, classe) { S('path', { 'class': classe || 'trait', d: 'M' + x + ' ' + a + 'V' + b }, svg); };
      if (q.genre === 'rectangles' || q.genre === 'partages') {
        const svg = S('svg', { viewBox: '0 0 480 272', role: 'img', 'aria-label': 'Deux rectangles identiques partagés en parts égales' }, zone), D = MEP.fractions.pgcd(q.e, q.f), E = q.genre === 'partages' ? D : MEP.fractions.pgcd(q.g, q.h);
        rectangle(svg, 6, q.f / D, D, q.genre === 'partages' ? 0 : q.e);
        rectangle(svg, 144, q.h / E, E, q.genre === 'partages' ? 0 : q.g);
      }
      if (q.genre === 'droite') {
        const svg = S('svg', { viewBox: '0 0 760 180', role: 'img', 'aria-label': 'Droite graduée de 0 à 3 avec les deux fractions' }, zone);
        S('path', { 'class': 'trait', d: 'M14 110H750m-10 -6l10 6l-10 6' }, svg);
        [0, 1, 2, 3].forEach(function (n) { trait(svg, 30 + 200 * n, 98, 122, 'trait epais'); MEP.texteSvg(svg, 30 + 200 * n, 142, String(n)); });
        [[q.e, q.f], [q.g, q.h]].forEach(function (c) { const x = 30 + 200 * c[0] / c[1]; MEP.croix(x, 110, svg); trait(svg, x, 66, 98); MEP.texteSvg(svg, x, 40, [String(c[0]), String(c[1])]); });
      }
      if (q.genre === 'graduations') {
        const svg = S('svg', { viewBox: '0 0 760 170', role: 'img', 'aria-label': 'Axe de 0 à 1 partagé en ' + q.f + ' parts en haut et en ' + q.h + ' parts en bas' }, zone);
        let k;
        S('path', { 'class': 'trait', d: 'M14 85H750m-10 -6l10 6l-10 6' }, svg);
        for (k = 1; k < q.commun; k++) trait(svg, 30 + 660 * k / q.commun, 79, 91);
        for (k = 0; k <= q.f; k++) trait(svg, 30 + 660 * k / q.f, 55, 85, 'trait epais');
        for (k = 0; k <= q.h; k++) trait(svg, 30 + 660 * k / q.h, 85, 115, 'trait epais');
        MEP.texteSvg(svg, 360, 28, q.f + ' parts égales');
        MEP.texteSvg(svg, 360, 146, q.h + ' parts égales');
        MEP.texteSvg(svg, 30, 134, '0'); MEP.texteSvg(svg, 690, 134, '1');
      }
    },
    exemples: function (q) { return q.genre === 'phrase' ? [[{ x: '', y: 'num' }, 'incompletPhrase'], [{ x: 'num', y: 'num' }, 'faux']] : []; },
    aide: function (zone) {
      const F = MEP.fractions;
      zone.append(F.liste([
        ['Avec la calculatrice : une écriture fractionnaire est un quotient. ', F.fr(3, 4), ' = 3 ÷ 4 = 0,75 et ', F.fr('2,5', 3), ' = 2,5 ÷ 3 = 0,833… Donc ', F.ensemble([F.fr(3, 4), ' < ', F.fr('2,5', 3)]), '.'],
        ['Avec des rectangles identiques : la plus grande fraction est celle qui a la plus grande surface coloriée. Pour ', F.fr(3, 4), ', on partage en 4 parts égales et on en colorie 3.'],
        ['Avec un axe gradué : le nombre le plus à droite est le plus grand. Pour placer ', F.fr(3, 4), ', on partage l’unité en 4 parts égales et on en compte 3 à partir de 0.']]),
        F.p(['Pour la règle, compare des exemples simples : ', F.fr(3, 4), ' et ', F.fr(1, 4), ', puis ', F.fr(1, 2), ' et ', F.fr(1, 4), '.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
