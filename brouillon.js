/*
 * brouillon.js — outil : brouillon de calcul, avec fractions, jamais noté ni enregistré
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// exo.outils : ['brouillon'] ; réglages facultatifs, exo.brouillon (objet, ou fonction(question)) :
//   lettres  touches de lettres : ['x']          avec  touches ajoutées : ['π', '^', '[', ']', '≈', '<', '>', 'cos(', …]
//   sans     touches retirées : ['√', '²']        lignes  nombre de lignes au plus (12)
// Les lignes restent là si l'élève ferme puis rouvre le brouillon ; elles s'effacent à la question suivante.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.outils = MEP.outils || {};
  MEP.declarer('brouillon', { requiert: ['syntaxe', 'formules', 'calculatrice-scientifique-ligne'], styles: ['calculatrice-scientifique', 'brouillon'] });
  if (MEP.FICHIERS_OUTILS) MEP.FICHIERS_OUTILS.brouillon = 'brouillon';

  // Les touches que l'on peut retirer sont à la fin : le pavé des chiffres ne bouge jamais.
  const TOUCHES = ['7', '8', '9', '÷', '(', ')', '4', '5', '6', '×', 'fraction', '=', '1', '2', '3', '−', '◄', '►', '0', ',', '⌫', '+', '²', '√'];
  const NOMS = { '÷': 'divisé par', '×': 'multiplié par', '−': 'moins', '+': 'plus', '=': 'égale', ',': 'virgule', '(': 'ouvrir la parenthèse', ')': 'fermer la parenthèse', '²': 'au carré', '√': 'racine carrée', '^': 'exposant', 'π': 'pi', fraction: 'Fraction' };
  const CLAVIER = { '*': '×', ':': '÷', '-': '−', '.': ',', '/': '/' };
  let memoire = null;

  MEP.outils.brouillon = {
    titre: 'Brouillon',
    creer: function (zone, exo, q) {
      const h = MEP.html, b = exo && exo.brouillon, reglages = (typeof b === 'function' ? b(q) : b) || {}, max = reglages.lignes || 12;
      const touches = TOUCHES.concat(reglages.lettres || [], reglages.avec || []).filter(function (t) { return (reglages.sans || []).indexOf(t) < 0; });
      if (!memoire || memoire.question !== q || memoire.exo !== exo) memoire = { question: q, exo: exo, lignes: [MEP.creerLigne()], rang: 0 };
      const m = memoire, feuille = h('div', { 'class': 'feuille', role: 'group', 'aria-label': 'Lignes du brouillon' });
      const actuelle = function () { return m.lignes[m.rang]; };

      const montrer = function (i) { MEP.montrerLigne(feuille.children[i], m.lignes[i], 'Ligne ' + (i + 1), i === m.rang); };
      const aller = function (i) { const a = m.rang; m.rang = i; if (a !== i && feuille.children[a]) montrer(a); montrer(i); };
      const voir = function () { // sans faire défiler la page
        const e = feuille.children[m.rang], bas = e.offsetTop - feuille.offsetTop + e.offsetHeight;
        if (bas > feuille.scrollTop + feuille.clientHeight) feuille.scrollTop = bas - feuille.clientHeight;
        if (e.offsetTop - feuille.offsetTop < feuille.scrollTop) feuille.scrollTop = e.offsetTop - feuille.offsetTop;
      };
      const refaire = function () {
        MEP.vider(feuille);
        m.lignes.forEach(function (ligne, i) {
          const e = h('div', { 'class': 'ligne-formule', role: 'textbox', 'aria-readonly': 'true', tabindex: '0' });
          e.addEventListener('focus', function () { if (m.rang !== i) aller(i); });
          // Prendre le focus dès l'appui redessinerait la ligne sous le doigt : l'appui serait perdu.
          e.addEventListener('mousedown', function (ev) { ev.preventDefault(); });
          e.addEventListener('click', function (ev) { MEP.toucherLigne(e, ligne, ev); aller(i); e.focus(); });
          feuille.append(e);
          montrer(i);
        });
        nouvelle.disabled = m.lignes.length >= max;
        voir();
      };
      const ajouterLigne = function () {
        if (m.lignes.length >= max) return;
        m.lignes.splice(++m.rang, 0, MEP.creerLigne());
        refaire();
      };
      const enlever = function () {
        if (actuelle().enlever()) montrer(m.rang);
        else if (actuelle().vide() && m.lignes.length > 1) { // ligne vide : elle disparaît
          m.lignes.splice(m.rang, 1);
          m.rang = Math.max(0, m.rang - 1);
          actuelle().placer(Infinity);
          refaire();
        }
      };
      const ecrire = function (t) { actuelle().inserer(t); montrer(m.rang); voir(); };
      const decaler = function (d) { actuelle().decaler(d); montrer(m.rang); };
      const verticale = function (d) { // numérateur ou dénominateur d'abord, puis la ligne voisine
        if (actuelle()[d < 0 ? 'monter' : 'descendre']()) montrer(m.rang);
        else if (m.lignes[m.rang + d]) { aller(m.rang + d); voir(); }
      };
      const touche = function (libelle, nom, classe, clic, code) {
        return h('button', { type: 'button', 'class': 'touche ' + classe, 'aria-label': nom, 'data-touche': code, clic: clic }, libelle);
      };
      const libelle = function (t) {
        if (t === 'fraction') return h('span', { 'class': 'fraction' }, [h('span', { 'class': 'num' }, 'a'), h('span', { 'class': 'den' }, 'b')]);
        if (t === '²' || t === '^') return h('span', {}, ['x', h('sup', {}, t === '²' ? '2' : 'n')]);
        return t.replace(/\($/, '') || t;
      };
      const gestes = { '◄': ['Curseur à gauche', function () { decaler(-1); }], '►': ['Curseur à droite', function () { decaler(1); }], '⌫': ['Effacer', enlever] };
      const grille = touches.map(function (t) {
        return gestes[t] ? touche(t, gestes[t][0], '', gestes[t][1], t) : touche(libelle(t), NOMS[t] || t.replace(/(.)\($/, '$1'), '', function () { ecrire(t); }, t);
      });
      const nouvelle = touche('Nouvelle ligne', 'Nouvelle ligne', 'mot', ajouterLigne, 'ligne');
      grille.push(nouvelle, touche('Tout effacer', 'Tout effacer', 'mot', function () { m.lignes = [MEP.creerLigne()]; m.rang = 0; refaire(); }, 'tout'));
      zone.append(feuille, h('div', { 'class': 'touches-brouillon', role: 'group', 'aria-label': 'Touches du brouillon' }, grille));
      refaire();
      MEP.saisirLigne(feuille.children[m.rang]);

      return function (e) {
        if (e.key === 'Enter') { ajouterLigne(); return true; }
        if (e.key === 'Backspace') { enlever(); return true; }
        if (/^Arrow(Left|Right)$/.test(e.key)) { decaler(e.key === 'ArrowLeft' ? -1 : 1); return true; }
        if (/^Arrow(Up|Down)$/.test(e.key)) { verticale(e.key === 'ArrowUp' ? -1 : 1); return true; }
        let t = CLAVIER[e.key] || MEP.toucheLigne(e);
        if (t === 'F' && touches.indexOf('F') < 0) t = 'fraction'; // touche de l'original
        if (t === 'r' && touches.indexOf('r') < 0) t = '√';
        if (t === 'p' && touches.indexOf('p') < 0) t = 'π';
        if (gestes[t] || touches.indexOf(t === '/' ? 'fraction' : t) < 0) return t.length === 1 && t !== ' '; // jamais dans la réponse de l'exercice
        ecrire(t);
        return true;
      };
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
