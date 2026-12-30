/*
 * 2N8s3ex5.js — « Résolution d’équations »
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
  const exo = {
    id: '2N8s3ex5',
    titre: 'Résolution d’équations',
    questions: 10,
    essais: 2,
    modules: ['champs', 'repere', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ta réponse est mal écrite ! Exemple : {−1,5 ; 2}.', zeros: 'Il y a un zéro inutile !', double: 'Tu as écrit deux fois la même solution !', accolades: 'Attention à la notation des ensembles !' },
    messages: { faux: 'Faux !', manque: 'Faux ! Il manque au moins une solution !', trop: 'Faux ! Il y a trop de solutions !' },
    preparer: function (alea) { return alea.parmi(5, [0, 1, 2, 3, 4, 5]).concat(alea.parmi(5, [0, 1, 2, 3, 4, 5])); },
    // Questions 1 à 5 : f(x) = m ; 6 à 10 : f(x) = g(x). Les solutions sont en millièmes ; on écarte les croisements difficiles à lire.
    tirer: function (numero, alea, partie) {
      const k = partie.serie[numero - 1], noms = alea.parmi(2, ['f', 'g', 'h']);
      return F().jusqua(function () {
        const q = { k: k, n: alea.entier(0, 50), f: noms[0] };
        if (numero < 6) { q.m = alea.entier(-15, 14); if (Math.abs(q.m) < 2) return null; }
        else { q.k2 = (k + alea.entier(1, 4)) % 6; q.n2 = alea.entier(0, 50); q.g = noms[1]; }
        const e = exo.ecart(q);
        q.s = F().solutions(e, 0, -5, 5);
        if (Math.abs(e(-5)) < .2 || Math.abs(e(5)) < .2 || q.s.length > 5) return null;
        for (let i = 0; i < q.s.length; i++) if (Math.abs(q.s[i]) > 4900 || i && q.s[i] - q.s[i - 1] < 500) return null;
        // Loin de toute solution, les deux lignes restent bien séparées
        for (let i = -100; i <= 100; i++) { const x = i / 20; if (Math.abs(e(x)) < .15 && !q.s.some(function (s) { return Math.abs(s / 1000 - x) < .45; })) return null; }
        // Entre deux solutions, l'écart se voit ; et, comme dans l'original, m n'est pas à moins de 0,3 du maximum ou du minimum de f
        for (let i = 1; i < q.s.length; i++) { let v = 0; for (let j = 1; j < 20; j++) v = Math.max(v, Math.abs(e((q.s[i - 1] + (q.s[i] - q.s[i - 1]) * j / 20) / 1000))); if (v < .15) return null; }
        if (!q.g) { const f = exo.courbe(q.k, q.n), l = []; for (let i = -100; i <= 100; i++) l.push(f(i / 20)); if (Math.abs(q.m / 5 - Math.max.apply(null, l)) <= .3 || Math.abs(q.m / 5 - Math.min.apply(null, l)) <= .3) return null; }
        return q;
      });
    },
    courbe: function (k, n, deux) {
      const m = n / 10;
      return [function (x) { return 4 * (m + x) / (m + 5); }, function (x) { return 4 * Math.cos(x + m) / (m + 1); }, function (x) { return (4 * x * x - m) / 25; }, function (x) { return (x - 3) * (x + 4) * x / 20; },
        deux ? function (x) { return 4 * (m - x) / (m + 5); } : function (x) { return 4 * Math.sin(x + m) / (m + 1); }, function (x) { return 2.8 * Math.atan(x); }][k];
    },
    ecart: function (q) { const f = exo.courbe(q.k, q.n), g = q.g ? exo.courbe(q.k2, q.n2, true) : function () { return q.m / 5; }; return function (x) { return f(x) - g(x); }; },
    sols: function (q) { return q.s.map(function (n) { return MEP.decimal(n, 3); }); },
    verifier: function (q, r) { return MEP.comparerListe(r, exo.sols(q), { ensemble: true, tolerance: '0,1' }); },
    solution: function (q) { return q.s.length ? '{' + q.s.map(function (n) { return F().dixieme(n).texte(); }).join(';') + '}' : '∅'; },
    autresJustes: function (q) { return F().voisines(exo, q).concat(q.s.length > 1 ? ['{' + q.s.map(function (n) { return F().dixieme(n).texte(); }).reverse().join(';') + '}'] : q.s.length ? [] : ['{}']); },
    exemples: function (q) {
      const s = exo.solution(q);
      return q.s.length ? [[s.slice(1, -1), 'accolades'], ['∅', 'manque'], ['{9}', 'faux'], [s.slice(0, -1) + ';9}', 'trop'], ['{−}', 'ecriture']] : [['{1}', 'trop']];
    },
    explication: function (q) {
      const l = q.s.map(function (n) { return F().dixieme(n).texte(); }), n = l.length, quoi = q.g ? 'Les deux courbes' : 'La courbe et la droite horizontale qui passe par ' + F().ecrit(2 * q.m, 1) + ' sur l’axe des ordonnées';
      if (!n) return F().blocs([quoi + ' ne se coupent pas : l’équation n’a pas de solution dans [−5 ; 5] : $S = ∅$.']);
      return F().blocs([quoi + ' se coupent en ' + ['un point', 'deux points', 'trois points', 'quatre points', 'cinq points'][n - 1] + '. ' + (n > 1 ? 'Les solutions sont les abscisses de ces points' : 'La solution est l’abscisse de ce point') + ', à 0,1 près : $S$ = { ' + l.join(' ; ') + ' }.']);
    },
    consigne: function (q, champ) {
      const f = '$' + q.f + '$';
      return F().blocs([q.g ? 'On a tracé les courbes représentatives des fonctions ' + f + ' et $' + q.g + '$.' : 'On a tracé la courbe représentative de la fonction ' + f + '.', 'Résous par lecture graphique, sur l’intervalle [−5 ; 5], l’équation $' + q.f + '(x) = ' + (q.g ? q.g + '(x)' : F().ecrit(2 * q.m, 1)) + '$.', 'Ensemble des solutions : $S =$ {reponse}', 'Écris cet ensemble avec des accolades et des « ; », par des valeurs approchées à 0,1 près. S’il n’y a pas de solution, utilise la touche « aucun », qui écrit ∅.'], champ);
    },
    saisie: function () { return { type: 'champs', touches: function () { return MEP.touchesReel(';,−{}∅'); }, max: 34 }; },
    figure: function (q, zone) {
      const objets = [['courbe', exo.courbe(q.k, q.n), 'C_' + q.f, { de: -5, a: 5, style: 1 }]].concat(q.g ? [['courbe', exo.courbe(q.k2, q.n2, true), 'C_' + q.g, { de: -5, a: 5, style: 2 }]] : []);
      const L = MEP.creerLecture(zone, { repere: { x: { min: -5.4, max: 5.4, pas: 1, petit: .1, nom: 'x' }, y: { min: -5.4, max: 5.4, pas: 1, petit: .2, nom: 'y' }, titre: 'Courbe représentative de ' + q.f + (q.g ? ' et de ' + q.g : ''), objets: objets }, mode: ['point', 'horizontale'], finesse: .1 });
      return { bloquer: L.bloquer, corriger: function () { const f = exo.courbe(q.k, q.n); L.corriger((q.g ? [] : [['horizontale', q.m / 5, '']]).concat(q.s.map(function (n) { return ['pointilles', n / 1000, f(n / 1000), { vers: 'x' }]; }))); } };
    },
    aide: function (zone) {
      const d = MEP.html('div', { style: 'max-width:340px;margin:0 auto' });
      zone.append(F().p('Pour résoudre $k(x) = 2$, on trace la droite horizontale qui passe par 2 sur l’axe des ordonnées, puis on lit les abscisses de ses points communs avec la courbe.'), d);
      MEP.dessinerRepere(d, { x: { min: -4, max: 4, nom: 'x' }, y: { min: -2, max: 5, nom: 'y' }, objets: [['courbe', function (x) { return x * x / 2 - x / 2 - 1; }, 'C_k', { de: -3, a: 4, style: 1 }], ['horizontale', 2, '', { style: 'tirets' }], ['pointilles', -2, 2, { vers: 'x' }], ['pointilles', 3, 2, { vers: 'x' }]] });
      F().blocs(['Ici, il y a deux points communs : l’ensemble des solutions est $S$ = { −2 ; 3 }. S’il n’y avait aucun point commun, ce serait l’ensemble vide, noté ∅.', 'Pour résoudre $k(x) = p(x)$, on lit les abscisses des points communs aux deux courbes.', 'Tu peux déplacer sur la figure un point de la courbe ou une droite horizontale pour mieux lire.']).forEach(function (e) { zone.append(e); });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
