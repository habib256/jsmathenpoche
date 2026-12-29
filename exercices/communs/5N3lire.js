/*
 * 5N3lire.js — écrire un nombre relatif au pavé, lire une abscisse relative (5N3s1, 5N3s2 et 5N3s4)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « nombres-reels », « 6N1decimaux » et, pour les droites, « droite-graduee », « 6N1droite » et « 5N3placer ».
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const c = function (a) { return a.entier(1, 9); }, peut = function (a, n) { return a.entier(0, 1) * n; };
  const debut = function (min, max, k) { return function (a) { return [-a.entier(min, max) * (k || 1), k || 1]; }; };
  const fixe = function (d, e) { return function () { return [d, e]; }; };
  // La grande graduation du milieu est tirée chiffre par chiffre ; debut est la grande graduation d'avant.
  const milieu = function (rangs) { return function (a) { return [-rangs.reduce(function (t, r, i) { return t + (i ? peut(a, c(a)) : c(a)) * r; }, 0) - 1, 1]; }; };
  // Par question : [décalage de la première grande graduation, fonction qui renvoie [debut, ecart] en unités du rang, décimales].
  const TABLES = {
    entiers: [
      [0, fixe(-1, 1), -1], [0, debut(3, 11), -1], [5, debut(3, 10), -1], [0, fixe(-2, 1), -2], [0, debut(1, 100), -2],
      [5, debut(1, 100), -1], [8, milieu([10, 1]), -2], [8, milieu([100, 10, 1]), -1], [0, fixe(-7, 2), -1], [8, fixe(-7, 5), -1]
    ],
    decimaux: [
      [0, fixe(-1, 1), 0], [0, debut(3, 11), 0], [5, debut(3, 10), 0], [0, fixe(-2, 1), 0], [0, debut(1, 100), 1],
      [5, function (a) { return [-a.entier(21, 99), 10]; }, 3], [8, milieu([1000, 1]), 2], [8, milieu([1000, 100, 1]), 2], [0, fixe(-7, 2), 0], [8, fixe(-7, 5), 0]
    ],
    comparer: [
      [0, fixe(-1, 1), 0], [0, debut(3, 11), 0], [5, debut(3, 10), 0], [0, fixe(-2, 1), 0], [0, debut(1, 98), 1],
      [5, debut(3, 100), 2], [8, milieu([1000, 1]), 2], [8, milieu([1000, 100, 1]), 2], [0, fixe(-7, 2), 0], [8, fixe(-7, 5), 0]
    ]
  };
  const nombre = function (n, decimales) { return (decimales < 0 ? MEP.nb(n * Math.pow(10, -decimales)) : MEP.decimal(n, decimales)).texte(0, false); };

  const L = MEP.lire5 = {

    /* ---------- Un nombre relatif tapé au pavé ---------- */

    touches: function (decimaux) { return '1234567890'.split('').concat(decimaux ? [',', ' '] : [], ['+', '−']); },
    // -> { code: '' vide signes zeros ecriture, valeur }. libre : 4521 est accepté comme 4 521. « + » et −0 sont toujours acceptés.
    lire: function (texte, libre) {
      const lu = MEP.lireRelatif(texte, { plus: true, tolere: [] });
      if (lu.code === 'colle' && (/^[+−-]?0\d/.test(texte) || /,.*0$/.test(texte))) return { code: 'zeros', valeur: lu.valeur };
      if (lu.code === 'colle' && (libre || !/\d{4}/.test(texte.split(',')[0]))) return { code: '', valeur: lu.valeur };
      return { code: !lu.code || /^(vide|signes|zeros)$/.test(lu.code) ? lu.code : 'ecriture', valeur: lu.valeur };
    },
    verifier: function (texte, attendu, libre) {
      const lu = L.lire(texte, libre);
      return lu.code || (lu.valeur.egale(attendu) ? 'juste' : lu.valeur.egale(MEP.nb(attendu).oppose()) ? 'signe' : 'faux');
    },
    // Deux nombres : 'juste', 'une' ou 'deux' erreurs, ou une remarque.
    verifierDeux: function (textes, attendus, libre) {
      const lus = textes.map(function (t) { return L.lire(t, libre); }), codes = lus.map(function (l) { return l.code; });
      const vides = codes.filter(function (k) { return k === 'vide'; }).length;
      if (vides) return vides === 2 ? 'vide' : 'incomplet';
      const mal = ['ecriture', 'signes', 'zeros'].filter(function (k) { return codes.indexOf(k) >= 0; })[0];
      return mal || ['juste', 'une', 'deux'][lus.filter(function (l, i) { return !l.valeur.egale(attendus[i]); }).length];
    },
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', signes: 'Tu as mal placé un signe ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    signer: function (n) { n = MEP.nb(n); return (n.signe() > 0 ? '+' : '') + n.texte(); },         // pour lire
    saisir: function (n) { n = MEP.nb(n); return (n.signe() > 0 ? '+' : '') + MEP.saisi(n); },       // comme l'élève le tape
    // Écritures à ne pas compter comme des erreurs, pour les tests.
    malEcrits: function (n) {
      const t = MEP.saisi(n), e = [['−', 'signes'], ['+−' + t.replace('−', ''), 'signes'], [t + (t.indexOf(',') < 0 ? ',0' : '0'), 'zeros']];
      if (/\d /.test(t.split(',')[0])) e.push([t.replace(/ /g, ''), 'ecriture']);
      return MEP.nb(n).signe() > 0 ? e.concat([['+' + t, 'juste'], [t, 'juste']]) : e;
    },
    regles: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, 'Le signe + ou − se place juste devant le nombre, sans espace : −7,3 ou +7,3. Devant un nombre positif, le signe + n’est pas obligatoire : +7,3 et 7,3 sont le même nombre.'));
      MEP.decimaux.regles(zone);
    },

    /* ---------- Abscisse à lire ; question de « 6N1droite » : { nom, decalage, pos, debut, ecart } ---------- */

    tirer: function (numero, alea, sorte) {
      const t = TABLES[sorte][numero - 1], g = t[1](alea), q = { nom: 'ABCDEFGHIJ'[numero - 1], decalage: t[0], debut: nombre(g[0], t[2]), ecart: nombre(g[1], t[2]) };
      const place = function () { return t[0] ? alea.entier(-t[0], 28 - t[0]) : alea.entier(1, 28); };
      do q.pos = place(); while (sorte !== 'comparer' && q.pos % 10 === 0);
      if (sorte !== 'comparer') return q;
      q.nom2 = 'KLMNOPQRST'[numero - 1];
      do q.pos2 = place(); while (q.pos2 === q.pos);
      return q;
    },
    dessin: function (q) {
      const d = { graduations: 28, grandes: {}, fixes: [{ rang: q.pos + q.decalage, nom: q.nom }] };
      [0, 10, 20].forEach(function (p) { d.grandes[p + q.decalage] = L.signer(MEP.droites.valeur(q, p)); });
      if (q.nom2) d.fixes.push({ rang: q.pos2 + q.decalage, nom: q.nom2 });
      return d;
    },
    exemples: function (q) {
      const D = MEP.droites, v = D.abscisse(q);
      const e = L.malEcrits(v).concat([[L.saisir(D.valeur(q, q.pos + 1)), D.valeur(q, q.pos + 1).egale(v.oppose()) ? 'signe' : 'faux']]);
      return v.signe() ? e.concat([[MEP.saisi(v.oppose()), 'signe']]) : e;
    },
    aide: function (zone, decimaux, etat) {
      const h = MEP.html, t = decimaux ? ['−13', '−12', '−11', '1', '0,1', '−12,1 ; −12,2 ; −12,3 ; −12,4', '−12,4', '−11,1 ; −11,2 ; −11,3', '−11,3']
        : ['−480', '−470', '−460', '10', '1', '−471 ; −472 ; −473 ; −474', '−474', '−461 ; −462 ; −463', '−463'];
      const q = etat && etat.question, v = q && Number(MEP.saisi(MEP.droites.abscisse(q)).replace(/ /g, '').replace('−', '-').replace(',', '.'));
      if (!decimaux && v >= -480 && v <= -460) t.forEach(function (x, i) { t[i] = x.replace(/−4/g, '−5'); }); // l'exemple n'est jamais la question
      zone.append(h('p', {}, 'Exemple : lire les abscisses de K et de L.'));
      MEP.dessinerDroite(zone, { graduations: 28, grandes: { 4: t[0], 14: t[1], 24: t[2] }, fixes: [{ rang: 10, nom: 'K' }, { rang: 21, nom: 'L' }] }).svg.setAttribute('class', 'schema');
      zone.append(h('ol', {}, [
        'Entre deux grandes graduations, l’écart est de ' + t[3] + '. Il est partagé en 10 parts égales : une petite graduation vaut ' + t[3] + ' ÷ 10 = ' + t[4] + '.',
        'Vers la droite, les nombres augmentent ; vers la gauche, ils diminuent.',
        'Pour K : on part de ' + t[1] + ' et on va vers la gauche : ' + t[5] + '. L’abscisse de K est ' + t[6] + '.',
        'Pour L : on part de ' + t[2] + ' et on va vers la gauche : ' + t[7] + '. L’abscisse de L est ' + t[8] + '.'
      ].map(function (x) { return h('li', {}, x); })), h('p', {}, 'Attention : l’écart entre deux grandes graduations n’est pas toujours le même. Regarde bien les nombres écrits !'));
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
