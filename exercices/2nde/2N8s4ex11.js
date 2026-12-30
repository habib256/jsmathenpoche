/*
 * 2N8s4ex11.js — « Proposer une courbe »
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

  const exo = {
    id: '2N8s4ex11',
    titre: 'Proposer une courbe',
    essais: 2,
    toujoursExpliquer: true, // comme l'original
    modules: ['repere', 'fonctions-et-donnees', 'exercices/communs/2N8s4courbes'],
    remarques: { vide: 'Tu dois construire la courbe !' },
    messages: {
      nombre: 'Le nombre de points stratégiques est insuffisant !',
      fonction: 'Cette courbe n’est pas la représentation graphique d’une fonction : une abscisse a deux images !',
      domaine: 'Tout réel de [−6 ; 6] doit avoir une image dans la fenêtre du repère !',
      tableaux: 'Les tableaux de variations et de signes de la fonction ne sont pas respectés !',
      variations: 'Le tableau de variations de la fonction n’est pas respecté !',
      signes: 'Le tableau de signes de la fonction n’est pas respecté !'
    },
    tirer: function (numero, alea) {
      const q = { numero: numero, f: alea.un(['f', 'g', 'h']) }, d = function (a, b) { return alea.entier(a, b) / 2; }, M = 'monte', D = 'descend', C = 'constante';
      const inverse = function (l) { return l.map(function (s) { return { monte: D, descend: M, '+': '−', '−': '+' }[s] || s; }); };
      let t = [], v, s, e = [], z = []; // points stratégiques ; sens, signes ; rangs des extremums et des zéros
      if (numero === 1) { v = [alea.un([C, C, M, D])]; s = [alea.un(['+', '−'])]; } // un sens constant une fois sur deux, comme l'original
      else if (numero === 2) { t = [alea.signe() * d(0, 7)]; v = [M]; s = ['−', '+']; z = [0]; if (alea.entier(0, 1)) { v = inverse(v); s = inverse(s); } }
      else if (numero === 3) { t = [alea.signe() * d(0, 7)]; v = alea.un([[M, D], [D, M]]); s = [alea.un(['+', '−'])]; e = [0]; }
      else if (numero < 6) {
        t = [-d(2, 7), d(2, 7)];
        const c = alea.un([alea.un([[[D, M], ['+', '−'], 1], [[D, M], ['−', '+'], 0], [[M, D], ['−', '+'], 1], [[M, D], ['+', '−'], 0]]), alea.un([[[C, M], ['−', '+'], 0], [[M, C], ['−', '+'], 1]])]);
        v = c[0]; s = c[1]; e = [c[2]]; z = [1 - c[2]];
      } else if (numero < 8) {
        t = [-(alea.entier(0, 2) + 2.5), alea.signe() * d(0, 3), d(6, 9)];
        if (numero === 6) { v = [D, M]; s = ['+', '−', '+']; e = [1]; z = [0, 2]; if (alea.entier(0, 1)) { v = inverse(v); s = inverse(s); } }
        else {
          const c = alea.un([alea.un([[[D, M, D], ['−', '+'], [0, 2], 1], [[D, M, D], ['+', '−'], [1, 2], 0], [[M, D, M], ['−', '+'], [0, 1], 2], [[M, D, M], ['+', '−'], [0, 2], 1]]), [[M, C, D], ['+', '−'], [0, 1], 2]]);
          v = c[0]; s = c[1]; e = c[2]; z = [c[3]];
        }
      } else if (numero === 8) {
        t = [-d(6, 9), -d(1, 4), d(1, 4), d(6, 9)];
        const c = alea.un([alea.un([[[D, M, D], ['+', '−', '+'], [1, 3], [0, 2]], [[D, M, D], ['−', '+', '−'], [0, 2], [1, 3]], [[M, D, M], ['+', '−', '+'], [0, 2], [1, 3]], [[M, D, M], ['−', '+', '−'], [1, 3], [0, 2]]]), [[M, C, D], ['−', '+', '−'], [1, 2], [0, 3]]]);
        v = c[0]; s = c[1]; e = c[2]; z = c[3];
      } else {
        t = [-d(7, 10), -d(3, 5), alea.signe() / 2, d(3, 5), d(7, 10)]; z = [0, 2, 4];
        if (numero === 10) { v = [M, D, M, D]; s = ['−', '+', '+', '−']; e = [1, 2, 3]; }
        else { v = [M, D, M]; s = ['−', '+', '−', '+']; e = [1, 3]; if (alea.entier(0, 1)) { v = inverse(v); s = inverse(s); } }
      }
      t = t.map(function (x) { return x || 0; }); // jamais −0
      const x = function (l) { return [-6].concat(l.map(function (i) { return t[i]; }), 6); };
      return Object.assign(q, { t: x(t.map(function (_, i) { return i; })), V: { x: x(e), sens: v }, S: { x: x(z), signes: s } });
    },
    verifier: function (q, r) { return MEP.analyserCourbe(r && r.courbe, { nombre: [q.t.length, 7], de: -6, a: 6, variations: q.V, signes: q.S }); },
    fautes: function () { return ['courbe']; },
    solution: function (q) {
      const rang = function (T, x) { let i = 0; while (x >= T.x[i + 1] && i < T.x.length - 2) i++; return i; };
      const essai = function (y) { // premières ordonnées qui respectent les deux tableaux
        const i = y.length, x = q.t[i];
        if (i === q.t.length) return y;
        const zero = q.S.x.slice(1, -1).indexOf(x) >= 0, s = q.S.signes[rang(q.S, x)] === '+' ? 1 : -1, sens = i && q.V.sens[rang(q.V, q.t[i - 1])];
        const l = zero ? [0] : [3, 4, 2, 5, 1].map(function (v) { return s * v; });
        for (const v of l) if (!i || (sens === 'constante' ? v === y[i - 1] : sens === 'monte' ? v > y[i - 1] : v < y[i - 1])) { const suite = essai(y.concat(v)); if (suite) return suite; }
        return null;
      };
      return { courbe: essai([]).map(function (y, i) { return q.t[i] + ';' + y; }).join(' ') };
    },
    consigne: function (q) { return q.f + ' est une fonction définie sur l’intervalle [−6 ; 6]. On donne son tableau de variations et son tableau de signes. Propose une représentation graphique de cette fonction : choisis le nombre de points stratégiques, puis place-les.'; },
    saisie: function () { return { type: 'repere:courbe', points: 2, nombre: [2, 7], finesse: .5, repere: { x: { min: -6, max: 6, pas: 1, unite: 55 }, y: { min: -6, max: 6, pas: 1, unite: 30 } } }; },
    figure: function (q, zone, champ) {
      const x = function (l) { return l.map(function (v) { return String(v).replace('.', ',').replace('-', '−'); }); };
      zone.append(MEP.html('div', { style: 'display:flex;flex-wrap:wrap;gap:8px 24px;justify-content:center;align-items:flex-start' }, [
        MEP.tableauVariations({ x: x(q.V.x), nom: q.f + '(x)', images: q.V.x.map(function () { return ''; }), sens: q.V.sens }),
        MEP.tableauSignes({ x: x(q.S.x), lignes: [{ nom: q.f + '(x)', signes: q.S.signes }] })]), champ('repere'));
    },
    explication: function (q) {
      const n = function (v) { return String(v).replace('.', ',').replace('-', '−'); }, z = q.S.x.slice(1, -1);
      return 'Voici une courbe possible. ' + q.V.sens.map(function (s, i) { return 'Elle ' + ({ monte: 'monte', descend: 'descend', constante: 'est horizontale' })[s] + ' sur [' + n(q.V.x[i]) + ' ; ' + n(q.V.x[i + 1]) + '].'; }).join(' ') +
        (z.length ? ' Elle rencontre l’axe des abscisses seulement en ' + z.map(n).join(z.length > 2 ? ', ' : ' et en ') + '.' : ' Elle reste ' + (q.S.signes[0] === '+' ? 'au-dessus' : 'en dessous') + ' de l’axe des abscisses.');
    },
    aide: function (zone) {
      zone.append(MEP.html('div', { style: 'display:flex;flex-wrap:wrap;gap:8px 24px' }, [
        MEP.tableauVariations({ x: ['−4', '1', '4'], nom: 'k(x)', images: ['', '', ''], sens: ['descend', 'monte'] }), MEP.tableauSignes({ x: ['−4', '−1', '4'], lignes: [{ nom: 'k(x)', signes: ['+', '−'] }] })]));
      MEP.dessinerRepere(zone, { x: { min: -4, max: 4, pas: 1 }, y: { min: -3, max: 3, pas: 1 }, objets: [['courbe', [[-4, 2], [-1, 0], [1, -2], [4, -1]], 'C_k'], ['point', -4, 2], ['point', -1, 0], ['point', 1, -2], ['point', 4, -1]] });
      zone.append(E().p('Les points stratégiques sont les points dont l’abscisse figure dans l’un des deux tableaux : ici −4, −1, 1 et 4. La courbe coupe l’axe des abscisses quand il y a un 0 dans le tableau de signes ; elle change de sens quand la flèche change.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
