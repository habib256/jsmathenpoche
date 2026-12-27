/*
 * calculatrice.js — outil : calculatrice à quatre opérations
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// exo.outils: ['calculatrice']. Calculs exacts ; la multiplication et la division sont prioritaires.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.outils = MEP.outils || {};

  // Renvoie { texte, exact } ; un quotient non décimal est arrondi à 8 chiffres après la virgule.
  MEP.calculer = function (expression) {
    const jetons = expression.replace(/\s/g, '').match(/\d+(?:,\d+)?|[+−×÷]/g) || [];
    if (jetons.join('') !== expression.replace(/\s/g, '') || jetons.length % 2 === 0) return null;
    const termes = [[1, MEP.quotient(jetons[0])]];
    for (let i = 1; i < jetons.length; i += 2) {
      if (!/^[+−×÷]$/.test(jetons[i]) || !/^\d/.test(jetons[i + 1])) return null;
      const n = MEP.quotient(jetons[i + 1]), dernier = termes[termes.length - 1];
      if (jetons[i] === '+' || jetons[i] === '−') termes.push([jetons[i] === '+' ? 1 : -1, n]);
      else if (jetons[i] === '×') dernier[1] = dernier[1].fois(n);
      else if (n.egale(0)) return { texte: 'Division par zéro impossible', exact: false };
      else dernier[1] = dernier[1].divise(n);
    }
    const total = termes.reduce(function (s, t) { return t[0] > 0 ? s.plus(t[1]) : s.moins(t[1]); }, MEP.quotient(0));
    const d = total.decimal();
    if (d) return { texte: d.texte(), exact: true };
    const huit = BigInt(100000000), proche = MEP.decimal(total.num * huit * BigInt(10) / total.den, 9).arrondi(8);
    return { texte: proche.texte(), exact: false };
  };

  MEP.outils.calculatrice = {
    titre: 'Calculatrice',
    creer: function (zone) {
      const h = MEP.html;
      let expression = '', fini = false;
      const calcul = h('div', { 'class': 'calcul' }), resultat = h('div', { 'class': 'resultat', role: 'status' });
      const afficher = function (t) { calcul.textContent = expression || '0'; resultat.textContent = t || ''; };
      const appuyer = function (t) {
        if (t === 'C') { expression = ''; fini = false; afficher(); return; }
        if (t === '⌫') { expression = expression.slice(0, -1); fini = false; afficher(); return; }
        if (t === '=') {
          const r = MEP.calculer(expression);
          fini = !!r;
          afficher(r ? (/^[−\d]/.test(r.texte) ? (r.exact ? '= ' : '≈ ') : '') + r.texte : 'Calcul incomplet');
          return;
        }
        const signe = /[+−×÷]/.test(t);
        if (fini && signe) { // on continue avec un résultat exact et positif
          const r = MEP.calculer(expression);
          if (r.exact && r.texte[0] !== '−') expression = r.texte.replace(/\s/g, '');
        } else if (fini) expression = '';
        fini = false;
        if (signe && (!expression || /[+−×÷,]$/.test(expression))) { afficher(); return; }
        if (t === ',' && !/(^|[+−×÷])\d+$/.test(expression)) { afficher(); return; }
        if (expression.length < 40) expression += t;
        afficher();
      };
      const touches = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', ',', '=', '+', 'C', '⌫'];
      const noms = { '÷': 'divisé par', '×': 'multiplié par', '−': 'moins', '+': 'plus', '=': 'égale', 'C': 'Tout effacer', '⌫': 'Effacer', ',': 'virgule' };
      zone.append(h('div', { 'class': 'ecran' }, [calcul, resultat]), h('div', { 'class': 'calculatrice' }, touches.map(function (t) {
        const b = h('button', { type: 'button', 'class': 'touche' + (t === 'C' || t === '⌫' ? ' double' : ''), clic: function () { appuyer(t); } }, t);
        if (noms[t]) b.setAttribute('aria-label', noms[t]);
        return b;
      })));
      afficher();
      return function (e) {
        const t = { '*': '×', '/': '÷', '-': '−', '.': ',', Enter: '=', Backspace: '⌫', Escape: 'C' }[e.key] || e.key;
        if (touches.indexOf(t) < 0) return false;
        appuyer(t);
        return true;
      };
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
