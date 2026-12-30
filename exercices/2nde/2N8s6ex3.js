/*
 * 2N8s6ex3.js — « Cohérence des tableaux (bis) »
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
  const n = function (v) { return String(v).replace('-', '−'); };
  // Pour les tests : les réponses voisines de la correction (un chiffre changé, un 7 ajouté) qui restent justes
  const voisines = function (q) {
    const s = question.solution(q), l = [];
    Object.keys(s).forEach(function (c) { [s[c].replace(/\d(?=\D*$)/, function (d) { return String((Number(d) + 1) % 10); }), s[c] + '7'].forEach(function (v) { const r = Object.assign({}, s); r[c] = v; if (question.verifier(q, r) === 'juste') l.push(r); }); });
    return l;
  };
  const rendre = function (c, l) { const s = {}; l.forEach(function (v, i) { s[c + i] = v; }); return s; };

  const exo = {
    id: '2N8s6ex3',
    titre: 'Cohérence des tableaux (bis)',
    essais: 2,
    temps: function () { return [question]; }, // un seul temps : le nombre d'essais dépend de la question
    modules: ['deroulement', 'fonctions-et-donnees', 'champs', 'nombres-reels', 'tableaux', 'exercices/communs/2N8s4courbes'],
    remarques: { incomplet: 'Il manque une valeur !', ecriture: 'Un nombre est mal écrit !', intact: 'Tu n’as rien modifié !' },
    messages: { faux: 'Faux ! Il y a une ou des erreurs !' },
    preparer: function (alea) { return { v: alea.entier(0, 1), s: alea.entier(0, 1), w: alea.entier(0, 1) }; },
    tirer: function (numero, alea, partie) {
      const vx = alea.entier(1, 3), vy = alea.entier(0, 3), P = partie.serie, M = 'monte', D = 'descend', q = { numero: numero, valeurs: false };
      const plus = function (l, v) { return l.map(function (a) { return a + v; }); };
      if (numero === 1) return Object.assign(q, { b: [-10, vx - 3, vx + 6], x: [vx - 10, vx], y: plus([-8, 3], vy), depart: '++', s: '−+' });
      if (numero === 2) return Object.assign(q, { b: [-6, 0, vx + 6, vx + 11], x: [vx - 6, vx, vx + 10], y: plus([8, -13, 3], vy), depart: '−+−', s: '+−+' });
      if (numero === 3) return Object.assign(q, { b: [-12, -7, vx - 2, vx + 11, vx + 16], x: [vx - 12, vx - 7, vx, vx + 13], y: plus([9, -8, -5, 1], vy), depart: '−+−−', s: '+−−+' });
      if (numero === 4) { const f = alea.un([-7, 7]); return Object.assign(q, { valeurs: true, b: [vx - 6, vx - 1, Math.max(4 + vy, vx + 2)], x: [vx - 5, vx + 1], y: [0, 0], s: f < 0 ? '−+' : '+−', c: [f, -f] }); }
      if (numero === 5) { const m = alea.entier(0, 1); return Object.assign(q, { valeurs: true, b: plus([13, 17, 22], vx).concat(50), x: plus([15, 19, 24], vx), y: [0, 0, 0], s: m ? '−+−' : '+−+', c: m ? [-1, 13, -1] : [2, -2, 22] }); }
      const f = P.s ? alea.entier(7, 12) : -alea.entier(2, 7); // valeur connue : le minimum s'il est positif, le maximum s'il est négatif
      if (numero < 8) {
        const monte = numero === 6 ? !P.v : !!P.v, b = numero === 6 ? [-6, -1] : [vx + 12, vy + 25];
        return Object.assign(q, { b: b, B: b, sens: [monte ? M : D], x: [b[monte === !P.s ? 1 : 0]], y: [f], depart: '−', s: P.s ? '+' : '−' });
      }
      if (numero === 8) { const h = alea.entier(0, 1), b = [vx - 12, alea.entier(25, 28), vy + 35]; return Object.assign(q, { b: b, B: b, zeros: [''], sens: h ? [D, M] : [M, D], x: [b[1]], y: [(h ? 8 : -8) + vx], depart: '−+', s: h ? '++' : '−−' }); }
      const w = (numero === 9) === !!P.w;
      return Object.assign(q, { b: [vx - 12, 3, 50], B: [vx - 12, -2, 5, 50], sens: w ? [M, D, M] : [D, M, D], x: [-6, 3, 7], y: w ? [7, 0, -5] : [-7, 0, 5], depart: '−−', s: w ? '+−' : '−+' });
    },
    aide: function (zone) {
      zone.append(MEP.tableauSignes({ x: ['−3', '−2', '4', '5'], lignes: [{ nom: 'g(x)', signes: ['−', '+', '−'], bornes: ['0', '0'] }] }),
        E().p('La première ligne donne les bornes de l’ensemble étudié et les valeurs où g(x) change de signe ou s’annule. Ici, g(−2) = 0 et g(4) = 0.'),
        E().p('g(x) est positif pour tout x de ]−2 ; 4[ : par exemple g(1) > 0. g(x) est négatif sur [−3 ; −2[ et sur ]4 ; 5] : par exemple g(4,5) < 0.'),
        E().p('Avec un tableau de variations, cherche le minimum ou le maximum : si le minimum est positif, toutes les images sont positives ; si le maximum est négatif, toutes les images sont négatives.'));
    }
  };

  const question = {
    essais: function (q) { return q.numero === 6 || q.numero === 7 ? 1 : 2; }, // un seul signe à choisir : un seul essai, comme dans l'original
    verifier: function (q, r) {
      const c = q.valeurs ? 'y' : 's', l = (q.valeurs ? q.x : q.s.split('')).map(function (v, i) { return r[c + i]; });
      if (!q.valeurs && l.every(function (t) { return !t; })) return 'intact'; // les signes proposés sont toujours là
      if (l.some(function (t) { return !t; })) return 'incomplet';
      if (!q.valeurs) return l.join('') === q.s ? 'juste' : l.length > 1 && l.join('') === q.depart ? 'intact' : 'faux';
      const v = l.map(MEP.nombreDonne);
      if (v.some(function (t) { return !t; })) return 'ecriture';
      if (v.every(function (t) { return t.compare(0) === 0; })) return 'intact';
      return v.every(function (t, i) { return t.compare(0) * (q.s[i] === '+' ? 1 : -1) > 0; }) ? 'juste' : 'faux';
    },
    fautes: function (q, r) {
      const f = [];
      q.s.split('').forEach(function (s, i) { const t = q.valeurs ? MEP.nombreDonne(r['y' + i]) : null; if (q.valeurs ? !t || t.compare(0) * (s === '+' ? 1 : -1) <= 0 : r['s' + i] !== s) f.push((q.valeurs ? 'y' : 's') + i); });
      return f;
    },
    solution: function (q) { return q.valeurs ? rendre('y', q.c.map(n)) : rendre('s', q.s.split('')); },
    autresJustes: function (q) { return q.valeurs ? [rendre('y', q.c.map(function (v) { return n(v < 0 ? v - 4 : v + 4); })), rendre('y', q.c.map(function (v) { return (v < 0 ? '−' : '') + '0,5'; }))].concat(voisines(q)) : []; },
    exemples: function (q) {
      if (q.valeurs) return [[rendre('y', q.c.map(function () { return '0'; })), 'intact'], [rendre('y', q.c.map(function (v) { return n(-v); })), 'faux'], [rendre('y', q.c.map(function (v, i) { return i ? n(v) : '0'; })), 'faux'], [Object.assign(rendre('y', q.c.map(n)), { y1: '' }), 'incomplet'], [Object.assign(rendre('y', q.c.map(n)), { y0: '−' }), 'ecriture']];
      const l = [], k = q.s.length;
      for (let i = 0; i < 1 << k; i++) { const t = q.s.split('').map(function (s, j) { return i >> j & 1 ? '+' : '−'; }); if (t.join('') !== q.s) l.push([rendre('s', t), k > 1 && t.join('') === q.depart ? 'intact' : 'faux']); }
      return l;
    },
    consigne: function (q) {
      return q.valeurs ? 'Voici le tableau de signes d’une fonction f. Modifie les images du tableau de valeurs proposé pour qu’il puisse être associé à f.'
        : 'Voici ' + (q.B ? 'les tableaux de valeurs et de variations' : 'le tableau de valeurs') + ' d’une fonction f. ' + (q.s.length > 1 ? 'Modifie le tableau de signes proposé pour qu’il puisse être celui de f.' : 'Le tableau de signes proposé doit pouvoir être celui de f : modifie-le si nécessaire.') + ' Chaque appui sur une case de signe change le signe.';
    },
    saisie: function (q) {
      if (!q.valeurs) return { type: 'fonctions-et-donnees:signes', colonnes: q.s.length, fonction: 'f(x)', x: q.b.map(n), bornes: q.zeros, initial: rendre('s', q.depart.split('')) };
      const c = {};
      q.x.forEach(function (v, i) { c['y' + i] = { initial: '0', max: 5, etiquette: 'Image de ' + n(v) }; });
      return { type: 'champs', touches: function () { return MEP.touchesReel(',−'); }, max: 5, champs: c };
    },
    figure: function (q, zone, champ) {
      const valeurs = MEP.tableauDonnees([['x'].concat(q.x.map(n)), ['f(x)'].concat(q.x.map(function (v, i) { return q.valeurs ? champ('y' + i) : n(q.y[i]); }))]);
      if (q.valeurs) return void zone.append(E().p('Tableau de signes de f :'), MEP.tableauSignes({ x: q.b.map(n), lignes: [{ nom: 'f(x)', signes: q.s.split('') }] }), E().p('Tableau de valeurs à modifier :'), valeurs);
      zone.append(E().p('Tableau de valeurs de f :'), valeurs);
      if (q.B) zone.append(E().p('Tableau de variations de f :'), MEP.tableauVariations({ x: q.B.map(n), nom: 'f', sens: q.sens }));
      zone.append(E().p('Tableau de signes à modifier :'), champ('signes'));
    },
    explication: function (q) {
      const I = function (i) { return '[' + n(q.b[i]) + ' ; ' + n(q.b[i + 1]) + ']'; }, y = function (i) { return 'f(' + n(q.x[i]) + ') = ' + n(q.y[i]); }, de = function (s) { return s === '+' ? 'positif' : 'négatif'; };
      if (q.valeurs) return q.s.split('').map(function (s, i) { return n(q.x[i]) + ' est dans l’intervalle ]' + n(q.b[i]) + ' ; ' + n(q.b[i + 1]) + '[ : f(' + n(q.x[i]) + ') doit être ' + de(s) + '.'; }).join(' ') + ' Un exemple de correction : ' + q.c.map(n).join(' ; ') + '.';
      if (q.numero < 4 || q.numero > 8) return q.s.split('').map(function (s, i) { const k = q.numero > 8 ? 2 * i : i; return y(k) + ' et ' + n(q.x[k]) + ' est dans ' + I(i) + ' : signe ' + s + '.'; }).join(' ') + (q.numero > 8 ? ' f s’annule en 3 : ' + y(1) + '.' : '');
      return 'D’après le tableau de variations, ' + n(q.y[0]) + ' est le ' + (q.s[0] === '+' ? 'minimum' : 'maximum') + ' de f, atteint en ' + n(q.x[0]) + '. Il est ' + de(q.s[0]) + ' : pour tout réel x de [' + n(q.b[0]) + ' ; ' + n(q.b[q.b.length - 1]) + '], f(x) est ' + de(q.s[0]) + '.' + (q.numero === 8 ? ' f ne s’annule pas : il n’y a pas de 0 dans le tableau de signes.' : '');
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
