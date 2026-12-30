/*
 * 4G3s5ex3.js — « Tangente, cosinus »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const definir = function () {
    const K = MEP.calculs43, n = K.nom;
    return K.exercice({
      id: '4G3s5ex3',
      titre: 'Tangente, cosinus',
      calculatrice: { sans: ['sin', 'tan', 'asin', 'atan', 'π', '^', 'inverse', '×10^'] },
      // S : sommet de l'angle utilisé (A ou O). adj : côté adjacent. Questions 1 : angle ; 2 : côté adjacent ; 3 : hypoténuse ; 4 : autre angle ; 5 : côté opposé.
      tirer: function (numero, alea) {
        for (;;) {
          const t = K.cercle(alea), S = alea.un(['A', 'O']), adj = S === 'A' ? 'AB' : 'OB', opp = S === 'A' ? 'OB' : 'AB', s = K.s;
          const q = { type: 'cercle', genre: 'nombre', numero: numero, S: S, tol: numero === 1 || numero === 4 ? '1' : '0,1', n: Object.assign({ O: 'O' }, K.lettres(alea, 'AB', 'ABDEF')), l: {}, tour: alea.un([0, 180]) + alea.entier(-28, 28), miroir: alea.un([false, true]) };
          if (numero === 1 || numero === 4) {
            const c = numero === 1 ? adj : opp;
            q.l.OA = t.OA; q.l[c] = t[c]; q.cherche = S;
            q.calcul = (numero === 1 ? '' : '90−') + 'acos(' + s(t[c]) + '/' + s(t.OA) + ')';
            q.pieges = [(numero === 1 ? '90−' : '') + 'acos(' + s(t[c]) + '/' + s(t.OA) + ')'];
          } else {
            q.angles = {}; q.angles[S] = S === 'A' ? alea.entier(22, 40) : alea.entier(50, 68);
            const m = q.angles[S];
            if (numero === 3) { q.l[adj] = t[adj]; q.calcul = s(t[adj]) + '/cos(' + m + ')'; q.pieges = [s(t[adj]) + '×cos(' + m + ')']; }
            else { q.l.OA = t.OA; q.calcul = s(t.OA) + '×cos(' + (numero === 2 ? m : 90 - m) + ')'; q.pieges = [s(t.OA) + '×cos(' + (numero === 2 ? 90 - m : m) + ')']; }
            if (MEP.reel(q.calcul).compare(10) > 0) continue;
          }
          // Un piège trop proche de la bonne réponse serait accepté : on tire autre chose.
          if (K.net(q) && q.pieges.every(function (c) { return MEP.comparerReels(MEP.saisi(MEP.arrondiReel(c, q.tol === '1' ? 0 : 1)), q.calcul, { tolerance: q.tol }) === 'faux'; })) return q;
        }
      },
      consigne: function (q, champ) {
        const N = function (r) { return n(q, r); }, nomAngle = K.f('ang(' + N(q.S === 'A' ? 'OAB' : 'AOB') + ')'), l = [K.phrase('La droite (' + N('AB') + ') est tangente en ' + q.n.B + ' au cercle de centre O.')];
        const cherche = q.numero === 3 ? 'OA' : (q.S === 'A') === (q.numero === 2) ? 'AB' : 'OB';
        if (q.cherche) l.push(K.phrase('On donne ' + K.donne(q, Object.keys(q.l)).join(' et ') + '.'), K.phrase(['L’angle ', nomAngle, ' mesure environ ', K.unite(champ('reponse'), '°')]));
        else l.push(K.phrase(['On donne ' + K.donne(q, Object.keys(q.l))[0] + ' et ', K.f('ang(' + N(q.S === 'A' ? 'OAB' : 'AOB') + ') = ' + q.angles[q.S] + '"°"'), '.']), K.phrase(['Alors ' + N(cherche) + ' ≈ ', K.unite(champ('reponse'))]));
        return l.concat(K.precision(q));
      },
      explication: function (q) {
        const N = function (r) { return n(q, r); }, S = q.S, X = S === 'A' ? 'O' : 'A', ang = function (r) { return 'ang(' + N(r === 'A' ? 'OAB' : 'AOB') + ')'; }, adj = function (r) { return r === 'A' ? 'AB' : 'OB'; }, s = K.s, k = q.numero;
        const l = [['La tangente est perpendiculaire au rayon [' + N('OB') + '] : on utilise le cosinus dans le triangle ' + N('OAB') + ' rectangle en ' + q.n.B + '.']], cos = function (r) { return K.f('cos(' + ang(r) + ') = ' + N(adj(r)) + '/' + N('OA')); };
        if (k === 1) l.push([cos(S), ', donc ', K.f(ang(S) + ' = acos(' + s(q.l[adj(S)]) + '/' + s(q.l.OA) + ')' + K.resultat(q)), ' (en degrés).']);
        else if (k === 4) l.push([cos(X), ' et les angles aigus sont complémentaires, donc ', K.f(ang(S) + ' = 90 − acos(' + s(q.l[adj(X)]) + '/' + s(q.l.OA) + ')' + K.resultat(q)), ' (en degrés).']);
        else if (k === 3) l.push([cos(S), ', donc ', K.f(N('OA') + ' = ' + s(q.l[adj(S)]) + '/cos(' + q.angles[S] + '"°")' + K.resultat(q)), ' cm.']);
        else {
          const r = k === 2 ? S : X, m = k === 2 ? q.angles[S] : 90 - q.angles[S];
          if (k === 5) l.push([K.f(ang(X) + ' = 90 − ' + q.angles[S] + ' = ' + m), ' (en degrés), car les angles aigus sont complémentaires.']);
          l.push([cos(r), ', donc ', K.f(N(adj(r)) + ' = ' + s(q.l.OA) + ' × cos(' + m + '"°")' + K.resultat(q)), ' cm.']);
        }
        return K.lignes(l);
      },
      aide: function (zone) {
        K.aideCosinus(zone, [[K.aideTangente + ' Le triangle formé par le centre, le point de contact et un point de la tangente est donc rectangle.'], ['Dans le triangle RST rectangle en T : ', K.f('cos(ang(SRT)) = RT/RS'), ' (côté adjacent sur hypoténuse).'],
          ['Exemple : RT = 11 cm et RS = 15 cm. La calculatrice donne ', K.f('ang(SRT) = acos(11/15) ≈ 43'), ' (en degrés).'], ['Exemple : RS = 12 cm et l’angle de sommet R mesure 25°. ', K.f('RT = 12 × cos(25"°") ≈ 10,9'), ' cm.'],
          ['Exemple : RT = 12 cm et l’angle de sommet R mesure 25°. ', K.f('RS = 12/cos(25"°") ≈ 13,2'), ' cm.'], ['Les deux angles aigus d’un triangle rectangle sont complémentaires : leur somme est égale à 90°.']]);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/4G3s1calculs.js').then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
