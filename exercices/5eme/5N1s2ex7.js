/*
 * 5N1s2ex7.js — « Écritures fractionnaires »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Les expressions sont écrites en ligne ; à l'écran, « ÷ » devient une barre de fraction.
  const empiler = function (expr) { return MEP.formule(expr.replace(/÷/g, '/')); };
  const differents = function (R, max) { let b, c; do { b = R(1, 9); c = R(2, max || 9); } while (b === c); return [b, c]; };
  // Les trois nombres après a, pour a ± b ÷ c ± d.
  const quatre = function (R, s1, s2, amax, bmin) { // c ± d est toujours positif
    const a = R(10, amax), d = s2 === '+' ? R(1, 9) : R(1, 8), c = s2 === '+' ? R(2, 9) : d + R(1, 9 - d);
    return [a, R(bmin, 9), c, d];
  };
  // Questions 1 à 5 : [bonne expression, fausse, fausse].
  const CHOIX = {
    1: function (R, un) { const a = R(10, 19), s = un('+−'), n = differents(R), b = n[0], c = n[1]; return [a + s + b + '÷' + c, '(' + a + s + b + ')÷' + c, a + '÷(' + b + s + c + ')']; },
    2: function (R, un) {
      const s = un('+−');
      let a, b, c;
      if (s === '+') { a = R(10, 49); b = R(2, 9); c = R(2, 9); } else do { a = R(10, 69); c = R(2, 7); b = c + R(1, 9 - c); } while (a <= b * c);
      return [a + '÷' + b + s + c, a + '÷(' + b + s + c + ')', a + s + b + '÷' + c];
    },
    3: function (R) { const a = R(10, 19), n = differents(R), b = n[0], c = n[1]; return [a + '−' + b + '÷' + c, a + '÷' + b + '−' + c, '(' + a + '−' + b + ')÷' + c]; },
    4: function (R, un) { const a = R(10, 19), s = un('+−'), n = differents(R), b = n[0], c = n[1]; return ['(' + a + s + b + ')÷' + c, a + s + b + '÷' + c, a + '÷(' + b + s + c + ')']; },
    5: function (R, un) { // a ± b ÷ c ± d, toujours positif
      const s = un('+−'), t = un('+−');
      let n;
      do n = quatre(R, s, t, 49, 1); while (n[1] === n[2] || s === '−' && t === '−' && (n[0] - n[3]) * n[2] <= n[1]);
      const haut = '(' + n[0] + s + n[1] + ')';
      return [n[0] + s + n[1] + '÷' + n[2] + t + n[3], haut + '÷' + n[2] + t + n[3], haut + '÷(' + n[2] + t + n[3] + ')'];
    },
    6: function (R, un) {
      const s = un('+−'), t = un('+−'), n = quatre(R, s, t, s + t === '++' ? 49 : 29, s + t === '++' ? 1 : 2);
      const haut = n[0] + s + n[1], bas = '(' + n[2] + t + n[3] + ')';
      return ['(' + haut + ')÷' + bas, haut + '÷' + bas, bas + '÷(' + haut + ')'];
    }
  };
  // Questions 6 à 10 : expression à écrire en ligne.
  const ECRIRE = {
    1: function (R, un) { return CHOIX[4](R, un)[0]; },
    2: function (R, un) { return CHOIX[1](R, un)[0]; },
    3: function (R, un) {
      const s = un('+−');
      let a, b, c;
      do { a = R(10, s === '+' ? 49 : 99); b = R(2, 9); c = R(1, 9); } while (s === '−' && a <= b * c);
      return a + '÷' + b + s + c;
    },
    4: function (R, un) { return CHOIX[6](R, un)[0]; },
    5: function (R, un) { let e; do e = CHOIX[5](R, un)[0]; while (!/−/.test(e)); return e; }
  };
  // Trois valeurs différentes : une seule proposition est égale au calcul donné.
  const distinctes = function (l) {
    const v = l.map(MEP.calculs.valeur);
    return v.every(function (x, i) { return x && v.every(function (y, j) { return i === j || x.compare(y) !== 0; }); });
  };

  const exo = {
    id: '5N1s2ex7',
    titre: 'Écritures fractionnaires',
    essais: 1,
    modules: ['choix', 'expressions', 'formules', 'nombres', 'exercices/communs/5N1calculs'],
    remarques: {
      vide: function (q) { return q.choix ? 'Il faut choisir une réponse !' : 'Il faut écrire une réponse !'; },
      ecriture: 'Ton expression est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Il y a deux signes à la suite !',
      parentheses_inutiles: 'Enlève les parenthèses inutiles !'
    },
    messages: { faux: 'Faux !', oubli_parentheses: 'Tu as oublié des parenthèses indispensables !', effectue: 'Il ne faut pas effectuer le calcul !', sans_operation: 'Écris un calcul, pas un seul nombre !',
      autre_calcul: 'Faux ! Ce n’est pas le même calcul.' },
    preparer: function (alea) { return [1].concat(alea.melange([2, 3, 4, 5, 6]).slice(0, 4)).concat(alea.melange([1, 2, 3, 4, 5])); },
    tirer: function (numero, alea, partie) {
      const n = partie.serie[numero - 1], un = function (t) { return alea.un(t.split('')); };
      if (numero > 5) return { expr: ECRIRE[n](alea.entier, un) };
      let l;
      do l = CHOIX[n](alea.entier, un); while (!distinctes(l));
      return { expr: l[0], choix: l, ordre: alea.melange(['0', '1', '2']) };
    },
    verifier: function (q, r) {
      if (!r) return 'vide';
      if (q.choix) return r === '0' ? 'juste' : 'faux';
      const code = MEP.comparerExpressions(r, q.expr, { forme: 'calcul', parentheses: 'utiles' }).code, nu = function (t) { return t.replace(/[()]/g, ''); };
      return code === 'autre_calcul' && nu(r) === nu(q.expr) && r.length < q.expr.length ? 'oubli_parentheses' : code; // 19 − 3 ÷ 3 − 2 vaut aussi (19 − 3) ÷ (3 − 2)
    },
    solution: function (q) { return q.choix ? '0' : q.expr; },
    explication: function (q) {
      const l = [];
      if (/\)÷/.test(q.expr)) l.push('Tout le numérateur est divisé : en ligne, il faut le mettre entre parenthèses. ');
      if (/÷\(/.test(q.expr)) l.push('On divise par tout le dénominateur : en ligne, il faut le mettre entre parenthèses. ');
      if (!l.length) l.push('Seul le nombre placé juste avant le signe ÷ est divisé : la division est prioritaire, il ne faut pas de parenthèses. ');
      return l.concat(empiler(q.expr), ' = ' + MEP.calculs.montrer(q.expr));
    },
    consigne: function (q, champ) {
      if (q.choix) return ['Choisis, parmi les trois expressions proposées, celle qui est égale à :', MEP.html('p', { 'class': 'bilan' }, MEP.calculs.montrer(q.expr))];
      return [MEP.html('p', {}, 'Écris cette expression en ligne, avec le signe ÷ et seulement les parenthèses utiles, sans calculer.'), MEP.html('p', { 'class': 'bilan' }, [empiler(q.expr)]), MEP.html('p', {}, ['Écriture en ligne : ', champ('reponse')])];
    },
    saisie: function (q) {
      return q.choix ? { type: 'choix', choix: q.ordre.map(function (c) { return [c, empiler(q.choix[c])]; }) }
        : { type: 'expressions', touches: '1234567890+−×÷()'.split(''), max: 20 };
    },
    exemples: function (q) {
      if (q.choix) return [['1', 'faux'], ['2', 'faux']];
      const nu = q.expr.replace(/[()]/g, ''), l = [['(' + q.expr, 'parenthese'], ['5+÷2', 'signes'], ['98765', 'sans_operation'], [q.expr + '+0', 'autre_calcul']];
      if (nu !== q.expr) l.push([q.expr.replace(/\((\d+)([+−])(\d+)\)/, function (m, a, s, b) { return s === '+' ? Number(a) + Number(b) : a - b; }), 'effectue']);
      if (nu !== q.expr) l.push([nu, 'oubli_parentheses']); else l.push([q.expr.replace(/\d+÷\d+/, '($&)'), 'parentheses_inutiles']);
      return l;
    },
    aide: function (zone) {
      const h = MEP.html, ligne = function (e, texte) { return h('li', { style: 'margin:10px 0' }, [empiler(e), ' = ' + MEP.calculs.montrer(e) + ' : ' + texte]); };
      zone.append(h('p', {}, 'La barre de fraction remplace le signe ÷. Elle montre aussi ce qui est divisé, et par quoi.'),
        h('ul', {}, [ligne('(25+3)÷4', 'c’est la somme 25 + 3 qui est divisée par 4. En ligne, il faut des parenthèses.'),
          ligne('25+3÷4', 'seul 3 est divisé par 4. La division est prioritaire, les parenthèses sont inutiles.'),
          ligne('25÷(3+4)', '25 est divisé par la somme 3 + 4. En ligne, il faut des parenthèses.')]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
