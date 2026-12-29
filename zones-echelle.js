/*
 * zones-echelle.js — échelle verticale : thermomètre, étages d’un immeuble, axe
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Chargé par zones.js. Documentation : guide-composants/zones.md.
//   { type: 'zones:echelle', min: -20, max: 21, pas: 1, habit: 'thermometre' | 'etages' | 'axe', ecrire, plus, unite, reperes }   -> { niveau: '-7' }
//   MEP.dessinerEchelle(svg, { min, max, pas, habit, niveau, reperes: [{ valeur, nom }], x })   dessin seul, à lire
//   MEP.echelle({ min, max, pas })   valeurs exactes : nombre, valeur(rang), rang(valeur)       MEP.ecrireNiveau('-2.5', plus)   '−2,5'
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.saisies = MEP.saisies || {};
  const HAUTEUR = 560, LARGEUR = 420;

  // Tout se compte en entiers : 0,5 devient 5 dixièmes. Aucun calcul sur des nombres à virgule.
  const entiers = function (v) { // '-2.5', '−2,5' ou -2.5 -> [chiffres, décimales]
    const m = /^([-−]?)(\d+)(?:[.,](\d+))?$/.exec(String(v));
    if (!m) return null;
    return [Number((m[1] ? '-' : '') + m[2] + (m[3] || '')), (m[3] || '').length];
  };
  const a = function (v, d) { // valeur exprimée avec d décimales, ou null si elle en demande plus
    const n = entiers(v);
    if (!n) return null;
    while (n[1] > d && n[0] % 10 === 0) { n[0] /= 10; n[1]--; }
    return n[1] > d ? null : n[0] * Math.pow(10, d - n[1]) + 0; // + 0 : pas de -0
  };
  const machine = function (n, d) {
    let t = String(Math.abs(n));
    while (t.length <= d) t = '0' + t;
    if (d) t = (t.slice(0, -d) + '.' + t.slice(-d)).replace(/\.?0+$/, '');
    return (n < 0 ? '-' : '') + t;
  };
  MEP.ecrireNiveau = function (v, plus) { const t = String(v).replace('-', '−').replace('.', ','); return plus && !/^[−0]$|^−/.test(t) ? '+' + t : t; };
  MEP.echelle = function (o) {
    const pas = o.pas === undefined ? 1 : o.pas, l = [o.min, o.max, pas].map(entiers);
    if (l.some(function (x) { return !x; })) throw new Error('Échelle : min, max ou pas mal écrit');
    const d = Math.max(l[0][1], l[1][1], l[2][1]), min = a(o.min, d), max = a(o.max, d), p = a(pas, d), n = Math.round((max - min) / p);
    if (min >= max) throw new Error('Échelle : max doit dépasser min');
    if (p <= 0 || min + n * p !== max) throw new Error('Échelle : ' + o.max + ' n’est pas sur une graduation');
    return {
      nombre: n + 1,
      valeur: function (rang) { return machine(min + rang * p, d); },
      rang: function (v) { const x = a(v, d); return x === null || x < min || x > max || (x - min) % p ? -1 : (x - min) / p; }, // -1 : pas sur l'échelle
      multiple: function (rang, de) { const m = a(de, d); return !!m && (min + rang * p) % m === 0; }
    };
  };

  // Place de chaque niveau. En étages, un niveau est une bande ; sinon une graduation.
  const placer = function (o) {
    const e = MEP.echelle(o), etages = o.habit === 'etages', haut = 26, bas = HAUTEUR - (o.habit === 'thermometre' || !o.habit ? 66 : 22), n = etages ? e.nombre : e.nombre - 1, h = (bas - haut) / n;
    e.haut = haut; e.bas = bas; e.pas = h;
    e.y = function (rang) { return bas - h * (rang + (etages ? .5 : 0)); };
    e.auDoigt = function (y) { return Math.max(0, Math.min(e.nombre - 1, etages ? Math.floor((bas - y) / h) : Math.round((bas - y) / h))); };
    return e;
  };
  const habitDe = function (o) { return o.habit || 'thermometre'; };
  const ecrits = function (o, e, rang) { // les nombres écrits à côté : liste, tous les …, ou le choix par défaut
    const v = e.valeur(rang);
    if (o.ecrire === false) return false;
    if (Array.isArray(o.ecrire)) return o.ecrire.some(function (w) { return e.rang(w) === rang; });
    if (o.ecrire !== undefined) return e.multiple(rang, o.ecrire);
    return habitDe(o) === 'etages' ? v === '0' : (rang - Math.max(0, e.rang(0))) % 10 === 0;
  };

  MEP.dessinerEchelle = function (svg, options) {
    const o = options, e = placer(o), habit = habitDe(o), x = o.x === undefined ? LARGEUR / 2 : o.x, plus = o.plus === undefined ? e.rang(0) > 0 : o.plus;
    const g = MEP.svg('g', { 'class': 'ech ech-' + habit }, svg), zero = e.rang(0), texte = function (tx, ty, t, classe) { MEP.svg('text', { 'class': 'ech-nombre ' + classe, x: tx, y: ty, dy: '.36em' }, g, t); };
    const niveau = o.niveau === undefined || o.niveau === '' ? -1 : e.rang(o.niveau);
    if (o.niveau !== undefined && o.niveau !== '' && niveau < 0) throw new Error('Échelle : niveau ' + o.niveau + ' hors des graduations');
    let bord = 40;
    if (habit === 'etages') {
      bord = 76;
      const sol = zero < 0 ? e.bas : e.bas - e.pas * zero;
      MEP.svg('rect', { 'class': 'ech-terre', x: x - 130, y: sol, width: 260, height: Math.max(0, HAUTEUR - 8 - sol) }, g);
      for (let i = 0; i < e.nombre; i++) {
        const y = e.y(i) - e.pas / 2, sous = zero >= 0 && i < zero;
        MEP.svg('rect', { 'class': 'ech-etage' + (sous ? ' sous-sol' : '') + (i === niveau ? ' colorie' : ''), x: x - 76, y: y, width: 152, height: e.pas }, g);
        if (i === niveau) for (let k = 0; k < 19; k++) MEP.svg('path', { 'class': 'ech-raie', d: 'M' + (x - 76 + 8 * k) + ' ' + (y + e.pas) + 'l8 ' + -e.pas }, g);
        else if (!sous) for (let k = -2; k < 3; k++) MEP.svg('rect', { 'class': 'ech-fenetre', x: x + 28 * k - 5, y: y + e.pas * .25, width: 10, height: e.pas * .5 }, g);
      }
      if (zero >= 0) {
        MEP.svg('path', { 'class': 'ech-sol', d: 'M' + (x - 130) + ' ' + sol + 'H' + (x - 76) + 'M' + (x + 76) + ' ' + sol + 'H' + (x + 130) }, g);
        if (o.rez !== false) texte(x + 84, e.y(zero), o.rez || 'Rez-de-chaussée', 'a-gauche ech-rez');
      }
    } else {
      if (habit === 'thermometre') {
        MEP.svg('path', { 'class': 'ech-verre', d: 'M' + (x - 13) + ' ' + (e.bas + 14) + 'V' + (e.haut - 8) + 'a13 13 0 0 1 26 0V' + (e.bas + 14) + 'a24 24 0 1 1 -26 0Z' }, g);
        MEP.svg('circle', { 'class': 'ech-liquide', cx: x, cy: e.bas + 34, r: 17 }, g);
        MEP.svg('path', { 'class': 'ech-liquide ech-colonne', d: colonne(e, x, niveau) }, g);
        bord = 13;
      } else { MEP.svg('path', { 'class': 'ech-axe', d: 'M' + x + ' ' + (e.bas + 8) + 'V' + (e.haut - 16) + 'm-6 10l6 -10l6 10' }, g); bord = 0; }
      for (let i = 0; i < e.nombre; i++) {
        const ecrit = ecrits(o, e, i), demi = !ecrit && Math.abs(i - Math.max(0, zero)) % 5 === 0, y = e.y(i).toFixed(1), l = ecrit ? 26 : demi ? 19 : 12;
        MEP.svg('path', { 'class': 'ech-trait' + (ecrit ? ' fort' : ''), d: 'M' + (x + bord - (bord ? 0 : 6)) + ' ' + y + 'h' + l }, g);
        if (ecrit) texte(x + bord + 32, e.y(i), MEP.ecrireNiveau(e.valeur(i), plus), 'a-gauche');
      }
      if (o.unite) texte(x + bord + 32, e.haut - 14, o.unite, 'a-gauche ech-unite');
    }
    if (o.titre) texte(x, HAUTEUR - 2, o.titre, '');
    (o.reperes || []).forEach(function (r) {
      const i = e.rang(r.valeur);
      if (i < 0) throw new Error('Échelle : repère ' + r.valeur + ' hors des graduations');
      const y = e.y(i), b = x - bord - 2;
      MEP.svg('path', { 'class': 'ech-fleche', d: 'M' + (b - 36) + ' ' + y + 'H' + b + 'm-10 -6l10 6l-10 6' }, g);
      texte(b - 42, y, r.nom, 'a-droite ech-nom');
    });
    g.echelle = e;
    g.bord = bord;
    return g;
  };
  function colonne(e, x, rang) { return 'M' + (x - 6) + ' ' + (e.bas + 26) + 'V' + (rang < 0 ? e.bas + 12 : e.y(rang)).toFixed(1) + 'h12V' + (e.bas + 26) + 'Z'; }

  MEP.saisies['zones:echelle'] = function (options, q, changer) {
    const o = Object.assign({}, options), nom = o.nom || 'niveau', habit = habitDe(o), x = LARGEUR / 2;
    ['min', 'max', 'pas', 'reperes', 'ecrire'].forEach(function (n) { if (typeof o[n] === 'function') o[n] = o[n](q); });
    const s = MEP.surface(nom, options.type, LARGEUR, HAUTEUR, o.etiquette || (habit === 'etages' ? 'Immeuble : touche un étage' : habit === 'thermometre' ? 'Thermomètre : touche une graduation' : 'Axe vertical : touche une graduation'));
    const g = MEP.dessinerEchelle(s.svg, Object.assign({}, o, { niveau: '' })), e = g.echelle, plus = o.plus === undefined ? e.rang(0) > 0 : o.plus;
    let rang = -1, corrige = false;
    s.noeud.classList.add('zones', 'zones-echelle');
    const marque = function (classe) {
      const m = MEP.svg('g', { 'class': 'ech-marque ' + classe, visibility: 'hidden' }, s.svg), l = g.bord;
      if (habit === 'etages') MEP.svg('rect', { 'class': 'ech-choix', x: x - 78, y: -e.pas / 2, width: 156, height: e.pas }, m);
      MEP.svg('path', { 'class': 'ech-pointe', d: 'M' + (x - l - 4) + ' 0l-18 -11v22Z' }, m);
      if (habit !== 'etages') MEP.svg('path', { 'class': 'ech-ligne', d: 'M' + (x - l - 4) + ' 0H' + (x + l + 26) }, m);
      MEP.svg('text', { 'class': 'ech-verdict', x: x - l - 36, y: 0, dy: '.36em' }, m, classe === 'refuse' ? '✗' : '');
      return m;
    };
    const eleve = marque('choix');
    eleve.setAttribute('tabindex', '0');
    eleve.setAttribute('role', 'slider');
    eleve.setAttribute('aria-orientation', 'vertical');
    eleve.setAttribute('aria-label', 'Niveau choisi');
    eleve.setAttribute('aria-valuemin', e.valeur(0));
    eleve.setAttribute('aria-valuemax', e.valeur(e.nombre - 1));
    const dit = MEP.html('span', { 'class': 'mode', role: 'status' });
    s.bas.append(dit);
    const mettre = function (m, r) { m.setAttribute('visibility', r < 0 ? 'hidden' : 'visible'); if (r >= 0) m.setAttribute('transform', 'translate(0 ' + e.y(r).toFixed(1) + ')'); };
    const valeur = function () { return rang < 0 ? '' : e.valeur(rang); };
    const montrer = function () {
      mettre(eleve, rang);
      const c = g.querySelector('.ech-colonne');
      if (c) c.setAttribute('d', colonne(e, x, rang));
      s.noeud.setAttribute('data-valeur', valeur());
      eleve.setAttribute('aria-valuenow', valeur() || '0');
      eleve.setAttribute('aria-valuetext', rang < 0 ? 'aucun niveau choisi' : MEP.ecrireNiveau(valeur(), plus));
      // Le nombre choisi n'est pas écrit : le lire sur l'échelle est l'exercice (afficher: true pour l'écrire).
      dit.textContent = corrige ? '' : rang < 0 ? (habit === 'etages' ? 'Touche un étage.' : 'Touche une graduation.') : o.afficher ? MEP.ecrireNiveau(valeur(), plus) + (o.unite ? ' ' + o.unite : '') : habit === 'etages' ? 'Étage marqué.' : 'Graduation marquée.';
    };
    const poser = function (r) { if (r === rang || s.bloquee) return; rang = r; eleve.classList.remove('faute'); montrer(); changer(); };
    const decaler = function (d) { poser(rang < 0 ? Math.max(0, e.rang(0)) : Math.max(0, Math.min(e.nombre - 1, rang + d))); };
    s.glisser(s.svg, function (p) { const suivre = function (q2) { poser(e.auDoigt(q2[1])); }; suivre(p); return suivre; });
    s.bouton('▲', 'Monter d’un niveau', function () { decaler(1); });
    s.bouton('▼', 'Descendre d’un niveau', function () { decaler(-1); });
    s.noeud.position = function (v) { return s.ecran(x, e.y(e.rang(v))); };
    montrer();
    const elements = {};
    elements[nom] = s.noeud;
    return {
      elements: elements, ou: 'consigne',
      lire: function () { const r = {}; r[nom] = valeur(); return r; },
      clavier: function (ev) {
        if (s.bloquee || !/^Arrow(Up|Down)$/.test(ev.key)) return false;
        const f = document.activeElement; // un champ actif, ou un autre composant qui a le focus, garde ses flèches
        if (!s.noeud.contains(f) && (document.querySelector('.champ.actif') || f && f.closest && f.closest('[data-champ]'))) return false;
        decaler(ev.key === 'ArrowUp' ? 1 : -1);
        return true;
      },
      marquer: function (fautes) { if (fautes.indexOf(nom) >= 0) eleve.classList.add('faute'); },
      remplir: function (v) { if (!(nom in v)) return; rang = v[nom] === '' ? -1 : e.rang(v[nom]); montrer(); },
      corriger: function (bonnes) {
        if (!(nom in bonnes)) return;
        const avant = rang, bon = e.rang(bonnes[nom]);
        corrige = true;
        eleve.classList.remove('faute');
        eleve.classList.add(avant === bon ? 'bon' : 'corrige');
        eleve.querySelector('.ech-verdict').textContent = '✓';
        if (avant >= 0 && avant !== bon) {
          const m = marque('refuse');
          mettre(m, avant);
          if (Math.abs(avant - bon) * e.pas < 24) m.querySelector('.ech-verdict').setAttribute('x', x - g.bord - 60); // les deux signes côte à côte
        }
        rang = bon;
        montrer();
        s.noeud.append(MEP.html('p', { 'class': 'zone-bilan' }, 'Bonne réponse : ' + MEP.ecrireNiveau(valeur(), plus) + (o.unite ? ' ' + o.unite : '') + '.' + (avant >= 0 && avant !== bon ? ' Tu avais marqué : ' + MEP.ecrireNiveau(e.valeur(avant), plus) + '.' : '')));
      },
      bloquer: function () { s.bloquer(); eleve.removeAttribute('tabindex'); }
    };
  };
  MEP.saisies['zones:echelle'].gestes = true;

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
