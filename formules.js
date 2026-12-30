/*
 * formules.js — affichage des formules, en HTML et dans une figure SVG
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Documentation : guide-composants/formules.md. Écriture en ligne : celle de syntaxe.js, jamais une autre.
//   MEP.formule(texte, champ, { bloc })      formule dans le texte ; {nom} devient champ('nom') ; bloc : sur sa ligne, défile si elle est longue
//   MEP.montrerFormule(texte, place, jetons) formule en cours de frappe, pour l'option « montrer » d'un champ
//   MEP.formuleSvg(texte, { x, y, taille, ancre, gras, couleur, fond })  <g> avec largeur, hauteur, haut, bas, champs
//   MEP.systeme(lignes, champ)   MEP.lignesFormules([[nom, expression, indication], …], champ)
//   MEP.vecteur(nom)   MEP.puissance(base, exposant)   MEP.racine(contenu)   MEP.flecheVecteur(svg, a, b, options)
//   MEP.direFormule(texte)   MEP.toucheFormule(jeton)   MEP.rangFormule(noeud, x, y)
//
// Le texte devient un arbre de boîtes, qui admet une écriture incomplète (« 2^( », « 3/ »). Le même arbre sert à tout : page, SVG, lecture.
// Mesures en « em » : l largeur, h au-dessus de la ligne d'écriture, b au-dessous.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.declarer('formules', { requiert: ['syntaxe', 'figures'], styles: ['formules'] });
  const BLANC = String.fromCharCode(160);
  const h = function (balise, attributs, contenu) { return MEP.html(balise, attributs, contenu); };

  /* ---------- Du texte à l'arbre ---------- */

  const ligne = function (l) { return { t: 'ligne', l: l }; };
  const DEBUT = /^(nombre|lettre|nom|champ|texte|ouvre|racine|fonction|inconnu)$/;

  function analyser(texte) {
    // « vec(A » en cours de frappe : le nom est lu comme s'il était fini.
    const long = texte.length, jetons = MEP.jetonsFormule(/(^|[^a-z])(vec|ang)\([^()]*$/.test(texte) ? texte + ')' : texte);
    let k = 0;
    const est = function (t, v) { const j = jetons[k]; return !!j && j.t === t && (v === undefined || v.indexOf(j.v) >= 0); };
    const debut = function () { return k < jetons.length && DEBUT.test(jetons[k].t); };
    const feuille = function () {
      const j = jetons[k++], espace = function (i) { return /\s/.test(texte[i] || '') ? BLANC : ''; };
      const v = j.t === 'nombre' ? texte.slice(j.i, j.i + j.n).replace(/\s/g, BLANC) : j.t === 'texte' ? espace(j.i - 1) + j.v + espace(j.i + j.n) : j.v; // 3 "cm" : l'espace écrite autour d'un texte se voit
      return { t: 'feuille', genre: j.t, v: v, a: j.i, z: j.i + j.n };
    };
    // Contenu d'un numérateur, d'un dénominateur, d'un exposant, d'une racine : ses parenthèses ne se montrent pas.
    const contenu = function (n) {
      return n && n.t === 'groupe' ? { n: n.n, o: n.a, f: n.f } : { n: ligne(n ? [n] : []), o: -1, f: -1 };
    };
    const moinsPuis = function (lire) { // « 10^−3 », « 3/−5 »
      if (!est('op', '−')) return contenu(debut() ? lire() : null);
      const moins = feuille();
      moins.unaire = true;
      return { n: ligne([moins].concat(debut() ? lire() : [])), o: -1, f: -1 };
    };
    const atome = function () {
      const j = jetons[k];
      if (j.t === 'ouvre') {
        k++;
        const g = { t: 'groupe', c: j.v, a: j.i, n: rang(true), f: -1, cf: '' };
        if (est('ferme')) { g.f = jetons[k].i; g.cf = jetons[k].v; k++; }
        return g;
      }
      if (j.t === 'racine') { k++; return { t: 'racine', a: j.i, c: contenu(debut() ? atome() : null) }; }
      if (j.t === 'fonction') {
        k++;
        return { t: 'fonction', a: j.i, z: j.i + j.n, v: j.v[0] === 'a' ? j.v.slice(1) + '⁻¹' : j.v, n: debut() ? atome() : null };
      }
      if (j.t === 'champ') { k++; return { t: 'champ', v: j.v, a: j.i, z: j.i + j.n }; }
      if (j.t === 'nom' && j.genre) {
        k++;
        const parts = j.v.split(/\{(\w+)\}/); // « A{b} » : textes aux rangs pairs, champs aux rangs impairs
        return { t: 'nom', genre: j.genre, v: j.v, a: j.i, z: Math.min(long, j.i + j.n), ferme: j.i + j.n <= long, champ: parts.length > 1, parts: parts };
      }
      const f = feuille(), i = jetons[k + 1];
      if (f.genre === 'lettre' && est('inconnu', '_') && i && /^(nombre|lettre|nom)$/.test(i.t) && !i.genre) { // x_A : A en indice, pour l'affichage seulement
        k++;
        return { t: 'indice', base: f, i: feuille() };
      }
      return f;
    };
    const facteur = function () {
      let n = est('expo') ? { t: 'vide' } : atome();
      while (est('expo')) {
        const e = jetons[k];
        if (e.v) n = { t: 'puissance', base: n, a: -1, fait: true, c: { n: ligne([{ t: 'feuille', genre: 'nombre', v: e.v, a: e.i, z: e.i + 1 }]), o: -1, f: -1 } };
        k++;
        if (!e.v) n = { t: 'puissance', base: n, a: e.i, c: moinsPuis(atome) };
      }
      return n;
    };
    function rang(dedans) {
      const l = [];
      while (k < jetons.length) {
        const avant = l[l.length - 1], operateur = !avant || avant.t === 'feuille' && /^(op|rel|ferme)$/.test(avant.genre);
        if (est('ferme')) { if (dedans) break; l.push(feuille()); }
        else if (est('op', '/')) {
          const a = jetons[k++].i, num = contenu(operateur && (!avant || avant.genre !== 'ferme') ? null : l.pop());
          l.push({ t: 'fraction', num: num, a: a, den: moinsPuis(facteur) });
        } else if (est('op') || est('rel')) {
          const f = feuille();
          f.unaire = f.genre === 'op' && /[+−]/.test(f.v) && operateur && !(avant && avant.genre === 'ferme');
          l.push(f);
        } else l.push(facteur());
      }
      return ligne(l);
    }
    const r = rang(false);
    mesurer(r, 0, 0);
    return r;
  }

  const enfants = function (n) {
    return n.t === 'ligne' ? n.l : n.t === 'fraction' ? [n.num.n, n.den.n] : n.t === 'puissance' ? [n.base, n.c.n] : n.t === 'racine' ? [n.c.n] : n.t === 'groupe' ? [n.n] : n.t === 'fonction' && n.n ? [n.n] : [];
  };
  // À compléter : un champ de l'exercice, où qu'il soit (nœud donné compris).
  const aChamp = function (n) { return n.t === 'champ' || n.champ || n.t === 'noeud' && n.saisie || enfants(n).some(aChamp); };

  const aFraction = function (n) { return n.t === 'fraction' || enfants(n).some(aFraction); };

  /* ---------- Mesures ---------- */

  const AXE = 0.3, HAUT = 0.76, BAS = 0.2, SIGNE = 0.6, CHAPEAU = 0.34, INDICE = 0.7; // AXE : hauteur du trait de fraction, du signe =
  const LARGEURS = {};
  [['fijlt’.,;: ', 0.28], ['()[]r', 0.33], ['ckszxyvJ', 0.51], ['+−×÷=≠<>≤≥≈', 0.584], ['mM%', 0.84], ['wABEKPSVXYπ', 0.69], ['CDHNRUÉ', 0.72], ['GOQ', 0.78], ['W…', 0.97], ['°²³⁻¹', 0.36]]
    .forEach(function (c) { c[0].split('').forEach(function (s) { LARGEURS[s] = c[1]; }); });
  const largeur = function (t) { return t.split('').reduce(function (s, c) { return s + (c === BLANC ? 0.28 : LARGEURS[c] || 0.556); }, 0); };
  const marges = function (f) { // espace de chaque côté d'un signe
    if (f.genre === 'rel') return f.v === ';' ? 0.2 : 0.26;
    return f.genre === 'op' && !f.unaire ? 0.2 : 0;
  };
  // etages : fractions emboîtées ; exposants : exposants emboîtés. Une écriture ne rapetisse pas au point d'être illisible.
  function mesurer(n, etages, exposants) {
    const poser = function (l, haut, bas) { n.l_ = l; n.h = haut; n.b = bas; };
    if (n.t === 'ligne') {
      let l = 0, a = HAUT, b = BAS;
      n.l.forEach(function (e) { mesurer(e, etages, exposants); l += e.l_; a = Math.max(a, e.h); b = Math.max(b, e.b); });
      poser(n.l.length ? l : 0.6, a, b);
    } else if (n.t === 'feuille') poser(largeur(n.v) + 2 * marges(n), HAUT, BAS);
    else if (n.t === 'champ') { if (exposants) poser(3.2, 2, 1.1); else poser(3, 1.4, 0.8); }
    else if (n.t === 'noeud') poser(n.saisie ? 3 : 1, n.haut || (n.saisie ? exposants ? 2 : 1.4 : HAUT), n.bas || (n.saisie ? exposants ? 1.1 : 0.8 : BAS));
    else if (n.t === 'indice') { mesurer(n.base, etages, exposants); poser(n.base.l_ + 0.02 + INDICE * largeur(n.i.v), HAUT, 0.36); }
    else if (n.t === 'nom') poser(n.champ ? n.parts.reduce(function (s, p, i) { return s + (i % 2 ? 3 : largeur(p)); }, 0) : Math.max(0.7, largeur(nomDe(n))) + 0.06, (n.champ ? 1.4 : HAUT) + CHAPEAU, n.champ ? 0.8 : BAS);
    else if (n.t === 'fraction') {
      n.e = etages ? 0.9 : 1;
      mesurer(n.num.n, etages + 1, exposants);
      mesurer(n.den.n, etages + 1, exposants);
      const u = n.num.n, d = n.den.n;
      n.double = aFraction(u) || aFraction(d); // trait principal nettement plus long que les autres
      poser(n.e * (Math.max(u.l_, d.l_) + (n.double ? 1 : 0.3)) + 0.2, AXE + 0.12 + n.e * (u.h + u.b), 0.12 - AXE + n.e * (d.h + d.b));
    } else if (n.t === 'puissance') {
      n.e = exposants ? 0.88 : 0.72;
      mesurer(n.base, etages, exposants);
      mesurer(n.c.n, etages, exposants + 1);
      const c = n.c.n;
      n.monte = Math.max(0.42, n.base.h - 0.4, 0.28 + c.b * n.e);
      poser(n.base.l_ + 0.05 + n.e * c.l_, Math.max(n.base.h, n.monte + n.e * c.h), n.base.b);
    } else if (n.t === 'racine') {
      mesurer(n.c.n, etages, exposants);
      poser(SIGNE + n.c.n.l_ + 0.2, n.c.n.h + 0.18, n.c.n.b + 0.02);
    } else if (n.t === 'groupe') {
      mesurer(n.n, etages, exposants);
      n.grand = n.n.h > 1.2 || n.n.b > 0.45;
      n.cote = n.grand ? 0.36 : 0.33;
      poser(n.n.l_ + 2 * n.cote, n.n.h + (n.grand ? 0.05 : 0), n.n.b + (n.grand ? 0.05 : 0));
    } else if (n.t === 'fonction') {
      if (n.n) mesurer(n.n, etages, exposants);
      poser(largeur(n.v) + 0.04 + (n.n ? n.n.l_ : 0), n.n ? n.n.h : HAUT, n.n ? n.n.b : BAS);
    } else poser(0.6, HAUT, BAS); // vide
  }
  const nomDe = function (n) { return n.v; };
  // Une minuscule est une inconnue, un vecteur ou un nombre : en italique. Une majuscule (point) et π restent droits.
  const estPenchee = function (v) { return /^[a-zα-ωφ]/.test(v) && v[0] !== 'π'; };

  /* ---------- Lecture à voix haute ---------- */

  const SIGNES = { '+': 'plus', '−': 'moins', '×': 'fois', '÷': 'divisé par', '=': 'égale', '≠': 'est différent de', '<': 'est inférieur à', '>': 'est supérieur à',
    '≤': 'est inférieur ou égal à', '≥': 'est supérieur ou égal à', '≈': 'est environ égal à', ';': ', point-virgule,', '(': 'parenthèse', ')': 'fin de la parenthèse', '[': 'crochet', ']': 'fin du crochet', '…': 'points de suspension', '°': 'degrés', '%': 'pour cent' };
  const FONCTIONS = { cos: 'cosinus de', sin: 'sinus de', tan: 'tangente de', 'cos⁻¹': 'arc cosinus de', 'sin⁻¹': 'arc sinus de', 'tan⁻¹': 'arc tangente de' };
  const epeler = function (v) { return v.split('').join(' ').replace(/’/g, 'prime').replace(/π/g, 'pi').replace(/φ/g, 'phi'); };
  const court = function (n) { return n.t === 'ligne' && n.l.length === 1 && (n.l[0].t === 'feuille' || n.l[0].t === 'champ'); };
  function dire(n) {
    if (n.t === 'ligne') return n.l.map(dire).join(' ') || 'vide';
    if (n.t === 'feuille') return SIGNES[n.v] || (n.genre === 'lettre' || n.genre === 'nom' ? epeler(n.v) : n.v);
    if (n.t === 'champ') return 'à compléter';
    if (n.t === 'indice') return dire(n.base) + ' indice ' + dire(n.i);
    if (n.t === 'noeud') return n.saisie ? 'à compléter' : n.dit;
    if (n.t === 'nom') return (n.genre === 'vec' ? 'vecteur ' : 'angle ') + (n.champ ? n.parts.map(function (p, i) { return i % 2 ? 'à compléter' : epeler(p); }).filter(Boolean).join(' ') : n.v === '0' ? 'nul' : epeler(n.v));
    if (n.t === 'groupe') return SIGNES[n.c] + ' ' + dire(n.n) + ', ' + SIGNES[n.c === '(' ? ')' : ']'] + ',';
    if (n.t === 'fonction') return FONCTIONS[n.v] + ' ' + (n.n ? n.n.t === 'groupe' && court(n.n.n) ? dire(n.n.n) : dire(n.n) : 'vide');
    if (n.t === 'racine') return court(n.c.n) ? 'racine carrée de ' + dire(n.c.n) : 'racine carrée de : ' + dire(n.c.n) + ', fin de la racine,';
    if (n.t === 'fraction') return court(n.num.n) && court(n.den.n) ? dire(n.num.n) + ' sur ' + dire(n.den.n) : 'fraction : ' + dire(n.num.n) + ', sur : ' + dire(n.den.n) + ', fin de la fraction,';
    if (n.t === 'puissance') {
      const e = dire(n.c.n), seul = n.c.n.l.length === 1;
      return dire(n.base) + ' ' + (seul && e === '2' ? 'au carré' : seul && e === '3' ? 'au cube' : 'puissance ' + e + (n.c.n.l.length > (n.c.n.l.length && n.c.n.l[0].unaire ? 2 : 1) ? ', fin de l’exposant,' : ''));
    }
    return 'vide';
  }
  const propre = function (t) { return t.replace(/[ \xa0]+/g, ' ').replace(/ ,/g, ',').replace(/(,\s*)+/g, ', ').replace(/[,\s]+$/, ''); };
  MEP.direFormule = function (texte) { return propre(dire(analyser(texte))); };

  /* ---------- Dans la page ---------- */

  // Dessins étirés à la hauteur du contenu ; l'épaisseur du trait ne change pas.
  const etire = function (classe, cadre, trace, garder) {
    return '<svg class="' + classe + '" viewBox="' + cadre + '" preserveAspectRatio="' + (garder || 'none') + '" aria-hidden="true"><path d="' + trace + '"/></svg>';
  };
  const TRACES = { '(': 'M9 1Q1.5 24 1.5 50T9 99', ')': 'M1 1Q8.5 24 8.5 50T1 99', '[': 'M9 1H2V99H9', ']': 'M1 1H8V99H1' };
  const RADICAL = 'M0 64L18 55L46 98L98 1', RADICAL_HAUT = 'M0 80L18 75L46 98L98 1';
  const FLECHE = 'M0 6H399M391 1L399 6L391 11', ANGLE = 'M2 18 50 3 98 18';
  const dessin = function (parent, svg) { if (parent.insertAdjacentHTML) parent.insertAdjacentHTML('beforeend', svg); };

  // c : { champ, tait, texte, jetons (frappe), place } ; « tait » : les signes sont cachés au lecteur d'écran, le nom de la formule les dit.
  function rendre(n, ou, c) {
    const boite = function (classe, parent) { const e = h('span', { 'class': classe }); (parent || ou).append(e); return e; };
    const dedans = function (p, e) { // contenu sans ses parenthèses ; celle qui ferme est posée par l'appelant
      c.poser(e, p.o, p.o + 1, '');
      if (p.n.l.length) rendre(p.n, e, c); else boite('vide', e);
    };
    if (n.t === 'ligne') n.l.forEach(function (e) { rendre(e, ou, c); });
    else if (n.t === 'feuille') {
      const classe = n.genre === 'rel' ? n.v === ';' ? 'signe-rel separe' : 'signe-rel' : n.genre === 'op' && !n.unaire ? 'signe-op' : (n.genre === 'lettre') && estPenchee(n.v) ? 'penchee' : '';
      c.poser(classe || c.tait ? boite(classe) : ou, n.a, n.z, n.v, c.tait);
    } else if (n.t === 'indice') {
      rendre(n.base, ou, c);
      const e = boite('indice');
      c.poser(e, n.i.a - 1, n.i.z, n.i.v, c.tait);
    } else if (n.t === 'champ') { c.poser(ou, n.a, n.z, ''); ou.append(c.champ(n.v)); }
    else if (n.t === 'noeud') ou.append(n.n);
    else if (n.t === 'nom') {
      const e = boite('surmonte ' + (n.genre === 'vec' ? 'vecteur' : 'angle')), debut = n.a + 4;
      if (n.champ) { c.poser(e, n.a, n.z, ''); n.parts.forEach(function (p, i) { if (i % 2) e.append(c.champ(p)); else if (p) { const s = boite(estPenchee(p) ? 'penchee' : '', e); s.append(p); if (c.tait) s.setAttribute('aria-hidden', 'true'); } }); }
      else {
        c.poser(e, n.a, debut, '');
        const nom = boite(estPenchee(n.v) ? 'penchee' : '', e);
        if (n.v) c.poser(nom, debut, n.z - (n.ferme ? 1 : 0), n.v, c.tait); else boite('vide', nom);
        if (n.ferme) c.poser(ou, n.z - 1, n.z, '');
      }
      dessin(e, n.genre === 'vec' ? etire('fleche-vecteur', '0 0 400 12', FLECHE, 'xMaxYMid slice') : etire('chapeau-angle', '0 0 100 20', ANGLE));
    } else if (n.t === 'groupe') {
      const e = n.grand ? boite('entre') : ou;
      if (n.grand) { c.poser(e, n.a, n.a + 1, ''); dessin(e, etire('cote-gauche', '0 0 10 100', TRACES[n.c])); }
      else c.poser(c.tait ? boite('') : ou, n.a, n.a + 1, n.c, c.tait);
      if (n.n.l.length || n.f < 0) rendre(n.n, e, c);
      if (n.grand) { if (n.f >= 0) { dessin(e, etire('cote-droit', '0 0 10 100', TRACES[n.cf])); c.poser(ou, n.f, n.f + 1, ''); } }
      else if (n.f >= 0) c.poser(c.tait ? boite('') : ou, n.f, n.f + 1, n.cf, c.tait);
    } else if (n.t === 'racine') {
      const e = boite('racine');
      dessin(e, etire('radical', '0 0 100 100', n.c.n.h + n.c.n.b > 1.8 ? RADICAL_HAUT : RADICAL));
      const r = boite('radicande', e);
      c.poser(r, n.a, n.a + 1, '');
      dedans(n.c, r);
      if (n.c.f >= 0) c.poser(ou, n.c.f, n.c.f + 1, '');
    } else if (n.t === 'fonction') {
      c.poser(c.tait ? boite('') : ou, n.a, n.z, n.v, c.tait);
      if (n.n) rendre(n.n, ou, c);
    } else if (n.t === 'fraction') {
      // Une petite table : le numérateur en est la légende, le trait la première ligne. Le trait est donc à la hauteur du signe =, même si les étages sont inégaux.
      const f = boite('etagee' + (n.e < 1 ? ' petite' : '') + (n.double ? ' double' : '')), haut = boite('haut', f), trait = boite('barre', boite('rang', f)), bas = boite('bas', boite('rang', f));
      dedans(n.num, haut);
      if (n.num.f >= 0) c.poser(haut, n.num.f, n.num.f + 1, '');
      const apres = n.den.o >= 0 || n.den.n.l.length ? trait : bas;
      c.poser(apres, n.a, n.a + 1, '', false, bas);
      dedans(n.den, bas);
      if (n.den.f >= 0) c.poser(ou, n.den.f, n.den.f + 1, '');
    } else if (n.t === 'puissance') {
      if (n.base.t === 'vide') boite('vide'); else rendre(n.base, ou, c);
      const e = boite('exposant');
      e.style.verticalAlign = (n.monte / n.e).toFixed(2) + 'em';
      if (n.fait) { const f = n.c.n.l[0]; c.poser(c.tait ? boite('', e) : e, f.a, f.z, f.v, c.tait, ou); return; }
      c.poser(e, n.a, n.a + 1, '');
      dedans(n.c, e);
      if (n.c.f >= 0) c.poser(ou, n.c.f, n.c.f + 1, '');
    }
  }
  const contexte = function (texte, champ, tait) {
    return { champ: champ, tait: tait, poser: function (ou, a, z, vu, cache) {
      if (!vu) return;
      ou.append(vu);
      if (cache) ou.setAttribute('aria-hidden', 'true');
    } };
  };
  // Enveloppe lue d'un seul tenant ; avec des champs, un groupe nommé dont seuls les champs se parcourent.
  const envelopper = function (e, dit, saisie) {
    e.setAttribute('role', saisie ? 'group' : 'img');
    e.setAttribute('aria-label', propre(dit));
    return e;
  };
  const inconnu = function (nom) { throw new Error('Formule : le champ {' + nom + '} demande le deuxième argument, champ'); };

  function afficher(arbre, champ, options) {
    const o = options || {}, saisie = aChamp(arbre), e = h('span', { 'class': 'formule' + (o.bloc ? ' bloc' : '') });
    const c = contexte('', champ || inconnu, saisie), l = arbre.t === 'ligne' ? arbre.l : [arbre];
    // On ne passe à la ligne que devant un signe + − = du premier niveau, jamais dans une fraction ou une parenthèse.
    let terme = null;
    l.forEach(function (n) {
      const coupe = n.t === 'feuille' && !n.unaire && (n.genre === 'rel' && n.v !== ';' || n.genre === 'op' && /[+−]/.test(n.v));
      if (!terme || coupe && !o.bloc) {
        if (terme) e.append(h('wbr'));
        terme = h('span', { 'class': 'terme' });
        e.append(terme);
      }
      rendre(n, terme, c);
    });
    if (o.bloc && arbre.l_ > 16) e.setAttribute('tabindex', '0'); // se défile aussi au clavier
    e.mesures = [arbre.h, arbre.b];
    return envelopper(e, dire(arbre), saisie);
  }
  MEP.formule = function (texte, champ, options) { return afficher(analyser(texte), champ, options); };

  // Formule en cours de frappe. Un .jeton par élément de « jetons », dans l'ordre, même s'il ne se voit pas (« ^( ») ; le curseur suit le dernier écrit.
  MEP.montrerFormule = function (texte, place, jetons) {
    const l = jetons || texte.split(''), rangs = [], fins = [], e = h('span', { 'class': 'formule frappe' });
    l.forEach(function (j, r) { for (let i = 0; i < j.length; i++) rangs.push(r); fins.push(rangs.length); });
    const curseur = function () { return h('span', { 'class': 'curseur', 'aria-hidden': 'true' }); };
    let fait = 0;
    const poser = function (ou, a, z, vu, cache, apres) {
      if (a < 0) return;
      z = Math.min(z, texte.length);
      if (a > fait) poser(ou, fait, a, texte.slice(fait, a).replace(/\s/g, BLANC));
      for (let i = a, j; i < z; i = j) {
        for (j = i + 1; j < z && rangs[j] === rangs[i];) j++;
        const premier = !i || rangs[i - 1] !== rangs[i];
        ou.append(h('span', premier ? { 'class': 'jeton' } : {}, vu.length === z - a ? vu.slice(i - a, j - a) : i === a ? vu : ''));
        if (fins[rangs[i]] === j && rangs[i] === place - 1) (apres || ou).append(curseur());
      }
      fait = z;
    };
    if (place === 0) e.append(curseur());
    rendre(analyser(texte), e, { champ: function (nom) { return h('span', {}, '{' + nom + '}'); }, tait: false, poser: poser });
    if (fait < texte.length) poser(e, fait, texte.length, texte.slice(fait).replace(/\s/g, BLANC));
    return e;
  };
  // Rang du curseur quand on touche une formule en cours de frappe : le signe le plus proche, sur les deux axes.
  MEP.rangFormule = function (noeud, x, y) {
    let rang = 0, moins = Infinity;
    [].forEach.call(noeud.querySelectorAll('.jeton'), function (j, i) {
      const r = j.getBoundingClientRect();
      if (!r.width && i) return;
      const dx = Math.max(r.left - x, 0, x - r.right), dy = Math.max(r.top - y, 0, y - r.bottom), d = dx * dx + dy * dy;
      if (d < moins) { moins = d; rang = x > r.left + r.width / 2 ? i + 1 : i; }
    });
    return rang;
  };
  // Touche de pavé, à mettre dans « touches » : [jeton, libellé, nom lu].
  const TOUCHES = { '^(': ['xⁿ', 'exposant'], '√(': ['√(  )', 'racine carrée'], '√': ['√', 'racine carrée'], '/': ['a/b', 'barre de fraction'], '²': ['x²', 'au carré'], '³': ['x³', 'au cube'],
    '^(−': ['x⁻ⁿ', 'exposant négatif'], '×10^(': ['×10ⁿ', 'fois dix exposant'], 'vec(': ['vecteur', 'vecteur'], ')': [')', 'fermer la parenthèse, finir l’exposant'] };
  MEP.toucheFormule = function (jeton) { return TOUCHES[jeton] ? [jeton].concat(TOUCHES[jeton]) : jeton; };

  /* ---------- Morceaux tout prêts : textes ou nœuds ---------- */

  // Texte : une formule. Nœud : un champ ou une formule déjà faite.
  const morceau = function (m) {
    if (typeof m !== 'object') return analyser(String(m));
    const classe = m.getAttribute('class') || '', saisie = /enveloppe|champ/.test(classe) || m.getAttribute('role') === 'group';
    const n = { t: 'noeud', n: m, saisie: saisie, dit: m.getAttribute('aria-label') || m.textContent };
    if (m.mesures) { n.haut = m.mesures[0]; n.bas = m.mesures[1]; }
    return ligne([n]);
  };
  const composer = function (n) { const l = ligne([n]); mesurer(l, 0, 0); return afficher(l); };
  MEP.puissance = function (base, exposant) { return composer({ t: 'puissance', base: morceau(base), a: -1, c: { n: morceau(exposant), o: -1, f: -1 } }); };
  MEP.racine = function (contenu) { return composer({ t: 'racine', a: -1, c: { n: morceau(contenu), o: -1, f: -1 } }); };
  MEP.vecteur = function (nom) {
    if (typeof nom !== 'object') return MEP.formule('vec(' + nom + ')');
    return MEP.formule('vec({v})', function () { return nom; });
  };

  /* ---------- Lignes alignées, systèmes ---------- */

  const cellule = function (classe, noeuds, c) {
    const td = h('td', { 'class': classe });
    if (Array.isArray(noeuds)) { const s = h('span', { 'class': 'terme' }); noeuds.forEach(function (n) { rendre(n, s, c); }); td.append(s); } else if (noeuds) td.append(noeuds);
    return td;
  };
  // Une ligne se coupe à son premier signe = (ou <, ≈…) : [avant, signe, après].
  const couper = function (l) {
    let i = 0;
    while (i < l.length && !(l[i].t === 'feuille' && l[i].genre === 'rel' && l[i].v !== ';')) i++;
    return i < l.length ? [l.slice(0, i), [l[i]], l.slice(i + 1)] : null;
  };
  const table = function (lignes) { const t = h('table', { role: 'presentation' }, h('tbody', {}, lignes)); return t; };

  MEP.systeme = function (lignes, champ) {
    const arbres = lignes.map(analyser), saisie = arbres.some(aChamp), c = contexte('', champ || inconnu, saisie);
    const e = h('span', { 'class': 'formule systeme' });
    dessin(e, etire('accolade', '0 0 12 100', 'M11 1C6 1 6 5 6 14V36C6 46 5 50 1 50C5 50 6 54 6 64V86C6 95 6 99 11 99'));
    e.append(table(arbres.map(function (a) {
      const p = couper(a.l);
      if (p) return h('tr', {}, [cellule('gauche', p[0], c), cellule('milieu', p[1], c), cellule('droite', p[2], c)]);
      const td = cellule('droite', a.l, c);
      td.setAttribute('colspan', '3');
      return h('tr', {}, td);
    })));
    return envelopper(e, 'système : ' + arbres.map(dire).join(' ; et : '), saisie);
  };

  // [[nom, expression, indication], …] ; nom '' : même nom qu'au-dessus ; nom finissant par un signe (« A ≈ ») : ce signe ; nom null : ligne sans signe.
  MEP.lignesFormules = function (lignes, champ) {
    const lus = lignes.map(function (l) {
      const nom = l[0] === null ? null : analyser(l[0]), signe = nom && nom.l.length && nom.l[nom.l.length - 1];
      return { nom: nom, signe: signe && signe.genre === 'rel' ? nom.l.pop() : null, n: typeof l[1] === 'object' ? morceau(l[1]) : analyser(l[1]), note: l[2] };
    });
    // Aucun nom nulle part : une suite d'équations, chacune avec son propre signe, aligné sur les autres.
    if (lus.every(function (l) { return !l.nom || !l.nom.l.length && !l.signe; })) lus.forEach(function (l) { if (l.nom) l.parts = couper(l.n.l); });
    const saisie = lus.some(function (l) { return aChamp(l.n) || l.nom && aChamp(l.nom); }), c = contexte('', champ || inconnu, saisie);
    const egal = { t: 'feuille', genre: 'rel', v: '=', a: 0, z: 1 }, notes = lus.some(function (l) { return l.note; });
    const e = h('span', { 'class': 'formule lignes' }, table(lus.map(function (l) {
      const p = l.parts || [l.nom ? l.nom.l : null, l.nom ? [l.signe || egal] : null, l.n.l];
      return h('tr', {}, [cellule('gauche', p[0], c), cellule('milieu', p[1], c), cellule('droite', p[2], c)].concat(notes ? cellule('note', l.note, c) : []));
    })));
    return envelopper(e, lus.map(function (l) { return (l.nom && !l.parts ? (l.nom.l.length ? dire(l.nom) + ' ' : '') + dire(l.signe || egal) + ' ' : '') + dire(l.n); }).join(' ; '), saisie || notes);
  };

  /* ---------- Dans une figure ---------- */

  // y : ligne d'écriture. Rien n'est mesuré à l'écran : chaque texte est étiré à la largeur prévue (textLength), quelle que soit la police.
  function dessiner(n, x, y, t, d) {
    const texte = function (v, x0, taille, penche) {
      if (!v) return;
      const l = largeur(v) * taille * d.gras;
      const e = MEP.svg('text', { x: (x0 + l / 2).toFixed(2), y: y.toFixed(2), 'font-size': taille.toFixed(2), textLength: l.toFixed(2), lengthAdjust: 'spacingAndGlyphs' }, d.g, v);
      if (penche) e.setAttribute('font-style', 'italic');
    };
    const trait = function (chemin) { MEP.svg('path', { 'class': 'trait-formule', d: chemin.map(function (v) { return typeof v === 'number' ? v.toFixed(2) : v; }).join(' ') }, d.g); };
    const g = d.gras;
    if (n.t === 'ligne') n.l.reduce(function (p, e) { dessiner(e, p, y, t, d); return p + e.l_ * t * g; }, x);
    else if (n.t === 'feuille') texte(n.v, x + marges(n) * t * g, t, n.genre === 'lettre' && estPenchee(n.v));
    else if (n.t === 'indice') {
      dessiner(n.base, x, y, t, d);
      const i = n.i, x0 = x + (n.base.l_ + 0.02) * t * g, y0 = y;
      y = y0 + 0.22 * t;
      texte(i.v, x0, INDICE * t, i.genre === 'lettre' && estPenchee(i.v));
      y = y0;
    } else if (n.t === 'champ') { d.champs[n.v] = [x + n.l_ * t * g / 2, y - AXE * t]; }
    else if (n.t === 'nom') {
      const haut = y - (n.h - 0.12) * t, l = n.l_ * t * g;
      if (n.champ) {
        n.parts.reduce(function (p, v, i) {
          const w = (i % 2 ? 3 : largeur(v)) * t * g;
          if (i % 2) d.champs[v] = [p + w / 2, y - AXE * t]; else texte(v, p, t, estPenchee(v));
          return p + w;
        }, x + 0.03 * t * g);
      }
      else texte(n.v, x + (l - largeur(n.v) * t * g) / 2, t, estPenchee(n.v));
      if (n.genre === 'vec') trait(['M', x, haut, 'H', x + l, 'M', x + l - 0.24 * t, haut - 0.12 * t, 'L', x + l, haut, 'L', x + l - 0.24 * t, haut + 0.12 * t]);
      else trait(['M', x, haut + 0.1 * t, 'L', x + l / 2, haut - 0.1 * t, 'L', x + l, haut + 0.1 * t]);
    } else if (n.t === 'fraction') {
      const l = (n.l_ - 0.2) * t * g, x0 = x + 0.1 * t * g, u = n.num.n, b = n.den.n, e = n.e * t;
      trait(['M', x0, y - AXE * t, 'H', x0 + l]);
      dessiner(u, x0 + (l - u.l_ * e * g) / 2, y - (AXE + 0.12) * t - u.b * e, e, d);
      dessiner(b, x0 + (l - b.l_ * e * g) / 2, y - (AXE - 0.12) * t + b.h * e, e, d);
    } else if (n.t === 'puissance') {
      dessiner(n.base, x, y, t, d);
      dessiner(n.c.n, x + (n.base.l_ + 0.05) * t * g, y - n.monte * t, n.e * t, d);
    } else if (n.t === 'racine') {
      const haut = y - (n.h - 0.08) * t, bas = y + n.b * t, s = SIGNE * t * g, hauteur = bas - haut;
      const creux = Math.min(hauteur * 0.42, 0.42 * t);
      trait(['M', x + 0.02 * t, bas - creux + 0.06 * t, 'L', x + 0.18 * s, bas - creux, 'L', x + 0.46 * s, bas, 'L', x + 0.98 * s, haut, 'H', x + (n.l_ - 0.06) * t * g]);
      dessiner(n.c.n, x + s + 0.07 * t * g, y, t, d);
    } else if (n.t === 'groupe') {
      const l = n.l_ * t * g, c = n.cote * t * g, haut = y - n.h * t, bas = y + n.b * t, m = (haut + bas) / 2;
      const bord = function (signe, x0, sens) { // x0 : côté du contenu
        const creux = x0 - sens * 0.24 * t;
        trait(/[()]/.test(signe) ? ['M', x0, haut, 'Q', creux, haut + (m - haut) / 2, creux, m, 'Q', creux, bas - (bas - m) / 2, x0, bas] : ['M', x0, haut, 'H', creux, 'V', bas, 'H', x0]);
      };
      if (n.grand) { bord(n.c, x + c - 0.05 * t, 1); if (n.f >= 0) bord(n.cf, x + l - c + 0.05 * t, -1); }
      else { texte(n.c, x, t); if (n.f >= 0) texte(n.cf, x + l - c, t); }
      dessiner(n.n, x + c, y, t, d);
    } else if (n.t === 'fonction') {
      texte(n.v, x, t);
      if (n.n) dessiner(n.n, x + (largeur(n.v) + 0.04) * t * g, y, t, d);
    }
  }
  MEP.formuleSvg = function (texte, options) {
    const o = options || {}, arbre = analyser(texte), t = o.taille || 22, gras = o.gras ? 1.06 : 1, g = MEP.svg('g', { 'class': 'formule-svg', role: 'img', 'aria-label': MEP.direFormule(texte) });
    const l = arbre.l_ * t * gras, x = (o.x || 0) - (o.ancre === 'milieu' ? l / 2 : o.ancre === 'fin' ? l : 0), y = o.y || 0;
    if (o.gras) g.setAttribute('font-weight', 'bold');
    if (o.couleur) g.setAttribute('style', '--encre: ' + o.couleur);
    if (o.fond) MEP.svg('rect', { 'class': 'fond', x: x - 3, y: y - arbre.h * t - 3, width: l + 6, height: (arbre.h + arbre.b) * t + 6 }, g);
    const d = { g: g, gras: gras, champs: {} };
    dessiner(arbre, x, y, t, d);
    g.largeur = l;
    g.haut = arbre.h * t;
    g.bas = arbre.b * t;
    g.hauteur = g.haut + g.bas;
    g.champs = d.champs; // { nom: [x, y] } : centre de chaque champ, pour MEP.surFigure
    return g;
  };

  // Vecteur dessiné de a vers b, avec son nom. options : nom ('u', 'AB'), cote (1 ou -1), taille, couleur, classe.
  MEP.flecheVecteur = function (svg, a, b, options) {
    const o = options || {}, dx = b[0] - a[0], dy = b[1] - a[1], long = Math.hypot(dx, dy), g = MEP.svg('g', { 'class': 'vecteur-svg ' + (o.classe || '') }, svg);
    if (o.couleur) g.setAttribute('style', '--encre: ' + o.couleur);
    if (long) {
      const ux = dx / long, uy = dy / long, p = Math.min(14, long / 2), q = p * 0.42, n = function (v) { return v.toFixed(2); };
      const bout = function (s) { return n(b[0] - p * ux - s * q * uy) + ' ' + n(b[1] - p * uy + s * q * ux); };
      MEP.svg('path', { 'class': 'trait-formule', d: 'M' + n(a[0]) + ' ' + n(a[1]) + 'L' + n(b[0] - p * ux / 2) + ' ' + n(b[1] - p * uy / 2) }, g);
      MEP.svg('path', { 'class': 'pointe-formule', d: 'M' + n(b[0]) + ' ' + n(b[1]) + 'L' + bout(1) + 'L' + bout(-1) + 'Z' }, g);
      if (o.nom) {
        // Du côté choisi (par défaut au-dessus) : assez loin pour que la boîte du nom ne touche pas le trait.
        let nx = uy, ny = -ux;
        if (ny > 0 || !ny && nx < 0) { nx = -nx; ny = -ny; }
        if (o.cote === -1) { nx = -nx; ny = -ny; }
        const f = MEP.formuleSvg('vec(' + o.nom + ')', { taille: o.taille || 22, ancre: 'milieu', couleur: o.couleur }), loin = Math.abs(nx) * f.largeur / 2 + Math.abs(ny) * f.hauteur / 2 + 6;
        const x = (a[0] + b[0]) / 2 + nx * loin, y = (a[1] + b[1]) / 2 + ny * loin + (f.haut - f.bas) / 2;
        f.setAttribute('transform', 'translate(' + n(x) + ' ' + n(y) + ')');
        g.append(f);
      }
    }
    return g;
  };

  // Pour les essais (tests/paquets/formules.js).
  MEP.arbreFormule = analyser;

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
