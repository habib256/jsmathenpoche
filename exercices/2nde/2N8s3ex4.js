/*
 * 2N8s3ex4.js — « Détermination d’antécédents »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const F = function () { return MEP.fonctions3N7; };
  const C = function () { return MEP.calculs3N7; };
  const D = function () { return MEP.calculs2N8; };
  const exo = {
    id: '2N8s3ex4',
    titre: 'Détermination d’antécédents',
    essais: 2,
    modules: ['champs', 'deroulement', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions', 'exercices/communs/3N7s3calculs', 'exercices/communs/2N8s1calculs'],
    outils: ['calculatrice-scientifique'],
    get remarques() { return F().remarques(F().NOMBRE.concat('incomplet'), { vide: 'Il faut saisir toutes les réponses !', incomplet: 'Il faut saisir toutes les réponses !', approche: 'Tu y es presque : donne les valeurs exactes !' }); },
    messages: { faux: 'Faux !', nombre: 'Faux ! Tu n’as pas le bon nombre d’antécédents !' },
    toujoursExpliquer: true,
    tirer: function (numero, alea) { return Object.assign(numero < 3 ? C().affine(alea) : numero < 5 ? C().facteur(alea) : numero < 7 ? C().carre(alea) : numero < 9 ? D().double(alea) : D().quotient(alea), { f: alea.un(['f', 'g', 'h']) }); },
    verifier: function (q, r) {
      const etat = MEP.etatSelon(F().selon(3), r), s = D().antecedents(q).map(function (t) { return MEP.nb(t); });
      if (etat) return etat;
      if (r.nb !== 'n' + s.length) return 'nombre';
      const code = F().comparerSolutions(r, 3, s, '0', false);
      return !code ? 'juste' : code === 'faux' && !F().comparerSolutions(r, 3, s, '0,1', true) ? 'approche' : code;
    },
    solution: function (q) { const s = D().antecedents(q); return { nb: 'n' + s.length, x1: s[0], x2: s[1] || '', x3: '' }; },
    exemples: function (q) {
      const s = exo.solution(q), un = s.nb === 'n1', plus = function (t, k) { return MEP.nb(t).plus(k).texte(); }, avec = function (o) { return Object.assign({}, s, o); };
      return [[{ nb: 'n0', x1: '', x2: '', x3: '' }, 'nombre'], [{ nb: 'n3', x1: s.x1, x2: s.x2 || '1', x3: '99' }, 'nombre'], [avec({ x1: '' }), un ? 'vide' : 'incomplet'], [avec({ x1: plus(s.x1, 1) }), 'faux'], [avec({ x1: plus(s.x1, '0,05') }), 'approche'], [avec({ x1: '−' }), 'signes']].concat(un ? [] : [[avec({ x2: s.x1 }), 'faux']]);
    },
    autresJustes: function (q) { const s = exo.solution(q); return s.x2 ? [Object.assign({}, s, { x1: s.x2, x2: s.x1 })] : []; },
    explication: function (q) { return F().blocs(D().resoudre(q)); },
    consigne: function (q, champ) {
      return F().blocs(D().definition(q).concat(['Nombre d’antécédents de ' + F().ecrit(q.d, 0) + ' par la fonction $' + q.f + '$ : {nb}', '{zone:selon}']), champ);
    },
    saisie: function () {
      return { type: 'champs', touches: MEP.touchesReel(',−'), selon: F().selon(3, ['Cet antécédent est', 'Ces antécédents sont']), champs: { nb: { choix: [['n0', '0'], ['n1', '1'], ['n2', '2'], ['n3', '3']], boutons: true, etiquette: 'Nombre d’antécédents' }, x1: { max: 8, etiquette: 'Premier antécédent' }, x2: { max: 8, etiquette: 'Deuxième antécédent' }, x3: { max: 8, etiquette: 'Troisième antécédent' } } };
    },
    aide: function (zone) {
      F().blocs(['Chercher les antécédents de $k$ par $g$, c’est résoudre l’équation $g(x) = k$. Le nombre de solutions donne le nombre d’antécédents.', '• $5x + 4 = 19$ donne $5x = 15$, puis $x = 15 ÷ 5 = 3$.', '• $4x² + 6x + 11 = 11$ donne $4x² + 6x = 0$, puis $x(4x + 6) = 0$. Un produit est nul si l’un de ses facteurs est nul : $x = 0$ ou $4x + 6 = 0$, soit $x = −1,5$.', '• $3x² + 5 = 53$ donne $3x² = 48$, puis $x² = 16$ : $x = 4$ ou $x = −4$. Si on trouvait $x²$ égal à un nombre négatif, il n’y aurait pas de solution.', '• $(6x + 5)/(x + 2) = 4$, avec $x$ différent de −2, donne $6x + 5 = 4(x + 2)$, puis $2x − 3 = 0$ et $x = 1,5$.']).forEach(function (e) { zone.append(e); });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
