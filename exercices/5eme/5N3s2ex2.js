/*
 * 5N3s2ex2.js — « Compléter les graduations d’un axe »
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
    id: '5N3s2ex2',
    titre: 'Compléter les graduations d’un axe',
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'droite-graduee', 'exercices/communs/5N3lire'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Il faut écrire une réponse dans les deux cases !', ecriture: 'Un nombre est mal écrit ! Relis les consignes.', signes: 'Tu as mal placé un signe ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', une: 'Une erreur !', deux: 'Deux erreurs !' },
    // debut : première graduation ; ecart : d'une graduation à la suivante ; trous : rangs à compléter.
    tirer: function (numero, alea) {
      const t = [
        function () { return [-alea.entier(5, 15), 1, 0, 3, [2]]; },
        function () { return [-alea.entier(4, 5) * 10, 10, 0, 3, [2]]; },
        function () { return [-alea.entier(10, 60), 1, 3, 3, [2]]; },
        function () { const a = alea.un([500, 5500]); return [-a, a, 0, 3, [0]]; },
        function () { return [0, alea.entier(0, 10) * 250 + 200, 0, 3, [1]]; },
        function () { return [-alea.entier(2, 10) * 100, 50, 0, 3, [1]]; },
        function () { return [-alea.entier(6, 16) * 1000, 1000, 0, 4, [2, 3]]; },
        function () { const a = alea.entier(6, 16) * 10; return [-a, a, 0, 4, [1, 3]]; },
        function () { return [-alea.entier(6, 16), 1, 2, 4, [1, 2]]; },
        function () { return [-(alea.entier(6, 16) * 10 + 5), 20, 0, 4, [1, 3]]; }
      ][numero - 1]();
      return { debut: MEP.decimal(t[0], t[2]).texte(0, false), ecart: MEP.decimal(t[1], t[2]).texte(0, false), nombre: t[3], trous: t[4] };
    },
    valeur: function (q, rang) { return MEP.nb(q.debut).plus(MEP.nb(q.ecart).fois(rang)); },
    nom: function (i) { return i ? 'b' : 'a'; },
    verifier: function (q, r) {
      const v = q.trous.map(function (t) { return exo.valeur(q, t); });
      if (v.length === 2) return MEP.lire5.verifierDeux([r.a, r.b], v);
      const code = MEP.lire5.verifier(r.a, v[0]);
      return code === 'signe' ? 'faux' : code;
    },
    solution: function (q) { const s = {}; q.trous.forEach(function (t, i) { s[exo.nom(i)] = MEP.lire5.saisir(exo.valeur(q, t)); }); return s; },
    explication: function (q) {
      const S = MEP.lire5.signer, e = MEP.nb(q.ecart).texte(), tous = [];
      for (let i = 0; i < q.nombre; i++) tous.push(S(exo.valeur(q, i)));
      const donnes = tous.map(function (t, i) { return i; }).filter(function (i) { return q.trous.indexOf(i) < 0; }), n = donnes[1] - donnes[0];
      const a = exo.valeur(q, donnes[0]), b = exo.valeur(q, donnes[1]), saut = b.moins(a).texte();
      return 'De ' + S(a) + ' à ' + S(b) + ', il y a ' + saut + (n > 1 ? ', partagés en ' + n + ' intervalles égaux : ' + saut + ' ÷ ' + n + ' = ' + e + '. ' : '. ') +
        'D’une graduation à la suivante, on ajoute ' + e + ' : ' + tous.join(' ; ') + '.';
    },
    consigne: function (q) { return q.trous.length > 1 ? 'Écris les abscisses qui manquent. Les graduations sont régulières.' : 'Écris l’abscisse qui manque. Les graduations sont régulières.'; },
    saisie: { type: 'champs', touches: '1234567890, +−'.split(''), champs: function (q) {
      const c = {};
      q.trous.forEach(function (t, i) { c[exo.nom(i)] = { max: 8, etiquette: 'Abscisse de la graduation n° ' + (t + 1) }; });
      return c;
    } },
    figure: function (q, zone, champ) {
      const grandes = { 0: '' }; // une graduation sans nombre à chaque bout
      grandes[q.nombre + 1] = '';
      for (let i = 0; i < q.nombre; i++) grandes[i + 1] = q.trous.indexOf(i) < 0 ? MEP.lire5.signer(exo.valeur(q, i)) : '';
      const d = MEP.dessinerDroite(zone, { graduations: q.nombre + 1, grandes: grandes });
      q.trous.forEach(function (t, i) { MEP.surFigure(d.svg, champ(exo.nom(i)), d.x(t + 1), 180); });
    },
    exemples: function (q) {
      const s = exo.solution(q), v = exo.valeur(q, q.trous[0]), autre = MEP.lire5.saisir(v.plus(q.ecart)), seul = q.trous.length === 1, r = function (a) { return Object.assign({}, s, { a: a }); };
      const e = MEP.lire5.malEcrits(v).map(function (m) { return [r(m[0]), m[1]]; }).concat([[r(autre), seul ? 'faux' : 'une'], [r('5,'), 'ecriture']]);
      return seul ? e : e.concat([[{ a: s.b, b: s.a }, 'deux'], [{ a: s.a, b: '' }, 'incomplet']]);
    },
    regles: function (zone) { MEP.lire5.regles(zone); },
    aide: function (zone) {
      const h = MEP.html, droite = function (g) { MEP.dessinerDroite(zone, { graduations: 5, grandes: Object.assign({ 0: '', 5: '' }, g) }).svg.setAttribute('class', 'schema'); };
      zone.append(h('p', {}, 'Exemple 1 : les deux abscisses connues se suivent.'));
      droite({ 1: '−240', 2: '−210', 3: '?', 4: '?' });
      zone.append(h('p', {}, 'De −240 à −210, il y a 30. D’une graduation à la suivante, on ajoute 30 : −240 ; −210 ; −180 ; −150.'), h('p', {}, 'Exemple 2 : les deux abscisses connues ne se suivent pas.'));
      droite({ 1: '−8', 2: '?', 3: '+4', 4: '?' });
      zone.append(h('p', {}, 'De −8 à +4, il y a 12, partagés en 2 intervalles égaux : 12 ÷ 2 = 6. D’une graduation à la suivante, on ajoute 6 : −8 ; −2 ; +4 ; +10.'), h('p', {}, 'Vers la droite, les nombres augmentent ; vers la gauche, ils diminuent.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
