/*
 * 3N4s1ex3.js — « En fonction de… »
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
    id: '3N4s1ex3',
    titre: 'En fonction de…',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'exercices/communs/3N4s1systemes'],
    get remarques() { return S().remarques(['reduire']); },
    get messages() { return S().messages(['faux', 'echange', 'bocal', 'moitie', 'signe']); },
    preparer: function (alea) { return alea.melange([1, 2, 3, 4, 5]); },
    tirer: function (numero, alea, partie) {
      const s = S(), n = partie.serie[numero - 1], l = s.lettres(alea), x = l[0], y = l[1], X = '$' + x + '$', Y = '$' + y + '$', cas = 'Exprime en fonction de ' + X + ' et de ' + Y + ' ';
      let a, b, c = '', texte, nom, unite = '', dire, pieges;
      const deux = function (f, bon) { const t = s.jusqua(function () { return [f(), f()]; }, bon || function (u) { return u[0] !== u[1]; }); a = t[0]; b = t[1]; };
      if (n === 1) {
        deux(function () { return alea.entier(2, 9); });
        texte = ['J’achète ' + a + ' croissants et ' + b + ' chocolatines. On note ' + X + ' le prix d’un croissant et ' + Y + ' le prix d’une chocolatine, en euros.', cas + 'le prix à payer pour l’achat de ' + a + ' croissants et ' + b + ' chocolatines.'];
        nom = 'Prix à payer'; unite = ' €'; dire = a + ' croissants à ' + X + ' € et ' + b + ' chocolatines à ' + Y + ' € :';
      } else if (n === 2) {
        deux(function () { return alea.entier(2, 9); });
        texte = ['À la confiserie K-Lori, Alfred achète des bonbons à la menthe, vendus par sachets de ' + a + ' bonbons, et des bonbons à la fraise, vendus par sachets de ' + b + ' bonbons. On note ' + X + ' le nombre de sachets de bonbons à la menthe et ' + Y + ' le nombre de sachets de bonbons à la fraise.', cas + 'le nombre total de bonbons qu’il achète.'];
        nom = 'Nombre total de bonbons'; dire = X + ' sachets de ' + a + ' bonbons et ' + Y + ' sachets de ' + b + ' bonbons :';
      } else if (n === 3) {
        deux(function () { return 5 * alea.entier(2, 9); });
        c = 10 * alea.entier(10, 16);
        texte = ['Un bocal contient des billes rouges, de masse ' + a + ' g, et des billes vertes, de masse ' + b + ' g. Le bocal vide pèse ' + c + ' g. On note ' + X + ' le nombre de billes rouges et ' + Y + ' le nombre de billes vertes.', cas + 'la masse totale du bocal et des billes.'];
        nom = 'Masse totale'; unite = ' g'; dire = X + ' billes de ' + a + ' g, ' + Y + ' billes de ' + b + ' g et le bocal vide :'; pieges = [['bocal', s.l([[a, x], [b, y]])]];
      } else if (n === 4) {
        a = 3 * alea.entier(5, 9); b = s.d(3 * alea.entier(5, 8), 2);
        texte = ['Une agence de location de voitures propose le tarif suivant : ' + a + ' € par journée de location et ' + b + ' € par kilomètre parcouru. On note ' + X + ' le nombre de journées de location et ' + Y + ' le nombre de kilomètres parcourus.', cas + 'le prix à payer.'];
        nom = 'Prix de la location'; unite = ' €'; dire = X + ' journées à ' + a + ' € et ' + Y + ' km à ' + b + ' € :';
      } else {
        const t = s.jusqua(function () { return [4 * alea.entier(2, 11), 3 * alea.entier(2, 11)]; }, function (u) { return u[1] < u[0]; }), p = 2 * (t[0] + t[1]);
        a = 2; b = -2; c = p;
        texte = ['Un rectangle a pour longueur ' + t[0] + ' cm et pour largeur ' + t[1] + ' cm. On augmente sa longueur de ' + X + ' cm et on diminue sa largeur de ' + Y + ' cm.', cas + 'le périmètre du nouveau rectangle.'];
        nom = 'Périmètre du nouveau rectangle'; unite = ' cm'; dire = 'La longueur est $' + t[0] + '+' + x + '$ et la largeur est $' + t[1] + '−' + y + '$. Le périmètre est donc $2(' + t[0] + '+' + x + ')+2(' + t[1] + '−' + y + ')$ :';
        pieges = [['moitie', s.l([[1, x], [-1, y], [p / 2, '']])], ['signe', s.l([[2, x], [2, y], [p, '']])], ['signe', s.l([[-2, x], [2, y], [p, '']])]];
      }
      const v = s.l([[a, x], [b, y], [c || 0, '']]);
      return { n: n, lettres: l, reduireGratuit: true, bas: texte.concat(nom + ' : {r}' + unite), corr: [dire, { l: [[null, v]] }, 'L’ordre des termes ne compte pas.'],
        champs: [{ n: 'r', g: 'e', v: v, e: nom, f: 'faux', max: 14, p: (pieges || []).concat(n < 5 ? [['echange', s.l([[b, x], [a, y], [c || 0, '']])]] : []) }],
        textes: { echange: 'Tu as échangé ' + x + ' et ' + y + ' !', bocal: 'N’oublie pas la masse du bocal vide !', moitie: 'Le périmètre comprend deux longueurs et deux largeurs !' } };
    },
    aide: function (zone) {
      S().aide(zone, ['On traduit chaque morceau de la situation, puis on les ajoute.', 'Exemple : une entrée au cinéma coûte $m$ € pour un adulte et $n$ € pour un enfant. Le parking coûte 3 €.', { l: [['11 adultes :', '11m'], ['12 enfants :', '12n'], ['prix total :', '11m+12n+3']].map(function (t) { return [null, t[1], t[0].replace(' :', '')]; }) },
        'Réduis toujours l’expression obtenue. Pour un périmètre, ajoute les longueurs des quatre côtés.']);
    }
  };
  // Les autres fonctions sont communes au chapitre : voir exercices/communs/3N4s1systemes.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.systemes3N4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
