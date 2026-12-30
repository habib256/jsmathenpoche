/*
 * 3N4s2ex4.js — « Substitution (assisté) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const S = function () { return MEP.systemes3N4; };
  const exo = {
    id: '3N4s2ex4',
    titre: 'Substitution (assisté)',
    questions: 10,
    essais: 2,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'exercices/communs/3N4s1systemes'],
    get remarques() { return S().remarques(['incomplet', 'zeros', 'calculer']); },
    get messages() { return S().messages(['faux', 'gauche', 'signe', 'non_reduite', 'valeur']); },
    // Deux systèmes, cinq questions chacun : exprimer y, remplacer, réduire, trouver le premier nombre, puis le second.
    preparer: function (alea) {
      const s = S();
      return [true, false].map(function (positif) {
        const t = s.jusqua(function () { return s.substitution(alea, positif); }, function (u) { const a = Math.abs(u.a2), b = u.b2, c = Math.abs(u.c2); return a !== b && a !== c && b !== c; });
        return Object.assign(t, { l: s.lettres(alea) });
      });
    },
    tirer: function (numero, alea, partie) {
      const s = S(), t = partie.serie[numero < 6 ? 0 : 1], etape = (numero - 1) % 5, x = t.l[0], y = t.l[1], systeme = s.equations(t, x, y);
      const Y = function (c, a) { return s.l([[c, ''], [a, x]]); }, iso = Y(t.c1, -t.a1), remplace = function (a, b, c, d, e) { return s.mono(a, x) + (b > 0 ? '+' : '−') + Math.abs(b) + '(' + Y(c, d) + ') = ' + s.n(e); };
      const bon = remplace(t.a2, t.b2, t.c1, -t.a1, t.c2), k = t.a2 - t.b2 * t.a1, n = t.b2 * t.c1, reduit = s.l([[k, x], [n, '']]), brut = s.l([[t.a2, x], [n, ''], [-t.b2 * t.a1, x]]);
      const but = 'On cherche le couple de nombres $(' + x + ' ; ' + y + ')$ solution de ce système :', q = { lettres: t.l, textes: {} };
      if (etape === 0) {
        q.bas = [but, { s: systeme }, 'Réécris la première équation en exprimant $' + y + '$ en fonction de $' + x + '$ :', '$' + y + ' =$ {r}'];
        q.champs = [{ n: 'r', g: 'e', v: iso, e: y + ' en fonction de ' + x, f: 'faux', max: 10, p: [['signe', Y(t.c1, t.a1)], ['signe', Y(-t.c1, t.a1)], ['signe', Y(-t.c1, -t.a1)]] }];
        q.corr = ['On isole $' + y + '$ dans le membre de gauche :', { l: [[null, systeme[0]], [null, y + ' = ' + iso]] }];
      } else if (etape === 1) {
        const p = [bon, remplace(t.a2, -t.b2, t.c1, -t.a1, t.c2), remplace(t.a2, t.b2, t.c1, t.a1, -t.c2), remplace(-t.a2, -t.b2, t.c1, -t.a1, t.c2), remplace(t.a2, t.b2, -t.c1, -t.a1, t.c2)];
        q.bas = ['On obtient ce système après avoir exprimé $' + y + '$ en fonction de $' + x + '$ :', { s: [y + ' = ' + iso, systeme[1]] }, 'On remplace $' + y + '$ par $' + iso + '$ dans la seconde équation. Quelle équation obtient-on ?'];
        q.choix = alea.melange([0, 1, 2, 3, 4]).map(function (i) { return ['p' + i, p[i]]; }); q.bon = 'p0'; q.diag = { p1: 'signe', p2: 'faux', p3: 'signe', p4: 'signe' };
        q.corr = ['On garde la seconde équation, et on met $' + iso + '$ entre parenthèses à la place de $' + y + '$ :', { l: [[null, bon]] }];
      } else if (etape === 2) {
        q.bas = [but, { s: systeme }, 'Après avoir remplacé $' + y + '$ par $' + iso + '$ dans la seconde équation, on a obtenu :', { l: [[null, bon]] }, 'Développe et réduis le membre de gauche de cette égalité :', '{r} = ' + s.n(t.c2)];
        q.champs = [{ n: 'r', g: 'e', v: reduit, e: 'Membre de gauche', f: 'gauche', max: 10, p: [['valeur', s.l([[k, x], [t.c1, '']])], ['valeur', s.l([[t.a2 - t.a1, x], [n, '']])]] }];
        q.textes.valeur = 'Il faut multiplier par ' + t.b2 + ' chaque terme de la parenthèse !';
        q.corr = [{ l: [[null, bon], [null, brut + ' = ' + s.n(t.c2), 'on développe'], [null, reduit + ' = ' + s.n(t.c2), 'on réduit']] }];
      } else if (etape === 3) {
        q.nombres = true;
        q.bas = [but, { s: systeme }, 'Par substitution, on a obtenu :', { l: [[null, reduit + ' = ' + s.n(t.c2)]] }, 'Résous cette équation pour trouver la valeur de $' + x + '$ :', '$' + x + ' =$ {vx}'];
        q.champs = [{ n: 'vx', g: 'n', v: s.n(t.x), e: 'Valeur de ' + x, f: 'faux', max: 5 }];
        q.corr = [{ l: [[null, reduit + ' = ' + s.n(t.c2)], [null, s.mono(k, x) + ' = ' + s.n(t.c2 - n), n > 0 ? 'on soustrait ' + n : 'on ajoute ' + -n], [null, x + ' = (' + s.n(t.c2 - n) + ')/(' + s.n(k) + ') = ' + s.n(t.x)]] }];
      } else {
        const v = {}; v[x] = s.n(t.x);
        q.nombres = true;
        q.bas = [but, { s: systeme }, 'On sait que $' + y + ' = ' + iso + '$ et que $' + x + ' = ' + s.n(t.x) + '$. On peut donc trouver la valeur de $' + y + '$ :', '$' + y + ' =$ {vy}', 'La solution du système est donc le couple ( {x} ; {y} ).'];
        q.champs = [{ n: 'vy', g: 'n', v: s.n(t.y), e: 'Valeur de ' + y, f: 'valeur', max: 5 }].concat(s.champsCouple(x, y, t.x, t.y)); q.couple = ['x', 'y'];
        q.textes.valeur = 'La valeur de ' + y + ' est fausse !'; q.textes.faux = 'Le couple est faux !';
        q.corr = [{ l: [[null, y + ' = ' + MEP.substituer(iso, v)], [null, y + ' = ' + s.n(t.y)]] }, 'Le couple solution est $(' + s.n(t.x) + ' ; ' + s.n(t.y) + ')$.'];
      }
      return q;
    },
    aide: function (zone) {
      S().aide(zone, ['Dans une équation, on exprime une inconnue en fonction de l’autre. On la remplace ensuite, entre parenthèses, dans l’autre équation.', 'Exemple :', { s: ['8m+n = 13', '3m−5n = −22'] }, { e: [['8m+n = 13', '3m−5n = −22'], { methode: 'substitution' }] }]);
    }
  };
  // Les autres fonctions sont communes au chapitre : voir exercices/communs/3N4s1systemes.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.systemes3N4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
