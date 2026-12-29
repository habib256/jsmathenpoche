/*
 * 5N3s5ex8.js — « Succession d’additions et de soustractions »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const LETTRES = 'ABCDEFGHIJ';
  const OPPOSE = { '+': '-', '-': '+' };
  // Par question : signes des nombres, opérations (? : au hasard) et bornes des nombres.
  const PLANS = [['-?-', '+-', [[1, 6], [1, 9], [1, 6]]], ['+?+', '--', [[1, 10], [1, 19], [1, 18]]], ['+?-', '-+', [[10, 49], [10, 49], [10, 49]]]];
  const plan = function (n) { return PLANS[n - 1] || (n < 8 ? ['????', '?-?', [1, 2, 3, 4]] : ['?????', '-???', [1, 2, 3, 4, 5]]); };

  const exo = {
    id: '5N3s5ex8',
    titre: 'Succession d’additions et de soustractions',
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'exercices/communs/5N3s5sommes'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Il faut écrire toutes les réponses !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', signe: 'N’oublie pas le signe !', double: 'Dans les deux totaux, le signe est déjà écrit !' },
    messages: { e1: 'Faux ! Une erreur !', e2: 'Faux ! Deux erreurs !', e3: 'Faux ! Trois erreurs !', e4: 'Faux ! Quatre erreurs !', e5: 'Faux ! Cinq erreurs !', e6: 'Faux ! Six erreurs !', e7: 'Faux ! Sept erreurs !', e8: 'Faux ! Huit erreurs !' },
    // Il y a toujours au moins un terme positif et un terme négatif dans la somme obtenue.
    tirer: function (numero, alea) {
      const p = plan(numero), hasard = function (s) { return s.split('').map(function (c) { return c === '?' ? alea.un(['+', '-']) : c; }); };
      const l = [];
      p[2].forEach(function (b) { let n; do n = Array.isArray(b) ? alea.entier(b[0], b[1]) : alea.entier(1, 15); while (l.indexOf(n) >= 0); l.push(n); });
      let signes, ops, somme;
      do {
        signes = hasard(p[0]);
        ops = hasard(p[1]);
        somme = signes.map(function (s, i) { return i && ops[i - 1] === '-' ? OPPOSE[s] : s; });
      } while (somme.indexOf('+') < 0 || somme.indexOf('-') < 0);
      const ecrit = function (s) { return l.map(function (n, i) { return s[i] === '-' ? -n : n; }); };
      return { nom: LETTRES[numero - 1], nombres: ecrit(signes), ops: ops, termes: ecrit(somme) };
    },
    noms: function (q) { return q.termes.map(function (n, i) { return 't' + (i + 1); }); },
    totaux: function (q) { const t = [1, -1].map(function (s) { return q.termes.reduce(function (a, n) { return n * s > 0 ? a + n * s : a; }, 0); }); return t.concat(t[0] - t[1]); },
    lus: function (q, r) {
      const noms = exo.noms(q);
      return MEP.sommesRelatifs.lireTout(r, noms.concat(['positifs', 'negatifs', 'resultat']), function (n) { return n === 'positifs' || n === 'negatifs' ? {} : { plus: 'exige' }; });
    },
    fautes: function (q, r) {
      const v = exo.lus(q, r).valeurs, t = exo.totaux(q), f = exo.noms(q).filter(function (n, i) { return !v[n].egale(q.termes[i]); });
      if (!v.positifs.moins(v.negatifs).egale(t[2])) { // une autre écriture de même valeur est admise, comme dans l'original
        if (!v.positifs.egale(t[0])) f.push('positifs');
        if (!v.negatifs.egale(t[1])) f.push('negatifs');
      }
      return f.concat(v.resultat.egale(t[2]) ? [] : ['resultat']);
    },
    verifier: function (q, r) { return exo.lus(q, r).code || (/[+−]/.test(r.positifs + r.negatifs) ? 'double' : '') || MEP.sommesRelatifs.compter(exo.fautes(q, r).length); },
    solution: function (q) {
      const S = MEP.sommesRelatifs, t = exo.totaux(q), s = {};
      exo.noms(q).forEach(function (n, i) { s[n] = S.signe(q.termes[i]); });
      return Object.assign(s, { positifs: String(t[0]), negatifs: String(t[1]), resultat: S.signe(t[2]) });
    },
    explication: function (q) {
      const S = MEP.sommesRelatifs, h = MEP.html, t = exo.totaux(q), l = [];
      q.ops.forEach(function (o, i) { if (o === '-') l.push('Soustraire ' + S.affiche(q.nombres[i + 1]) + ', c’est ajouter son opposé ' + S.affiche(q.termes[i + 1]) + '.'); });
      l.push(q.nom + ' = ' + q.termes.map(S.affiche).join(' + ') + ' = (+' + t[0] + ') + (−' + t[1] + ') = ' + S.signe(t[2]) + '.');
      return l.map(function (x) { return h('p', {}, x); });
    },
    consigne: function (q, champ) {
      const S = MEP.sommesRelatifs, h = MEP.html, noms = exo.noms(q), mince = function (n) { return S.etroit(champ(n), 58); };
      const calcul = q.nombres.map(function (n, i) { return (i ? q.ops[i - 1] === '-' ? ' − ' : ' + ' : '') + S.affiche(n); }).join('');
      return [h('p', {}, 'Complète pour effectuer le calcul.')].concat(S.lignes([[q.nom, calcul],
        [q.nom, noms.map(function (n, i) { return S.bloc([i ? ' + ( ' : '( ', mince(n), ' )']); })],
        [q.nom, [S.bloc(['(+ ', mince('positifs'), ' )']), S.bloc([' + (− ', mince('negatifs'), ' )'])]], [q.nom, [champ('resultat')]]]));
    },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(['+', '−']), max: 4, champs: function (q) {
      const c = {};
      exo.noms(q).forEach(function (n, i) { c[n] = { etiquette: 'Terme ' + (i + 1) + ' avec son signe' }; });
      return Object.assign(c, { positifs: { etiquette: 'Total des positifs' }, negatifs: { etiquette: 'Total des négatifs, sans le signe' }, resultat: { etiquette: 'Résultat avec son signe' } });
    } },
    exemples: function (q) {
      const s = exo.solution(q), t = exo.totaux(q), change = function (o) { return Object.assign({}, s, o); };
      const rates = Object.keys(s).filter(function (n) { return n !== 'negatifs'; }).concat('negatifs').map(function (n, i, noms) { // un champ faux, deux champs faux…
        const o = {};
        noms.slice(0, i + 1).forEach(function (m) { o[m] = m === 'negatifs' ? '0' : m === 'positifs' ? '999' : '+99'; });
        return [change(o), 'e' + (i + 1)];
      });
      return rates.concat([[change({ t1: s.t1.slice(1) }), 'signe'], [change({ t2: (s.t2[0] === '+' ? '−' : '+') + s.t2.slice(1) }), 'e1'], [change({ positifs: String(t[0] + 1), negatifs: String(t[1] + 1) }), 'juste'],
        [change({ positifs: String(t[0] + 1) }), 'e1'], [change({ positifs: '+' + t[0] }), 'double'], [change({ negatifs: '−' + t[1] }), 'double'], [change({ t1: '+99', resultat: '+98' }), 'e2'], [change({ resultat: '' }), 'incomplet'], [change({ t1: '+−3' }), 'ecriture'], [change({ positifs: '0' + s.positifs }), 'zeros']]);
    },
    aide: function (zone) {
      const h = MEP.html, l = function (t) { return h('li', {}, t); };
      zone.append(h('p', {}, 'Exemple : A = (+7) + (−12) − (−11) − (+4)'), h('ol', {}, [
        l('On transforme les soustractions en additions. Le premier terme ne change pas. (−12) est ajouté : il ne change pas. (−11) et (+4) sont soustraits : on ajoute leurs opposés. A = (+7) + (−12) + (+11) + (−4).'),
        l('On calcule la somme des positifs, 7 + 11 = 18, et celle des négatifs, 12 + 4 = 16. A = (+18) + (−16).'),
        l('On ajoute un nombre positif et un nombre négatif : A = +2.')]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
