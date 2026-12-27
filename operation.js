/*
 * operation.js — opérations posées en colonnes
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Prépare une opération posée : les cases, l'ordre de saisie, la solution et le dessin.
//   const op = MEP.addition(['345', '67'], { retenues: true });
//   saisie : { type: 'champs', touches: MEP.TOUCHES.entier, champs: op.champs, ordre: op.ordre, avance: true }
//   consigne : (q, champ) => q.op.dessin(champ)   ;   solution : q => q.op.solution
// Les retenues sont facultatives : jamais exigées, jamais comptées fausses. MEP.fautesOperation(op, reponse) -> cases fausses.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};

  // lignes : tableau de lignes ; une cellule est '' (vide), un texte, ou { champ: 'nom' }.
  // Une ligne peut avoir la classe 'trait' (barre au-dessus). virgules : colonnes suivies d'une virgule.
  MEP.grille = function (lignes, champ, virgules) {
    const h = MEP.html;
    return h('table', { 'class': 'operation', role: 'presentation' }, lignes.map(function (l) {
      return h('tr', { 'class': l.classe || '' }, l.cellules.map(function (c, i) {
        const contenu = c && c.champ ? champ(c.champ) : String(c === undefined ? '' : c);
        const v = (virgules || []).indexOf(i) >= 0 && l.virgule !== false && c !== '' ? ' virgule' : '';
        return h('td', { 'class': (c && c.champ ? '' : 'imprime') + v }, contenu);
      }));
    }));
  };

  // Chiffres d'un décimal alignés : tableau de « entiers » + « decimales » cases ('' à gauche).
  const chiffres = function (n, entiers, decimales) {
    const t = MEP.nb(n), d = t.decimales, s = t.entier.toString().padStart(d + 1, '0');
    const e = s.slice(0, s.length - d), f = s.slice(s.length - d);
    return e.padStart(entiers, ' ').split('').concat(decimales ? f.padEnd(decimales, ' ').split('') : []).map(function (c) { return c === ' ' ? '' : c; });
  };
  const larg = function (n) { const t = MEP.nb(n); return Math.max(1, t.entier.toString().length - t.decimales); };
  const construire = function (o) { // o : lignes imprimées, résultat, retenues { colonne: chiffre }
    const entiers = Math.max.apply(null, o.termes.concat(o.resultat).map(larg)), dec = Math.max.apply(null, o.termes.concat(o.resultat).map(function (t) { return MEP.nb(t).decimales; }));
    const n = entiers + dec, champs = {}, ordre = [], solution = {}, lignes = [];
    const virgules = dec ? [entiers] : []; // colonne 0 : le signe
    if (o.retenues) {
      const l = [''];
      for (let c = 0; c < n - 1; c++) {
        const rang = n - 1 - c, nom = 'retenue' + rang;
        champs[nom] = { max: 1, classe: 'chiffre retenue', facultatif: true, etiquette: 'Retenue, colonne ' + (rang + 1) + ' en partant de la droite' };
        solution[nom] = o.retenues[rang] ? String(o.retenues[rang]) : '';
        l.push({ champ: nom });
      }
      lignes.push({ cellules: l.concat(''), virgule: false });
    }
    o.termes.forEach(function (t, i) { lignes.push({ cellules: [i ? o.signe : ''].concat(chiffres(t, entiers, dec)) }); });
    const r = [''];
    chiffres(o.resultat, entiers, dec).forEach(function (c, i) {
      const nom = 'chiffre' + (n - 1 - i);
      champs[nom] = { max: 1, classe: 'chiffre', etiquette: 'Résultat, colonne ' + (n - i) + ' en partant de la droite' };
      solution[nom] = c || '0';
      r.push({ champ: nom });
    });
    lignes.push({ cellules: r, classe: 'trait' });
    for (let k = 0; k < n; k++) ordre.push('chiffre' + k);
    return { champs: champs, ordre: ordre, solution: solution, resultat: MEP.nb(o.resultat), dessin: function (champ) { return MEP.grille(lignes, champ, virgules); } };
  };

  // Le nombre de cases du résultat est celui de ses chiffres, comme dans l'original.
  MEP.addition = function (termes, options) {
    const total = termes.reduce(function (s, t) { return s.plus(t); }, MEP.nb(0)), dec = Math.max.apply(null, termes.map(function (t) { return MEP.nb(t).decimales; }));
    const retenues = {};
    let r = 0;
    for (let k = 0; k < 20; k++) { // rang k en partant de la droite
      const s = termes.reduce(function (x, t) { return x + MEP.nb(t).chiffre(k - dec); }, r);
      r = Math.floor(s / 10);
      if (r) retenues[k + 1] = r;
    }
    return construire({ termes: termes, resultat: total, signe: '+', retenues: options && options.retenues ? retenues : null });
  };
  MEP.soustraction = function (a, b) { return construire({ termes: [a, b], resultat: MEP.nb(a).moins(b), signe: '−' }); };

  // Multiplication de deux entiers : une ligne par chiffre du multiplicateur, puis le total.
  MEP.multiplication = function (a, b) {
    const x = MEP.nb(a), y = MEP.nb(b), total = x.fois(y), mots = y.entier.toString().split('').reverse(), n = total.entier.toString().length;
    const champs = {}, solution = {}, ordre = [], lignes = [];
    const ligne = function (texte, signe) { const c = texte.padStart(n, ' ').split('').map(function (v) { return v === ' ' ? '' : v; }); return [signe].concat(c); };
    const aRemplir = function (valeur, prefixe, zeros, classe, signe) {
      const t = valeur.entier.toString() + '0'.repeat(zeros), cellules = [signe];
      for (let i = 0; i < n; i++) {
        const rang = n - 1 - i;
        if (rang >= t.length) { cellules.push(''); continue; }
        const nom = prefixe + rang;
        champs[nom] = { max: 1, classe: 'chiffre', etiquette: 'Colonne ' + (rang + 1) + ' en partant de la droite' };
        solution[nom] = t[t.length - 1 - rang];
        cellules.push({ champ: nom });
      }
      for (let r = 0; r < t.length; r++) ordre.push(prefixe + r);
      lignes.push({ cellules: cellules, classe: classe });
    };
    lignes.push({ cellules: ligne(x.entier.toString(), '') }, { cellules: ligne(y.entier.toString(), '×') });
    if (mots.length > 1) mots.forEach(function (c, i) { if (c !== '0') aRemplir(x.fois(Number(c)), 'partiel' + i + '_', i, i ? '' : 'trait', i ? '+' : ''); });
    aRemplir(total, 'chiffre', 0, 'trait', '');
    return { champs: champs, ordre: ordre, solution: solution, resultat: total, dessin: function (champ) { return MEP.grille(lignes, champ); } };
  };

  // Division euclidienne en potence : quotient et reste à compléter.
  MEP.division = function (a, b) {
    const qr = MEP.nb(a).euclide(b), q = qr[0].texte(0, false), r = qr[1].texte(0, false), h = MEP.html;
    return {
      champs: { quotient: { max: q.length + 1, etiquette: 'Quotient' }, reste: { max: MEP.nb(b).texte(0, false).length + 1, etiquette: 'Reste' } },
      ordre: ['quotient', 'reste'], solution: { quotient: q, reste: r }, resultat: qr[0],
      dessin: function (champ) {
        return h('table', { 'class': 'operation potence', role: 'presentation' }, [
          h('tr', {}, [h('td', {}, MEP.nb(a).texte()), h('td', { 'class': 'diviseur' }, MEP.nb(b).texte())]),
          h('tr', {}, [h('td', {}, champ('reste')), h('td', { 'class': 'quotient' }, champ('quotient'))])]);
      }
    };
  };

  MEP.fautesOperation = function (op, reponse) {
    return Object.keys(op.solution).filter(function (n) { return !op.champs[n].facultatif && reponse[n] !== op.solution[n]; });
  };
  MEP.vides = function (op, reponse) { // cases obligatoires encore vides
    return Object.keys(op.solution).filter(function (n) { return !op.champs[n].facultatif && !reponse[n]; });
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
