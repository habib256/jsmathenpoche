/*
 * 3G1s3ex6.js — « Réciproque puis théorème »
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
    id: '3G1s3ex6',
    titre: 'Réciproque puis théorème',
    questions: 5,
    essais: 2,
    large: true,
    modules: ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves', 'exercices/communs/3G1s3calculs'],
    outils: ['calculatrice'],
    get remarques() { return MEP.thales3G1s3.remarques; },
    get messages() {
      return Object.assign({}, MEP.thales3G1s3.messages, { longueur: 'Faux ! Vérifie le calcul de la longueur.', paralleles: 'Faux ! Vérifie les noms des droites parallèles.', troisieme: 'Faux ! Vérifie le troisième rapport : il doit être dans le même sens que les deux autres.' });
    },
    // Questions 1 et 2, puis 3 et 4 : même figure. Question 5 : tout à la fois.
    preparer: function (alea) {
      return ['triangle', 'papillon', 'papillon'].map(function (c) {
        const q = MEP.thales3G1s3.tirer(alea, { conf: c, egal: true, fraction: true });
        q.cherche = alea.un(['IJ', 'BC']);
        q.donnees = ['AJ', 'AC', 'AI', 'AB', q.cherche === 'IJ' ? 'BC' : 'IJ'];
        return q;
      });
    },
    tirer: function (numero, alea, partie) { return Object.assign({ etape: numero === 5 ? 'tout' : numero % 2 ? 'reciproque' : 'longueur' }, partie.serie[Math.floor((numero - 1) / 2)]); },
    solution: function (q) {
      const K = MEP.thales3G1s3, n = function (r) { return K.nom(q, r); }, x = K.saisi(q.L[q.cherche], 2);
      if (q.etape === 'reciproque') return K.solution(q, true);
      if (q.etape === 'longueur') return x;
      const s = {};
      n(K.ordre(q, 'B')).split('').forEach(function (l, i) { s['a' + (i + 1)] = l; });
      n(K.ordre(q, 'C')).split('').forEach(function (l, i) { s['b' + (i + 1)] = l; });
      return Object.assign(s, { n1: n('AI'), d1: n('AB'), n2: n('AJ'), d2: n('AC'), e1: n('IJ'), e2: n('BC'), n3: n('IJ'), d3: n('BC'), x: x });
    },
    codes: function (q, r) { // question 5 : code de chaque place
      const K = MEP.thales3G1s3, c = {}, l = function (x) { return [1, 2, 3].map(function (i) { return r[x + i]; }); }, u = K.suites(q, l('a'), l('b'));
      const est = function (nom, role) { return K.meme(r[nom], K.nom(q, role)); }, f = function (i, a, b) { return est('n' + i, a) && est('d' + i, b); };
      [1, 2, 3].forEach(function (i) { c['a' + i] = u[0]; c['b' + i] = u[1]; });
      const direct = f(1, 'AI', 'AB') && f(2, 'AJ', 'AC') || f(1, 'AJ', 'AC') && f(2, 'AI', 'AB'), inverse = f(1, 'AB', 'AI') && f(2, 'AC', 'AJ') || f(1, 'AC', 'AJ') && f(2, 'AB', 'AI');
      const bon = function (v) { return v ? 'juste' : 'faux'; };
      const seul = [1, 2].map(function (i) { return f(i, 'AI', 'AB') || f(i, 'AJ', 'AC') || f(i, 'AB', 'AI') || f(i, 'AC', 'AJ'); }), deux = !direct && !inverse && seul[0] && seul[1];
      c.n1 = c.d1 = bon(seul[0]); c.n2 = c.d2 = bon(seul[1] && !deux);
      c.e1 = bon((est('e1', 'IJ') || est('e1', 'BC')) && !K.meme(r.e1, r.e2)); c.e2 = bon((est('e2', 'IJ') || est('e2', 'BC')) && !K.meme(r.e1, r.e2));
      c.n3 = c.d3 = bon(inverse ? f(3, 'BC', 'IJ') : direct ? f(3, 'IJ', 'BC') : f(3, 'IJ', 'BC') || f(3, 'BC', 'IJ'));
      const v = K.lire(r.x);
      c.x = !v ? 'ecriture' : bon(v.egale(MEP.decimal(q.L[q.cherche], 2)));
      return c;
    },
    verifier: function (q, r) {
      const K = MEP.thales3G1s3;
      if (q.etape === 'reciproque') return K.verifier(q, r, true);
      if (q.etape === 'longueur') { if (!r) return 'vide'; const v = K.lire(r); return !v ? 'ecriture' : v.egale(MEP.decimal(q.L[q.cherche], 2)) ? 'juste' : 'longueur'; }
      const l = Object.keys(exo.solution(q)), vides = l.filter(function (n) { return !r[n]; });
      if (vides.length) return vides.length === l.length ? 'vide' : 'incomplet';
      const c = exo.codes(q, r), a = function (v) { return l.some(function (n) { return c[n] === v; }); };
      if (a('ecriture')) return 'ecriture';
      const g = [['points', /^[ab]/], ['noms', /^[nd][12]$/], ['paralleles', /^e/], ['troisieme', /^[nd]3$/], ['longueur', /^x$/]].filter(function (x) { return l.some(function (n) { return x[1].test(n) && c[n] === 'faux'; }); });
      return g.length > 1 ? 'plusieurs' : g.length ? g[0][0] : a('ordre') ? 'ordre' : 'juste';
    },
    fautes: function (q, r) {
      if (q.etape === 'reciproque') return MEP.thales3G1s3.fautes(q, r, true);
      if (q.etape === 'longueur') return ['reponse'];
      const c = exo.codes(q, r);
      return Object.keys(c).filter(function (n) { return c[n] === 'faux'; });
    },
    exemples: function (q) {
      const K = MEP.thales3G1s3, s = exo.solution(q), autre = K.saisi(q.L[q.cherche] + 100, 2);
      if (q.etape === 'reciproque') return K.exemples(q, true);
      if (q.etape === 'longueur') return [[autre, 'longueur'], [',', 'ecriture'], [K.saisi(q.L[q.cherche === 'IJ' ? 'BC' : 'IJ'], 2), 'longueur']];
      const avec = function (o) { return Object.assign({}, s, o); };
      return [[avec({ n1: s.d1, d1: s.n1, n2: s.d2, d2: s.n2, n3: s.d3, d3: s.n3 }), 'juste'], [avec({ n1: s.n2, d1: s.d2, n2: s.n1, d2: s.d1, e1: s.e2, e2: s.e1 }), 'juste'], [avec({ n3: s.d3, d3: s.n3 }), 'troisieme'],
        [avec({ n1: s.d1, d1: s.n1 }), 'noms'], [avec({ d1: s.d2, n2: s.d1 }), 'noms'], [avec({ e1: s.n1 }), 'paralleles'], [avec({ x: autre }), 'longueur'], [avec({ x: autre, e1: s.n1 }), 'plusieurs'], [avec({ x: ',' }), 'ecriture'], [avec({ x: '' }), 'incomplet'],
        [avec({ a1: s.a2, a2: s.a1 }), 'ordre'], [avec({ b1: s.a1, b2: s.a2, b3: s.a3 }), 'points'], [avec({ n2: s.n1, d2: s.d1 }), 'noms']];
    },
    explication: function (q) {
      const K = MEP.thales3G1s3;
      if (q.etape === 'reciproque') return K.explication(q);
      const n = function (r) { return K.nom(q, r); }, v = function (r) { return K.nombre(q.L[r]); }, ij = q.cherche === 'IJ', a = ij ? 'BC' : 'IJ', h = ij ? 'AI' : 'AB', b = ij ? 'AB' : 'AI';
      const l = [K.p([K.serre([K.frac(q, 'IJ', 'BC'), ' = ', K.frac(q, 'AI', 'AB')]), ', donc ' + n(q.cherche) + ' = ' + n(a) + ' × ' + n(h) + ' ÷ ' + n(b) + ' = ' + v(a) + ' × ' + v(h) + ' ÷ ' + v(b) + ' = ' + K.mesure(q, q.cherche) + '.'])];
      if (q.etape === 'tout') l.push('Les rapports, les points et les droites peuvent être écrits dans un autre ordre.');
      return l;
    },
    consigne: function (q, champ) {
      const K = MEP.thales3G1s3, n = function (r) { return K.nom(q, r); }, donnees = K.p(K.donnees(q, q.donnees)), reste = function (x) { return [K.serre([n(q.cherche) + ' = ', champ(x), ' ' + q.unite]), '.']; }, page = function (l) { return K.page(function (z) { K.figure(q, z); }, l); };
      if (q.etape === 'reciproque') return page(K.consigne(q, champ, true));
      if (q.etape === 'longueur') return page([donnees, K.p('Les points ' + K.points(q, 'B') + ' et ' + K.points(q, 'C') + ' sont alignés et les droites (' + n('BC') + ') et (' + n('IJ') + ') sont parallèles. On en déduit alors, en utilisant la propriété de Thalès :'), K.p(reste('reponse'))]);
      const suite = function (x) { return K.serre([champ(x + '1'), ', ', champ(x + '2'), ', ', champ(x + '3')]); }, f = function (i) { return MEP.fraction(champ('n' + i), champ('d' + i)); };
      return page([donnees, K.p(['D’une part, les points ', suite('a'), ' et d’autre part les points ', suite('b'), ' sont alignés dans cet ordre.']),
        K.p(['Les rapports ', f(1), ' et ', f(2), ' sont égaux, donc, d’après la réciproque de la propriété de Thalès, les droites ', K.serre(['(', champ('e1'), ')']), ' et ', K.serre(['(', champ('e2'), ')']), ' sont parallèles.']),
        K.p(['On est alors dans les conditions d’application de la propriété de Thalès et le troisième rapport ', f(3), ' est égal aux deux autres. On en déduit : '].concat(reste('x'))),
        K.p('Effectue les calculs intermédiaires au brouillon : seul le résultat final est évalué.')]);
    },
    saisie: function (q) {
      const K = MEP.thales3G1s3, dec = MEP.t4.DECIMAL, lettres = Object.keys(q.n).map(function (r) { return q.n[r]; }).sort(), champs = {};
      if (q.etape === 'reciproque') return K.saisie(q, true);
      if (q.etape === 'longueur') return { type: 'champs', touches: dec, max: 6 };
      Object.keys(exo.solution(q)).forEach(function (n) {
        champs[n] = n === 'x' ? { max: 6, etiquette: 'Longueur en ' + q.unite } : { touches: lettres, majuscules: true, max: /^[ab]/.test(n) ? 1 : 2, classe: /^[ab]/.test(n) ? 'chiffre' : '', etiquette: /^[ab]/.test(n) ? 'Nom d’un point' : n[0] === 'e' ? 'Nom d’une droite' : 'Nom d’une longueur' };
      });
      return { type: 'champs', touches: dec, champs: champs, avance: true };
    },
    aide: function (zone) {
      const K = MEP.thales3G1s3;
      K.aide(zone, true);
      zone.append(K.p(['Quand on sait que (UV) et (ST) sont parallèles, la propriété de Thalès donne un troisième rapport égal aux deux autres : ', MEP.fraction('RU', 'RS'), ' = ', MEP.fraction('RV', 'RT'), ' = ', MEP.fraction('UV', 'ST'), '. Exemple : si RU = 2, RS = 6 et ST = 9, alors UV = 9 × 2 ÷ 6 = 3.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
