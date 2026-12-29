/*
 * calculatrice-scientifique-ligne.js — ligne de calcul modifiable, commune à la calculatrice scientifique et au brouillon
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Une ligne est une suite de jetons et un curseur. Le texte obtenu suit l'écriture en ligne de syntaxe.js.
//   const l = MEP.creerLigne({ multiplier: true, max: 160 });   multiplier : « 2π » devient « 2×π » pendant la frappe
//   l.inserer(t)   t : un jeton, ou 'fraction' (deux cases vides), '/' (la fraction prend le nombre déjà écrit), '×10^', 'inverse'
//   l.completer()   écrit les × sous-entendus laissés par un effacement ou une insertion (« 2π » devient « 2×π »)
//   l.enlever()  l.decaler(±1)  l.monter()  l.descendre()  l.placer(rang)  l.vider()  l.fermer()  l.texte()  l.jetons()  l.place
//   MEP.montrerLigne(noeud, l, etiquette, actif)   dessine la ligne ; MEP.toucherLigne(noeud, l, evenement) : curseur au doigt
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.declarer('calculatrice-scientifique-ligne', { requiert: ['syntaxe', 'formules'] });
  MEP.REP = '"Rép"'; // dernier résultat : un texte pour la grammaire

  MEP.creerLigne = function (options) {
    const o = options || {}, max = o.max || 160, l = { place: 0 };
    // r : rôle dans une fraction ; n, m : parenthèses du numérateur ; / ; d, f : parenthèses du dénominateur ; '' : jeton ordinaire
    let js = [];
    const jeton = function (t, r) { return { t: t, r: r || '' }; };
    const permise = function (p) { return p >= 0 && p <= js.length && !(js[p] && (js[p].r === '/' || js[p].r === 'd')); };
    const mettre = function (liste, ou) { js.splice.apply(js, [ou === undefined ? l.place : ou, 0].concat(liste)); };
    const ecrire = function (t) { mettre([jeton(t)]); l.place++; };

    // Pour chaque rang, la fraction dont le jeton fait partie : { n, m, s, d, f } (rangs de ses cinq jetons).
    const fractions = function () {
      const pile = [], de = {};
      js.forEach(function (j, i) {
        if (!j.r) return;
        if (j.r === 'n') pile.push({ n: i });
        const x = pile[pile.length - 1];
        x[j.r === '/' ? 's' : j.r] = i;
        de[i] = x;
        if (j.r === 'f') pile.pop();
      });
      return de;
    };
    const autour = function () { // la plus petite fraction qui contient le curseur
      const de = fractions();
      let x = null;
      Object.keys(de).forEach(function (i) { const y = de[i]; if (y.n < l.place && l.place <= y.f && (!x || y.n > x.n)) x = y; });
      return x;
    };
    const ouvertes = function () { // parenthèses ordinaires encore ouvertes à gauche du curseur, dans la même case
      const pile = [0];
      js.slice(0, l.place).forEach(function (j) {
        const k = pile.length - 1;
        if (j.r === 'n' || j.r === 'd') pile.push(0);
        else if (j.r === 'm' || j.r === 'f') pile.pop();
        else if (/\($/.test(j.t)) pile[k]++;
        else if (j.t === ')') pile[k] = Math.max(0, pile[k] - 1);
      });
      return pile[pile.length - 1];
    };
    const solde = function (liste, i) { return liste.slice(0, i + 1).reduce(function (n, j) { return j.r ? n : n + (/\($/.test(j.t) ? 1 : j.t === ')' ? -1 : 0); }, 0); };
    const finValeur = function (j) { return !!j && j.r !== 'n' && j.r !== 'd' && (/[\dπ)²]$/.test(j.t) || j.t === MEP.REP); };
    const debutValeur = function (j) { return !!j && (j.r === 'n' || !j.r && (/^[\dπ√(]|^(cos|sin|tan)/.test(j.t) || j.t === MEP.REP)); };
    const fraction = function (contenu) {
      const g = js[l.place - 1], enveloppe = g && /^[√^]$/.test(g.t); // √ puis fraction : la racine porte sur toute la fraction
      if (o.multiplier && finValeur(g)) ecrire('×');
      const debut = l.place + (enveloppe ? 1 : 0);
      mettre((enveloppe ? [jeton('(')] : []).concat(jeton('(', 'n'), contenu, jeton(')', 'm'), jeton('/', '/'), jeton('(', 'd'), jeton(')', 'f'), enveloppe ? jeton(')') : []));
      l.place = debut + 1 + (contenu.length ? contenu.length + 3 : 0);
    };

    l.inserer = function (t) {
      const g = js[l.place - 1];
      if (js.length + 7 > max && t !== ')') return false;
      if (t === 'fraction') { fraction([]); return true; }
      if (t === '/') { // au clavier : ce qui est juste avant (12 ; 2x² ; √3 ; (x+1)) passe au numérateur
        const de = fractions();
        let k = l.place;
        while (k && !js[k - 1].r) {
          let i = k - 1;
          if (js[i].t === ')') { // tout le groupe, s'il est ouvert dans la même case
            for (let n = 0; i >= 0; i--) {
              if (js[i].r === 'f') i = de[i].n; // une fraction se franchit d'un bloc
              else if (js[i].r) i = -1;
              else if (js[i].t === ')') n++;
              else if (/\($/.test(js[i].t) && !--n) break;
            }
            if (i < 0) break;
          } else if (!/^[\d,a-zA-Zπ²√^]$/.test(js[i].t)) break;
          k = i;
        }
        let pris = js.splice(k, l.place - k);
        const seul = pris.length > 2 && pris[0].t === '(' && pris.every(function (j, i) { return i === pris.length - 1 || solde(pris, i) > 0; });
        if (seul) pris = pris.slice(1, -1); // la barre remplace les parenthèses
        l.place = k;
        fraction(pris);
        return true;
      }
      if (/^(²|\^|inverse)$/.test(t) && g && g.r === 'f') { // l'exposant porte sur toute la fraction
        const n = fractions()[l.place - 1].n;
        mettre([jeton('(')], n);
        l.place++;
        ecrire(')');
      }
      if (t === 'inverse') { '^(−1)'.split('').forEach(ecrire); return true; }
      if (t === '×10^') { if (finValeur(g)) ecrire('×'); ['10', '^'].forEach(ecrire); return true; }
      if (t === ')' && !ouvertes()) return false;
      if (o.multiplier && finValeur(g) && (/^[π√(]|^(cos|sin|tan)/.test(t) || t === MEP.REP || /^\d/.test(t) && !/\d$/.test(g.t))) ecrire('×');
      ecrire(t);
      return true;
    };
    l.completer = function () {
      for (let i = js.length - 1; i > 0; i--) {
        if (!finValeur(js[i - 1]) || !debutValeur(js[i]) || /^\d$/.test(js[i - 1].t) && /^\d$/.test(js[i].t)) continue;
        mettre([jeton('×')], i);
        if (l.place > i) l.place++;
      }
    };
    l.enlever = function () {
      const g = js[l.place - 1];
      if (!g) return false;
      if (!g.r) { js.splice(--l.place, 1); return true; }
      const x = fractions()[l.place - 1];
      if (g.r === 'f') { l.place--; return l.enlever(); } // on efface dans le dénominateur
      else if (g.r === 'd') l.place = x.m; // puis dans le numérateur
      else { // début du numérateur : la fraction disparaît, son contenu reste
        const num = js.slice(x.n + 1, x.m), den = js.slice(x.d + 1, x.f);
        js.splice.apply(js, [x.n, x.f - x.n + 1].concat(num, num.length && den.length ? jeton('÷') : [], den));
        l.place = x.n;
      }
      return true;
    };
    l.placer = function (p) {
      p = Math.max(0, Math.min(js.length, p));
      while (!permise(p)) p++;
      l.place = p;
    };
    l.decaler = function (d) {
      let p = l.place + d;
      while (p > 0 && p < js.length && !permise(p)) p += d;
      if (permise(p)) l.place = p;
    };
    l.monter = function () { const x = autour(); if (!x || l.place <= x.m) return false; l.place = x.m; return true; };
    l.descendre = function () { const x = autour(); if (!x || l.place > x.m) return false; l.place = x.f; return true; };
    l.vider = function () { js = []; l.place = 0; };
    l.remplacer = function (liste) { js = liste.map(function (t) { return jeton(t); }); l.place = js.length; };
    // Ajoute les parenthèses fermantes oubliées à la fin de chaque case ; renvoie leur nombre.
    l.fermer = function () {
      const pile = [0], sortie = [];
      let n = 0;
      const solder = function () { for (let k = pile.pop(); k > 0; k--) { sortie.push(jeton(')')); n++; } };
      js.forEach(function (j) {
        if (j.r === 'm' || j.r === 'f') solder();
        else if (j.r === 'n' || j.r === 'd') pile.push(0);
        else if (/\($/.test(j.t)) pile[pile.length - 1]++;
        else if (j.t === ')') pile[pile.length - 1]--;
        sortie.push(j);
      });
      solder();
      js = sortie;
      if (n) l.place = js.length;
      return n;
    };
    l.jetons = function () { return js.map(function (j) { return j.t; }); };
    l.texte = function () { return l.jetons().join(''); };
    l.rangDuCaractere = function (i) { let s = 0, k = 0; while (k < js.length && s + js[k].t.length <= i) s += js[k++].t.length; return k; };
    l.vide = function () { return !js.length; };
    l.ouvre = function (i) { return /\($/.test(js[i].t); };
    l.role = function (i) { return js[i].r; };
    return l;
  };

  // Une longue ligne défile : le curseur reste visible.
  MEP.suivreCurseur = function (noeud) {
    const c = noeud.querySelector('.curseur');
    if (!c) return;
    const r = c.getBoundingClientRect(), z = noeud.getBoundingClientRect(), marge = 24;
    if (r.right > z.right - marge) noeud.scrollLeft += r.right - z.right + marge;
    else if (r.left < z.left + marge) noeud.scrollLeft -= z.left + marge - r.left;
  };
  MEP.montrerLigne = function (noeud, ligne, etiquette, actif) {
    MEP.vider(noeud);
    const texte = ligne.texte(), lu = texte.replace(/"/g, '');
    noeud.append(MEP.montrerFormule(texte, actif ? ligne.place : -1, ligne.jetons()));
    noeud.classList[actif ? 'add' : 'remove']('actif');
    if (actif) MEP.suivreCurseur(noeud);
    noeud.setAttribute('data-valeur', texte);
    noeud.setAttribute('aria-label', etiquette + ' : ' + (texte ? MEP.direFormule ? MEP.direFormule(texte) : lu : 'vide'));
  };
  // À l'ouverture d'un outil, le clavier physique y écrit tout de suite (la zone n'est montrée qu'après sa création).
  MEP.saisirLigne = function (noeud) { setTimeout(function () { if (!document.body.contains(noeud)) return; noeud.focus({ preventScroll: true }); MEP.suivreCurseur(noeud); }, 0); };
  // Signe tapé au clavier. Sur un clavier français, ^ est une touche morte : le navigateur annonce « Dead ».
  MEP.toucheLigne = function (e) { return e.key === 'Dead' && e.code === 'BracketLeft' && !e.shiftKey ? '^' : e.key; };
  // Le curseur va à côté du signe touché.
  MEP.toucherLigne = function (noeud, ligne, e) {
    let mieux = null;
    [].forEach.call(noeud.querySelectorAll('.jeton'), function (j, i) {
      if (ligne.role(i) === '/') return;
      const r = j.getBoundingClientRect();
      const dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right), dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
      const d = dx + 3 * dy;
      if (mieux && d >= mieux.d) return;
      const role = ligne.role(i), apres = role ? role === 'n' || role === 'd' || role === 'f' && e.clientX > r.right : e.clientX > r.left + r.width / 2;
      mieux = { d: d, p: apres ? i + 1 : i };
    });
    if (mieux) ligne.placer(mieux.p);
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
