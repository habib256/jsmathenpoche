/*
 * 5G3s1ex5.js — « Nommer les éléments »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // genre : ce qu'on demande ; ordre des questions de l'original.
  const QUESTIONS = ['coteOppose', 'sommetOppose', 'angleOppose', 'coteSuivant', 'sommetSuivant', 'angleSuivant', 'cotes', 'angles', 'coteOppose', 'diagonales'];
  const PLUSIEURS = { cotes: 4, angles: 4, diagonales: 2 };
  const retour = function (s) { return s.split('').reverse().join(''); };
  // Nom rangé : [BA] et [AB], ou CBA et ABC, donnent le même mot. null : ce n'est pas la bonne notation.
  const lire = function (genre, r) {
    const m = /sommet/.test(genre) ? /^([A-Z])$/.exec(r) : /angle/.test(genre) ? /^([A-Z]{3})$/.exec(r) : /^\[([A-Z]{2})\]$/.exec(r);
    return m ? [m[1], retour(m[1])].sort()[0] : null;
  };
  const ranger = function (s) { return [s, retour(s)].sort()[0]; };
  // Côtés, sommets ou angles, dans l'ordre du contour ; un angle est rangé avec son sommet.
  const elements = function (genre, nom) {
    if (genre === 'diagonales') return [nom[0] + nom[2], nom[1] + nom[3]];
    return [0, 1, 2, 3].map(function (i) { return /sommet/.test(genre) ? nom[i] : /angle/.test(genre) ? nom[(i + 3) % 4] + nom[i] + nom[(i + 1) % 4] : nom[i] + nom[(i + 1) % 4]; });
  };
  const ecrire = function (genre, s) { return /sommet|angle/.test(genre) ? s : '[' + s + ']'; };
  const joli = function (genre, s) { return /angle/.test(genre) ? '^' + s + '^' : ecrire(genre, s); };
  const justes = function (q) {
    const e = elements(q.genre, q.nom);
    if (PLUSIEURS[q.genre]) return e;
    return /Oppose/.test(q.genre) ? [e[(q.rang + 2) % 4]] : [e[(q.rang + 1) % 4], e[(q.rang + 3) % 4]];
  };
  const champs = function (q) { return PLUSIEURS[q.genre] ? [1, 2, 3, 4].slice(0, PLUSIEURS[q.genre]).map(function (i) { return 'r' + i; }) : ['reponse']; };
  const saisis = function (q, r) { return PLUSIEURS[q.genre] ? champs(q).map(function (c) { return r[c]; }) : [r]; };
  // Un élément écrit deux fois ne compte qu'une fois.
  const compter = function (q, r) {
    const l = justes(q).map(ranger), vus = [];
    saisis(q, r).forEach(function (t) { const m = lire(q.genre, t); if (l.indexOf(m) >= 0 && vus.indexOf(m) < 0) vus.push(m); });
    return vus.length;
  };
  const genreMot = function (q) { return /cote/.test(q.genre) ? 'côté' : /sommet/.test(q.genre) ? 'sommet' : /angle/.test(q.genre) ? 'angle' : 'diagonale'; };

  const exo = {
    id: '5G3s1ex5',
    titre: 'Nommer les éléments',
    essais: 2,
    modules: ['figures', 'exercices/communs/6G3figures'],
    remarques: {
      vide: 'Il faut saisir une réponse !', incomplet: 'Ta réponse est incomplète !',
      ecriture: function (q) {
        return { 'sommet': 'La notation du sommet est incorrecte : un sommet s’écrit avec une seule lettre.', angle: 'La notation d’un angle est incorrecte : écris trois lettres, le sommet au milieu.' }[genreMot(q)] || 'La notation d’un segment est incorrecte : écris deux lettres entre crochets.';
      }
    },
    messages: {
      confusion: function (q) { return 'Tu confonds ' + { 'côté': 'côtés consécutifs et côtés opposés', sommet: 'sommets consécutifs et sommets opposés', angle: 'angles consécutifs et angles opposés' }[genreMot(q)] + ' !'; },
      diagonale: function (q) { return q.genre === 'diagonales' ? 'Tu confonds les diagonales et les côtés !' : 'Tu confonds les côtés et les diagonales !'; },
      partiel: function (q, r) {
        const n = compter(q, r), f = q.genre === 'diagonales', mots = { 'côté': ['Un côté est juste', 'côtés sont justes'], angle: ['Un angle est juste', 'angles sont justes'], diagonale: ['Une diagonale est juste', 'diagonales sont justes'] }[genreMot(q)];
        return (n === 1 ? (f ? 'Une seule' + mots[0].slice(3) : 'Un seul' + mots[0].slice(2)) : ['', '', 'Deux ', 'Trois '][n] + mots[1]) + ' !';
      },
      faux: 'Faux !'
    },
    tirer: function (numero, alea) {
      return { genre: QUESTIONS[numero - 1], nom: MEP.g3.lettres(alea, 4, 4).join(''), rang: alea.entier(0, 3), envers: alea.signe() < 0 };
    },
    verifier: function (q, r) {
      const l = saisis(q, r), vides = l.filter(function (t) { return !t; }).length;
      if (vides) return vides === l.length ? 'vide' : 'incomplet';
      if (l.some(function (t) { return !lire(q.genre, t); })) return 'ecriture';
      const n = compter(q, r);
      if (n === l.length) return 'juste';
      const lus = l.map(function (t) { return lire(q.genre, t); }), dans = function (e) { return lus.some(function (m) { return e.map(ranger).indexOf(m) >= 0; }); };
      if (q.genre === 'diagonales' && dans(elements('cotes', q.nom))) return 'diagonale';
      if (/cote/.test(q.genre) && dans(elements('diagonales', q.nom))) return 'diagonale';
      if (PLUSIEURS[q.genre]) return n ? 'partiel' : 'faux';
      return elements(q.genre, q.nom).map(ranger).indexOf(lus[0]) >= 0 && lus[0] !== ranger(elements(q.genre, q.nom)[q.rang]) ? 'confusion' : 'faux';
    },
    solution: function (q) { return exo.remplir(q, justes(q)); },
    remplir: function (q, l) {
      if (!PLUSIEURS[q.genre]) return ecrire(q.genre, l[0]);
      const r = {};
      champs(q).forEach(function (c, i) { r[c] = ecrire(q.genre, l[i]); });
      return r;
    },
    autresJustes: function (q) {
      const l = justes(q);
      if (PLUSIEURS[q.genre]) return [exo.remplir(q, l.slice().reverse()), exo.remplir(q, l.map(retour))];
      return l.map(function (s) { return exo.remplir(q, [retour(s)]); }).concat(l.slice(1).map(function (s) { return exo.remplir(q, [s]); }));
    },
    explication: function (q) {
      const l = justes(q).map(function (s) { return ecrire(q.genre, s); });
      const deux = l.length === 2 && !PLUSIEURS[q.genre] ? 'Deux réponses sont possibles : ' + l.join(' et ') + '. ' : '';
      const regle = {
        coteOppose: 'Deux côtés opposés n’ont pas de sommet commun.', sommetOppose: 'Deux sommets opposés ne se suivent pas dans le nom ' + q.nom + '.', angleOppose: 'Deux angles opposés ont pour sommets deux sommets opposés du quadrilatère.',
        coteSuivant: 'Deux côtés consécutifs ont un sommet commun.', sommetSuivant: 'Deux sommets consécutifs sont les extrémités d’un même côté.', angleSuivant: 'Deux angles consécutifs ont pour sommets deux sommets consécutifs du quadrilatère.',
        cotes: 'Chaque côté relie deux sommets qui se suivent dans le nom ' + q.nom + ' ; le dernier sommet se relie au premier.', angles: 'Au milieu, le sommet de l’angle ; de chaque côté, les deux sommets voisins.', diagonales: 'Une diagonale relie deux sommets opposés.'
      }[q.genre];
      return deux + regle;
    },
    consigne: function (q, champ) {
      const fin = ' du quadrilatère ' + q.nom;
      if (PLUSIEURS[q.genre]) {
        const c = champs(q).map(function (n) { return '{' + n + '}'; });
        return MEP.g3.phrase({ cotes: 'Les quatre côtés', angles: 'Les quatre angles', diagonales: 'Les deux diagonales' }[q.genre] + fin + ' sont ' + c.slice(0, -1).join(' , ') + ' et ' + c[c.length - 1], champ);
      }
      const e = elements(q.genre, q.nom)[q.rang], connu = joli(q.genre, q.envers && !/sommet/.test(q.genre) ? retour(e) : e), m = genreMot(q), a = m === 'angle' ? 'à l’angle ' : 'au ' + m + ' ';
      return MEP.g3.phrase((/Oppose/.test(q.genre) ? (m === 'angle' ? 'L’' : 'Le ') + m + ' opposé ' : 'Un ' + m + ' consécutif ') + a + connu + fin + ' est {reponse} .', champ);
    },
    saisie: {
      type: 'champs', majuscules: true,
      touches: function (q) { return q.nom.split('').sort().concat('[', ']', '(', ')'); },
      champs: function (q) {
        const c = {}, m = genreMot(q);
        champs(q).forEach(function (n, i) { c[n] = { max: 4, etiquette: m.charAt(0).toUpperCase() + m.slice(1) + (PLUSIEURS[q.genre] ? ' ' + (i + 1) : '') }; if (m === 'angle') c[n].montrer = function (t) { return /^[A-Z]{3}$/.test(t) ? MEP.chapeau(t) : t; }; });
        return c;
      }
    },
    exemples: function (q) {
      const n = q.nom, e = elements(q.genre, n), l = [], faire = function (s) { return exo.remplir(q, s); };
      if (q.genre === 'diagonales') return [[faire([n.slice(0, 2), n[0] + n[2]]), 'diagonale'], [faire([n[0] + n[2], n[2] + n[0]]), 'partiel'], [{ r1: '[' + n[0] + n[2] + ']', r2: '' }, 'incomplet'], [{ r1: n[0] + n[2], r2: '[' + n[1] + n[3] + ']' }, 'ecriture'], [faire([n[0] + n[0], n[1] + n[1]]), 'faux']];
      if (q.genre === 'cotes') l.push([faire([n[0] + n[2], e[1], e[2], e[3]]), 'diagonale'], [faire([e[0], retour(e[0]), e[1], e[2]]), 'partiel'], [faire([e[0], e[0], e[0], e[0]]), 'partiel']);
      if (q.genre === 'angles') l.push([faire([n[0] + n[2] + n[1], e[1], e[2], e[3]]), 'partiel'], [faire([e[0], e[0], e[1], e[1]]), 'partiel'], [faire([e[0], e[0], e[0], e[0]]), 'partiel']);
      if (l.length) return l;
      l.push([faire([e[(q.rang + (/Oppose/.test(q.genre) ? 1 : 2)) % 4]]), 'confusion'], [faire([e[q.rang]]), 'faux'], ['(' + n[0] + ')', 'ecriture']);
      if (/cote/.test(q.genre)) l.push([faire([n[0] + n[2]]), 'diagonale'], [n.slice(0, 2), 'ecriture']);
      if (/angle/.test(q.genre)) l.push([faire([n[0] + n[2] + n[1]]), 'faux'], [n[0], 'ecriture']);
      return l;
    },
    // Comme dans l'original, on raisonne sur le nom ; la figure se montre à la correction.
    figure: function (q, zone) {
      zone.hidden = true;
      return {
        corriger: function () {
          const P = {}, n = q.nom, S = [[150, 55], [80, 215], [460, 235], [390, 40]], f = { points: P, polygones: [n] }, l = justes(q);
          n.split('').forEach(function (a, i) { P[a] = S[i]; });
          if (q.genre === 'diagonales') f.segments = l;
          zone.hidden = false;
          MEP.g3.dessiner(MEP.g3.feuille(zone, [40, 0, 480, 280], 'Quadrilatère ' + n), f);
        }
      };
    },
    aide: function (zone) {
      const h = MEP.html, p = function (t) { return MEP.g3.phrase(t, function () { return ''; }); }, svg = MEP.g3.feuille(zone, [0, 0, 360, 175], 'Quadrilatère EFGH et ses diagonales', 'schema');
      MEP.g3.dessiner(svg, { points: { E: [70, 35], F: [40, 135], G: [310, 145], H: [260, 30] }, polygones: ['EFGH'], tirets: ['EG', 'FH'] });
      zone.append(h('p', {}, 'Fais un croquis à main levée : place les sommets dans l’ordre du nom, puis relie-les. Exemple avec EFGH :'),
        h('p', {}, 'Consécutifs veut dire « qui se suivent ». [EF] et [FG] sont deux côtés consécutifs ; E et F sont deux sommets consécutifs.'),
        h('p', {}, 'Opposés veut dire « en face ». [EF] et [GH] sont deux côtés opposés ; E et G sont deux sommets opposés, reliés par la diagonale [EG].'),
        p('Un angle s’écrit avec trois lettres, son sommet au milieu : ^HEF^ et ^EFG^ sont deux angles consécutifs, ^HEF^ et ^FGH^ sont deux angles opposés.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
