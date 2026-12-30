/*
 * 4G2s3ex4.js — « Ce que l’on peut chercher »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const LONGUEURS = ['AI', 'AB', 'AJ', 'AC', 'IJ', 'BC'];
  const NOMBRE = { aucune: 0, une: 1, deux: 2 };

  const exo = {
    id: '4G2s3ex4',
    titre: 'Ce que l’on peut chercher',
    questions: 5,
    modules: ['nombres', 'figures', 'champs', 'choix', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2'],
    remarques: {
      vide: 'Il faut cocher une case !',
      incomplet: 'Ta réponse n’est pas complète !',
      trop: 'Tu as écrit plus de noms que le nombre coché !',
      hors: function (q) { return 'Cherche seulement parmi les longueurs ' + exo.noms(q) + ' !'; },
      double: 'Tu as écrit deux fois la même longueur !'
    },
    messages: {
      faux: 'Faux !',
      connue: 'Faux ! Une longueur donnée dans l’énoncé n’est pas à calculer !',
      paralleles: 'Faux ! Les droites ne sont pas parallèles !',
      noms: 'Faux ! Le nombre est juste, mais pas les longueurs !'
    },
    preparer: function (alea) { return [1].concat(alea.melange([2, 3, 4]), 5); },
    tirer: function (numero, alea, partie) {
      const T = MEP.t4, type = partie.serie[numero - 1], l = T.cotes(alea, 50, 120, 10), r = alea.un([2, 3, 6, 7, 8]);
      const cas = alea.un(({
        1: [[['AI', 'AB', 'AC'], ['AJ']], [['AI', 'AB', 'BC'], ['IJ']]],
        2: [[['AI', 'IJ', 'BC'], ['AB']], [['AJ', 'IJ', 'BC'], ['AC']]],
        3: [[['AC', 'BC', 'AB', 'AI'], []], [['AC', 'BC', 'AB', 'AJ'], []]],
        4: [[['AC', 'BC', 'AI', 'IJ'], ['AB', 'AJ']], [['AB', 'BC', 'AJ', 'IJ'], ['AI', 'AC']]],
        5: [[['AB', 'AC', 'CJ', 'IJ'], ['AI', 'BC']], [['AC', 'BC', 'AI', 'CJ'], ['AB', 'IJ']]]
      })[type]);
      const q = { type: type, donnees: cas[0], cherche: cas[1], n: T.lettres(alea, ['I', 'J']), unite: alea.un(['cm', 'dm', 'mm', 'm']) };
      const r2 = type === 3 ? (r < 5 ? r + 3 : r - 3) : r, ab = l[0], ac = l[1], bc = l[2];
      q.L = { AB: ab, AC: ac, BC: bc, AI: ab * r / 10, AJ: ac * r2 / 10, IJ: bc * r / 10, CJ: ac - ac * r2 / 10 };
      q.P = T.triangle(alea, ab, ac, bc, [90, 60, 420, 280]);
      q.P.I = T.arrondi(T.sur(q.P.A, q.P.B, r / 10));
      q.P.J = T.arrondi(T.sur(q.P.A, q.P.C, r2 / 10));
      return q;
    },
    noms: function (q) { return MEP.t4.liste(LONGUEURS.map(function (n) { return MEP.t4.nom(q, n); })); },
    lire: function (q, nom) { return LONGUEURS.filter(function (n) { return MEP.g3.memesLettres(MEP.t4.nom(q, n), nom); })[0]; },
    verifier: function (q, r) {
      const ecrits = [r.d1, r.d2].filter(function (d) { return d; });
      if (!r.nb) return ecrits.length ? 'incomplet' : 'vide';
      const n = NOMBRE[r.nb];
      if (ecrits.length > n) return 'trop';
      if (ecrits.length < n || ecrits.some(function (e) { return e.length < 2; })) return 'incomplet';
      const lus = ecrits.map(function (e) { return exo.lire(q, e); });
      if (lus.some(function (e) { return !e; })) return 'hors';
      if (n === 2 && lus[0] === lus[1]) return 'double';
      const bons = lus.filter(function (e) { return q.cherche.indexOf(e) >= 0; }).length;
      if (n === q.cherche.length && bons === n) return 'juste';
      if (q.type === 3) return 'paralleles';
      return lus.some(function (e) { return q.donnees.indexOf(e) >= 0; }) ? 'connue' : n === q.cherche.length ? 'noms' : 'faux';
    },
    solution: function (q) { const c = q.cherche.map(function (n) { return MEP.t4.nom(q, n); }); return { nb: ['aucune', 'une', 'deux'][c.length], d1: c[0] || '', d2: c[1] || '' }; },
    explication: function (q) {
      const T = MEP.t4, h = MEP.html, n = function (r) { return T.nom(q, r); }, v = function (r) { return MEP.decimal(q.L[r], 1).texte(); }, f = function (a, b, g) { return MEP.fraction(g(a), g(b)); };
      const situation = 'Dans le triangle ' + n('ABC') + ', ' + n('I') + ' appartient à [' + n('AB') + '] et ' + n('J') + ' appartient à [' + n('AC') + ']';
      if (q.type === 3) return situation + ', mais les droites (' + n('IJ') + ') et (' + n('BC') + ') ne sont pas parallèles. On ne peut donc pas appliquer la propriété de Thalès : aucune longueur ne peut être calculée ainsi.';
      const connu = function (r) { return q.donnees.indexOf(r) >= 0 || q.type === 5 && r === 'AJ' ? v(r) : n(r); };
      const morceaux = [h('p', {}, situation + ', et les droites (' + n('IJ') + ') et (' + n('BC') + ') sont parallèles. D’après la propriété de Thalès :'),
        h('p', {}, [f('AI', 'AB', n), ' = ', f('AJ', 'AC', n), ' = ', f('IJ', 'BC', n)])];
      if (q.type === 5) morceaux.push(h('p', {}, 'De plus, ' + n('AJ') + ' = ' + n('AC') + ' − ' + n('CJ') + ' = ' + v('AC') + ' − ' + v('CJ') + ' = ' + v('AJ') + ' ' + q.unite + '.'));
      morceaux.push(h('p', {}, ['En remplaçant : ', f('AI', 'AB', connu), ' = ', f('AJ', 'AC', connu), ' = ', f('IJ', 'BC', connu)]),
        h('p', {}, 'On peut donc calculer ' + T.liste(q.cherche.map(function (r) { return T.egal(n(r), T.mesure(q.L[r], 1, q.unite)); })) + '.'));
      return h('div', {}, morceaux);
    },
    consigne: function (q, champ) {
      const T = MEP.t4, n = function (r) { return T.nom(q, r); };
      return [T.p(n('I') + ' est un point de [' + n('AB') + '] et ' + n('J') + ' est un point de [' + n('AC') + ']. Les droites (' + n('IJ') + ') et (' + n('BC') + ') ' + (q.type === 3 ? 'ne sont pas parallèles.' : 'sont parallèles.')),
        T.p('On donne : ' + T.liste(q.donnees.map(function (d) { return T.egal(n(d), T.mesure(q.L[d], 1, q.unite)); })) + '.'),
        T.p('Parmi les autres longueurs de la liste ' + exo.noms(q) + ', combien peut-on en calculer en appliquant la propriété de Thalès ? (Une longueur trouvée par une simple soustraction ne compte pas.)'),
        MEP.html('p', {}, ['S’il y en a, écris leur nom : ', champ('d1'), ' ', champ('d2')])];
    },
    saisie: [
      { type: 'champs', max: 2, majuscules: true, touches: function (q) { return ['A', 'B', 'C', 'I', 'J'].map(function (r) { return q.n[r]; }).sort(); },
        champs: { d1: { etiquette: 'Première longueur', facultatif: true }, d2: { etiquette: 'Deuxième longueur', facultatif: true } } },
      { type: 'choix', colonnes: 3, groupes: { nb: { etiquette: 'Nombre de longueurs', choix: [['aucune', 'Aucune'], ['une', 'Une seule'], ['deux', 'Deux']] } } }
    ],
    exemples: function (q) {
      const s = exo.solution(q), n = function (r) { return MEP.t4.nom(q, r); }, inv = function (t) { return t.split('').reverse().join(''); }, l = [];
      const inutile = LONGUEURS.filter(function (x) { return q.cherche.indexOf(x) < 0 && q.donnees.indexOf(x) < 0; }).map(n), donnee = n(q.donnees.filter(function (x) { return x !== 'CJ'; })[0]), t3 = q.type === 3;
      l.push([{ nb: 'une', d1: donnee, d2: '' }, t3 ? 'paralleles' : 'connue'], [{ nb: s.nb, d1: inv(s.d2), d2: inv(s.d1) }, 'juste'], [{ nb: 'une', d1: n('BI'), d2: '' }, 'hors'], [{ nb: 'deux', d1: donnee, d2: inv(donnee) }, 'double'], [{ nb: 'aucune', d1: donnee, d2: '' }, 'trop'], [{ nb: 'deux', d1: donnee, d2: '' }, 'incomplet'], [{ nb: '', d1: donnee, d2: '' }, 'incomplet']);
      if (s.nb !== 'aucune') l.push([{ nb: 'aucune', d1: '', d2: '' }, 'faux']);
      if (s.nb === 'une') l.push([{ nb: 'une', d1: inutile[0], d2: '' }, 'noms']);
      if (s.nb === 'deux') l.push([{ nb: 'une', d1: s.d1, d2: '' }, 'faux']);
      return l;
    },
    figure: function (q, zone) {
      const T = MEP.t4, G = MEP.g3, P = q.P, svg = G.feuille(zone, [0, 0, 600, 400], 'Figure de l’énoncé'), d = G.distance(P.I, P.J), e = 34;
      const u = T.sur(P.I, P.J, -e / d), v = T.sur(P.I, P.J, 1 + e / d), c = T.cote(P.I, P.J, 20), haut = (P.A[1] < P.B[1]) === (c[1] < 0) ? 1 : -1;
      MEP.svg('path', { 'class': 'trait', d: 'M' + T.arrondi(u).join(' ') + 'L' + T.arrondi(v).join(' ') }, svg);
      const bout = function (p, s) { const x = T.bout(P.I, P.J, 14 * s); return [x[0] + haut * c[0], x[1] + haut * c[1]]; }, gauche = P.I[0] < P.J[0] ? 1 : -1;
      G.dessiner(svg, { points: T.renommer(q, P), polygones: [T.nom(q, 'ABC')], lettres: T.renommer(q, { I: bout(P.I, -1), J: bout(P.J, 1) }) });
      G.avertissement(zone, 'La figure n’est pas à l’échelle.');
    },
    aide: function (zone) {
      const T = MEP.t4, h = MEP.html, P = { R: [200, 24], S: [60, 170], T: [340, 170], U: [130, 97], V: [270, 97] }, svg = MEP.g3.feuille(zone, [0, 0, 400, 200], 'Triangle RST avec U sur [RS] et V sur [RT]', 'schema');
      MEP.g3.dessiner(svg, { points: P, polygones: ['RST'], segments: ['UV'], lettres: { R: [20, -4], S: [-18, 6], T: [18, 6], U: [-20, -6], V: [20, -6] } });
      zone.append(h('p', {}, ['Si U appartient à [RS], V appartient à [RT] et si les droites (UV) et (ST) sont parallèles, alors : ', MEP.fraction('RU', 'RS'), ' = ', MEP.fraction('RV', 'RT'), ' = ', MEP.fraction('UV', 'ST')]),
        T.p('Écris ces égalités avec les lettres de l’exercice, puis remplace les longueurs connues. Pour calculer une longueur, il faut un rapport entièrement connu et un autre rapport où une seule longueur manque.'),
        T.p('Pense aussi aux longueurs que tu peux trouver par une soustraction : elles peuvent compléter un rapport.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
