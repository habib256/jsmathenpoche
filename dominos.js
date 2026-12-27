/*
 * dominos.js — dominos et triominos à placer
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Dans tirer(), hors affichage :
//   const besoin = MEP.compterFaces('domino', 8);                 { contacts: 7, seules: 2 }
//   q.jeu = MEP.jeuDominos(alea, { forme: 'domino', nombre: 8, debut: 0, contacts: [{ cle: '12', a: '3 × 4', b: '12' }, …], seules: ['7', '9'] });
//     contacts : une valeur par côté commun, écrite de deux façons (a, b) ; clés toutes différentes. seules : faces du bord.
//     Un contenu est un texte, une fraction ['3', '4'], ou toute donnée que options.dessiner(groupe, contenu) sait dessiner autour de (0, 0).
//     debut : place de départ sur le chemin des 20 dominos. Triominos : deux rangées de 7 au plus.
// saisie : q => ({ type: 'dominos', jeu: q.jeu }) ; solution : q => q.jeu.solution ; figure : (q, zone, champ) => { zone.append(champ('plateau')); }
// Réponse { place1: 'p3:0', … } (pièce et orientation) ; la première pièce est posée, elle ne bouge pas.
// MEP.fautesDominos(jeu, reponse) -> places à revoir ; [] si tous les côtés communs vont ensemble.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.saisies = MEP.saisies || {};
  const PAGE = { domino: 12, triomino: 5 }; // pièces montrées à la fois dans la réserve
  const U = 52, S = 150, HS = S * Math.sqrt(3) / 2;

  /* ---------- Plateau et règles (sans affichage) ---------- */

  // Chemin des dominos : [x, y du centre en demi-dominos, sens de marche en degrés] ; la face 0 est à l'entrée.
  const CHEMIN = [];
  [1, 3, 5, 7, 9, 11].forEach(function (x) { CHEMIN.push([x, .5, 0]); });
  CHEMIN.push([12.5, 1, 90], [12.5, 3, 90]);
  [11, 9, 7, 5, 3, 1].forEach(function (x) { CHEMIN.push([x, 3.5, 180]); });
  CHEMIN.push([-.5, 4, 90], [-.5, 6, 90]);
  [1, 3, 5, 7].forEach(function (x) { CHEMIN.push([x, 6.5, 0]); });

  // Une place : centre, faces (centres) et contour. Triomino : côtés 0 gauche, 1 droite, 2 bas ; tourné d'un demi-tour une fois sur deux.
  const placeDomino = function (x, y, angle) {
    const v = angle === 90 ? [0, 1] : [angle ? -1 : 1, 0], a = angle === 90 ? [U / 2, U] : [U, U / 2];
    return { x: x, y: y, angle: angle, faces: [[-v[0] * U / 2, -v[1] * U / 2], [v[0] * U / 2, v[1] * U / 2]],
      contour: 'M' + -a[0] + ' ' + -a[1] + 'H' + a[0] + 'V' + a[1] + 'H' + -a[0] + 'Z', milieu: 'M' + -v[1] * U / 2 + ' ' + -v[0] * U / 2 + 'L' + v[1] * U / 2 + ' ' + v[0] * U / 2, demi: a };
  };
  const placeTriomino = function (x, y, retourne) {
    const k = retourne ? -1 : 1, f = function (p) { return [p[0] * k, p[1] * k]; }; // (0, 0) : centre du triangle
    const s = [[0, -2 * HS / 3], [S / 2, HS / 3], [-S / 2, HS / 3]].map(f);
    return { x: x, y: y, angle: retourne ? 180 : 0, faces: [[-S * .162, HS * .02], [S * .162, HS * .02], [0, HS * .2]].map(f),
      textes: [[-S * .185, HS * .1], [S * .185, HS * .1], [0, HS * .245]].map(f), // écritures en ligne : plus écartées
      contour: 'M' + s.map(function (p) { return p.join(' '); }).join('L') + 'Z', milieu: '', demi: [S / 2, retourne ? HS / 3 : 2 * HS / 3, retourne ? 2 * HS / 3 : HS / 3] };
  };
  const places = function (forme, nombre, debut) {
    const l = [];
    for (let i = 0; i < nombre; i++) {
      if (forme === 'domino') { const c = CHEMIN[i + debut]; l.push(placeDomino(c[0] * U, c[1] * U, c[2])); continue; }
      const r = Math.floor(i / 7), c = i % 7, retourne = (r + c) % 2 === 1;
      l.push(placeTriomino((c + 1) * S / 2, r * HS + (retourne ? HS / 3 : 2 * HS / 3), retourne));
    }
    return l;
  };
  const contacts = function (forme, nombre) { // [place, face, place, face]
    const l = [];
    for (let i = 0; i < nombre; i++) {
      if (forme === 'domino') { if (i + 1 < nombre) l.push([i, 1, i + 1, 0]); continue; }
      const haut = (Math.floor(i / 7) + i % 7) % 2 === 0;
      if (i % 7 < 6 && i + 1 < nombre) l.push(haut ? [i, 1, i + 1, 1] : [i, 0, i + 1, 0]);
      if (haut && i + 7 < nombre) l.push([i, 2, i + 7, 2]);
    }
    return l;
  };
  const faces = function (forme) { return forme === 'domino' ? 2 : 3; };
  const MAXIMUM = { domino: 20, triomino: 14 };
  MEP.compterFaces = function (forme, nombre) { const c = contacts(forme, nombre).length; return { contacts: c, seules: nombre * faces(forme) - 2 * c }; };

  MEP.jeuDominos = function (alea, o) {
    const n = faces(o.forme), debut = o.debut || 0, besoin = MEP.compterFaces(o.forme, o.nombre), contenus = [], cles = o.contacts.map(function (c) { return c.cle; });
    if (!MAXIMUM[o.forme] || o.nombre + debut > MAXIMUM[o.forme]) throw new Error('Trop de pièces pour le plateau : ' + o.nombre);
    if (o.contacts.length !== besoin.contacts || o.seules.length !== besoin.seules) throw new Error('Il faut ' + besoin.contacts + ' contacts et ' + besoin.seules + ' faces seules');
    if (cles.some(function (c, i) { return c === undefined || cles.indexOf(c) !== i; })) throw new Error('Deux contacts ont la même clé');
    for (let i = 0; i < o.nombre; i++) contenus.push([]);
    contacts(o.forme, o.nombre).forEach(function (c, j) {
      const v = o.contacts[j];
      contenus[c[0]][c[1]] = { cle: v.cle, contenu: v.a };
      contenus[c[2]][c[3]] = { cle: v.cle, contenu: v.b };
    });
    let seule = 0;
    contenus.forEach(function (f) { for (let k = 0; k < n; k++) if (!f[k]) f[k] = { cle: null, contenu: o.seules[seule++] }; });
    const rangs = alea.melange(contenus.map(function (f, i) { return i; }).slice(1)), pieces = [{ id: 'p0', faces: contenus[0] }], solution = {};
    rangs.forEach(function (rang, i) { // l'ordre et l'orientation de la réserve ne donnent aucun indice
      const tour = alea.entier(0, n - 1), id = 'p' + (i + 1);
      pieces.push({ id: id, faces: contenus[rang].map(function (f, t) { return contenus[rang][(t + tour) % n]; }) });
      solution['place' + rang] = id + ':' + tour;
    });
    const ordre = {};
    for (let i = 1; i < o.nombre; i++) ordre['place' + i] = solution['place' + i];
    return { forme: o.forme, nombre: o.nombre, debut: debut, pieces: pieces, solution: ordre };
  };
  const visible = function (jeu, valeur, face) { // face montrée sur un côté de la place
    const v = valeur.split(':'), p = jeu.pieces.filter(function (x) { return x.id === v[0]; })[0], n = p.faces.length;
    return p.faces[(face - Number(v[1]) + n) % n];
  };
  MEP.fautesDominos = function (jeu, reponse) {
    const lu = function (i) { return i ? reponse['place' + i] : 'p0:0'; };
    const bon = contacts(jeu.forme, jeu.nombre).every(function (c) {
      if (!lu(c[0]) || !lu(c[2])) return false;
      const a = visible(jeu, lu(c[0]), c[1]).cle, b = visible(jeu, lu(c[2]), c[3]).cle;
      return a !== null && a === b;
    });
    return bon ? [] : Object.keys(jeu.solution).filter(function (p) { return reponse[p] !== jeu.solution[p]; });
  };

  /* ---------- À l'écran ---------- */

  MEP.saisies.dominos = function (options, question, changer) {
    const h = MEP.html, jeu = typeof options.jeu === 'function' ? options.jeu(question) : options.jeu, domino = jeu.forme === 'domino', n = faces(jeu.forme);
    const lieux = places(jeu.forme, jeu.nombre, jeu.debut), mot = domino ? 'domino' : 'triomino', bords = lieux.map(function (p) { return [p.x - p.demi[0], p.y - p.demi[1], p.x + p.demi[0], p.y + (p.demi[2] || p.demi[1])]; });
    const extreme = function (i, f) { return f.apply(null, bords.map(function (b) { return b[i]; })); };
    const x0 = extreme(0, Math.min) - 10, y0 = extreme(1, Math.min) - 10, large = Math.max(extreme(2, Math.max) + 10 - x0, domino ? 6 * U : 2 * S), haute = extreme(3, Math.max) + 10 - y0;
    const svg = MEP.svg('svg', { viewBox: [x0, y0, large, haute].join(' '), role: 'group', 'aria-label': 'Plateau' });
    const plateau = h('div', { 'class': 'surface', 'data-champ': 'plateau', 'data-manipuler': 'dominos' }, svg);
    const pose = {}, tours = {}, groupes = {}; // pose : place -> pièce ; tours : pièce -> orientation
    let choisie = null, bloque = false, page = 0;

    const dessinerPiece = function (parent, id, lieu) {
      const p = jeu.pieces.filter(function (x) { return x.id === id; })[0], g = MEP.svg('g', { 'class': 'piece', 'data-piece': id }, parent);
      MEP.svg('path', { 'class': 'contour-piece', d: lieu.contour }, g);
      if (lieu.milieu) MEP.svg('path', { 'class': 'trait', d: lieu.milieu }, g);
      lieu.faces.forEach(function (f, k) {
        const c = p.faces[(k - tours[id] + n) % n].contenu, enLigne = lieu.textes && !options.dessiner && !Array.isArray(c), place = MEP.svg('g', { transform: 'translate(' + (enLigne ? lieu.textes[k] : f).join(' ') + ')', 'class': 'face' }, g);
        if (options.dessiner && options.dessiner(place, c) !== false) return;
        const t = MEP.texteSvg(place, 0, 0, c, 'legende');
        if (!Array.isArray(c) && String(c).length > 4) t.setAttribute('class', 'legende petite' + (String(c).length > 6 && !domino ? ' mini' : ''));
        if (Array.isArray(c) && !domino) place.setAttribute('transform', place.getAttribute('transform') + ' scale(.78)');
      });
      return g;
    };
    const reserve = h('div', { 'class': 'reserve', role: 'group', 'aria-label': 'Pièces à placer' });
    const tournerPage = function (texte, nom, sens) { return h('button', { type: 'button', 'class': 'touche', 'aria-label': nom, clic: function () { page += sens; afficher(); } }, texte); };
    const numeroPage = h('span', { 'class': 'mode' }), feuilles = h('div', { 'class': 'commandes feuilles' }, [tournerPage('◄', 'Pièces précédentes', -1), numeroPage, tournerPage('►', 'Pièces suivantes', 1)]);
    const commandes = h('div', { 'class': 'commandes' });
    const bloc = h('div', {}, [h('p', { 'class': 'mode' }, 'Fais glisser un ' + mot + ', ou touche-le puis touche sa place. Pour le retourner : touche-le, puis touche « Tourner ».'), h('div', { 'class': 'rangee' }, [commandes, feuilles]), reserve]);
    plateau.append(bloc); // sous le plateau : tout reste visible sur une tablette couchée
    const ouEst = function (id) { return Object.keys(pose).filter(function (p) { return pose[p] === id; })[0] || null; };
    const modele = domino ? placeDomino(U, U / 2, 0) : placeTriomino(S / 2, 2 * HS / 3, false);
    const petit = function (id) { // la pièce seule, pour la réserve et pour le doigt
      const s = MEP.svg('svg', { viewBox: domino ? '-2 -2 ' + (2 * U + 4) + ' ' + (U + 4) : '-2 -2 ' + (S + 4) + ' ' + (HS + 4), 'class': 'petite-piece ' + mot, 'aria-hidden': 'true' });
      const g = MEP.svg('g', { transform: 'translate(' + modele.x + ' ' + modele.y + ')' }, s);
      dessinerPiece(g, id, modele);
      return s;
    };
    const afficher = function () {
      MEP.vider(reserve);
      const libres = jeu.pieces.slice(1).filter(function (p) { return !ouEst(p.id); }), pages = Math.max(1, Math.ceil(libres.length / PAGE[jeu.forme]));
      page = Math.max(0, Math.min(pages - 1, page));
      feuilles.hidden = pages < 2;
      numeroPage.textContent = 'Pièces : page ' + (page + 1) + ' sur ' + pages;
      libres.slice(page * PAGE[jeu.forme], (page + 1) * PAGE[jeu.forme]).forEach(function (p) {
        const b = h('button', { type: 'button', 'class': 'jeton-piece', 'data-piece': p.id, 'aria-pressed': String(choisie === p.id),
          'aria-label': mot + ' : ' + p.faces.map(function (f, k) { const c = p.faces[(k - tours[p.id] + n) % n].contenu; return typeof c === 'string' ? c : Array.isArray(c) ? c.join(' sur ') : 'figure'; }).join(', ') }, petit(p.id));
        saisir(b, p.id);
        reserve.append(b);
      });
      lieux.forEach(function (l, i) {
        const g = groupes[i], id = i ? pose['place' + i] : 'p0';
        MEP.vider(g);
        MEP.svg('path', { 'class': 'empreinte', d: l.contour }, g);
        if (id) { const p = dessinerPiece(g, id, l); if (i) { p.classList.toggle('choisi', choisie === id); saisir(p, id); } else p.classList.add('fixe'); }
        if (i) g.setAttribute('data-valeur', id ? id + ':' + tours[id] : '');
      });
      tourner.disabled = !choisie;
      retirer.disabled = !choisie || !ouEst(choisie);
    };
    const marque = function (place) { if (place) groupes[Number(place.slice(5))].classList.remove('faute'); };
    const poser = function (id, vers) { // vers : place, ou null pour la réserve. Deux pièces posées échangent leurs places.
      const de = ouEst(id), renverse = function (p) { return domino && p && lieux[Number(p.slice(5))].angle === 180; };
      if (vers === de) { afficher(); return; }
      const chassee = vers && pose[vers];
      const bouger = function (piece, a, b) { // la pièce garde le même aspect quand elle change de rangée
        if (renverse(a) !== renverse(b)) tours[piece] = (tours[piece] + 1) % 2;
        if (b) pose[b] = piece;
      };
      if (de) delete pose[de];
      if (vers) delete pose[vers];
      if (chassee) bouger(chassee, vers, de);
      bouger(id, de, vers);
      marque(vers); marque(de);
      choisie = vers ? id : null;
      afficher();
      changer();
    };
    const pointPlateau = function (x, y) { const p = svg.createSVGPoint(); p.x = x; p.y = y; const q = p.matrixTransform(svg.getScreenCTM().inverse()); return [q.x, q.y]; };
    const dessous = function (x, y) { // place libre ou occupée la plus proche
      const q = pointPlateau(x, y);
      let mieux = domino ? U * 1.05 : S * .42, trouve = null;
      lieux.forEach(function (l, i) { if (!i) return; const d = Math.hypot(q[0] - l.x, q[1] - l.y); if (d < mieux) { mieux = d; trouve = 'place' + i; } });
      return trouve;
    };
    const toucher = function (id) { choisie = choisie === id ? null : id; afficher(); };

    function saisir(element, id) {
      let depart = null, fantome = null;
      element.addEventListener('pointerdown', function (e) {
        if (bloque || depart || e.button) return;
        e.stopPropagation();
        depart = { x: e.clientX, y: e.clientY, doigt: e.pointerId };
        element.setPointerCapture(e.pointerId);
      });
      element.addEventListener('pointermove', function (e) {
        if (!depart || e.pointerId !== depart.doigt) return;
        if (!fantome && Math.hypot(e.clientX - depart.x, e.clientY - depart.y) > 8) {
          const k = svg.getScreenCTM().a;
          fantome = h('div', { 'class': 'fantome fantome-piece' }, petit(id));
          fantome.style.width = (domino ? 2 * U + 4 : S + 4) * k + 'px';
          document.body.append(fantome);
          const r = fantome.getBoundingClientRect();
          fantome.style.marginLeft = -r.width / 2 + 'px';
          fantome.style.marginTop = -r.height / 2 + 'px';
          element.classList.add('partie');
        }
        if (fantome) { fantome.style.left = e.clientX + 'px'; fantome.style.top = e.clientY + 'px'; }
      });
      const finir = function (annule) {
        return function (e) {
          if (!depart || e.pointerId !== depart.doigt) return;
          depart = null;
          if (!fantome) { if (!annule) toucher(id); return; }
          fantome.remove();
          fantome = null;
          element.classList.remove('partie');
          const vers = annule ? null : dessous(e.clientX, e.clientY), r = reserve.getBoundingClientRect();
          if (vers) poser(id, vers);
          else if (!annule && ouEst(id) && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) poser(id, null);
        };
      };
      element.addEventListener('pointerup', finir(false));
      element.addEventListener('pointercancel', finir(true));
      element.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && !bloque) { e.preventDefault(); e.stopPropagation(); toucher(id); } });
    }

    const commande = function (texte, clic) { const b = h('button', { type: 'button', 'class': 'touche', clic: clic }, texte); commandes.append(b); return b; };
    const tourner = commande('Tourner', function () {
      if (!choisie || bloque) return;
      tours[choisie] = (tours[choisie] + 1) % n;
      marque(ouEst(choisie));
      afficher();
      changer();
    });
    const retirer = commande('Retirer', function () { if (choisie && !bloque) poser(choisie, null); });

    jeu.pieces.forEach(function (p) { tours[p.id] = 0; });
    lieux.forEach(function (l, i) {
      const g = groupes[i] = MEP.svg('g', { 'class': 'place', transform: 'translate(' + l.x + ' ' + l.y + ')' }, svg);
      if (!i) return;
      g.setAttribute('data-champ', 'place' + i);
      g.setAttribute('tabindex', 0);
      g.setAttribute('role', 'button');
      g.setAttribute('aria-label', 'Place ' + (i + 1));
      g.addEventListener('keydown', function (e) { // Espace pose ou échange ; Entrée ne pose que sur une place libre, sinon elle valide (moteur.js)
        if (e.key !== ' ' && (e.key !== 'Enter' || pose['place' + i]) || !choisie || bloque) return;
        e.preventDefault();
        e.stopPropagation();
        poser(choisie, 'place' + i);
      });
    });
    svg.addEventListener('click', function (e) {
      if (bloque || !choisie || e.target.closest('.piece:not(.fixe)')) return; // une pièce touchée se choisit elle-même
      const vers = dessous(e.clientX, e.clientY);
      if (vers && !pose[vers]) poser(choisie, vers);
    });
    plateau.position = function (place) { const l = lieux[Number(place.slice(5))], m = svg.getScreenCTM(); return [m.a * l.x + m.e, m.d * l.y + m.f]; };
    afficher();
    const lire = function () { const r = {}; for (let i = 1; i < jeu.nombre; i++) { const id = pose['place' + i]; r['place' + i] = id ? id + ':' + tours[id] : ''; } return r; };
    return {
      elements: { plateau: plateau }, ou: 'consigne',
      lire: lire,
      clavier: function () { return false; },
      marquer: function (fautes) { fautes.forEach(function (p) { if (/^place\d+$/.test(p)) groupes[Number(p.slice(5))].classList.add('faute'); }); },
      corriger: function (bonnes) {
        const avant = lire();
        choisie = null;
        Object.keys(bonnes).forEach(function (p) { const v = bonnes[p].split(':'); pose[p] = v[0]; tours[v[0]] = Number(v[1]); });
        afficher();
        Object.keys(bonnes).forEach(function (p) {
          const g = groupes[Number(p.slice(5))];
          g.classList.remove('faute');
          g.classList.add(avant[p] === bonnes[p] ? 'bon' : 'corrige');
        });
      },
      bloquer: function () { bloque = true; choisie = null; afficher(); bloc.hidden = true; }
    };
  };
  MEP.saisies.dominos.manipulable = true;

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
