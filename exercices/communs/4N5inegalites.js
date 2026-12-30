/*
 * 4N5inegalites.js — inégalités et encadrements à écrire (4N5)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Une question a des lignes : q.l = [{ genre, e, but }]. but : la relation attendue ('5<x+3<9'), en écriture de syntaxe.js.
//   genre 'entiere' : l'élève écrit toute la relation (champ r0, r1…) ;
//   genre 'bornes'  : il écrit « 12< » avant e (champ g0) et « <15 » après (champ d0) ;
//   genre 'fin'     : il écrit « >7 » après e (champ f0) ;
//   genre 'signe'   : il choisit < ou > (champ s0) ; but est alors ce signe.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const RELATION = /[<>≤≥]/, NOMBRE = /^−?\d+(,\d+)?$/;
  const LETTRE = { entiere: 'r', fin: 'f', signe: 's' };
  const noms = function (l, i) { return l.genre === 'bornes' ? ['g' + i, 'd' + i] : [LETTRE[l.genre] + i]; };
  const mot = function (l) { return l.mot ? 'T' : l.e; }; // « aire » : un nom, remplacé par une seule lettre

  const I = MEP.ineg = {
    n: function (x) { return MEP.saisi(x).replace(/\s/g, ''); }, // nombre exact ou entier : « −2,5 »
    p: function (x) { const t = I.n(x); return t[0] === '−' ? '(' + t + ')' : t; },
    op: function (x) { const t = I.n(x); return t[0] === '−' ? t : '+' + t; }, // « +3 » ou « −3 »
    // Texte où $…$ est une formule de syntaxe.js et {nom} un champ.
    contenu: function (t, champ) {
      const l = [];
      t.split(/(\$[^$]*\$)/).forEach(function (x, i) {
        if (i % 2) l.push(MEP.html('span', x.length < 34 ? { style: 'white-space:nowrap' } : {}, MEP.formule(x.slice(1, -1), champ)));
        else x.split(/\{(\w+)\}/).forEach(function (y, j) { if (j % 2) l.push(champ(y)); else if (y) l.push(MEP.typographie(y)); });
      });
      return l;
    },
    para: function (t, champ, classe) { return MEP.html('p', classe ? { 'class': classe } : {}, I.contenu(t, champ)); },
    blocs: function (l) { return l.map(function (t) { return MEP.html('span', { style: 'display:block;margin-top:4px' }, I.contenu(t)); }); },
    liste: function (l, ordre) { return MEP.html(ordre ? 'ol' : 'ul', {}, l.map(function (t) { return MEP.html('li', {}, I.contenu(t)); })); },

    remarques: function (vide) {
      return { vide: vide, incomplet: 'Il faut compléter toutes les zones de saisie !', relation: 'Il faut utiliser les signes < ou > !', ecriture: 'Ta réponse est mal écrite !', parenthese: 'Il manque une parenthèse !',
        signes: 'Deux signes à la suite : il manque des parenthèses !', calcul: 'Termine les calculs : chaque borne doit être un seul nombre !', imprecise: 'C’est correct, mais ce n’est pas assez précis !' };
    },
    messages: { faux: 'Faux !', sens: 'Faux ! Regarde bien le sens des inégalités !', equivalente: 'Faux ! Ce n’est pas l’expression demandée !' },

    // Une relation écrite par l'élève, comparée à celle attendue. e : l'expression encadrée, qui ne compte pas comme une borne.
    comparer: function (reponse, but, e) {
      if (!RELATION.test(reponse)) return 'relation';
      const code = MEP.comparerEgalites(reponse.replace(/°/g, ''), but.replace(/°/g, '')).code; // cos(35°) : le signe ° n'est pas dans la grammaire
      if (code === 'juste' || code === 'imprecise') {
        const reste = reponse.split(RELATION).filter(function (m) { return !NOMBRE.test(m); });
        if (reste.length !== 1) return 'calcul';
      }
      return code;
    },
    codes: function (q, r) { // un code par ligne
      return q.l.map(function (l, i) {
        const v = noms(l, i).map(function (k) { return r[k] || ''; });
        if (v.every(function (t) { return !t; })) return 'vide';
        if (v.some(function (t) { return !t; })) return 'incomplet';
        if (l.genre === 'signe') return v[0] === l.but ? 'juste' : 'faux';
        if (l.genre === 'entiere') return I.comparer(v[0], l.but, l.e);
        if (l.genre === 'fin') return RELATION.test(v[0][0]) ? I.comparer(l.e + v[0], l.but, l.e) : 'relation';
        if (!RELATION.test(v[0].slice(-1)) || !RELATION.test(v[1][0])) return 'relation';
        return I.comparer(v[0] + mot(l) + v[1], l.but, mot(l));
      });
    },
    verifier: function (q, r) {
      const codes = I.codes(q, r), a = function (c) { return codes.indexOf(c) >= 0; };
      if (codes.every(function (c) { return c === 'vide'; })) return 'vide';
      if (a('vide')) return 'incomplet';
      const gratuit = ['incomplet', 'relation', 'ecriture', 'parenthese', 'signes'].filter(a)[0];
      if (gratuit) return gratuit;
      const fautes = codes.filter(function (c) { return ['juste', 'calcul', 'imprecise'].indexOf(c) < 0; });
      if (fautes.length) return fautes.every(function (c) { return c === fautes[0]; }) && I.messages[fautes[0]] ? fautes[0] : 'faux';
      return a('calcul') ? 'calcul' : a('imprecise') ? 'imprecise' : 'juste';
    },
    fautes: function (q, r) {
      const codes = I.codes(q, r);
      return q.l.reduce(function (s, l, i) { return codes[i] === 'juste' ? s : s.concat(noms(l, i)); }, []);
    },
    solution: function (q) {
      const s = {};
      q.l.forEach(function (l, i) {
        const k = noms(l, i);
        if (l.genre !== 'bornes') s[k[0]] = l.genre === 'fin' ? l.but.slice(l.e.length) : l.but;
        else { const m = l.but.split(mot(l)); s[k[0]] = m[0]; s[k[1]] = m[1]; }
      });
      return s;
    },
    // La même relation lue dans l'autre sens : 5<x<9 et 9>x>5.
    retournee: function (but) {
      const m = but.split(RELATION), s = but.match(/[<>]/g);
      return m.reverse().reduce(function (t, x, i) { return t + (s[0] === '<' ? '>' : '<') + x; });
    },
    autresJustes: function (q) {
      if (q.l.some(function (l) { return l.genre === 'signe' || l.genre === 'fin'; })) return [];
      return [I.solution({ l: q.l.map(function (l) { return Object.assign({}, l, { but: I.retournee(l.but) }); }) })];
    },
    exemples: function (q) {
      const s = I.solution(q), l = q.l[0], k = noms(l, 0), avec = function (o) { return Object.assign({}, s, o); }, un = function (v) { const o = {}; o[k[0]] = v; return avec(o); };
      if (l.genre === 'signe') return [[un(l.but === '<' ? '>' : '<'), 'faux']];
      const tourne = function (t) { return t.replace(/[<>]/g, function (x) { return x === '<' ? '>' : '<'; }); };
      const liste = [[un(s[k[0]].replace(/[<>]/g, '')), 'relation'], [un(s[k[0]] + '+'), 'ecriture']];
      if (l.genre === 'bornes') return liste.slice(0, 1).concat([[avec({ g0: tourne(s.g0), d0: tourne(s.d0) }), 'sens'], [un(s.g0.slice(0, -1) + '+0' + s.g0.slice(-1)), 'calcul'], [un('9999' + s.g0.slice(-1)), 'faux']]);
      liste.push([un(tourne(s[k[0]])), 'sens'], [un(s[k[0]] + '+0'), 'calcul']);
      return liste;
    },
    // Le pavé : lettres de la question, < et >.
    saisie: function (options) {
      return function (q) {
        if (q.l[0].genre === 'signe') {
          const champs = {};
          q.l.forEach(function (l, i) { champs['s' + i] = { choix: [['<', '<'], ['>', '>']], boutons: true, etiquette: 'Signe ' + (i + 1) }; });
          return { type: 'champs', champs: champs };
        }
        const champs = {};
        q.l.forEach(function (l, i) {
          noms(l, i).forEach(function (k) { champs[k] = { max: l.genre === 'entiere' ? 18 : 9, etiquette: k[0] === 'g' ? 'À gauche' : k[0] === 'd' ? 'À droite' : 'Ta réponse' + (q.l.length > 1 ? ' ' + (i + 1) : '') }; });
        });
        return Object.assign({ type: 'expressions', lettres: q.lettres || [], avec: ['<', '>'].concat(q.avec || []), sans: ['×', '(', ')'].concat(q.carre ? [] : ['²'], q.plus === false ? ['+'] : []), champs: champs }, options);
      };
    },
    lettre: function (alea) { return alea.un(['a', 'b', 'c', 'x', 'y', 'z']); },
    modules: ['champs', 'expressions', 'formules', 'nombres', 'exercices/communs/4N5inegalites']
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
