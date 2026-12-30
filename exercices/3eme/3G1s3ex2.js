/*
 * 3G1s3ex2.js — « Démonstration »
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
    id: '3G1s3ex2',
    titre: 'Démonstration',
    questions: 5,
    essais: 2,
    modules: ['deroulement', 'nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves', 'exercices/communs/3G1s3calculs'],
    remarques: { vide: 'Il faut compléter la réponse !', incomplet: 'Il faut compléter toutes les réponses !', accent: 'Il manque un accent !', singulier: 'Il manque un « s » à la fin du mot !' },
    messages: {
      sansprime: function (q) { return 'Faux ! Il s’agit de la configuration formée avec le point ' + q.n.J + '’, pas avec le point ' + q.n.J + '.'; }, rapports: 'Faux ! Vérifie les rapports.',
      longueurs: 'Faux ! Compare les deux égalités : un rapport de chacune a le même dénominateur.', memes: 'Faux ! Il faut écrire deux longueurs différentes par leur nom.', faux: function (q) { const n = exo.noms(q); return 'Faux ! Compare les droites (' + n.IJ + ') et (' + n.IP + ').'; }
    },
    // Une configuration en triangle, puis une en « papillon » ; mêmes lettres pour toute la démonstration.
    preparer: function (alea) {
      const K = MEP.thales3G1s3, l = alea.parmi(5, 'ABCDEFGH'.split('')), n = { A: l[0], B: l[1], C: l[2], I: l[3], J: l[4] };
      return ['triangle', 'papillon'].map(function (c) { const q = K.tirer(alea, { conf: c, egal: true, fraction: false }); return { conf: c, n: n, P: q.P }; });
    },
    tirer: function (numero, alea, partie) { return Object.assign({ etape: numero === 5 ? 'fin' : numero % 2 ? 'thales' : 'egalite' }, partie.serie[numero < 3 ? 0 : 1]); },
    noms: function (q) { const n = {}; ['AI', 'AB', 'AJ', 'AC', 'BC', 'IJ'].forEach(function (r) { n[r] = MEP.t4.nom(q, r); }); n.AP = n.AJ + '’'; n.IP = n.IJ + '’'; return n; },
    solution: function (q) {
      const n = exo.noms(q);
      return q.etape === 'thales' ? { n1: n.AI, d1: n.AB, n2: n.AP, d2: n.AC, n3: n.IP, d3: n.BC } : q.etape === 'egalite' ? { g: n.AJ, h: n.AP } : 'parallèles';
    },
    // Une longueur : ses deux points, triés ; E’ est un seul point.
    lire: function (x) { return (String(x).replace(/'/g, '’').match(/[A-Z]’?|./g) || []).sort().join(' '); },
    quotients: function (q, r) { // code de chaque quotient, dans le meilleur des deux sens
      const n = exo.noms(q), L = exo.lire, bons = [[n.AI, n.AB], [n.AP, n.AC], [n.IP, n.BC]].map(function (f) { return f.map(L); });
      const sens = [[0, 1], [1, 0]].map(function (s) {
        const pris = [];
        return [1, 2, 3].map(function (i) { const k = bons.findIndex(function (b, j) { return pris.indexOf(j) < 0 && L(r['n' + i]) === b[s[0]] && L(r['d' + i]) === b[s[1]]; }); if (k >= 0) pris.push(k); return k >= 0; });
      });
      const c = function (l) { return l.filter(Boolean).length; };
      return c(sens[1]) > c(sens[0]) ? sens[1] : sens[0];
    },
    verifier: function (q, r) {
      if (q.etape === 'fin') { if (!r) return 'vide'; const c = MEP.comparerMot(r, ['parallèles']); return c !== 'faux' ? c : MEP.comparerMot(r, ['parallèle']) === 'faux' ? 'faux' : 'singulier'; }
      const l = Object.keys(exo.solution(q)), vides = l.filter(function (x) { return !r[x]; }), n = exo.noms(q), L = exo.lire;
      if (vides.length) return vides.length === l.length ? 'vide' : 'incomplet';
      if (q.etape === 'egalite') {
        const a = [L(r.g), L(r.h)].sort().join('/');
        return a === [L(n.AJ), L(n.AP)].sort().join('/') ? 'juste' : L(r.g) === L(r.h) ? 'memes' : 'longueurs';
      }
      if (exo.quotients(q, r).every(Boolean)) return 'juste';
      return l.every(function (x) { return !/’/.test(r[x]); }) ? 'sansprime' : 'rapports';
    },
    fautes: function (q, r) {
      if (q.etape === 'fin') return ['reponse'];
      if (q.etape === 'egalite') { const n = exo.noms(q), L = exo.lire, b = [L(n.AJ), L(n.AP)], f = ['g', 'h'].filter(function (x) { return b.indexOf(L(r[x])) < 0; }); return f.length ? f : ['g', 'h']; }
      return [].concat.apply([], exo.quotients(q, r).map(function (ok, i) { return ok ? [] : ['n' + (i + 1), 'd' + (i + 1)]; }));
    },
    exemples: function (q) {
      const s = exo.solution(q), avec = function (o) { return Object.assign({}, s, o); }, n = exo.noms(q);
      if (q.etape === 'fin') return [['parallèle', 'singulier'], ['paralleles', 'accent'], ['perpendiculaires', 'faux'], ['confondues', 'faux']];
      if (q.etape === 'egalite') return [[{ g: n.AP, h: n.AJ }, 'juste'], [{ g: n.AJ, h: n.AJ }, 'memes'], [{ g: n.AI, h: n.AJ }, 'longueurs'], [{ g: '’' + n.AJ, h: n.AJ }, 'longueurs'], [avec({ g: '' }), 'incomplet']];
      return [[{ n1: s.d3, d1: q.n.J + '’' + q.n.I, n2: s.d1, d2: s.n1, n3: s.d2, d3: s.n2 }, 'juste'], [avec({ n2: n.AJ, n3: n.IJ }), 'sansprime'], [avec({ n1: s.d1, d1: s.n1 }), 'rapports'], [avec({ d3: n.AC }), 'rapports'], [avec({ d3: '' }), 'incomplet']];
    },
    explication: function (q) {
      const K = MEP.thales3G1s3, n = exo.noms(q), F = MEP.fraction, J = q.n.J;
      if (q.etape === 'thales') return [K.p('(' + n.IP + ') et (' + n.BC + ') sont parallèles par construction de ' + J + '’ : la propriété de Thalès s’applique. Les quotients peuvent être écrits dans un autre ordre.')];
      if (q.etape === 'egalite') return [K.p([K.serre([F(n.AJ, n.AC), ' = ', F(n.AI, n.AB), ' = ', F(n.AP, n.AC)]), ' : les deux quotients égaux ont le même dénominateur ' + n.AC + ', donc ' + n.AJ + ' = ' + n.AP + '.'])];
      return [K.p('(' + n.IP + ') est parallèle à (' + n.BC + ') par construction. Comme ' + J + ' = ' + J + '’, la droite (' + n.IJ + ') est la droite (' + n.IP + ').')];
    },
    consigne: function (q, champ) {
      const K = MEP.thales3G1s3, n = exo.noms(q), F = MEP.fraction, J = q.n.J, eg = function (a, b, c, d) { return K.serre([F(a, b), ' = ', F(c, d)]); };
      const debut = K.p(['Les points ' + (q.etape === 'fin' ? [q.n.A, q.n.I, q.n.B].join(', ') + ' et ' + [q.n.A, J, q.n.C].join(', ') : K.points(q, 'B') + ' et ' + K.points(q, 'C')) + ' sont alignés dans le même ordre. On suppose que ', eg(n.AI, n.AB, n.AJ, n.AC), '.']);
      const note = 'On note ' + J + '’ le point d’intersection de (' + n.AC + ') avec la parallèle à (' + n.BC + ') passant par ' + q.n.I + '.';
      if (q.etape === 'thales') return [debut, K.p(note), K.p('Applique la propriété de Thalès dans la configuration formée avec ' + J + '’ :'), K.p([F(champ('n1'), champ('d1')), ' = ', F(champ('n2'), champ('d2')), ' = ', F(champ('n3'), champ('d3'))])];
      if (q.etape === 'egalite') return [debut, K.p(note), K.p(['À l’aide de la propriété de Thalès, on obtient : ', eg(n.AI, n.AB, n.AP, n.AC), '.']), K.p(['En utilisant l’égalité de rapports de départ, on obtient : ', K.serre([champ('g'), ' = ', champ('h')]), '.'])];
      return [debut, K.p(note), K.p('Dans les deux cas de figure, on obtient ' + n.AJ + ' = ' + n.AP + ' et, compte tenu de l’ordre des points, ' + J + ' = ' + J + '’.'), K.p(['On conclut alors que les droites (' + n.IJ + ') et (' + n.BC + ') sont ', champ('reponse'), '.'])];
    },
    saisie: function (q) {
      if (q.etape === 'fin') return { type: 'champs', touches: MEP.TOUCHES.lettres, max: 17, classe: 'mot-libre' };
      const c = {};
      Object.keys(exo.solution(q)).forEach(function (n) { c[n] = { max: 3, etiquette: 'Nom d’une longueur' }; });
      return { type: 'champs', touches: Object.keys(q.n).map(function (r) { return q.n[r]; }).sort().concat('’'), majuscules: true, champs: c };
    },
    figure: function (q, zone) {
      if (q.etape === 'fin') { zone.hidden = true; return; }
      const T = MEP.t4, pap = q.conf === 'papillon', J = T.sur(q.P.A, q.P.J, 0.84), n = function (r) { return T.nom(q, r); }, P = T.renommer(q, Object.assign({}, q.P, { J: J })), V = q.P.J, G = MEP.g3;
      // E est placé exprès un peu à côté de E’ : la démonstration prouve qu'ils sont confondus.
      const loin = function (a, b, d) { const k = d / G.distance(a, b); return [b[0] + k * (b[0] - a[0]), b[1] + k * (b[1] - a[1])]; }, bouts = [loin(V, q.P.I, 40), loin(q.P.I, V, 16), loin(J, q.P.I, 30), loin(q.P.I, J, 14)];
      const axe = G.distance(q.P.A, V), u = [(V[0] - q.P.A[0]) / axe, (V[1] - q.P.A[1]) / axe], autre = [q.P.B[0] - q.P.A[0], q.P.B[1] - q.P.A[1]], s = (u[0] * autre[1] - u[1] * autre[0]) * (pap ? -1 : 1) > 0 ? -1 : 1, ec = [-u[1] * s, u[0] * s];
      const place = loin(q.P.I, V, 34); place[0] += u[0] * 5; place[1] += u[1] * 5;
      const svg = MEP.preuves4G2.figure(zone, { points: P, segments: (pap ? ['IB', 'JC', 'BC'] : ['AB', 'AC', 'BC']).map(n), noms: [[place[0], place[1], q.n.J + '’']].concat(bouts.map(function (b) { return [b[0], b[1], '']; })),
        lettres: (function () { const l = {}; l[q.n.J] = [Math.round(ec[0] * 20 - u[0] * 12), Math.round(ec[1] * 20 - u[1] * 12)]; return l; })(), titre: 'Droites (' + n('IB') + ') et (' + n('JC') + ') sécantes en ' + n('A') + ', points ' + n('J') + ' et ' + n('J') + '’ sur la droite (' + n('AC') + ')' });
      const ligne = function (a, b, tirets) { MEP.svg('path', Object.assign({ 'class': 'trait', d: 'M' + a.map(Math.round).join(' ') + 'L' + b.map(Math.round).join(' ') }, tirets ? { 'stroke-dasharray': '7 6' } : {}), svg); };
      if (pap) ligne(J, V);
      ligne(bouts[0], bouts[1]); ligne(bouts[2], bouts[3], true);
      zone.append(MEP.html('p', { 'class': 'note' }, 'La figure est volontairement fausse. Trait plein : (' + n('IJ') + '’). Pointillés : (' + n('IJ') + ').'));
    },
    aide: function (zone) {
      const K = MEP.thales3G1s3, F = MEP.fraction;
      K.dessinAide(zone);
      zone.append(K.p(['Propriété de Thalès : si (UV) et (ST) sont parallèles, alors ', F('RU', 'RS'), ' = ', F('RV', 'RT'), ' = ', F('UV', 'ST'), '. Ici, c’est le point construit sur la parallèle qui joue le rôle de V.']),
        K.p(['Deux quotients égaux qui ont le même dénominateur ont le même numérateur. Exemple : si ', F('RV', 'RT'), ' = ', F('RW', 'RT'), ', alors RV = RW.']),
        K.p('Pour conclure, relis comment la droite passant par le point construit a été tracée.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
