/*
 * solides-animations.js — animations à lancer : MEP.animer, dépliage d’un solide, remplissage de récipients
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Documentation et exemples : guide-composants/solides.md.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.declarer('solides-animations', { requiert: ['solides'], styles: ['solides'] });
  const solideDe = function (s) { return Array.isArray(s) ? MEP.solide(s[0], s[1]) : s; };

  // MEP.animer(zone, { duree: secondes, image: t => …, titre, etapes: [[0, 'texte'], [.5, 'texte']], fin: () => …, depart })
  // t va de 0 à 1. Mouvement réduit : rien ne bouge, l'état final s'affiche d'un coup et le curseur montre les étapes.
  MEP.animer = function (zone, options) {
    const o = options, h = MEP.html, reduit = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches), duree = 1000 * (o.duree || 4);
    let t = o.depart || 0, marche = false, dernier = null, vu = false;
    const curseur = h('input', { type: 'range', min: '0', max: '1000', step: '10', value: '0', 'class': 'anim-curseur', 'aria-label': (o.titre || 'Animation') + ' : avancement' });
    const bouton = h('button', { type: 'button', 'class': 'touche anim-bouton', clic: function () { if (marche) pause(); else lancer(); } }, 'Lancer');
    const texte = h('p', { 'class': 'anim-texte', role: 'status' });
    const noeud = h('div', { 'class': 'animation', role: 'group', 'aria-label': o.titre || 'Animation' }, [h('div', { 'class': 'commandes' }, [bouton, curseur])].concat(o.etapes ? [texte] : []));
    const montrer = function () {
      o.image(t);
      curseur.value = String(Math.round(t * 1000));
      bouton.textContent = marche ? 'Pause' : t >= 1 ? 'Revoir' : t > 0 ? 'Continuer' : 'Lancer';
      if (o.etapes) { const e = o.etapes.filter(function (x) { return x[0] <= t + 1e-9; }).pop(), s = MEP.typographie(e ? e[1] : ''); if (texte.textContent !== s) texte.textContent = s; }
      if (t >= 1 && !vu) { vu = true; if (o.fin) o.fin(); }
    };
    const pause = function () { marche = false; montrer(); };
    const avancer = function (maintenant) {
      if (!marche) return;
      if (!document.documentElement.contains(noeud)) { marche = false; return; } // question suivante
      if (dernier !== null) t = Math.min(1, t + Math.min(100, maintenant - dernier) / duree);
      dernier = maintenant;
      if (t >= 1) marche = false; else window.requestAnimationFrame(avancer);
      montrer();
    };
    const lancer = function () {
      if (t >= 1) t = 0;
      if (reduit) { t = 1; montrer(); return; }
      marche = true; dernier = null;
      montrer();
      window.requestAnimationFrame(avancer);
    };
    curseur.addEventListener('input', function () { marche = false; t = Number(curseur.value) / 1000; montrer(); });
    curseur.addEventListener('keydown', function (e) { if (/^(Arrow|Home|End|Page)/.test(e.key)) e.stopPropagation(); });
    zone.append(noeud);
    montrer();
    return { noeud: noeud, lancer: lancer, pause: pause, aller: function (x) { marche = false; t = x; montrer(); }, vu: function () { return vu; }, avancement: function () { return t; } };
  };

  /* ---------- Dépliage ---------- */

  // Un solide rond devient un solide à facettes fines ; reel : arêtes à tracer ('a-b' : rangs).
  const facettes = function (s) {
    const N = 48, c = s.corps[0], pointe = !c.r1, cercle = function (r, z) { const l = []; for (let i = 0; i < N; i++) { const a = Math.PI * 2 * (i - .5) / N - Math.PI / 2; l.push([r * Math.cos(a), r * Math.sin(a), z]); } return l; };
    const sommets = cercle(c.r0, 0).concat(pointe ? [[0, 0, c.h]] : cercle(c.r1, c.h)), faces = [], arbre = [], suite = function (i) { return (i + 1) % N; };
    for (let i = 0; i < N; i++) { faces.push(pointe ? [i, suite(i), N] : [i, suite(i), N + suite(i), N + i]); arbre.push(i === 0 ? null : i <= N / 2 ? i - 1 : i === N - 1 ? 0 : i + 1); }
    const rangs = faces.slice(0, N).map(function (f, i) { return i; });
    faces.push(rangs); arbre.push(0);
    if (!pointe) { faces.push(rangs.map(function (i) { return N + i; })); arbre.push(0); }
    const traits = faces.map(function (f, i) {
      if (i >= N) return f.map(function () { return true; });
      const bordDroit = i === N / 2, bordGauche = i === N / 2 + 1;
      return pointe ? [true, bordDroit, bordGauche] : [true, bordDroit, true, bordGauche];
    });
    return { sommets: sommets, faces: faces, nomsFaces: faces.map(String), arbre: arbre, traits: traits, lisse: N };
  };
  const adoucir = function (t) { return t * t * (3 - 2 * t); };
  // MEP.depliage(zone, solide, { duree, largeur, hauteur, vue, arbre, racine, etapes, fin }) ; solide : un solide ou ['cone', { rayon: 2, hauteur: 5 }].
  MEP.depliage = function (zone, solide, options) {
    const o = options || {}, s = solideDe(solide), V = MEP.vecteurs3, U = MEP.outilsSolides, rond = !s.faces.length;
    if (rond && (!s.corps[0].w || s.corps.length > 1)) throw new Error('Ce solide n’a pas de patron : ' + s.genre);
    const c = rond ? facettes(s) : s, arbre = rond ? c.arbre : MEP.arbrePatron(s, o), ouvrir = MEP.ouvertureSolide(c, arbre), n = ouvrir.normale, dessous = n[2] < -.99;
    const W = o.largeur || 640, H = o.hauteur || 380, svg = MEP.svg('svg', { 'class': 'anim-dessin', viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'Un solide s’ouvre jusqu’à son patron.' }), dessin = MEP.svg('g', {}, svg);
    zone.append(svg);
    // Le regard finit en face de la face qui ne bouge pas (de l'intérieur si c'est la base du dessous).
    const v0 = o.vue || [25, 20], but = Math.abs(n[2]) > .99 ? [0, 90] : [Math.atan2(n[0], -n[1]) * 180 / Math.PI, Math.asin(n[2]) * 180 / Math.PI];
    const image = function (t) {
      const k = adoucir(t), R = MEP.regardSolide([v0[0] + (but[0] - v0[0]) * k, v0[1] + (but[1] - v0[1]) * k]), f = ouvrir(k).map(function (l) { return l.map(function (p) { return [V.scalaire(R.X, p), -V.scalaire(R.Y, p), V.scalaire(R.oeil, p)]; }); });
      const b = [Infinity, Infinity, -Infinity, -Infinity];
      f.forEach(function (l) { l.forEach(function (p) { b[0] = Math.min(b[0], p[0]); b[1] = Math.min(b[1], p[1]); b[2] = Math.max(b[2], p[0]); b[3] = Math.max(b[3], p[1]); }); });
      return { faces: f, bornes: b };
    };
    let e = Infinity;
    for (let i = 0; i <= 10; i++) { const b = image(i / 10).bornes; e = Math.min(e, (W - 24) / (b[2] - b[0]), (H - 24) / (b[3] - b[1])); }
    const montrer = function (t) {
      MEP.vider(dessin);
      const im = image(t), b = im.bornes, x0 = W / 2 - e * (b[0] + b[2]) / 2, y0 = H / 2 - e * (b[1] + b[3]) / 2;
      im.faces.map(function (l, i) { return { i: i, l: l.map(function (p) { return [x0 + e * p[0], y0 + e * p[1]]; }), z: l.reduce(function (z, p) { return z + p[2]; }, 0) / l.length }; }).sort(function (a, c2) { return a.z - c2.z; }).forEach(function (f) {
        const lisse = rond && f.i < c.lisse;
        MEP.svg('path', { 'class': lisse ? 'anim-lisse' : 'anim-face' + (f.i === arbre.indexOf(null) ? ' anim-racine' : ''), d: U.chemin(f.l, true) }, dessin);
        if (lisse) f.l.forEach(function (p, k) { if (c.traits[f.i][k]) MEP.svg('path', { 'class': 'anim-trait', d: U.chemin([p, f.l[(k + 1) % f.l.length]]) }, dessin); });
      });
    };
    const a = MEP.animer(zone, { duree: o.duree || 5, titre: o.titre || 'Le solide se déplie', image: montrer, etapes: o.etapes, fin: o.fin, depart: o.depart });
    a.svg = svg;
    a.dessous = dessous;
    return a;
  };

  /* ---------- Remplissage ---------- */

  // Hauteur du liquide quand la fraction f (0 à 1) du volume est versée ; valeur pour le dessin.
  const tableDe = function (s) {
    if (s.table) return s.table;
    const N = 240, h = s.bornes[2][1] - s.bornes[2][0], aire = function (z) {
      return MEP.sectionSolide(s, { hauteur: z }).reduce(function (a, x) {
        const s2 = x.creux ? -1 : 1; // un trou se retire
        if (x.nature === 'cercle') return a + s2 * Math.PI * x.rayon * x.rayon;
        return a + s2 * MEP.vecteurs3.norme(MEP.vecteurs3.normale(x.sommets || x.points)) / 2;
      }, 0);
    };
    const l = [0];
    for (let i = 0; i < N; i++) l.push(l[i] + aire(h * (i + .5) / N));
    return (s.table = { l: l, h: h, n: N });
  };
  MEP.niveauLiquide = function (solide, f) {
    const s = solideDe(solide), t = tableDe(s), v = Math.max(0, Math.min(1, f)) * t.l[t.n];
    let i = 0;
    while (i < t.n - 1 && t.l[i + 1] < v) i++;
    return t.h * Math.min(1, (i + (v - t.l[i]) / (t.l[i + 1] - t.l[i] || 1)) / t.n);
  };
  // MEP.remplissage(zone, { recipients: [{ solide, nom, duree: 30 }, …], unite: 's', duree: secondes d'animation }) : débit constant, durées affichées.
  MEP.remplissage = function (zone, options) {
    const o = options, l = o.recipients.map(function (r) { return Object.assign({}, r, { solide: solideDe(r.solide) }); }), W = o.largeur || 640, H = o.hauteur || 340, n = l.length, max = Math.max.apply(null, l.map(function (r) { return r.duree; }));
    const svg = MEP.svg('svg', { 'class': 'anim-dessin', viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'Remplissage : ' + l.map(function (r) { return r.nom + ', ' + r.duree + ' ' + (o.unite || 's'); }).join(' ; ') });
    zone.append(svg);
    const dessin = MEP.svg('g', {}, svg), place = W / n, vue = o.vue || [0, 18];
    const e = Math.min.apply(null, l.map(function (r) { return Math.min((place - 60) / (2 * r.solide.taille), (H - 100) / (2 * r.solide.taille)) * (r.solide.corps[0].demis ? 1 : 1.15); }));
    const montrer = function (t) {
      MEP.vider(dessin);
      l.forEach(function (r, i) {
        const s = Math.min(r.duree, t * max), x = place * (i + .5);
        MEP.dessinerSolide(dessin, r.solide, Object.assign({ vue: vue, liquide: MEP.niveauLiquide(r.solide, s / r.duree), cadre: [place * i + 20, 12, place - 40, H - 78], echelle: e, pose: 'bas', transparent: true }, r.dessin || {}));
        MEP.svg('text', { 'class': 'legende', x: x, y: H - 40, dy: '.35em' }, dessin, r.nom || '');
        MEP.svg('text', { 'class': 'lettre', x: x, y: H - 14, dy: '.35em' }, dessin, String(Math.floor(s + 1e-9)) + ' ' + (o.unite || 's') + (s >= r.duree - 1e-9 ? ' : plein' : ''));
      });
    };
    const a = MEP.animer(zone, { duree: o.duree || 6, titre: o.titre || 'Remplissage', image: montrer, etapes: o.etapes, fin: o.fin, depart: o.depart });
    a.svg = svg;
    return a;
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
