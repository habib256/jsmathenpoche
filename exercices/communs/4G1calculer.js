/*
 * exercices/communs/4G1calculer.js — calculer une longueur avec le théorème de Pythagore
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const G = MEP.g41 = MEP.g41 || {};

  // Entier le plus proche de √(n/d), n et d entiers : aucun calcul approché ne décide. null si l'arrondi est ambigu.
  G.racineArrondie = function (n, d) {
    let r = Math.floor(Math.sqrt(n / d));
    while (r * r * d > n) r--;
    while ((r + 1) * (r + 1) * d <= n) r++;
    const m = (2 * r + 1) * (2 * r + 1) * d; // 4 × (r + 0,5)² × d
    return 4 * n === m ? null : 4 * n > m ? r + 1 : r;
  };
  // Ligne de texte avec ses champs, plus serrée que MEP.g3.phrase.
  G.ligne = function (texte, champ) {
    const p = MEP.html('p', {}, texte.split(/(\{\w+\})/).filter(String).map(function (t) { return t[0] === '{' ? champ(t.slice(1, -1)) : t; }));
    [].forEach.call(p.querySelectorAll('.champ'), function (c) { c.style.minWidth = '66px'; });
    return p;
  };
  // L'énoncé, avec la figure à côté.
  G.enTete = function (textes, dessiner) {
    const texte = MEP.html('div', {}, textes.map(function (t) { return MEP.html('p', {}, typeof t === 'string' ? t.replace(/ = /g, '\xa0=\xa0') : t); })), figure = MEP.html('div', {});
    texte.style.flex = figure.style.flex = '1 1 300px';
    dessiner(figure);
    const svg = figure.querySelector('svg');
    if (svg) svg.style.maxHeight = '30vh';
    const boite = MEP.html('div', {}, [texte, figure]);
    boite.style.display = 'flex';
    boite.style.flexWrap = 'wrap';
    texte.style.marginRight = '12px'; // pas de « gap » : inconnu de Chrome 70 entre des blocs flexibles
    return boite;
  };
  G.paragraphes = function (zone, textes) { textes.forEach(function (t) { zone.append(MEP.html('p', {}, t)); }); };

  /* ---------- Rédiger le calcul d'une longueur (4G1s3ex7, 4G1s3ex8, 4G1s3ex9) ---------- */
  // q : l (lettres) ; cas ['ABC', …] : triangles possibles, d'hypoténuse AB et rectangles en C ; cherche 'AC' ;
  //   N : carré de la longueur cherchée, en centièmes ; T : cette longueur arrondie, en dixièmes ;
  //   avant 'mot' ou 'nombre', apres 'nombre' : ce qui est demandé avant ou après ; autre : sa réponse (nombre en dixièmes, ou mot) ; mots.
  const BASE = ['nom', 'sommet', 'hyp', 'c1', 'c2', 'carre', 'longueur'];
  const ERREURS = ['Aucune erreur', 'Une erreur', 'Deux erreurs', 'Trois erreurs', 'Quatre erreurs', 'Cinq erreurs', 'Six erreurs', 'Sept erreurs', 'Huit erreurs'];
  const CHIFFRES = '1234567890'.split('').concat(',');
  const memes = function (a, b) { return MEP.g3.memesLettres(a, b); };
  const valeur = function (t) { return MEP.lireNombre(t).valeur; };

  G.phrasesPythagore = function (q) {
    return ['Le triangle {nom} est rectangle en {sommet}. D’après le théorème de Pythagore, on a : {hyp}² = {c1}² + {c2}².',
      'La calculatrice affiche : ' + q.cherche + ' = √ {carre} , donc ' + q.cherche + ' ≈ {longueur} cm.'];
  };
  // d : id, titre, tirer, preparer, enonce(q) -> textes, dessiner(zone, q), phrases(q), explication(q), aide.
  G.exercicePythagore = function (d) {
    const noms = function (q) { return (q.avant ? ['autre'] : []).concat(BASE, q.apres ? ['autre'] : []); };
    const nombres = function (q) { return ['carre', 'longueur'].concat(q.avant === 'nombre' || q.apres ? ['autre'] : []); };
    const attendu = function (q, n) { return n === 'carre' ? MEP.decimal(q.N, 2) : MEP.decimal(n === 'autre' ? q.autre : q.T, 1); };
    const deCas = function (q, c) { // réponse complète avec un des triangles possibles
      const s = { nom: c, sommet: c[2], hyp: c[0] + c[1], c1: c[0] + c[2], c2: c[2] + c[1] };
      nombres(q).forEach(function (n) { s[n] = n === 'carre' || q.avant && n === 'autre' ? MEP.saisi(attendu(q, n)) : attendu(q, n).texte(1); });
      if (q.avant === 'mot') s.autre = q.autre;
      return s;
    };
    const fausses = function (q, r) { // erreurs, comparées au triangle le plus proche de la réponse
      const n = nombres(q).filter(function (n) { return !valeur(r[n]).egale(attendu(q, n)); });
      if (q.avant === 'mot' && r.autre !== q.autre) n.push('autre');
      const f = q.cas.map(function (c) {
        const s = deCas(q, c), l = [], cotes = [[s.c1, s.c2], [s.c2, s.c1]].map(function (o) { return ['c1', 'c2'].filter(function (k, i) { return !memes(r[k], o[i]); }); }).sort(function (a, b) { return a.length - b.length; })[0];
        if (!memes(r.nom, c)) l.push('nom');
        if (r.sommet !== s.sommet) l.push('sommet');
        if (!memes(r.hyp, s.hyp)) l.push('hyp');
        return l.concat(cotes);
      }).sort(function (a, b) { return a.length - b.length; })[0];
      return f.concat(n);
    };
    const exo = {
      id: d.id, titre: d.titre, questions: 5, essais: 2, large: true,
      modules: ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/4G1calculer'].concat(d.modules || []),
      outils: ['calculatrice-scientifique', 'brouillon'],
      calculatrice: { avec: ['√', '²'] },
      remarques: { vide: 'Il faut compléter la démonstration !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', dixieme: 'Il faut un chiffre des dixièmes !', arrondir: 'Il faut arrondir au dixième !' },
      messages: { faux: function (q, r) { return ERREURS[fausses(q, r).length] + ' !'; } },
      preparer: d.preparer,
      tirer: d.tirer,
      fautes: fausses,
      verifier: function (q, r) {
        const l = noms(q), vides = l.filter(function (n) { return !r[n]; }).length;
        if (vides) return vides === l.length ? 'vide' : 'incomplet';
        if (nombres(q).some(function (n) { return !valeur(r[n]); })) return 'ecriture';
        const arrondis = ['longueur'].concat(q.apres ? ['autre'] : []);
        if (arrondis.some(function (n) { return r[n].indexOf(',') < 0; })) return 'dixieme';
        if (arrondis.some(function (n) { return r[n].length - r[n].indexOf(',') !== 2; })) return 'arrondir';
        return fausses(q, r).length ? 'faux' : 'juste';
      },
      solution: function (q) { return deCas(q, q.cas[0]); },
      autresJustes: function (q) {
        const l = [];
        q.cas.forEach(function (c, i) {
          const s = deCas(q, c);
          if (i) l.push(s);
          l.push(Object.assign({}, s, { nom: c[2] + c[0] + c[1] }), Object.assign({}, s, { c1: s.c2, c2: s.c1 }), Object.assign({}, s, { hyp: c[1] + c[0], c1: c[2] + c[0], c2: c[1] + c[2] }));
        });
        return l;
      },
      exemples: function (q) {
        const s = exo.solution(q), avec = function (o) { return Object.assign({}, s, o); };
        const l = [[avec({ hyp: s.c1, c1: s.hyp }), 'faux'], [avec({ longueur: s.longueur.split(',')[0] }), 'dixieme'], [avec({ longueur: s.longueur + '1' }), 'arrondir'], [avec({ carre: ',' }), 'ecriture'], [avec({ nom: '' }), 'incomplet'], [avec({ c2: s.c1 }), 'faux']];
        if (q.cas.length > 1) l.push([avec({ sommet: q.cas[1][2] }), 'faux']); // un triangle, le sommet de l'autre
        return l;
      },
      explication: d.explication,
      consigne: function (q, champ) {
        return [G.enTete(d.enonce(q), function (z) { d.dessiner(z, q); })].concat(d.phrases(q).map(function (t) { return G.ligne(t, champ); }));
      },
      saisie: {
        type: 'champs', majuscules: true,
        touches: CHIFFRES,
        champs: function (q) {
          const lettres = q.l.slice().sort(), c = {
            nom: { max: 3, touches: lettres, etiquette: 'Nom du triangle' }, sommet: { max: 1, touches: lettres, etiquette: 'Sommet de l’angle droit' }, hyp: { max: 2, touches: lettres, etiquette: 'Hypoténuse' },
            c1: { max: 2, touches: lettres, etiquette: 'Premier côté de l’angle droit' }, c2: { max: 2, touches: lettres, etiquette: 'Second côté de l’angle droit' },
            carre: { max: 7, etiquette: 'Nombre sous la racine carrée' }, longueur: { max: 5, etiquette: 'Longueur ' + q.cherche + ', arrondie au dixième' },
            autre: q.mots ? { choix: q.mots.map(function (m) { return [m, m]; }), etiquette: 'Mot qui manque' } : { max: 5, etiquette: 'Autre longueur' }
          }, r = {};
          noms(q).forEach(function (n) { r[n] = c[n]; });
          return r;
        }
      },
      aide: d.aide
    };
    return exo;
  };
  G.dixiemes = function (n) { return MEP.g3.cm(n, 1); };
  G.nomsDe = function (l) { return function (t) { return t.replace(/\d/g, function (k) { return l[k - 1]; }); }; }; // '12' -> 'KL'
  // Dessin dont les points sont numérotés : f comme dans MEP.g3.dessiner, avec 1, 2… à la place des lettres.
  G.dessinerNumeros = function (svg, l, f) {
    const nom = G.nomsDe(l), g = {};
    Object.keys(f).forEach(function (k) {
      if (Array.isArray(f[k]) && typeof f[k][0] === 'string') g[k] = f[k].map(nom);
      else if (typeof f[k] === 'object' && !Array.isArray(f[k])) { g[k] = {}; Object.keys(f[k]).forEach(function (n) { g[k][nom(n)] = f[k][n]; }); } else g[k] = f[k];
    });
    MEP.g3.dessiner(svg, g);
  };
  G.aidePythagore = function (zone, debut) {
    G.paragraphes(zone, (debut || []).concat([
      'Nomme un triangle rectangle qui contient la longueur cherchée et deux longueurs connues. Son hypoténuse est le côté opposé à l’angle droit.',
      'Exemple : KLM est rectangle en M, donc KL² = KM² + ML². Si KL = 7 cm et KM = 4 cm, alors ML² = 7² − 4² = 33 et ML = √33.',
      'La calculatrice affiche 5,744 562… Au dixième, ML ≈ 5,7 cm : le chiffre des centièmes, 4, est inférieur à 5.']));
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
