/*
 * 3N2s5ex2.js — « Application (à trous) »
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
    id: '3N2s5ex2',
    titre: 'Application (à trous)',
    questions: 5,
    essais: 2,
    modules: ['equations', 'nombres-reels', 'expressions', 'formules', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs', 'exercices/communs/3N2s4equations'],
    get remarques() { return Object.assign({ permute: 'Tu as permuté les deux solutions ! Échange tes deux réponses.' }, MEP.equations3N2.REMARQUES); },
    get messages() { const m = MEP.equations3N2.MESSAGES; return { equation: 'Les deux équations sont à revoir : écris un facteur du produit dans chaque zone !', faux: 'Corrige tes erreurs !', approche: m.approche, approches: m.approches }; },

    tirer: function (numero, alea) {
      const q = MEP.equations3N2.tirerProduit(numero, alea);
      return Object.assign(q, { solution: { e1: q.facteurs[0], e2: q.facteurs[1], s1: q.s[0], s2: q.s[1] } });
    },
    consigne: function (q, champ) {
      const p = MEP.identites3N2.p, ligne = function (l) { return MEP.html('p', {}, l); }, f = MEP.formule;
      return [p('Pour résoudre l’équation $' + q.e + '$, on utilise la propriété :'), p('$A×B=0$ équivaut à $A=0$ ou $B=0$.'), ligne(['On obtient alors : ', champ('e1'), f(' = 0'), ' ou ', champ('e2'), f(' = 0')]), ligne(['On a donc : ', f('x = '), champ('s1'), ' ou ', f('x = '), champ('s2')]), p('Écris chaque solution sous la forme d’un nombre entier, d’un nombre décimal ou d’une fraction simplifiée.')];
    },
    saisie: { type: 'expressions', lettres: ['x'], avec: ['/', ','], sans: ['²', '×'], champs: { e1: { max: 12, etiquette: 'Première équation' }, e2: { max: 12, etiquette: 'Deuxième équation' }, s1: { max: 9, etiquette: 'Première solution' }, s2: { max: 9, etiquette: 'Deuxième solution' } } },
    juger: function (q, r) { // { code, fautes }
      const E = MEP.equations3N2, noms = ['e1', 'e2', 's1', 's2'], pleins = noms.filter(function (n) { return !!(r[n] || '').trim(); }), dire = function (c, f) { return { code: c, fautes: f || [] }; };
      if (pleins.length < 4) return dire(pleins.length ? 'incomplet' : 'vide');
      const mal = ['e1', 'e2'].filter(function (n) { return MEP.lireFormule(r[n]).code || !MEP.polynome(r[n]); });
      if (mal.length) return dire('ecriture', mal);
      // Une équation est juste si elle a la même solution que « facteur = 0 » : x+3 = 0 ou −x−3 = 0
      const rang = function (n) { return [0, 1].filter(function (i) { return MEP.comparerExpressions(r[n], q.facteurs[i], { proportionnelle: true }).code === 'juste'; }); }, a = rang('e1'), b = rang('e2');
      const ordre = a[0] === 1 || b[0] === 0 ? [1, 0] : [0, 1], fautes = [];
      if (a[0] !== ordre[0]) fautes.push('e1');
      if (b[0] !== ordre[1]) fautes.push('e2');
      const lus = ['s1', 's2'].map(function (n, i) { return E.nombre(r[n], q.s[ordre[i]]); }), envers = ['s1', 's2'].map(function (n, i) { return E.nombre(r[n], q.s[ordre[1 - i]]); });
      if (!fautes.length && envers[0] === 'juste' && envers[1] === 'juste') return dire('permute', ['s1', 's2']);
      const ecrit = lus.concat(envers).filter(function (c) { return c in E.REMARQUES; })[0];
      if (ecrit) return dire(ecrit, ['s1', 's2'].filter(function (n, i) { return lus[i] === ecrit || envers[i] === ecrit; }));
      const faux = ['s1', 's2'].filter(function (n, i) { return lus[i] !== 'juste'; }), pres = lus.filter(function (c) { return c === 'approche'; }).length;
      if (fautes.length) return dire(fautes.length === 2 ? 'equation' : 'faux', fautes.concat(faux));
      return !faux.length ? dire('juste') : dire(pres < faux.length ? 'faux' : pres === 2 ? 'approches' : 'approche', faux);
    },
    verifier: function (q, r) { return exo.juger(q, r).code; },
    fautes: function (q, r) { return exo.juger(q, r).fautes; },
    autresJustes: function (q) { return [{ e1: q.facteurs[1], e2: q.facteurs[0], s1: q.s[1], s2: q.s[0] }, Object.assign({}, q.solution, { e1: MEP.developper('−(' + q.facteurs[0] + ')') })]; },
    exemples: function (q) {
      const s = q.solution, E = MEP.equations3N2, a = function (o) { return Object.assign({}, s, o); }, f = E.fraction(s.s1), pres = function (v) { return MEP.reel(v + '+0,01').arrondi(3).texte(); };
      const l = [[a({ e1: '' }), 'incomplet'], [a({ e1: 'x+' }), 'ecriture'], [a({ s1: s.s2, s2: s.s1 }), 'permute'], [a({ s1: '3/0' }), 'denominateur_nul'], [a({ s1: '01' }), 'zeros'], [a({ s1: '137' }), 'faux'], [a({ e1: 'x', e2: 'x' }), 'equation'], [a({ e1: s.e2 }), 'faux'], [a({ s1: pres(s.s1) }), 'approche'], [a({ s1: pres(s.s1), s2: pres(s.s2) }), 'approches'], [a({ s1: E.double(s.s1) }), f.d === '1' ? 'entier' : 'non_simplifie']];
      if (f.d !== '1') l.push([a({ s1: E.oppose(f.n) + '/−' + f.d }), f.n[0] === '−' ? 'denominateur' : 'moins_un']);
      return l;
    },
    explication: function (q) { return MEP.equations3N2.explication(q); },
    aide: function (zone) {
      const p = MEP.identites3N2.p;
      zone.append(p('On écrit que chaque facteur peut être égal à $0$, puis on résout les deux équations.'), p('Exemple : $(11x+4)(12−x)=0$'), p('$11x+4=0$ ou $12−x=0$'), p('$11x=−4$ ou $x=12$'), p('$x=−4/11$ ou $x=12$'), p('Attention : $−0,36$ est une valeur approchée de $−4/11$. Il faut écrire la valeur exacte.'));
    }
  };
  exo.solution = function (q) { return q.solution; };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
