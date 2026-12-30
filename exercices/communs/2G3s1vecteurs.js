/*
 * 2G3s1vecteurs.js — translations et vecteurs : phrases à trous, égalités, figures (2G3, séries 1 à 3)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Un exercice décrit chaque question par page(q) ; V.exercice(base) en tire consigne, saisie, verifier, solution, figure…
//   texte   paragraphes ; {nom} : champ, $vec(AB) = vec({v})$ : formule
//   items   ce que l'élève répond : V.vec, V.egal, V.egalites, V.equation, V.lettres, V.nom, V.mot, V.segment, V.opposes, V.choix, V.cases, V.surFigure
//   points  coordonnées sans symétrie, pour calculer ; exp : explication ; fig, apres : dessins avant et après la fin de la question
// V.n(q, '12') remplace chaque chiffre de 1 à 9 par la lettre du point de ce rang.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const V = MEP.vecteurs2G3 = MEP.vecteurs2G3 || {};
  V.COMMUN = 'exercices/communs/2G3s1vecteurs';
  V.MODULES = ['champs', 'choix', 'formules', 'formules-reponses', 'deroulement', V.COMMUN];
  const NOMBRES = ['Aucune', 'Une', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six', 'Sept', 'Huit', 'Neuf', 'Dix'];
  const NB = String.fromCharCode(160);
  const dans = function (l, v) { return l.indexOf(v) >= 0; };
  const retourne = V.retourne = function (s) { return s.match(/[A-Z]’*|[^A-Z]/g).reverse().join(''); }; // « AB’ » -> « B’A »
  V.n = function (q, t) { return t.replace(/[1-9]/g, function (d) { return q.l[d - 1]; }); };
  V.lettres = function (alea, n, exclues) {
    let l;
    do l = alea.lettres(n); while (l.some(function (x) { return dans(exclues || [], x); }));
    return l;
  };
  // Des points sans aucune symétrie : deux vecteurs n'y sont égaux que s'ils le sont toujours.
  const LIBRES = [[0, 0], [7, 1], [3, 11], [23, 5], [-9, 31], [41, -17]];
  const PARA = [[0, 0], [14, 2], [18, 12], [4, 10], [9, 6]]; // parallélogramme 1234 de centre 5
  const placer = function (l) { return function (q) { const o = {}; q.l.forEach(function (n, i) { if (l[i]) o[n] = l[i]; }); return o; }; };
  V.libres = placer(LIBRES);
  V.para = placer(PARA);
  V.milieux = placer([[0, 0], [14, 2], [6, 22], [10, 12], [3, 11], [7, 1]]); // triangle 123, milieux 4 de [32], 5 de [13], 6 de [12]
  V.milieu = placer([[0, 0], [7, 2], [14, 4]]); // 2 milieu de [13]

  /* ---------- Textes ---------- */

  const morceaux = function (texte, champ) {
    const serrer = function (n, fin) { return fin ? MEP.html('span', { style: 'white-space:nowrap' }, [n, fin]) : n; };
    return texte.split(/(\$[^$]+\$[.,)]?|(?:\([A-Z]?|\b[A-Z])?\{\w+\}[.,)]*)/).filter(Boolean).map(function (t) {
      const avant = /^(\([A-Z]?|[A-Z])\{/.exec(t); // « (M{b}) » ne se coupe pas
      if (avant && champ) return MEP.html('span', { style: 'white-space:nowrap' }, [MEP.html('span', { style: 'margin-right:.25em' }, avant[1])].concat(morceaux(t.slice(avant[1].length), champ)));
      const m = /^(\$([^$]+)\$|\{(\w+)\})([.,)]*)$/.exec(t);
      if (!m) return t.replace(/ = /g, NB + '=' + NB);
      if (!m[2]) return champ ? serrer(champ(m[3]), m[4][0] === ')' ? MEP.html('span', { style: 'margin-left:.25em' }, m[4]) : m[4]) : t; // le cadre du champ ne cache pas la parenthèse
      const f = MEP.formule(m[2], champ && function (c) { // « vec(A{b}) » : le cadre du champ ne touche pas la lettre imprimée
        const colle = new RegExp('vec\\((?:[A-Z]\\{' + c + '\\}|\\{' + c + '\\}[A-Z])').test(m[2]);
        return colle ? MEP.html('span', { style: 'margin:0 .15em' }, [champ(c)]) : champ(c);
      });
      return m[2].length < 14 ? serrer(f, m[4]) : m[4] ? MEP.html('span', {}, [f, m[4]]) : f;
    });
  };
  V.p = function (texte, champ) { return typeof texte !== 'string' ? texte : MEP.html('p', /\{/.test(texte) ? { 'class': 'phrase' } : {}, morceaux(texte, champ)); };
  V.ps = function (l, champ) { return [].concat(l || []).map(function (t) { return V.p(t, champ); }); };
  V.puces = function (zone, l) { zone.append(MEP.html('ul', {}, l.map(function (t) { return MEP.html('li', {}, morceaux(t)); }))); };
  V.dire = function (zone) { [].slice.call(arguments, 1).forEach(function (t) { zone.append(V.p(t)); }); };

  /* ---------- Réponses attendues ---------- */
  // Un item : { champs, sol, juger(valeurs) -> code ou { code, champs fautifs }, faux: réponses fausses, justes: autres réponses justes, max, etiquette }

  const ECRITURE = { parenthese: 1, signes: 1, lettres: 1, ecriture: 1 };
  const propre = function (code) { return ECRITURE[code] ? 'ecriture' : code; };
  const couples = function (points) { const n = Object.keys(points), l = []; n.forEach(function (a) { n.forEach(function (b) { if (a !== b) l.push(a + b); }); }); return l; };
  const poser = function (texte, champs, v) { return texte.replace(/\{(\w+)\}/g, function (t, n) { return v[champs.indexOf(n)]; }); };
  // Un vecteur, sous une flèche déjà dessinée. eviter : vecteurs déjà écrits dans la phrase.
  V.vec = function (points, champ, valeur, eviter) {
    const tous = couples(points), zero = /^(.)\1$/.test(valeur) || valeur === '0', but = zero ? 'vec(0)' : valeur;
    const juger = function (v) { return dans([].concat(eviter || []), v[0]) ? 'facile' : propre(MEP.comparerVecteurs(v[0], but, { points: points })); };
    return {
      genre: 'vec', champs: [champ], sol: [zero ? '0' : valeur], juger: juger, zero: zero,
      get faux() { return (zero ? [] : [[retourne(valeur)]]).concat(tous.filter(function (x) { return juger([x]) !== 'juste'; }).slice(0, 5).map(function (x) { return [x]; }), [[valeur.match(/[A-Z]’*|0/)[0]]], zero ? [[tous[0][0] + tous[0][0]]] : [['0']], [].concat(eviter || []).map(function (x) { return [x]; })); },
      get justes() { return zero ? [] : tous.filter(function (x) { return x !== valeur && juger([x]) === 'juste'; }).map(function (x) { return [x]; }); }
    };
  };
  // Toutes les égalités vraies entre deux vecteurs différents.
  V.vraies = function (points) {
    const c = couples(points), l = [];
    c.forEach(function (a) { c.forEach(function (b) { if (a !== b && MEP.egaliteVecteurs([a, b], { points: points }).code === 'juste') l.push([a, b]); }); });
    return l;
  };
  const jugerEgalite = function (points, v) { const c = MEP.egaliteVecteurs(v, { points: points }); return c.code === 'evidente' ? 'facile' : propre(c.code); };
  V.egal = function (points, g, d, sol) {
    const c = couples(points);
    return {
      genre: 'vec', champs: [g, d], sol: sol, juger: function (v) { return jugerEgalite(points, v); },
      get faux() { return [[sol[0], retourne(sol[1])], [sol[0], c.filter(function (x) { return jugerEgalite(points, [sol[0], x]) === 'faux'; })[0]], [sol[0], sol[0]], [sol[0], sol[1][0]]]; },
      get justes() { return V.vraies(points).filter(function (x) { return x.join() !== sol.join(); }); }
    };
  };
  // Plusieurs égalités différentes ; AB = DC et DC = AB sont la même.
  V.egalites = function (points, champs, sols) {
    const plat = function (l) { return l.reduce(function (a, b) { return a.concat(b); }, []); };
    const juger = function (v) {
      const cles = [], fautes = [];
      let remarque = '', doubles = 0;
      for (let i = 0; i < champs.length; i += 2) {
        const e = MEP.egaliteVecteurs([v[i], v[i + 1]], { points: points }), code = e.code === 'evidente' ? 'facile' : propre(e.code);
        if (code === 'facile' || code === 'ecriture') remarque = remarque || code;
        else if (code !== 'juste' || dans(cles, e.cle)) { fautes.push(champs[i], champs[i + 1]); if (code === 'juste') doubles++; }
        cles.push(e.cle);
      }
      return remarque || { code: fautes.length ? 'faux' : 'juste', fautes: fautes, nombre: fautes.length / 2, doubles: doubles };
    };
    const s = plat(sols), avec = function (i, x) { const l = s.slice(); l[i] = x; return l; };
    return {
      genre: 'vec', champs: champs, sol: s, juger: juger,
      faux: [avec(1, retourne(s[1])), avec(3, retourne(s[3])), [s[1], s[0], s[0], s[1]].concat(s.slice(4)), avec(1, s[0]), avec(1, s[1][0])],
      get justes() { const vraies = V.vraies(points).filter(function (x) { return x[0] < x[1]; }); return [sols.slice().reverse(), sols.map(function (e) { return [e[1], e[0]]; }), vraies.slice(0, sols.length), vraies.slice(-sols.length)].map(plat); }
    };
  };
  // Égalité à trous, vérifiée par le calcul : V.equation(points, ['a', 'b'], 'vec(A{a})+vec(B{b})', 'vec(AC)', ['B', 'C']).
  // Vraie, mais une seule flèche non nulle dans la somme : elle n'utilise pas la relation de Chasles.
  V.equation = function (points, champs, somme, resultat, sol, eviter) {
    const deux = champs.map(function (n) { return (somme + resultat).indexOf('vec({' + n + '})') >= 0; }), noms = Object.keys(points);
    const juger = function (v) {
      if (v.some(function (x, i) { return !(deux[i] ? /^[A-Z]{2}$/ : /^[A-Z]$/).test(x) || x.split('').some(function (c) { return !dans(noms, c); }); })) return 'ecriture';
      if ((eviter || []).some(function (e) { return e.join() === v.join(); })) return 'facile';
      const s = poser(somme, champs, v), a = MEP.valeurVecteur(s, { points: points }), b = MEP.valeurVecteur(poser(resultat, champs, v), { points: points });
      if (!a[0].egale(b[0]) || !a[1].egale(b[1])) return 'faux';
      return s.split('+').filter(function (t) { return !/\((.)\1\)/.test(t); }).length < 2 ? 'chasles' : 'juste';
    };
    const garder = function (code) {
      let tous = [[]];
      champs.forEach(function (n, i) { const l = deux[i] ? couples(points) : noms; tous = tous.reduce(function (r, t) { return r.concat(l.map(function (x) { return t.concat(x); })); }, []); });
      return tous.filter(function (t) { return juger(t) === code && t.join() !== sol.join(); });
    };
    return { un: true, genre: deux[0] ? 'vec' : 'lettre', genres: deux.map(function (x) { return x ? 'vec' : 'lettre'; }), champs: champs, sol: sol, juger: juger, get faux() { return garder('faux').slice(0, 6).concat(garder('chasles'), eviter || []); }, get justes() { return garder('juste'); } };
  };
  // Un point par champ. faciles : réponses vraies sans intérêt.
  V.points = function (noms, champs, sol, faciles, justes) {
    const f = faciles || [], j = [sol].concat(justes || []), a = function (l, v) { return l.some(function (x) { return x.join() === v.join(); }); };
    return {
      genre: 'lettre', champs: champs, sol: sol, justes: justes || [],
      juger: function (v) {
        if (v.some(function (x) { return !dans(noms, x); })) return 'ecriture';
        return a(j, v) ? 'juste' : a(f, v) ? 'facile' : { code: 'faux', fautes: champs.filter(function (c, i) { return v[i] !== sol[i]; }) };
      },
      faux: (champs.length > 1 ? [sol.slice().reverse()] : []).concat(noms.map(function (x) { return [x].concat(sol.slice(1)); }), champs.length > 1 ? noms.map(function (x) { return sol.slice(0, -1).concat(x); }) : [], f)
    };
  };
  V.noms8 = function (nom) { const l = []; for (let i = 0; i < nom.length; i++) { const t = nom.slice(i) + nom.slice(0, i); l.push(t, retourne(t)); } return l; };
  V.nom = function (champ, nom) { // un quadrilatère : ses sommets dans l'ordre
    const l = V.noms8(nom);
    return { genre: 'nom', champs: [champ], sol: [nom], justes: l.filter(function (x) { return x !== nom; }).map(function (x) { return [x]; }), faux: [[nom[0] + nom[2] + nom[1] + nom[3]], [nom.slice(0, 3)], [nom[0] + nom[1] + nom[0] + nom[1]]],
      juger: function (v) { return v[0].length !== 4 || v[0].split('').some(function (c, i) { return !dans(nom.split(''), c) || v[0].indexOf(c) !== i; }) ? 'sommets' : dans(l, v[0]) ? 'juste' : 'faux'; } };
  };
  V.mot = function (champ, bons, presque, faux) {
    const b = [].concat(bons), p = [].concat(presque || []);
    return { genre: 'mot', champs: [champ], sol: [b[0]], justes: b.slice(1).map(function (x) { return [x]; }), faux: [[faux || 'triangle']].concat(p.map(function (x) { return [x]; })),
      juger: function (v) { const c = MEP.comparerMot(v[0], b); return c === 'accent' || c === 'juste' ? 'juste' : p.length && MEP.comparerMot(v[0], p) !== 'faux' ? 'accord' : 'faux'; } };
  };
  V.segment = function (champ, s, noms) {
    const n = noms.filter(function (x) { return !dans(s.split(''), x); })[0];
    return { genre: 'segment', champs: [champ], sol: ['[' + s + ']'], justes: [['[' + retourne(s) + ']']], faux: [['[' + s[0] + n + ']'], [s], ['(' + s + ')']],
      juger: function (v) { return !/^\[[A-Z]{2}\]$/.test(v[0]) || v[0][1] === v[0][2] ? 'crochets' : v[0].slice(1, 3) === s || v[0].slice(1, 3) === retourne(s) ? 'juste' : 'faux'; } };
  };
  V.opposes = function (points, g, d, sol) { // deux vecteurs opposés, autres que AB et BA
    const c = couples(points), zero = function (a, b) { const v = MEP.valeurVecteur('vec(' + a + ')+vec(' + b + ')', { points: points }); return v && v[0].egale(0) && v[1].egale(0); };
    const juger = function (v) { return !dans(c, v[0]) || !dans(c, v[1]) ? 'ecriture' : v[0] === retourne(v[1]) ? 'facile' : zero(v[0], v[1]) ? 'juste' : 'faux'; };
    const tous = c.reduce(function (l, a) { return l.concat(c.map(function (b) { return [a, b]; })); }, []);
    return { genre: 'vec', champs: [g, d], sol: sol, juger: juger, get justes() { return tous.filter(function (x) { return juger(x) === 'juste' && x.join() !== sol.join(); }); }, faux: [[sol[0], retourne(sol[1])], [sol[0], retourne(sol[0])], [sol[0], sol[1][0]]] };
  };
  V.choix = function (champ, bon, choix, options) {
    return { genre: 'choix', champs: [champ], sol: [bon], justes: [], faux: choix.filter(function (c) { return c[0] !== bon; }).map(function (c) { return [c[0]]; }), juger: function (v) { return v[0] === bon ? 'juste' : 'faux'; },
      composant: Object.assign({ type: 'choix', choix: choix, groupes: V.un(champ, {}) }, options) };
  };
  V.un = function (nom, valeur) { const o = {}; o[nom] = valeur; return o; };
  // Réponse faite sur la figure. o : { composant, sol, juger(v), justes, faux }
  V.surFigure = function (champ, o) { return Object.assign({ genre: 'figure', champs: [champ], justes: [], faux: [] }, o, { sol: [o.sol], juger: function (v) { return o.juger(v[0]); } }); };

  const valeurs = function (i, r) { return i.champs.map(function (c) { return typeof r[c] === 'string' ? r[c].replace(/['′]/g, '’') : r[c] || ''; }); };
  const estVide = function (v) { return !v || !v.length; };
  V.juger = function (p, r0) {
    const seul = p.items.length === 1 && p.items[0].champs[0] === 'reponse', r = seul ? { reponse: r0 } : r0 || {}, fautes = [];
    let vides = 0, tous = 0, remarque = '', nombre = 0, detail = '';
    p.items.forEach(function (i) { valeurs(i, r).forEach(function (v) { tous++; if (estVide(v)) vides++; }); });
    if (vides) return { code: vides === tous ? 'vide' : 'incomplet', fautes: [], nombre: 0 };
    p.items.forEach(function (i) {
      const c = i.juger(valeurs(i, r)), code = c.code || c;
      if (code === 'juste') return;
      if (!/^(faux|sens)$/.test(code) && !i.codes) { remarque = remarque || code; return; }
      const f = c.fautes || i.champs;
      f.forEach(function (n) { fautes.push(n); });
      nombre += c.nombre || (i.genre === 'lettre' && !i.un ? f.length : 1);
      detail = detail || (i.codes ? code : c.doubles ? 'double' : code);
    });
    if (remarque) return { code: remarque, fautes: [], nombre: 0 };
    return { code: !fautes.length ? 'juste' : p.items.length === 1 && p.items[0].codes ? detail : 'faux', fautes: fautes, nombre: nombre, detail: detail };
  };
  const rendre = function (p, o) { return p.items.length === 1 && p.items[0].champs[0] === 'reponse' ? o.reponse : o; };
  const solution = V.solution = function (p) { const s = {}; p.items.forEach(function (i) { i.champs.forEach(function (c, k) { s[c] = i.sol[k]; }); }); return s; };
  const variantes = function (p, cle) {
    const l = [], s = solution(p);
    p.items.forEach(function (i) { i[cle].forEach(function (v) { const o = Object.assign({}, s); i.champs.forEach(function (c, k) { o[c] = v[k]; }); l.push(rendre(p, o)); }); });
    return l;
  };

  /* ---------- Exercice ---------- */

  const DIRE = { vec: 'Vecteur, deux points', lettre: 'Point', nom: 'Quadrilatère, quatre sommets', mot: 'Mot à écrire', segment: 'Segment, avec ses crochets', longueur: 'Longueur', chiffre: 'Nombre' }, MAX = { vec: 2, lettre: 1, nom: 4, mot: 16, segment: 4, longueur: 4, chiffre: 1 };
  const saisie = function (p, q) {
    const l = [], noms = p.touches || q.l.slice().sort(), mots = {}, autres = {};
    let genres = [];
    p.items.forEach(function (i) {
      if (i.composant) { l.push(i.composant); return; }
      i.champs.forEach(function (c, k) {
        const g = i.genres ? i.genres[k] : i.genre;
        genres.push(g);
        (g === 'mot' ? mots : autres)[c] = { max: p.max || MAX[g], etiquette: DIRE[g] };
        if (g === 'mot') mots[c].classe = 'mot-libre';
      });
    });
    genres = genres.filter(function (g, i) { return genres.indexOf(g) === i; });
    if (Object.keys(autres).length) l.push({ type: 'champs', champs: autres, majuscules: true, touches: noms.concat(p.zero ? ['0'] : [], dans(genres, 'segment') ? ['[', ']'] : []) });
    if (Object.keys(mots).length) l.push({ type: 'champs', champs: mots, touches: MEP.TOUCHES && MEP.TOUCHES.lettres, minuscules: true, pave: 'pave-lettres' });
    const premier = p.items[0].champs[0];
    return l.sort(function (a, b) { return (b.champs && b.champs[premier] ? 1 : 0) - (a.champs && a.champs[premier] ? 1 : 0); });
  };
  V.REMARQUES = {
    vide: 'Il faut compléter la phrase !', incomplet: 'Ta réponse est incomplète !', facile: 'Oui, mais ce serait trop facile ! Utilise d’autres points !',
    ecriture: 'Ta réponse est mal écrite ! Utilise seulement les points de l’énoncé : deux points pour un vecteur, un seul pour un point.',
    simplifier: 'C’est juste, mais tu peux écrire plus simplement ta réponse !', sommets: 'Ta réponse est mal écrite ! Un quadrilatère se nomme avec ses quatre sommets.',
    crochets: 'Ta réponse est mal écrite ! Un segment se note avec ses deux extrémités, entre crochets.', accord: 'Vérifie l’accord des mots !',
    chasles: 'Cette égalité est juste, mais elle n’utilise pas la relation de Chasles ! Recommence !'
  };
  V.erreurs = function (n) { return NOMBRES[n] + (n > 1 ? ' erreurs !' : ' erreur !'); };
  V.exercice = function (base) {
    const vues = new WeakMap(), page = function (q) { if (!vues.has(q)) vues.set(q, base.page(q)); return vues.get(q); };
    const exo = Object.assign({
      essais: 2, modules: V.MODULES,
      verifier: function (q, r) { return V.juger(page(q), r).code; },
      fautes: function (q, r) { return V.juger(page(q), r).fautes; },
      solution: function (q) { const p = page(q); return rendre(p, solution(p)); },
      autresJustes: function (q) { return variantes(page(q), 'justes'); },
      exemples: function (q) { const p = page(q); return variantes(p, 'faux').map(function (r) { return [r, V.juger(p, r).code]; }).filter(function (e) { return e[1] !== 'juste'; }); },
      saisie: function (q) { return saisie(page(q), q); },
      consigne: function (q, champ) { return V.ps(page(q).texte, champ); },
      explication: function (q) { return V.ps(page(q).exp); },
      figure: function (q, zone, champ) {
        const p = page(q), sur = p.items.filter(function (i) { return i.genre === 'figure'; })[0];
        const montrer = function (f) { zone.hidden = false; zone.textContent = ''; return typeof f === 'function' ? f(zone) : V.dessiner(zone, f); };
        if (sur) zone.append(champ(sur.composant.type === 'figure-dynamique' ? 'figure' : sur.composant.type));
        else if (p.fig) montrer(p.fig);
        else zone.hidden = true;
        const finir = function () { if (sur) { if (p.apres) p.apres(zone); } else if (p.apres) montrer(p.apres); };
        return { bloquer: finir };
      }
    }, base);
    exo.remarques = Object.assign({}, V.REMARQUES, base.remarques);
    exo.messages = Object.assign({ faux: function (q, r) {
      const p = page(q), j = V.juger(p, r), champs = p.items.reduce(function (n, i) { return n + i.champs.length; }, 0);
      return (champs < 2 || !j.nombre || p.items.length < 2 && j.nombre < 2 && (p.items[0].un || p.items[0].genre !== 'lettre') ? 'Faux !' : V.erreurs(j.nombre)) + (j.nombre === 1 && j.detail === 'sens' ? ' Attention au sens !' : j.detail === 'double' ? ' Il faut des égalités différentes.' : '');
    } }, base.messages);
    return exo;
  };

  // Nombre d'essais selon la question : essais(q). L'exercice devient une question à un seul temps (voir guide-composants/deroulement.md).
  V.essaisSelon = function (exo, essais) {
    const t = { essais: essais };
    ['consigne', 'saisie', 'figure', 'verifier', 'solution', 'explication', 'fautes', 'exemples', 'autresJustes'].forEach(function (n) { t[n] = exo[n]; delete exo[n]; });
    const dessiner = t.figure;
    t.figure = function (q, zone, champ) { // question sans dessin : pas de cadre vide
      const f = dessiner(q, zone, champ);
      const suivre = function () { if (zone.parentNode) zone.parentNode.hidden = zone.hidden; };
      suivre();
      return Object.assign({}, f, { bloquer: function () { if (f && f.bloquer) f.bloquer(); suivre(); } }); // le dessin de la correction peut apparaître à la fin
    };
    exo.temps = function () { return [t]; };
    exo.modules = exo.modules.concat('deroulement');
    return exo;
  };

  /* ---------- Figures ---------- */

  const COULEURS = V.COULEURS = ['#0b4f9e', '#a8320a', '#1d6b32'];
  const svgTexte = function (svg, x, y, t) { return MEP.svg('text', { 'class': 'lettre', x: x.toFixed(1), y: y.toFixed(1), dy: '.35em', 'text-anchor': 'middle' }, svg, t); };
  const loin = function (p, a, b) { // distance d'un point à un segment
    const dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy, t = l ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l)) : 0;
    return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy);
  };
  V.coder = function (svg, a, b, n) { // n petits traits au milieu du segment
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / l, uy = (b[1] - a[1]) / l, m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    let d = '';
    for (let i = 0; i < n; i++) { const e = 5 * (i - (n - 1) / 2), x = m[0] + e * ux, y = m[1] + e * uy; d += 'M' + (x - 7 * uy + 2 * ux).toFixed(1) + ' ' + (y + 7 * ux + 2 * uy).toFixed(1) + 'L' + (x + 7 * uy - 2 * ux).toFixed(1) + ' ' + (y - 7 * ux - 2 * uy).toFixed(1); }
    MEP.svg('path', { 'class': 'trait', d: d, style: 'stroke-width:2' }, svg);
  };
  // f : { P: { A: [x, y] }, taille: [l, h], tour: 'ABCD', traits: ['AC'], tirets: ['AC'], codes: { AM: 1 }, fleches: ['AB', …], teintes: [0, 0, 1], montrer: ['A'], fond(svg), titre }
  V.dessiner = function (zone, f) {
    const P = f.P, taille = f.taille || [740, 210], svg = f.dans || MEP.svg('svg', { viewBox: '0 0 ' + taille.join(' '), 'class': 'schema', role: 'img', 'aria-label': f.titre || 'Points ' + Object.keys(P).join(', ') }, zone);
    if (f.fond) f.fond(svg);
    const lignes = [], tour = f.tour || '';
    const ligne = function (s, tirets) { const a = P[s[0]], b = P[s[1]]; lignes.push([a, b]); MEP.svg('path', { 'class': 'trait', d: 'M' + a.join(' ') + 'L' + b.join(' '), style: 'stroke-width:1.6' + (tirets ? ';stroke-dasharray:6 5' : '') }, svg); };
    tour.split('').forEach(function (n, i) { ligne(n + tour[(i + 1) % tour.length]); });
    (f.traits || []).forEach(function (s) { ligne(s); });
    (f.tirets || []).forEach(function (s) { ligne(s, true); });
    Object.keys(f.codes || {}).forEach(function (s) { V.coder(svg, P[s[0]], P[s[1]], f.codes[s]); });
    const noms = f.montrer || Object.keys(P), muets = f.muets || [];
    noms.forEach(function (n) { MEP.croix(P[n][0], P[n][1], svg); });
    (f.fleches || []).forEach(function (s, i) { lignes.push([P[s[0]], P[s[1]]]); MEP.flecheVecteur(svg, P[s[0]], P[s[1]], { couleur: COULEURS[(f.teintes || [])[i] || 0], classe: 'fleche2G3', nom: (f.noms || [])[i], cote: (f.cotes || [])[i] }).style.strokeWidth = '3'; });
    noms.forEach(function (n) {
      if (dans(muets, n)) return;
      if ((f.places || {})[n]) { svgTexte(svg, P[n][0] + f.places[n][0], P[n][1] + f.places[n][1], n); return; }
      let mieux = null, moins = Infinity;
      for (let k = 0; k < 24; k++) {
        const a = (k * 15 - 90) * Math.PI / 180, p = [P[n][0] + 20 * Math.cos(a), P[n][1] + 20 * Math.sin(a)];
        let c = k % 12 === 0 ? 0 : k % 6 === 0 ? .4 : .8;
        lignes.forEach(function (l) { c += 40 * Math.max(0, 1 - loin(p, l[0], l[1]) / 20); });
        noms.forEach(function (m) { if (m !== n) c += 40 * Math.max(0, 1 - Math.hypot(p[0] - P[m][0], p[1] - P[m][1]) / 26); });
        if (p[0] < 10 || p[0] > taille[0] - 10 || p[1] < 11 || p[1] > taille[1] - 11) c += 200;
        if (c < moins - .01) { moins = c; mieux = p; }
      }
      svgTexte(svg, mieux[0], mieux[1], n);
    });
    return svg;
  };
  // Parallélogramme 1234 tiré comme dans l'original.
  V.tirerPara = function (alea) {
    let p;
    do p = [[270 - alea.entier(0, 100), 75 - alea.entier(0, 40)], [470 + alea.entier(0, 100), 75 - alea.entier(0, 40)]]; while (Math.abs(p[0][1] - p[1][1]) < 20);
    return p.concat(p.map(function (a) { return [740 - a[0], 210 - a[1]]; }), [[370, 105]]);
  };
  V.nommer = function (q, liste) { const o = {}; (liste || q.P).forEach(function (p, i) { if (q.l[i]) o[q.l[i]] = p; }); return o; };
  V.fig = function (q, o) { // les noms des options sont écrits avec des chiffres
    const f = Object.assign({ P: V.nommer(q) }, o), n = function (s) { return V.n(q, s); };
    ['traits', 'tirets', 'fleches'].forEach(function (k) { if (f[k]) f[k] = f[k].map(n); });
    if (f.montrer) f.montrer = f.montrer.split('').map(n);
    if (f.tour) f.tour = n(f.tour);
    if (f.codes) { const c = {}; Object.keys(f.codes).forEach(function (s) { c[n(s)] = f.codes[s]; }); f.codes = c; }
    return f;
  };

  // Quadrillage de fond : colonnes et lignes de pas unités, traits ou points.
  V.quadrille = function (colonnes, lignes, pas, points) {
    return function (svg) {
      let d = '';
      if (points) for (let x = 0; x <= colonnes; x++) for (let y = 0; y <= lignes; y++) d += 'M' + pas * x + ' ' + pas * y + 'h.01';
      else { for (let x = 0; x <= colonnes; x++) d += 'M' + pas * x + ' 0V' + pas * lignes; for (let y = 0; y <= lignes; y++) d += 'M0 ' + pas * y + 'H' + pas * colonnes; }
      MEP.svg('path', { d: d, fill: 'none', stroke: points ? '#8a97a5' : '#c3ced9', 'stroke-width': points ? 4 : 1.2, 'stroke-linecap': 'round' }, svg);
    };
  };

  /* ---------- Direction, longueur, sens (2G3s1ex3, 2G3s2ex4) ---------- */

  const OUI = [['oui', 'oui'], ['non', 'non']];
  // Deux déplacements sur 26 × 8 carreaux. ecarts : { dx: [min, max], dy: [min, max] }
  V.tirerDeplacements = function (numero, alea, ecarts) {
    const s = alea.signe(), t = alea.signe(), k = (numero - 1) % 5, dedans = function (p) { return p[0] >= 1 && p[0] <= 25 && p[1] >= 1 && p[1] <= 8; };
    for (;;) {
      const dx = k === 1 ? 0 : alea.entier(ecarts.dx[0], ecarts.dx[1]), dy = k === 0 ? 0 : alea.entier(ecarts.dy[0], ecarts.dy[1]);
      const a = [alea.entier(1, 25), alea.entier(1, 8)], c = [alea.entier(1, 25), alea.entier(1, 8)], e = dx ? alea.entier(0, 1) : 0, f = dy ? alea.entier(0, 1) : 0;
      const b = [a[0] + s * (dx - e), a[1] + t * (dy - f)], d = [c[0] + s * dx, c[1] + t * dy], P = [a, b, c, d];
      const boite = function (u, v) { return [Math.min(u[0], v[0]), Math.min(u[1], v[1]), Math.max(u[0], v[0]), Math.max(u[1], v[1])]; }, u = boite(a, b), v = boite(c, d);
      // Les deux déplacements sont bien séparés, et pas sur la même droite.
      if (!P.every(dedans) || !(u[2] + 2 <= v[0] || v[2] + 2 <= u[0] || u[3] + 2 <= v[1] || v[3] + 2 <= u[1]) || a[1] === c[1] || a[0] === c[0]) continue;
      return alea.entier(0, 1) ? P : [b, a, c, d];
    }
  };
  const chemin = function (a, b) {
    const x = b[0] - a[0], y = b[1] - a[1], dire = function (n, plus, moins) { return Math.abs(n) + ' carreau' + (Math.abs(n) > 1 ? 'x' : '') + ' vers ' + (n > 0 ? plus : moins); };
    return [x ? dire(x, 'la droite', 'la gauche') : '', y ? dire(y, 'le bas', 'le haut') : ''].filter(Boolean).join(' et ');
  };
  V.analyser = function (P) {
    const u = [P[1][0] - P[0][0], P[1][1] - P[0][1]], v = [P[3][0] - P[2][0], P[3][1] - P[2][1]];
    const dir = u[0] * v[1] === u[1] * v[0], long = u[0] * u[0] + u[1] * u[1] === v[0] * v[0] + v[1] * v[1];
    return { u: u, v: v, dir: dir, long: long, sens: dir && u[0] * v[0] + u[1] * v[1] > 0 };
  };
  V.comparaison = function (base) { // base.phrases(q) : { avant, dir, long, sens } ; base.noms(q) : noms des deux déplacements ; base.fin(q, analyse)
    const oui = function (v) { return v ? 'oui' : 'non'; };
    const selon = function (q) { return { champ: 'dir', valeurs: { oui: base.phrases(q).sens, non: [] } }; };
    const fautes = function (q, r) { const a = V.analyser(q.P); return ['dir', 'long'].concat(r.dir === 'oui' && a.dir ? 'sens' : []).filter(function (n) { return r[n] !== oui(a[n]); }); };
    const exo = Object.assign({
      questions: 10, essais: 1, modules: ['champs', 'choix', 'formules', 'deroulement', V.COMMUN],
      verifier: function (q, r) {
        if (!r.dir && !r.long && !r.sens) return 'vide';
        if (!r.dir || !r.long || r.dir === 'oui' && !r.sens) return 'incomplet';
        return ['juste', 'une', 'deux'][fautes(q, r).length];
      },
      fautes: fautes,
      solution: function (q) { const a = V.analyser(q.P); return { dir: oui(a.dir), long: oui(a.long), sens: a.dir ? oui(a.sens) : '' }; },
      exemples: function (q) {
        const l = [];
        ['oui', 'non'].forEach(function (d) { ['oui', 'non'].forEach(function (g) { (d === 'oui' ? ['oui', 'non'] : ['']).forEach(function (s) { const r = { dir: d, long: g, sens: s }, c = exo.verifier(q, r); if (c !== 'juste') l.push([r, c]); }); }); });
        return l.concat([[{ dir: 'oui', long: '', sens: '' }, 'incomplet']]);
      },
      remarques: { vide: 'Il faut répondre aux questions !', incomplet: 'Ta réponse est incomplète !' },
      messages: { une: 'Une erreur !', deux: 'Deux erreurs !' },
      saisie: function (q) { return { type: 'champs', selon: selon(q), champs: { dir: { choix: OUI, boutons: true, etiquette: 'Même direction' }, long: { choix: OUI, boutons: true, etiquette: 'Même longueur' }, sens: { choix: OUI, boutons: true, etiquette: 'Même sens' } } }; },
      consigne: function (q, champ) { const p = base.phrases(q); return V.ps(p.avant, champ).concat(V.p(p.dir, champ), V.p(p.long, champ), champ('zone:selon')); },
      explication: function (q) {
        const a = V.analyser(q.P), n = base.noms(q), P = q.P, m = function (w) { return [Math.abs(w[0]), Math.abs(w[1])]; }, u = m(a.u), v = m(a.v), droit = !u[0] && !v[0] || !u[1] && !v[1];
        const l = ['Chemin ' + n[0] + ' : ' + chemin(P[0], P[1]) + '. Chemin ' + n[1] + ' : ' + chemin(P[2], P[3]) + '.'];
        l.push('Direction : ' + (droit ? 'les deux chemins suivent des lignes parallèles du quadrillage, c’est la même direction.' : 'on compare ' + u[0] + ' × ' + v[1] + ' = ' + u[0] * v[1] + ' et ' + u[1] + ' × ' + v[0] + ' = ' + u[1] * v[0] + (a.dir ? '. C’est égal : même direction.' : '. Ce n’est pas égal : les directions sont différentes, donc on ne compare pas les sens.')));
        l.push('Longueur : ' + (a.long ? 'les nombres de carreaux sont les mêmes, donc la même longueur.' : 'les nombres de carreaux sont différents, les longueurs aussi.'));
        if (a.dir) l.push('Sens : ' + (a.sens ? 'on avance du même côté, c’est le même sens.' : 'on avance de côtés opposés, les sens sont contraires.'));
        return V.ps(l.concat(base.fin ? base.fin(q, a) : []));
      },
      figure: function (q, zone) {
        const tracer = function (fini) { zone.textContent = ''; V.dessiner(zone, base.dessin(q, fini)); };
        tracer(false);
        return { bloquer: function () { tracer(true); } };
      },
      aide: function (zone) {
        V.dessiner(zone, { P: { R: [28, 56], S: [112, 28], T: [168, 84], U: [252, 56], K: [364, 28], L: [280, 56] }, taille: [392, 112], fond: V.quadrille(14, 4, 28), fleches: ['RS', 'TU', 'KL'], teintes: [0, 0, 1], titre: 'Sur un quadrillage, flèches de R vers S, de T vers U et de K vers L' });
        V.dire(zone, 'Pour chaque déplacement, compte les carreaux : de R à S, 3 vers la droite et 1 vers le haut ; de T à U, le même chemin ; de K à L, 3 vers la gauche et 1 vers le bas.');
        V.puces(zone, ['Même direction : les droites sont parallèles. C’est le cas si les nombres de carreaux sont proportionnels, comme 3 et 1 avec 6 et 2, et si les droites penchent du même côté.', 'Même longueur : par exemple quand les nombres de carreaux sont les mêmes.', 'Le sens ne se compare que si la direction est la même : de R vers S et de K vers L, on va dans des sens contraires.']);
      }
    }, base);
    return exo;
  };

  /* ---------- Cocottes sur un quadrillage (2G3s3ex1, 2G3s3ex9) ---------- */

  V.GRILLE = { colonnes: 22, lignes: 9, pas: 32 };
  V.PRISE = [-0.8, -1.9, 2.1, 2];
  const COCOTTE = [[0, 0], [-0.1, -0.6], [-0.7, -1.2], [-0.2, -1.7], [0, -1], [0.5, -0.7], [1.2, -1.6], [1.2, -0.5], [0.7, 0], [0.5, -0.4]];
  V.cocotte = function (g, pas) { // le pied gauche est le point repère
    MEP.svg('path', { d: 'M' + COCOTTE.map(function (p) { return (p[0] * pas).toFixed(1) + ' ' + (p[1] * pas).toFixed(1); }).join('L') + 'Z', style: 'fill:#f7d9a0;stroke:#8a4b00;stroke-width:2;stroke-linejoin:round' }, g);
    MEP.svg('circle', { cx: -0.28 * pas, cy: -1.25 * pas, r: 2.5, style: 'fill:#1c2733' }, g);
    MEP.svg('circle', { cx: 0, cy: 0, r: 4, style: 'fill:#1c2733' }, g);
  };
  const boite = function (p, tour) { return tour ? [p[0] - 1.4, p[1] - 0.9, p[0] + 0.8, p[1] + 1.8] : [p[0] - 0.8, p[1] - 1.8, p[0] + 1.4, p[1] + 0.9]; };
  // Vrai si les cocottes (C, tournées ou non) et les points sont dans le quadrillage et bien séparés.
  V.separes = function (C, tours, points) {
    const l = C.map(function (c, i) { return boite(c, tours[i]); }).concat(points.map(function (p) { return [p[0] - 0.5, p[1] - 0.5, p[0] + 0.5, p[1] + 0.5]; }));
    return l.every(function (b, i) {
      return b[0] >= 0.1 && b[1] >= 0.1 && b[2] <= V.GRILLE.colonnes - 0.1 && b[3] <= V.GRILLE.lignes - 0.1 && l.every(function (c, j) { return j <= i || b[2] + 0.4 < c[0] || c[2] + 0.4 < b[0] || b[3] + 0.4 < c[1] || c[3] + 0.4 < b[1]; });
    });
  };
  const poserCocottes = function (svg, liste, pas) { // liste : [point, tournée, numéro]
    liste.forEach(function (c) {
      V.cocotte(MEP.svg('g', { transform: 'translate(' + pas * c[0][0] + ' ' + pas * c[0][1] + ')' + (c[1] ? ' rotate(180)' : '') }, svg), pas);
      if (c[2]) svgTexte(svg, pas * (c[0][0] + (c[1] ? -0.7 : 0.7)), pas * (c[0][1] + (c[1] ? -0.55 : 0.55)), 'n° ' + c[2]);
    });
  };
  V.scene = function (q, o) { // o : { cocottes, noms: '123', fleches, teintes, traits }
    const pas = V.GRILLE.pas, P = {}, places = {}; // le nom d'un pied de cocotte s'écrit à côté du numéro
    o.noms.split('').forEach(function (d) { P[V.n(q, d)] = q.P[d - 1].map(function (v) { return pas * v; }); });
    o.cocottes.forEach(function (c) { const i = q.P.indexOf(c[0]); if (i >= 0) places[q.l[i]] = c[1] ? [15, -17] : [-13, 17]; });
    const grille = V.quadrille(V.GRILLE.colonnes, V.GRILLE.lignes, pas);
    return V.fig(q, Object.assign({ taille: [pas * V.GRILLE.colonnes, pas * V.GRILLE.lignes], titre: 'Cocottes sur un quadrillage' }, o, { P: P, noms: [], places: places, fond: function (svg) { if (!o.dans) grille(svg); poserCocottes(svg, o.cocottes, pas); } }));
  };
  // Une cocotte à placer. o : { noms, cocottes, but, tour, numero, boutons }
  V.placerCocotte = function (q, o) {
    const bon = [o.but[0], o.but[1], o.tour ? 4 : 0, 0].join(';'), G = V.GRILLE;
    return Object.assign(V.surFigure('cocotte', {
      sol: bon, juger: function (r) { return r === bon ? 'juste' : r.split(';').slice(2).join() !== (o.tour ? '4,0' : '0,0') ? 'tournee' : 'place'; },
      composant: {
        type: 'pieces', colonnes: G.colonnes, lignes: G.lignes, pas: G.pas, droite: 3, une: true, demiTour: 90, boutons: o.boutons || [],
        pieces: { cocotte: { dessin: V.cocotte, prise: V.PRISE, depart: MEP.poseCentree && MEP.poseCentree([G.colonnes + 1.6, 4], V.PRISE, 0, 0), etiquette: 'cocotte n° ' + o.numero } },
        fond: function (g, place) { V.dessiner(null, V.scene(q, { dans: MEP.svg('g', { transform: 'translate(' + place(0, 0).join(' ') + ')' }, g), noms: o.noms, cocottes: o.cocottes, fleches: o.fleches })); }
      }
    }), { codes: true });
  };
  V.TRANSFORMATIONS = [['translation', 'Une translation'], ['centrale', 'Une symétrie centrale'], ['axiale', 'Une symétrie axiale']];

  /* ---------- Sommes à réduire ---------- */

  const fleches = V.sommes = function (t) { return t.replace(/\d\d?/g, function (x) { return 'vec(' + x + ')'; }); }; // « 15+25 » -> « vec(15)+vec(25) »
  // cas : [somme, résultat, étapes, égalités utilisées] ; la réponse est n'importe quel vecteur égal au résultat.
  V.somme = function (q, points, titre, cas, figure) {
    const n = function (t) { return V.n(q, t); }, chaine = cas[2].split(' = ')[0].split('+');
    return {
      texte: [n(titre), n('$' + fleches(cas[0]) + ' = vec({r})$')], zero: true,
      items: [V.vec(points, 'r', n(cas[1]))],
      exp: [n('On sait que ' + cas[3] + '. Donc $' + fleches(cas[0]) + ' = ' + fleches(cas[2]) + '$.')],
      fig: V.fig(q, figure), apres: V.fig(q, Object.assign({}, figure, { codes: {}, fleches: chaine.concat(cas[1] === '0' ? [] : cas[1]), teintes: chaine.map(function () { return 0; }).concat(1) }))
    };
  };

  /* ---------- Aides ---------- */

  V.aideSomme = function (zone, suite) {
    V.dessiner(zone, { P: { R: [90, 40], S: [250, 20], T: [300, 120], U: [140, 140], K: [195, 80] }, taille: [390, 165], tour: 'RSTU', tirets: ['RT', 'SU'], fleches: ['RK', 'KU', 'KT'], teintes: [0, 1, 0], titre: 'Parallélogramme RSTU de centre K' });
    V.puces(zone, ['Cherche un vecteur égal à l’un de ceux de la somme, qui part de l’extrémité de l’autre. Les côtés opposés donnent $vec(RS) = vec(UT)$ ; les diagonales donnent $vec(RK) = vec(KT)$.', 'Applique ensuite la relation de Chasles : $vec(KT)+vec(KU) = vec(RK)+vec(KU) = vec(RU)$.', 'Un même vecteur a plusieurs noms : ici, $vec(RU) = vec(ST)$. Les deux réponses sont justes.'].concat(suite || []));
  };

  const AIDE_PARA = { P: { R: [90, 40], S: [250, 20], T: [300, 120], U: [140, 140] }, taille: [390, 165], tour: 'RSTU' };
  V.aideDessin = function (zone, f) { return V.dessiner(zone, Object.assign({}, AIDE_PARA, f)); };
  V.aideTranslation = function (zone) {
    V.dire(zone, 'La translation qui transforme R en S fait glisser toute la figure : même direction que la droite (RS), même sens que de R vers S, même longueur que RS.');
    V.aideDessin(zone, { fleches: ['RS', 'UT'], titre: 'Parallélogramme RSTU, flèches de R vers S et de U vers T' });
    V.dire(zone, 'Ici, elle transforme aussi U en T. Dire que T est l’image de U dans cette translation, c’est dire que RSTU est un parallélogramme.');
    V.puces(zone, ['Un quadrilatère se nomme en tournant autour de lui : RSTU, STUR, UTSR… mais pas RTSU.', 'Attention à l’ordre des points : on va de R vers S, puis de U vers T dans le même sens.']);
  };
  V.aideEgalite = function (zone) {
    V.dire(zone, 'Le vecteur $vec(RS)$ est celui de la translation qui transforme R en S. Deux vecteurs sont égaux s’ils ont la même direction, le même sens et la même longueur.');
    V.aideDessin(zone, { fleches: ['RS', 'UT'], titre: 'Parallélogramme RSTU, vecteurs RS et UT' });
    V.dire(zone, 'Trois façons de dire la même chose :');
    V.puces(zone, ['T est l’image de U dans la translation de vecteur $vec(RS)$.', '$vec(RS) = vec(UT)$', 'RSTU est un parallélogramme.']);
    V.dire(zone, 'Les côtés [ST] et [RU] donnent de la même façon $vec(ST) = vec(RU)$. En changeant le sens des deux flèches, on a aussi $vec(SR) = vec(TU)$.');
  };
  V.aideMilieu = function (zone) {
    V.dessiner(zone, { P: { R: [60, 80], K: [195, 55], S: [330, 30] }, taille: [390, 110], fleches: ['RK', 'KS'], teintes: [0, 1], titre: 'K milieu de [RS], vecteurs RK et KS' });
    V.puces(zone, ['Si K est le milieu du segment [RS], alors $vec(RK) = vec(KS)$.', 'Réciproquement, si $vec(RK) = vec(KS)$, alors K est le milieu du segment [RS].', 'Deux vecteurs opposés ont la même direction, la même longueur et des sens contraires : ici, $vec(KR)$ et $vec(KS)$ sont opposés.']);
  };
  V.aideChasles = function (zone, suite) {
    V.dessiner(zone, { P: { R: [50, 110], S: [190, 25], T: [340, 80] }, taille: [390, 135], fleches: ['RS', 'ST', 'RT'], teintes: [0, 1, 2], titre: 'Vecteurs RS, ST et RT' });
    V.dire(zone, 'Relation de Chasles : aller de R à S, puis de S à T, revient à aller de R à T.');
    zone.append(MEP.formule('vec(RS)+vec(ST) = vec(RT)', null, { bloc: true }));
    V.puces(zone, ['L’extrémité du premier vecteur est l’origine du second.', 'Si le trajet revient à son point de départ, la somme est le vecteur nul : $vec(RS)+vec(SR) = vec(RR) = vec(0)$.'].concat(suite || []));
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
