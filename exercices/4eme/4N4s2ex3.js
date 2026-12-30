/*
 * 4N4s2ex3.js — « Suppression de parenthèses (découverte) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const S = function (n, premier) { return (n < 0 ? '−' : premier ? '' : '+') + Math.abs(n); }; // −5, +5, 5 en premier
  const somme = function (l) { return l.map(function (n, i) { return S(n, !i); }).join(''); };
  const total = function (l) { return l.reduce(function (a, b) { return a + b; }, 0); };
  const PRODUITS = { 2: 1, 3: 1, 7: -1, 8: -1 }; // signe placé devant la parenthèse

  const exo = {
    id: '4N4s2ex3',
    titre: 'Suppression de parenthèses (découverte)',
    essais: 2,
    modules: ['expressions', 'choix', 'exercices/communs/4N4litteral'],
    remarques: { vide: 'Il faut répondre !', incomplet: 'Il faut compléter toutes les zones de saisie !', ecriture: 'Une réponse est mal écrite !', signes: 'Deux signes se suivent : relis ta réponse !' },
    messages: { faux: 'Faux !', calcule: 'Faux ! Il ne t’est pas demandé de calculer !' },
    // Toute la partie est tirée d'avance : les questions 4 et 9 rappellent les égalités des questions précédentes.
    preparer: function (alea) {
      const n = function () { return alea.entier(1, 9); }, serie = {};
      [1, 6].forEach(function (k) { // quatre sommes, quatre soustractions
        const s = k === 1 ? 1 : -1, l = [];
        while (l.length < 4) {
          const a = n() * (l.length < 2 ? 1 : -1), b = n() * (l.length % 2 ? -1 : 1);
          if (Math.abs(a) !== Math.abs(b)) l.push([a, b, a + s * b]);
        }
        serie[k] = { genre: 'ecrire', s: s, calculs: l };
      });
      [2, 3, 7, 8].forEach(function (k) {
        const v = alea.parmi(6, [1, 2, 3, 4, 5, 6, 7, 8, 9]), s = PRODUITS[k];
        // a − b ± (c − d − e + f), puis a + b ± (c + d − e) avec a et c négatifs
        const dehors = k % 5 === 2 ? [v[0], -v[1]] : [-v[0], v[1]], dedans = k % 5 === 2 ? [v[2], -v[3], -v[4], v[5]] : [-v[2], v[3], -v[4]];
        serie[k] = { genre: 'calculer', s: s, dehors: dehors, dedans: dedans, noms: alea.un(['AB', 'BC', 'CD', 'DE', 'EF', 'FG', 'GH', 'HJ', 'JK', 'KL', 'LM', 'MN', 'PQ', 'QR', 'RS', 'ST', 'TU', 'UV', 'VW', 'XY', 'YZ']).split('') };
      });
      [4, 9].forEach(function (k) { serie[k] = { genre: 'regle', s: k === 4 ? 1 : -1, rappels: [k - 2, k - 1].map(function (i) { return exo.egalite(serie[i]); }), rangs: [k - 2, k - 1] }; });
      [5, 10].forEach(function (k) {
        serie[k] = { genre: 'signes', s: k === 5 ? 1 : -1, calculs: [[-n(), [n(), -n(), -n()]], [n(), [-n(), n(), -n()]]] };
      });
      return serie;
    },
    tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, partie.serie[numero]); },

    ouverts: function (q) { return q.dedans.map(function (v) { return q.s * v; }); }, // termes, une fois les parenthèses supprimées
    egalite: function (q) { return somme(q.dehors) + (q.s > 0 ? '+' : '−') + '(' + somme(q.dedans) + ')=' + somme(q.dehors.concat(exo.ouverts(q))); },
    nombres: function (q) {
      const tous = q.dehors.concat(exo.ouverts(q)), res = total(tous), pos = total(tous.filter(function (v) { return v > 0; }));
      return { a1: total(q.dehors), a2: total(q.dedans), a3: res, b1: pos, b2: pos - res, b3: res };
    },

    /* ---------- Les quatre sortes de questions ---------- */
    sortes: {
      ecrire: {
        attendues: function (c, s) { return [somme([c[0], s * c[1]]), somme([s * c[1], c[0]])]; },
        temps: function (q) {
          const G = this, noms = ['r1', 'r2', 'r3', 'r4'], signe = q.s > 0 ? '+' : '−';
          const juger = function (r) {
            const vides = noms.filter(function (n) { return !r[n]; });
            if (vides.length) return { code: vides.length === 4 ? 'vide' : 'incomplet', fautes: [] };
            const codes = noms.map(function (n, i) {
              const d = MEP.comparerExpressions(r[n], G.attendues(q.calculs[i], q.s), { forme: 'identique' }).code;
              return d === 'juste' || d === 'ecriture' || d === 'signes' ? d : /^[+−]?\d+$/.test(r[n]) && MEP.polynome(r[n]).egale(String(q.calculs[i][2]).replace('-', '−')) ? 'calcule' : 'faux';
            });
            const code = ['ecriture', 'signes', 'calcule', 'faux'].filter(function (c) { return codes.indexOf(c) >= 0; })[0] || 'juste';
            return { code: code, fautes: noms.filter(function (n, i) { return codes[i] !== 'juste'; }) };
          };
          const solution = function (f) { const r = {}; noms.forEach(function (n, i) { r[n] = f(q.calculs[i]); }); return r; };
          const gauche = function (c) { return S(c[0], true) + signe + '(' + S(c[1]) + ')'; };
          return {
            essais: 2,
            consigne: function (q, champ) {
              return [MEP.html('p', {}, 'Écris les ' + (q.s > 0 ? 'sommes' : 'soustractions') + ' suivantes sous la forme de sommes algébriques simplifiées :')]
                .concat(q.calculs.map(function (c, i) { return MEP.html('p', {}, MEP.formule(gauche(c) + ' = {' + noms[i] + '}', champ)); }));
            },
            saisie: function () {
              const champs = {};
              noms.forEach(function (n, i) { champs[n] = { etiquette: 'Écriture simplifiée n° ' + (i + 1) }; });
              return { type: 'expressions', lettres: [], sans: ['×', '(', ')', '²'], max: 6, champs: champs };
            },
            verifier: function (q, r) { return juger(r).code; },
            fautes: function (q, r) { return juger(r).fautes; },
            solution: function () { return solution(function (c) { return G.attendues(c, q.s)[0]; }); },
            autresJustes: function () { return [solution(function (c) { return G.attendues(c, q.s)[1]; })]; },
            explication: function () {
              return [q.s > 0 ? 'Ajouter un nombre négatif revient à soustraire son opposé.' : 'Soustraire un nombre revient à ajouter son opposé.']
                .concat(q.calculs.map(function (c) { return MEP.html('p', {}, MEP.formule(gauche(c) + ' = ' + G.attendues(c, q.s)[0])); }));
            },
            exemples: function () {
              const s = this.solution(), avec = function (n, v) { const r = Object.assign({}, s); r[n] = v; return r; }, c = q.calculs[1];
              return [[solution(function (c) { return S(c[2], true); }), 'calcule'], [avec('r2', S(c[0], true) + S(-q.s * c[1])), 'faux'], [avec('r1', ''), 'incomplet'], [avec('r1', '5+'), 'ecriture'], [avec('r1', '5+−3'), 'signes']];
            }
          };
        }
      },
      calculer: {
        temps: function (q) {
          const v = exo.nombres(q), signe = q.s > 0 ? '+' : '−', termes = q.dehors.concat(exo.ouverts(q)), noms = Object.keys(v);
          return {
            essais: 2,
            consigne: function (q, champ) {
              return [MEP.html('p', {}, 'Calcule ' + q.noms[0] + ' en respectant les priorités :'),
                MEP.lignesFormules([[q.noms[0], somme(q.dehors) + signe + '(' + somme(q.dedans) + ')'], ['', '{a1}' + signe + '({a2})'], ['', '{a3}']], champ),
                MEP.html('p', {}, 'Calcule ' + q.noms[1] + ' en regroupant les termes de même signe :'),
                MEP.lignesFormules([[q.noms[1], somme(termes)], ['', '{b1}−{b2}'], ['', '{b3}']], champ)];
            },
            saisie: function (q) {
              const champs = {}, dire = { a1: 'premier nombre', a2: 'nombre entre parenthèses', a3: 'résultat', b1: 'somme des termes positifs', b2: 'nombre à soustraire', b3: 'résultat' };
              noms.forEach(function (n) { champs[n] = { etiquette: q.noms[n[0] === 'a' ? 0 : 1] + ', ' + dire[n] }; });
              return { type: 'champs', touches: '1234567890−'.split(''), max: 4, champs: champs };
            },
            verifier: function (q, r) { return MEP.litteral.entiers(r, v).code; },
            fautes: function (q, r) { return MEP.litteral.entiers(r, v).fautes; },
            solution: function () { const s = {}; noms.forEach(function (n) { s[n] = S(v[n], true); }); return s; },
            explication: function () {
              return [MEP.lignesFormules([[q.noms[0], S(v.a1, true) + signe + (v.a2 < 0 ? '(' + S(v.a2) + ')' : v.a2)], ['', S(v.a3, true)], [q.noms[1], v.b1 + '−' + v.b2], ['', S(v.b3, true)]]),
                'Les deux résultats sont égaux. On remarque que :', MEP.html('p', {}, MEP.formule(exo.egalite(q)))];
            },
            exemples: function () { const s = this.solution(), avec = function (n, t) { const r = Object.assign({}, s); r[n] = t; return r; }; return [[avec('a2', S(v.a2 + 1, true)), 'faux'], [avec('b2', ''), 'incomplet'], [avec('b1', '3−'), 'ecriture']]; }
          };
        }
      },
      regle: {
        temps: function (q) {
          return {
            essais: 1,
            consigne: function (q) {
              return [MEP.html('p', {}, 'Choisis la bonne réponse. ' + (q.s > 0 ? 'Ajouter' : 'Soustraire') + ' une somme algébrique revient à ajouter…')]
                .concat(q.rappels.map(function (e, i) { return MEP.html('p', {}, ['Rappel de la question ' + q.rangs[i] + ' : ', MEP.formule(e)]); }));
            },
            saisie: { type: 'choix', choix: [['termes', '… chacun de ses termes (les termes initiaux conservent leurs signes).'], ['opposes', '… l’opposé de chacun de ses termes (les termes initiaux changent de signe).']] },
            verifier: function (q, r) { return !r ? 'vide' : r === this.solution() ? 'juste' : 'faux'; },
            solution: function () { return q.s > 0 ? 'termes' : 'opposes'; },
            explication: function () { return exo.regle(q.s) + ' Compare les signes des deux côtés de chaque égalité rappelée.'; },
            aide: function (zone) { zone.append(MEP.html('p', {}, 'Observe les égalités rappelées : compare le signe de chaque terme entre parenthèses, à gauche, et le signe du même terme à droite.')); }
          };
        }
      },
      signes: {
        temps: function (q) {
          const noms = ['s1', 's2', 's3', 's4', 's5', 's6'], bons = q.calculs.reduce(function (l, c) { return l.concat(c[1].map(function (v) { return q.s * v < 0 ? '−' : '+'; })); }, []);
          const gauche = function (c) { return S(c[0], true) + (q.s > 0 ? '+' : '−') + '(' + somme(c[1]) + ')=' + S(c[0], true); };
          return {
            essais: 2,
            consigne: function (q, champ) {
              return [MEP.html('p', {}, exo.regle(q.s)), MEP.html('p', {}, 'Complète par les bons signes :')].concat(q.calculs.map(function (c, k) {
                return MEP.html('p', { style: 'line-height:2.6' }, c[1].reduce(function (l, v, i) { return l.concat(' ', champ(noms[3 * k + i]), ' ' + Math.abs(v)); }, [MEP.formule(gauche(c))]));
              }));
            },
            saisie: function () {
              const champs = {};
              noms.forEach(function (n, i) { champs[n] = { etiquette: (i < 3 ? 'Premier' : 'Deuxième') + ' calcul, signe n° ' + (i % 3 + 1) }; });
              return { type: 'champs', touches: ['+', '−'], max: 1, avance: true, champs: champs };
            },
            verifier: function (q, r) {
              const vides = noms.filter(function (n) { return !r[n]; }).length;
              return vides ? vides === 6 ? 'vide' : 'incomplet' : this.fautes(q, r).length ? 'faux' : 'juste';
            },
            fautes: function (q, r) { return noms.filter(function (n, i) { return r[n] !== bons[i]; }); },
            solution: function () { const s = {}; noms.forEach(function (n, i) { s[n] = bons[i]; }); return s; },
            explication: function () {
              return ['Les bonnes égalités sont :'].concat(q.calculs.map(function (c) { return MEP.html('p', {}, MEP.formule(gauche(c) + c[1].map(function (v) { return S(q.s * v); }).join(''))); }));
            },
            exemples: function () { const r = this.solution(); r.s3 = r.s3 === '+' ? '−' : '+'; return [[r, 'faux'], [Object.assign({}, r, { s1: '' }), 'incomplet']]; }
          };
        }
      }
    },
    regle: function (s) {
      return s > 0 ? 'Ajouter une somme algébrique revient à ajouter chacun de ses termes (les termes initiaux conservent leurs signes).'
        : 'Soustraire une somme algébrique revient à ajouter l’opposé de chacun de ses termes (les termes initiaux changent de signe).';
    },
    temps: function (q) { return [exo.sortes[q.genre].temps(q)]; },
    aide: function (zone) {
      const p = function (t) { return MEP.html('p', {}, t); }, f = function (t) { return p(MEP.formule(t)); };
      zone.append(p('Ajouter un nombre négatif revient à soustraire son opposé. Soustraire un nombre revient à ajouter son opposé.'), f('12+(−15)=12−15'), f('−12−(−15)=−12+15'),
        p('Pour respecter les priorités, on calcule d’abord entre parenthèses.'), f('20−13+(11−14)=7+(−3)=4'),
        p('Pour regrouper les termes de même signe, on ajoute d’un côté les termes positifs, de l’autre les nombres à soustraire.'), f('20−13+11−14=(20+11)−(13+14)=31−27=4'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
