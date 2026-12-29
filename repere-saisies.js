/*
 * repere-saisies.js — réponses au doigt dans un repère : points, droite, lecture, courbe, régions, vecteur
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Chargé par repere.js. Options et exemples : guide-composants/repere.md.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.saisies = MEP.saisies || {};
  let I = null; // outils de repere.js, chargé avant ce fichier mais lu à l'usage
  const PRISE = 30; // distance, en unités du dessin, à laquelle on attrape un point

  /* ---------- Ce que tous les types partagent ---------- */

  const preparer = function (options, question, type, etiquette) {
    I = MEP.repereInterne;
    const val = function (n, defaut) { const v = options[n]; return v === undefined ? defaut : typeof v === 'function' ? v(question) : v; };
    const c = MEP.cadreRepere(val('repere', {})), s = MEP.surface(options.nom || 'repere', type, c.large, c.haute, (c.description.titre || 'Repère du plan') + '. ' + etiquette);
    const P = { val: val, c: c, s: s, passe: [] };
    s.noeud.classList.add('repere');
    s.svg.classList.add('rep-svg');
    P.scene = MEP.svg('g', { id: c.id + '-scene' }, s.svg);
    MEP.fondRepere(P.scene, c);
    P.corrige = MEP.svg('g', {}, P.scene);
    P.groupe = function (champ) { return MEP.svg('g', champ ? { 'class': 'reponse-svg', 'data-champ': champ, 'data-valeur': '' } : {}, P.scene); };
    P.aide = MEP.html('p', { 'class': 'mode' });
    s.noeud.insertBefore(P.aide, s.bas);
    P.dire = function (t) { t = MEP.typographie(t); if (P.aide.textContent !== t) P.aide.textContent = t; };
    P.finir = function () { // à appeler quand tous les groupes sont créés
      P.guides = MEP.svg('g', { 'class': 'apercu' }, s.svg);
      P.toucher = MEP.svg('rect', { 'class': 'toucher', width: c.large, height: c.haute }, s.svg);
      P.loupe = loupe(P);
      setTimeout(function () { MEP.ecarterNoms(s.svg); }, 0);
    };
    // Pas de déplacement de chaque axe, en nombres exacts.
    const f = val('finesse'), l = Array.isArray(f) ? f : f && f.den === undefined && typeof f === 'object' ? [f.x, f.y] : [f, f];
    P.pas = [I.exact(l[0] === undefined ? c.x.pas : l[0]), I.exact(l[1] === undefined ? c.y.pas : l[1])];
    P.serre = Math.min(I.reel(P.pas[0]) * c.x.u, I.reel(P.pas[1]) * c.y.u); // en unités du dessin
    P.surAxe = function (v, i) { // valeur la plus proche, au pas près, sans sortir du repère
      const a = i ? c.y : c.x, p = I.reel(P.pas[i]);
      return P.pas[i].fois(Math.max(Math.ceil(a.min / p - 1e-9), Math.min(Math.floor(a.max / p + 1e-9), Math.round(v / p))));
    };
    P.aligner = function (p) { const q = c.inverse(p); return [P.surAxe(q[0], 0), P.surAxe(q[1], 1)]; };
    P.decaler = function (q, i, n) { const v = q.plus(P.pas[i].fois(n)), a = i ? c.y : c.x, r = I.reel(v); return r < a.min - 1e-9 || r > a.max + 1e-9 ? q : v; };
    P.dehors = function (p) { const b = c.bords; return p[0] < b[0] - 24 || p[0] > b[2] + 24 || p[1] < b[1] - 24 || p[1] > b[3] + 24; };
    P.lieu = function (q) { return c.ecran(q[0], q[1]); };
    s.noeud.position = function (x, y) { const p = c.ecran(x, y); return s.ecran(p[0], p[1]); };
    s.noeud.serre = P.serre;
    P.fermer = function (dessin) { // fin de la question, réponse juste ou non
      P.loupe.montrer(null);
      MEP.vider(P.guides);
      const o = val('correction');
      if (o) MEP.objetsRepere(P.corrige, c, o, 'correction');
      if (dessin) dessin();
      s.bloquer();
      MEP.ecarterNoms(s.svg);
    };
    P.annuler = function (remettre) {
      return s.bouton('Annuler', 'Annuler la dernière action', function () { if (P.passe.length) remettre(P.passe.pop()); });
    };
    return P;
  };

  // Bouton que l'on peut garder appuyé.
  const repeter = function (s, texte, etiquette, agir) {
    let attente = null, repete = false;
    const b = s.bouton(texte, etiquette, function () { if (repete) repete = false; else agir(); });
    const lacher = function () { clearTimeout(attente); attente = null; };
    b.addEventListener('pointerdown', function () {
      repete = false;
      const encore = function () { if (s.bloquee || !b.isConnected) { lacher(); return; } repete = true; agir(); attente = setTimeout(encore, 90); };
      lacher();
      attente = setTimeout(encore, 450);
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (e) { b.addEventListener(e, lacher); });
    b.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    return b;
  };
  const FLECHES = [['◄', 'gauche', -1, 0], ['►', 'droite', 1, 0], ['▲', 'haut', 0, 1], ['▼', 'bas', 0, -1]];
  const TOUCHES = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] };
  // Flèches du clavier (Maj : dix pas) ; false si la touche n'est pas pour le repère.
  const auClavier = function (P, e, bouger, espace) {
    const d = TOUCHES[e.key];
    if (P.s.bloquee || e.target.classList && e.target.classList.contains('champ')) return false;
    if (e.key === ' ' && espace && e.target.tagName !== 'BUTTON') { espace(); return true; }
    if (!d) return false;
    return bouger(d[0] * (e.shiftKey ? 10 : 1), d[1] * (e.shiftKey ? 10 : 1)) !== false;
  };

  // La scène agrandie, dans le coin opposé au doigt.
  const loupe = function (P) {
    const c = P.c, R = 84, zoom = Math.max(2.5, Math.min(6, 24 / P.serre)), id = c.id + '-l', s = P.s;
    const g = MEP.svg('g', { 'class': 'rep-loupe', visibility: 'hidden' }, s.svg);
    const decoupe = MEP.svg('circle', { r: R }, MEP.svg('clipPath', { id: id }, MEP.svg('defs', {}, g)));
    const fond = MEP.svg('circle', { r: R, 'class': 'rep-verre' }, g), vue = MEP.svg('g', { 'clip-path': 'url(#' + id + ')' }, g);
    const copie = MEP.svg('use', {}, vue), bord = MEP.svg('circle', { r: R, 'class': 'rep-cercle' }, g);
    const l = { fixe: false, auto: P.val('loupe') !== false && P.serre < 14 };
    l.montrer = function (p, doigt) { // p : point du dessin à agrandir, ou null
      if (p) l.vise = p;
      if (!l.vise || !(l.fixe && !s.bloquee || p && doigt && l.auto)) { g.setAttribute('visibility', 'hidden'); copie.removeAttribute('href'); return; }
      const v = l.vise, x = v[0] < c.large / 2 ? c.large - R - 6 : R + 6, y = v[1] < c.haute / 2 ? c.haute - R - 6 : R + 6;
      [decoupe, fond, bord].forEach(function (k) { k.setAttribute('cx', x); k.setAttribute('cy', y); });
      copie.setAttribute('href', '#' + c.id + '-scene');
      copie.setAttribute('transform', 'translate(' + (x - zoom * v[0]) + ' ' + (y - zoom * v[1]) + ') scale(' + zoom + ')');
      g.setAttribute('visibility', 'visible');
    };
    l.bouton = function () {
      const b = s.bouton('Loupe', 'Loupe : agrandir autour du point', function () { l.fixe = !l.fixe; b.setAttribute('aria-pressed', String(l.fixe)); l.montrer(l.vise); });
      b.setAttribute('aria-pressed', 'false');
    };
    return l;
  };

  const marque = function (parent, p, actif, petit, sansCroix) { // croix d'un point de l'élève
    const t = petit ? 6 : 7;
    MEP.svg('circle', { 'class': actif ? 'rep-anneau rep-actif' : 'rep-anneau', cx: p[0], cy: p[1], r: petit ? 13 : 11 }, parent);
    if (!sansCroix) MEP.svg('path', { 'class': petit ? 'marque rep-mince' : 'marque', d: 'M' + (p[0] - t) + ' ' + (p[1] - t) + 'l' + 2 * t + ' ' + 2 * t + 'm0 ' + -2 * t + 'l' + -2 * t + ' ' + 2 * t }, parent);
  };
  const lettre = function (parent, p, nom) { MEP.texteSvg(parent, p[0] + 17, p[1] - 17, nom, 'lettre').setAttribute('data-ancre', p.join(' ')); };
  const pointilles = function (parent, c, q, vers) {
    const z = c.croisement, x = I.reel(q[0]), y = I.reel(q[1]);
    MEP.svg('path', { 'class': 'guide', d: (/x/.test(vers) ? 'M' + I.chemin(c, [[x, z[1]], [x, y]]) : '') + (/y/.test(vers) ? 'M' + I.chemin(c, [[z[0], y], [x, y]]) : '') }, parent);
  };

  /* ---------- Points que l'on pose et que l'on déplace : points, droite, vecteur et courbe ---------- */

  // r : { noms, depart, fixes, glisse, champs, valeurs(pos, bouge), positions(texte, champ), peindre(parent, champ, pos, texte, actif),
  //       tracer (deux points d'un même geste), onglets, pareil(champ, a, b), aide }
  const aPoints = function (type, regler) {
    MEP.saisies[type] = function (options, question, changer) {
      const P = preparer(options, question, type, 'Flèches du clavier : déplacer le point choisi. Espace : point suivant.'), s = P.s, c = P.c, r = regler(P);
      const noms = r.noms, groupes = {}, onglets = {}, liens = P.val('liens', []), projeter = P.val('projections', P.serre < 14);
      let pos = {}, bouge = {}, actif = noms[0], juste = false;
      Object.keys(r.depart).forEach(function (n) { pos[n] = I.couple(r.depart[n]); });
      Object.keys(r.fixes || {}).forEach(function (n) { pos[n] = I.couple(r.fixes[n]); });
      const lies = P.groupe();
      r.champs.forEach(function (n) { groupes[n] = P.groupe(n); });
      P.finir();

      const dessinerLiens = function (parent, p, style) {
        liens.forEach(function (l) {
          const a = p[l[1]], b = p[l[2]];
          if (!a || !b) return;
          const o = l[0] === 'droite' ? function () { const d = MEP.droiteParPoints(a, b); return d ? /^x=/.test(d) ? ['verticale', d.slice(2), l[3]] : ['droite'].concat(d.split(';'), l[3]) : null; }() : [l[0], a[0], a[1], b[0], b[1], l[3]];
          if (o) MEP.objetsRepere(parent, c, [o], style || 'eleve');
        });
      };
      const texteDe = function (n) { return pos[n] ? MEP.coordonnees(pos[n]) : '…'; };
      const montrer = function (p, doigt) {
        const v = r.valeurs(pos, bouge);
        r.champs.forEach(function (n) {
          MEP.vider(groupes[n]);
          r.peindre(groupes[n], n, pos, v[n], actif);
          groupes[n].setAttribute('data-valeur', v[n]);
        });
        MEP.vider(lies);
        dessinerLiens(lies, pos);
        MEP.vider(P.guides);
        if (pos[actif] && (projeter || doigt && options.projections !== false)) pointilles(P.guides, c, pos[actif], 'xy');
        Object.keys(onglets).forEach(function (n) { onglets[n].setAttribute('aria-pressed', String(n === actif)); });
        P.loupe.montrer(pos[actif] ? P.lieu(pos[actif]) : null, doigt);
        const suivant = r.tracer ? noms.filter(function (n) { return !pos[n]; })[0] : null;
        let t = suivant && suivant !== noms[0] ? 'Touche maintenant le deuxième point.' : r.aide;
        if (P.val('coordonnees')) t = noms.map(function (n) { return (r.lettres ? n + ' ' : '') + texteDe(n); }).join('   ');
        P.dire(t);
      };
      const etat = function () { return { pos: Object.assign({}, pos), bouge: Object.assign({}, bouge), actif: actif }; };
      const remettre = function (e) { if (r.nombre) { noms.length = 0; Object.keys(e.pos).forEach(function (n) { noms.push(n); }); } pos = e.pos; bouge = e.bouge; actif = e.actif; montrer(); changer(); };
      const change = function (doigt) {
        s.noeud.classList.remove('faute');
        r.champs.forEach(function (n) { groupes[n].classList.remove('faute'); });
        montrer(null, doigt);
        changer();
      };
      const mettre = function (n, q) {
        const g = (r.glisse || {})[n], v = pos[n] && g ? g === 'y' ? [pos[n][0], q[1]] : [q[0], pos[n][1]] : q;
        if (pos[n] && MEP.pointRepere(pos[n]) === MEP.pointRepere(v)) return;
        pos[n] = v;
        bouge[n] = true;
      };
      const memeNoeud = function (q) { return noms.filter(function (n) { return pos[n] && MEP.pointRepere(pos[n]) === MEP.pointRepere(q); })[0]; };
      const proche = function (p) { // le point le plus proche du doigt ; à égalité, le point choisi
        let mieux = Math.max(PRISE, 26 / (s.svg.getScreenCTM().a || 1)), n = null;
        [actif].concat(noms).forEach(function (m) { if (!pos[m]) return; const l = P.lieu(pos[m]), d = Math.hypot(l[0] - p[0], l[1] - p[1]); if (d < mieux - .01) { mieux = d; n = m; } });
        return n;
      };
      const libre = function () { return noms.filter(function (n) { return !pos[n]; })[0]; };

      let avant = null;
      s.glisser(P.toucher, function (p) {
        avant = etat();
        let ecart = [0, 0], pris = proche(p);
        const debut = P.aligner(p);
        return function (q) {
          if (avant && r.tracer && !pris) { // un nouveau trait part d'ici
            if (!libre() || libre() === noms[0]) { noms.forEach(function (n) { pos[n] = null; }); mettre(noms[0], debut); }
            pris = noms[noms.length - 1];
            ecart.fait = true;
          } else if (pris && !ecart.fait) { const l = P.lieu(pos[pris]); ecart = [l[0] - p[0], l[1] - p[1]]; ecart.fait = true; }
          actif = pris || actif;
          mettre(actif, P.aligner([q[0] + ecart[0], q[1] + ecart[1]]));
          change(true);
        };
      }, function (p, appui, annule) {
        if (annule) { remettre(avant); return; }
        if (appui) {
          if (P.dehors(p)) return;
          const q = P.aligner(p), deja = memeNoeud(q);
          if (deja) actif = deja;
          else {
            if (r.tracer && !libre()) noms.forEach(function (n) { pos[n] = null; });
            if (r.tracer) actif = libre() || actif;
            const neuf = !pos[actif];
            mettre(actif, q);
            if (neuf && !r.tracer && libre()) actif = libre();
          }
        }
        else if (!r.tracer && !avant.pos[actif] && libre()) actif = libre(); // posé en glissant : au suivant, comme après un appui
        P.passe.push(avant);
        change();
      });

      const bouger = function (dx, dy) {
        if (r.glisse && r.glisse[actif] === 'y' && !dy || r.glisse && r.glisse[actif] === 'x' && !dx) return;
        const ici = etat();
        if (!pos[actif]) mettre(actif, [P.surAxe(Math.max(c.x.min, Math.min(c.x.max, 0)), 0), P.surAxe(Math.max(c.y.min, Math.min(c.y.max, 0)), 1)]);
        else mettre(actif, [dx ? P.decaler(pos[actif][0], 0, dx) : pos[actif][0], dy ? P.decaler(pos[actif][1], 1, dy) : pos[actif][1]]);
        if (pos[actif] === ici.pos[actif]) return; // au bord : rien à annuler
        P.passe.push(ici);
        change();
      };
      const choisir = function (n) { actif = n; montrer(); };
      s.noeud.lieuPoint = function (i) { const p = pos[noms[i]] && P.lieu(pos[noms[i]]); return p ? s.ecran(p[0], p[1]) : null; };
      const colonnes = P.val('colonnes');
      if (colonnes) { // tableau de valeurs : toucher une colonne choisit son point
        const titres = P.val('entetes', ['x', 'f(x)']);
        const table = MEP.html('div', { 'class': 'rep-colonnes' }, [MEP.html('div', { 'class': 'rep-entetes' }, titres.map(function (t) { return MEP.html('span', {}, t); }))]);
        noms.forEach(function (n) {
          const b = onglets[n] = MEP.html('button', { type: 'button', 'class': 'touche', 'aria-label': 'Point ' + colonnes[n].join(' ; '), clic: function () { if (!s.bloquee) choisir(n); } }, colonnes[n].map(function (t) { return MEP.html('span', {}, t); }));
          table.append(b);
        });
        s.noeud.insertBefore(table, P.aide);
      } else if (r.onglets && noms.length > 1) noms.forEach(function (n) { onglets[n] = s.bouton(n, 'Choisir le point ' + n, function () { choisir(n); }); });
      if (P.val('precis', P.serre < 24)) FLECHES.forEach(function (f) {
        const axe = f[2] ? 'x' : 'y', sert = noms.some(function (n) { return !r.glisse || !r.glisse[n] || r.glisse[n] === axe; });
        if (sert) repeter(s, f[0], 'Déplacer vers ' + ({ gauche: 'la gauche', droite: 'la droite', haut: 'le haut', bas: 'le bas' })[f[1]], function () { bouger(f[2], f[3]); });
      });
      if (P.val('loupe', P.serre < 14)) P.loupe.bouton();
      if (r.nombre) { // l'élève choisit le nombre de points, entre deux bornes
        s.bouton('+ point', 'Ajouter un point', function () {
          if (noms.length >= r.nombre[1]) return;
          P.passe.push(etat());
          actif = 'P' + noms.length;
          noms.push(actif);
          const pris = noms.filter(function (n) { return pos[n]; }).map(function (n) { return I.reel(pos[n][0]); }); // au milieu du plus grand vide
          const l = [c.x.min].concat(pris, c.x.max).sort(function (a, b) { return a - b; });
          let k = 1;
          l.forEach(function (x, i) { if (i && x - l[i - 1] > l[k] - l[k - 1]) k = i; });
          mettre(actif, [P.surAxe((l[k] + l[k - 1]) / 2, 0), P.surAxe(Math.max(c.y.min, Math.min(c.y.max, 0)), 1)]);
          change();
        });
        s.bouton('− point', 'Enlever le point choisi', function () {
          if (noms.length <= r.nombre[0]) return;
          P.passe.push(etat());
          const reste = noms.filter(function (n) { return n !== actif; }).map(function (n) { return pos[n]; }); // renuméroter
          noms.pop();
          pos = {};
          noms.forEach(function (n, i) { pos[n] = reste[i]; bouge[n] = true; });
          actif = noms[0];
          change();
        });
      }
      P.annuler(remettre);
      if (r.tracer) s.bouton('Effacer', 'Effacer mon tracé', function () { P.passe.push(etat()); noms.forEach(function (n) { pos[n] = null; }); actif = noms[0]; change(); });
      if (P.val('loupe') === true) P.loupe.auto = true;
      montrer();
      return {
        elements: function () { const e = {}; e[options.nom || 'repere'] = s.noeud; return e; }(), ou: 'consigne',
        lire: function () { return r.valeurs(pos, bouge); },
        clavier: function (e) { return auClavier(P, e, bouger, function () { choisir(noms[(noms.indexOf(actif) + 1) % noms.length]); }); },
        marquer: function (fautes) { fautes.forEach(function (n) { if (groupes[n]) groupes[n].classList.add('faute'); }); },
        corriger: function (bonnes) {
          const v = r.valeurs(pos, bouge), finales = Object.assign({}, pos);
          actif = null;
          MEP.vider(lies);
          r.champs.forEach(function (n) {
            const g = groupes[n], b = bonnes[n];
            if (b === undefined) return;
            Object.assign(finales, r.positions(b, n));
            MEP.vider(g);
            g.classList.remove('faute');
            if (v[n] && r.pareil(n, v[n], b)) g.classList.add('bon');
            else {
              const vieux = MEP.svg('g', { 'class': 'reponse-svg refuse' });
              P.scene.insertBefore(vieux, g);
              if (v[n]) r.peindre(vieux, n, pos, v[n], null);
              g.classList.add('corrige');
            }
            r.peindre(g, n, r.positions(b, n), b, null);
            g.setAttribute('data-valeur', b);
            juste = true;
          });
          dessinerLiens(lies, finales, 'correction');
          P.dire('En vert, trait plein : la correction. En rouge, pointillés : ce que tu avais fait de différent.');
        },
        bloquer: function () {
          if (!juste) { actif = null; const aide = P.aide.textContent; montrer(); r.champs.forEach(function (n) { groupes[n].classList.add('bon'); }); P.aide.textContent = P.val('coordonnees') ? aide : ''; }
          P.fermer();
        }
      };
    };
    MEP.saisies[type].manipulable = true;
  };
  const memes = function (a, b) { return a.split(' ').map(function (t) { return MEP.pointRepere(t); }).join(' ') === b.split(' ').map(function (t) { return MEP.pointRepere(t); }).join(' '); };

  aPoints('repere:points', function (P) {
    const tous = P.val('points', ['A']), mobiles = P.val('mobiles', tous), depart = P.val('depart', {}), d = {}, fixes = {}, petit = P.serre < 14;
    Object.keys(depart).forEach(function (n) { (mobiles.indexOf(n) >= 0 ? d : fixes)[n] = depart[n]; });
    const muets = P.val('sansNoms', false), bouts = P.val('liens', []).filter(function (l) { return l[0] === 'vecteur'; }).map(function (l) { return l[2]; });
    const deja = Object.keys(fixes).map(function (n) { return ['point', fixes[n][0], fixes[n][1], n]; });
    MEP.objetsRepere(P.corrige, P.c, deja);
    return {
      noms: mobiles, champs: mobiles, depart: d, fixes: fixes, glisse: P.val('glisse', null), onglets: true, lettres: !muets,
      aide: mobiles.length > 1 ? 'Touche le repère pour placer le point choisi, ou fais glisser un point.' : 'Touche le repère, ou fais glisser le point.',
      valeurs: function (pos, bouge) { const v = {}; mobiles.forEach(function (n) { v[n] = bouge[n] && pos[n] ? MEP.pointRepere(pos[n]) : ''; }); return v; },
      positions: function (t, n) { const p = {}; p[n] = t ? I.couple(t) : null; return p; },
      peindre: function (g, n, pos, t, actif) { if (!pos[n]) return; const p = P.lieu(pos[n]); marque(g, p, n === actif && mobiles.length > 1, petit, bouts.indexOf(n) >= 0); if (!muets) lettre(g, p, n); },
      pareil: function (n, a, b) { return memes(a, b); }
    };
  });

  aPoints('repere:vecteur', function (P) {
    const champ = P.val('champ', 'vecteur'), origine = P.val('origine'), nom = P.val('etiquette'), fixes = {};
    if (origine) fixes.O = origine;
    return {
      noms: origine ? ['E'] : ['O', 'E'], champs: [champ], depart: {}, fixes: fixes, tracer: !origine,
      aide: origine ? 'Touche l’extrémité du vecteur, ou fais-la glisser.' : 'Fais glisser le doigt de l’origine à l’extrémité, ou touche ces deux points.',
      valeurs: function (pos) { const v = {}; v[champ] = pos.O && pos.E ? MEP.pointRepere(pos.O) + ' ' + MEP.pointRepere(pos.E) : ''; return v; },
      positions: function (t) { const l = t ? t.split(' ') : []; return l.length > 1 ? { O: I.couple(l[0]), E: I.couple(l[1]) } : {}; },
      peindre: function (g, n, pos, t, actif) {
        const a = pos.O && P.lieu(pos.O), b = pos.E && P.lieu(pos.E);
        if (a && b) {
          if (a[0] !== b[0] || a[1] !== b[1]) MEP.svg('path', { 'class': 'marque rep-fleche', d: 'M' + a.join(' ') + 'L' + b.join(' ') + I.pointe(a, b, 18) }, g);
          if (nom && t) MEP.objetsRepere(g, P.c, [['vecteur', pos.O[0], pos.O[1], pos.E[0], pos.E[1], nom, { style: 'nom' }]]);
        }
        if (!P.s.bloquee && actif) { if (a && !origine) marque(g, a, actif === 'O', true); if (b) marque(g, b, actif === 'E', true); }
        if (a && (origine || P.s.bloquee || !actif)) MEP.svg('circle', { 'class': 'bout', cx: a[0], cy: a[1], r: 4 }, g);
      },
      pareil: function (n, a, b) { return memes(a, b); }
    };
  });

  aPoints('repere:courbe', function (P) {
    const champ = P.val('champ', 'courbe'), p = P.val('points', 3), nombre = P.val('nombre'), libres = typeof p === 'number', noms = [], depart = {}, glisse = {}, c = P.c;
    const d = P.val('depart'), milieu = P.surAxe(Math.max(c.y.min, Math.min(c.y.max, 0)), 1);
    for (let i = 0; i < (libres ? p : p.length); i++) {
      const n = 'P' + i;
      noms.push(n);
      depart[n] = d ? d[i] : [libres ? P.surAxe(c.x.min + (c.x.max - c.x.min) * (i + 1) / (p + 1), 0) : p[i], milieu];
      if (!libres) glisse[n] = 'y';
    }
    return {
      noms: noms, champs: [champ], depart: depart, glisse: libres ? null : glisse, nombre: libres && nombre,
      aide: libres ? 'Fais glisser chaque point : la courbe les suit.' : 'Fais glisser chaque point vers le haut ou vers le bas : la courbe les suit.',
      valeurs: function (pos, bouge) { const v = {}; v[champ] = Object.keys(bouge).length ? (nombre ? noms.map(function (n) { return pos[n]; }).sort(function (a, b) { return a[0].compare(b[0]); }) : noms.map(function (n) { return pos[n]; })).map(function (q) { return MEP.pointRepere(q); }).join(' ') : ''; return v; },
      positions: function (t) { const r = {}; (t ? t.split(' ') : []).forEach(function (q, i) { r['P' + i] = I.couple(q); }); return r; },
      peindre: function (g, n, pos, t, actif) {
        const l = Object.keys(pos).filter(function (k) { return pos[k]; }).map(function (k) { return pos[k]; });
        if (nombre) l.sort(function (a, b) { return a[0].compare(b[0]); });
        const xs = l.map(function (q) { return I.reel(q[0]); });
        const croit = xs.every(function (x, i) { return !i || x > xs[i - 1]; }), decroit = xs.every(function (x, i) { return !i || x < xs[i - 1]; });
        let d = I.chemin(c, l.map(function (q) { return [I.reel(q[0]), I.reel(q[1])]; }));
        if (croit || decroit) { // sinon ce n'est pas la courbe d'une fonction : les points sont reliés dans l'ordre
          const f = MEP.courbeLisse(l), a = Math.min.apply(null, xs), b = Math.max.apply(null, xs), s = [];
          for (let i = 0; i <= 200; i++) { const x = i === 200 ? b : a + (b - a) * i / 200; s.push([x, f(x)]); }
          d = I.chemin(c, s);
        }
        MEP.svg('path', { 'class': 'marque rep-mince', d: 'M' + d }, g);
        Object.keys(pos).forEach(function (k) { if (pos[k]) marque(g, P.lieu(pos[k]), k === actif, true); });
      },
      pareil: function (n, a, b) { return memes(a, b); }
    };
  });

  const droiteParPoints = function (P) {
    const champ = P.val('champ', 'droite'), avec = P.val('noeuds', false);
    const noms = ['P', 'Q'], champs = avec ? [champ, champ + 'Noeuds'] : [champ], nom = P.val('etiquette');
    return {
      noms: noms, champs: champs, depart: {}, tracer: true,
      aide: 'Fais glisser le doigt entre deux points de la droite, ou touche ces deux points.',
      valeurs: function (pos) {
        const v = {}, d = pos.P && pos.Q ? MEP.droiteParPoints(pos.P, pos.Q) : '';
        v[champ] = d;
        if (avec) v[champ + 'Noeuds'] = d ? MEP.pointRepere(pos.P) + ' ' + MEP.pointRepere(pos.Q) : '';
        return v;
      },
      positions: function () { return {}; },
      peindre: function (g, n, pos, t, actif) {
        if (n !== champ) return;
        const e = t ? MEP.boutsDroite(P.c, t) : [];
        if (e.length > 1) MEP.svg('path', { 'class': 'marque', d: 'M' + I.chemin(P.c, e) }, g);
        if (nom && t) MEP.objetsRepere(g, P.c, [/^x=/.test(t) ? ['verticale', t.slice(2), nom, { style: 'nom' }] : ['droite'].concat(t.split(';'), nom, { style: 'nom' })]);
        noms.forEach(function (k) { if (pos[k]) marque(g, P.lieu(pos[k]), k === actif, true); });
      },
      pareil: function (n, a, b) { return n !== champ || MEP.fautesDroite(a, b) === 'juste'; }
    };
  };
  aPoints('repere:droite', droiteParPoints);

  /* ---------- Droite réglée par son coefficient directeur et son ordonnée à l'origine ---------- */

  MEP.expressionAffine = function (a, b, lettre) { // 'x', '−0,5x + 2', '3'
    I = MEP.repereInterne;
    const p = I.exact(a), o = I.exact(b), t = I.francais(p), f = p.den === BigInt(1) || p.decimal() ? t : '(' + t + ')';
    const x = !p.num ? '' : (p.egale(1) ? '' : p.egale(-1) ? '−' : f) + (lettre || 'x');
    if (!x) return I.francais(o);
    return !o.num ? x : x + (o.compare(0) < 0 ? ' − ' : ' + ') + I.francais(o).replace('−', '');
  };
  const parPoints = MEP.saisies['repere:droite'];
  MEP.saisies['repere:droite'] = function (options, question, changer) {
    const par = typeof options.par === 'function' ? options.par(question) : options.par;
    return par === 'reglage' ? reglee(options, question, changer) : parPoints(options, question, changer);
  };
  MEP.saisies['repere:droite'].manipulable = true;

  const reglee = function (options, question, changer) {
    const P = preparer(options, question, 'repere:droite', 'Flèches haut et bas : coefficient directeur. Flèches gauche et droite : ordonnée à l’origine.'), s = P.s, c = P.c, h = MEP.html;
    const champ = P.val('champ', 'droite'), pas = P.val('pas', {}), fixe = P.val('fixe', ''), depart = P.val('depart', [1, 0]), lim = P.val('limites', {});
    const v = { a: I.exact(depart[0]), b: I.exact(depart[1]) }, p = { a: I.exact(pas.a || .1), b: I.exact(pas.b || c.y.pas) };
    const bornes = { a: (lim.a || [-10, 10]).map(I.reel), b: (lim.b || [c.y.min, c.y.max]).map(I.reel) };
    const image = P.val('image'), nom = P.val('fonction', 'f'), voir = P.val('expression', true);
    let bouge = false;
    const groupe = P.groupe(champ), poignees = P.groupe();
    P.finir();
    const lieuA = function () { // sur la droite, assez loin de l'axe des ordonnées
      const e = MEP.boutsDroite(c, [v.a, v.b]);
      if (e.length < 2) return null;
      const d = e[1][0] > Math.abs(e[0][0]) * .4 ? e[1] : e[0], z = Math.max(e[0][0], Math.min(e[1][0], 0)), x = z + (d[0] - z) * .72;
      return Math.abs(x) * c.x.u < 20 ? null : c.ecran(x, I.reel(v.a) * x + I.reel(v.b));
    };
    const lieuB = function () { return c.dedans(0, I.reel(v.b)) ? c.ecran(0, v.b) : null; };
    const texte = function () { return bouge ? MEP.droiteRepere(v.a, v.b) : ''; };
    const tracer = function (g, d) { const e = MEP.boutsDroite(c, d); if (e.length > 1) MEP.svg('path', { 'class': 'marque', d: 'M' + I.chemin(c, e) }, g); };
    const phrase = function (d) {
      const t = nom + '(x) = ' + MEP.expressionAffine(d.a, d.b);
      return image === undefined ? t : t + '   donc   ' + nom + '(' + I.francais(image) + ') = ' + I.francais(MEP.imageDroite([d.a, d.b], image));
    };
    const vues = {};
    const montrer = function () {
      MEP.vider(groupe);
      tracer(groupe, [v.a, v.b]);
      if (image !== undefined) {
        const y = MEP.imageDroite([v.a, v.b], image);
        if (c.dedans(I.reel(image), I.reel(y))) MEP.objetsRepere(groupe, c, [['point', image, y, { style: 'eleve' }], ['pointilles', image, y, { valeurs: P.val('valeurs', true), style: 'eleve' }]]);
      }
      groupe.setAttribute('data-valeur', texte());
      MEP.vider(poignees);
      if (!s.bloquee) [['a', lieuA()], ['b', lieuB()]].forEach(function (k) { if (k[1] && fixe !== k[0]) MEP.svg('circle', { 'class': 'rond', cx: k[1][0], cy: k[1][1], r: 11 }, poignees); });
      ['a', 'b'].forEach(function (k) { if (vues[k]) vues[k].textContent = k + ' = ' + I.francais(v[k]); });
      if (voir) P.dire(phrase(v)); else P.dire('Fais glisser un des ronds, ou utilise les boutons.');
    };
    const changement = function () { bouge = true; groupe.classList.remove('faute'); montrer(); changer(); };
    const etat = function () { return { a: v.a, b: v.b, bouge: bouge }; };
    const regler = function (k, q) { const x = I.reel(q); if (x < bornes[k][0] - 1e-9 || x > bornes[k][1] + 1e-9 || q.egale(v[k])) return; v[k] = q; changement(); };
    const pousser = function (k, n) { if (fixe === k) return; const ici = etat(); regler(k, v[k].plus(p[k].fois(n))); if (v[k] !== ici[k]) P.passe.push(ici); };
    let avant = null;
    s.glisser(P.toucher, function (q) {
      avant = etat();
      const B = fixe === 'b' ? null : lieuB(), k = B && Math.hypot(B[0] - q[0], B[1] - q[1]) < PRISE || fixe === 'a' ? 'b' : 'a';
      const depuis = k === 'b' ? B || q : lieuA() || q, ecart = Math.hypot(depuis[0] - q[0], depuis[1] - q[1]) < 1.4 * PRISE ? [depuis[0] - q[0], depuis[1] - q[1]] : [0, 0];
      return function (e) {
        const m = c.inverse([e[0] + ecart[0], e[1] + ecart[1]]), r = I.reel(p[k]);
        const rang = function (x) { return Math.max(Math.ceil(bornes[k][0] / r - 1e-9), Math.min(Math.floor(bornes[k][1] / r + 1e-9), Math.round(x / r))); };
        if (k === 'b') regler('b', p.b.fois(rang(m[1])));
        else if (Math.abs(m[0]) * c.x.u > 14) regler('a', p.a.fois(rang((m[1] - I.reel(v.b)) / m[0])));
      };
    }, function (q, appui, annule) { if (annule) { v.a = avant.a; v.b = avant.b; bouge = avant.bouge; montrer(); changer(); } else if (avant.a !== v.a || avant.b !== v.b) P.passe.push(avant); });
    [['a', 'le coefficient directeur'], ['b', 'l’ordonnée à l’origine']].forEach(function (k) {
      if (fixe === k[0]) return;
      const n = k[0];
      const moins = repeter(s, n + ' −', 'Diminuer ' + k[1], function () { pousser(n, -1); });
      const plus = repeter(s, n + ' +', 'Augmenter ' + k[1], function () { pousser(n, 1); });
      const zone = h('span', { 'class': 'rep-reglage' }, [moins]);
      if (P.val('valeurs', true)) { vues[n] = h('span', { 'class': 'rep-valeur-reglee' }); zone.append(vues[n]); }
      zone.append(plus);
      s.bas.append(zone);
    });
    P.annuler(function (e) { v.a = e.a; v.b = e.b; bouge = e.bouge; montrer(); changer(); });
    montrer();
    const elements = {};
    elements[options.nom || 'repere'] = s.noeud;
    return {
      elements: elements, ou: 'consigne',
      lire: function () { const r = {}; r[champ] = texte(); return r; },
      clavier: function (e) { return auClavier(P, e, function (dx, dy) { if (dy) pousser('a', dy); if (dx) pousser('b', dx); return dy ? fixe !== 'a' : fixe !== 'b'; }); },
      marquer: function (f) { if (f.indexOf(champ) >= 0) groupe.classList.add('faute'); },
      corriger: function (bonnes) {
        const d = bonnes[champ], l = MEP.lireDroiteRepere(d), meme = bouge && MEP.fautesDroite(texte(), d) === 'juste';
        groupe.classList.remove('faute');
        s.bloquee = true;
        if (!meme) { const vieux = MEP.svg('g', { 'class': 'reponse-svg refuse' }); P.scene.insertBefore(vieux, groupe); tracer(vieux, [v.a, v.b]); }
        v.a = l.a; v.b = l.b;
        montrer();
        groupe.classList.add(meme ? 'bon' : 'corrige');
        groupe.setAttribute('data-valeur', d);
      },
      bloquer: function () { s.bloquee = true; montrer(); if (!groupe.classList.contains('corrige')) groupe.classList.add('bon'); else groupe.setAttribute('data-valeur', texte()); P.fermer(); }
    };
  };

  /* ---------- Lire sur une courbe ---------- */

  // Point qui glisse sur la courbe, ou droite que l'on monte (horizontale) ou que l'on pousse (verticale).
  const lecteur = function (P, champ, changer, options) {
    const s = P.s, c = P.c, liste = [].concat(options.courbe || []).map(function (f) { return typeof f === 'function' ? { f: f } : Array.isArray(f) ? { droite: f } : f; });
    if (!liste.length) (c.description.objets || []).forEach(function (o) { // sinon, les courbes déjà dessinées
      const d = o[o.length - 1] || {};
      if (o[0] === 'courbe') liste.push({ f: Array.isArray(o[1]) ? MEP.courbeLisse(o[1]) : o[1], de: d.de, a: d.a });
      if (o[0] === 'droite') liste.push({ droite: [o[1], o[2]] });
    });
    liste.forEach(function (k) { if (k.droite) k.f = function (x) { return I.reel(k.droite[0]) * x + I.reel(k.droite[1]); }; });
    const modes = [].concat(P.val('mode', 'point')), h = 'horizontale', depart = P.val('depart');
    let mode = modes[0], rang = 0, q = null, bouge = false;
    const groupe = P.groupe(champ);
    P.finir();
    const axe = function () { return mode === h ? 1 : 0; };
    const y = function (v) { const k = liste[rang]; if (!k) return NaN; if (k.de !== undefined && I.reel(v) < I.reel(k.de) - 1e-9 || k.a !== undefined && I.reel(v) > I.reel(k.a) + 1e-9) return NaN; return k.f(I.reel(v)); };
    const visible = function (v) { const o = y(v); return isFinite(o) && o >= c.y.min - 1e-9 && o <= c.y.max + 1e-9; };
    const premier = function () { // au départ : au milieu de ce que l'on voit de la courbe
      if (mode === h) return P.surAxe((c.y.min + c.y.max) / 2, 1);
      if (mode !== 'point') return P.surAxe((c.x.min + c.x.max) / 2, 0);
      const l = [];
      for (let v = P.surAxe(c.x.min, 0); ; ) { if (visible(v)) l.push(v); const n = P.decaler(v, 0, 1); if (n.egale(v)) break; v = n; }
      return l.length ? l[Math.floor(l.length * .3)] : P.surAxe(0, 0);
    };
    q = depart === undefined ? premier() : I.exact(depart);
    const point = function () { return c.ecran(q, y(q)); };
    const arrondi = function () { const o = y(q); return isFinite(o) ? P.pas[1].fois(Math.round(o / I.reel(P.pas[1]))) : null; };
    const L = { groupe: groupe, bouge: function () { return bouge; } };
    L.tracer = function (g, v, actif) {
      if (mode === 'point') {
        if (!visible(v)) return;
        const o = y(v), p = c.ecran(v, o), z = c.croisement;
        MEP.svg('path', { 'class': 'rep-pointilles rep-seleve', d: 'M' + I.chemin(c, [[I.reel(v), z[1]], [I.reel(v), o], [z[0], o]]) }, g);
        marque(g, p, actif, true);
      } else {
        const e = mode === h ? c.ecran(c.x.min, v) : c.ecran(v, c.y.max), b = c.bords;
        MEP.svg('path', { 'class': 'marque rep-mince', d: mode === h ? 'M' + b[0] + ' ' + e[1] + 'H' + b[2] : 'M' + e[0] + ' ' + b[1] + 'V' + b[3] }, g);
        if (actif) MEP.svg('circle', { 'class': 'rond', cx: mode === h ? b[2] - 12 : e[0], cy: mode === h ? e[1] : b[3] - 12, r: 11 }, g);
      }
    };
    L.montrer = function (doigt) {
      MEP.vider(groupe);
      L.tracer(groupe, q, !s.bloquee);
      if (champ) groupe.setAttribute('data-valeur', L.valeur());
      P.loupe.montrer(mode === 'point' && visible(q) ? point() : null, doigt);
      const t = P.val('coordonnees') ? mode === 'point' ? visible(q) ? 'Le point a pour coordonnées ' + MEP.coordonnees([q, arrondi()]) + '.' : 'Pas de point ici.' : (mode === h ? 'y = ' : 'x = ') + I.francais(q)
        : mode === 'point' ? champ ? 'Fais glisser le point sur la courbe.' : 'Fais glisser le point sur la courbe pour t’aider à lire.' : mode === h ? 'Monte ou descends la droite horizontale.' : 'Déplace la droite verticale.';
      P.dire(t);
    };
    L.valeur = function () { if (!bouge) return ''; if (P.val('lire') === 'y' && mode === 'point') { const o = arrondi(); return o ? I.ecrire(o) : ''; } return I.ecrire(q); };
    const aller = function (v, doigt) {
      if (mode === 'point' && !visible(v)) return;
      if (!v.egale(q)) { q = v; bouge = true; groupe.classList.remove('faute'); if (changer) changer(); }
      L.montrer(doigt);
    };
    L.bouger = function (dx, dy) {
      const n = axe() ? dy : dx;
      if (!n) return false;
      let v = q;
      for (let i = 0; i < 400; i++) { // saute une valeur interdite ou une partie hors du repère
        const w = P.decaler(v, axe(), i ? n / Math.abs(n) : n);
        if (w.egale(v)) return true;
        v = w;
        if (mode !== 'point' || visible(v)) break;
      }
      aller(v);
      return true;
    };
    let avant = null;
    s.glisser(P.toucher, function (p) {
      avant = [q, bouge, rang];
      if (mode === 'point' && liste.length > 1) { // la courbe la plus proche du doigt
        const x = c.inverse(p)[0];
        let mieux = 60;
        liste.forEach(function (k, i) { const d = Math.abs(c.ecran(0, k.f(x))[1] - p[1]); if (d < mieux) { mieux = d; rang = i; } });
      }
      const ici = mode === 'point' ? visible(q) ? point() : p : c.ecran(axe() ? 0 : q, axe() ? q : 0), i = axe(), pres = Math.abs(ici[i] - p[i]) < PRISE;
      return function (e) { const m = [e[0], e[1]]; if (pres) m[i] += ici[i] - p[i]; aller(P.surAxe(c.inverse(m)[i], i), true); };
    }, function (p, appui, annule) {
      if (annule) { q = avant[0]; bouge = avant[1]; rang = avant[2]; if (changer) changer(); } // geste interrompu
      else if (appui && !P.dehors(p)) aller(P.surAxe(c.inverse(p)[axe()], axe())); L.montrer(); });
    if (modes.length > 1) {
      const b = {};
      modes.forEach(function (m) {
        b[m] = s.bouton({ point: 'Point', horizontale: 'Droite horizontale', verticale: 'Droite verticale' }[m], '', function () { if (m === mode) return; mode = m; q = premier(); bouge = false; groupe.classList.remove('faute'); fleches(); L.montrer(); if (changer) changer(); });
      });
      L.choix = b;
    }
    const f = FLECHES.map(function (k) { return repeter(s, k[0], 'Déplacer vers ' + { gauche: 'la gauche', droite: 'la droite', haut: 'le haut', bas: 'le bas' }[k[1]], function () { L.bouger(k[2], k[3]); }); });
    const fleches = function () {
      f.forEach(function (b, i) { b.hidden = (mode === h) !== i > 1; });
      Object.keys(L.choix || {}).forEach(function (m) { L.choix[m].setAttribute('aria-pressed', String(m === mode)); });
    };
    fleches();
    if (P.val('loupe', P.serre < 14)) P.loupe.bouton();
    L.poser = function (v) { q = I.exact(v); bouge = true; };
    L.montrer();
    s.noeud.prise = function () { const p = mode === 'point' ? point() : mode === h ? [c.bords[2] - 12, c.ecran(0, q)[1]] : [c.ecran(q, 0)[0], c.bords[3] - 12]; return s.ecran(p[0], p[1]); };
    return L;
  };

  MEP.saisies['repere:lecture'] = function (options, question, changer) {
    const P = preparer(options, question, 'repere:lecture', 'Flèches du clavier : déplacer.'), champ = P.val('champ', 'lecture'), L = lecteur(P, champ, changer, options), g = L.groupe, elements = {};
    elements[options.nom || 'repere'] = P.s.noeud;
    return {
      elements: elements, ou: 'consigne',
      lire: function () { const r = {}; r[champ] = L.valeur(); return r; },
      clavier: function (e) { return auClavier(P, e, L.bouger); },
      marquer: function (f) { if (f.indexOf(champ) >= 0) g.classList.add('faute'); },
      corriger: function (bonnes) {
        const b = bonnes[champ], v = L.valeur(), c = P.c;
        g.classList.remove('faute');
        P.s.bloquee = true;
        L.montrer();
        if (v && MEP.ecrireRepere(v) === MEP.ecrireRepere(b)) { g.classList.add('bon'); return; }
        const vieux = MEP.svg('g', { 'class': 'reponse-svg refuse' });
        P.scene.insertBefore(vieux, g);
        while (g.firstChild) vieux.append(g.firstChild);
        g.classList.add('corrige');
        if (P.val('lire') === 'y' && [].concat(P.val('mode', 'point'))[0] === 'point') {
          const p = c.ecran(c.croisement[0], b);
          MEP.svg('path', { 'class': 'marque rep-mince', d: 'M' + c.bords[0] + ' ' + p[1] + 'H' + c.bords[2] }, g);
          I.cartouche(g, p[0] - 14 - 5 * b.length, p[1], I.francais(b), ' rep-scorrection');
        } else { L.poser(b); L.tracer(g, I.exact(b), false); }
        g.setAttribute('data-valeur', b);
        P.dire('En vert : la correction. En rouge, pointillés : ce que tu avais fait.');
      },
      bloquer: function () { P.s.bloquee = true; if (!g.classList.contains('corrige')) { L.montrer(); g.classList.add('bon'); } P.fermer(); }
    };
  };
  MEP.saisies['repere:lecture'].manipulable = true;

  // La même chose pour s'aider, jamais notée : à appeler dans figure(q, zone).
  MEP.creerLecture = function (zone, options) {
    const P = preparer(options, options.question, 'repere:aide', 'Pour t’aider à lire. Flèches du clavier : déplacer.'), L = lecteur(P, null, null, options);
    P.s.svg.setAttribute('tabindex', '0');
    P.s.noeud.addEventListener('keydown', function (e) { if (auClavier(P, e, L.bouger)) { e.preventDefault(); e.stopPropagation(); } });
    zone.append(P.s.noeud);
    return {
      svg: P.s.svg, noeud: P.s.noeud, ecran: P.c.ecran, valeur: function () { return L.valeur(); },
      corriger: function (objets) { MEP.objetsRepere(P.corrige, P.c, objets, 'correction'); MEP.ecarterNoms(P.s.svg); },
      bloquer: function () { P.s.bloquee = true; MEP.vider(L.groupe); P.aide.textContent = ''; P.fermer(); }
    };
  };

  /* ---------- Régions ---------- */

  const centre = function (poly) {
    let a = 0, x = 0, y = 0;
    poly.forEach(function (p, i) { const q = poly[(i + 1) % poly.length], k = p[0] * q[1] - q[0] * p[1]; a += k; x += (p[0] + q[0]) * k; y += (p[1] + q[1]) * k; });
    return [x / (3 * a), y / (3 * a)];
  };
  MEP.saisies['repere:regions'] = function (options, question, changer) {
    const P = preparer(options, question, 'repere:regions', 'Flèches du clavier : passer d’une région à l’autre. Espace : choisir.'), s = P.s, c = P.c;
    const champ = P.val('champ', 'regions'), quarts = P.val('quarts', false), nombre = P.val('nombre', 1), noms = P.val('noms', []);
    const droites = quarts ? [['x', 0], [0, 0]] : P.val('droites', []), vues = MEP.regionsRepere(c, droites), regions = {};
    Object.keys(vues).forEach(function (n) { regions[quarts ? { 1: '1', 2: '4', 3: '2', 4: '3' }[n] : n] = vues[n]; });
    const ids = Object.keys(regions).sort(function (a, b) { return a - b; }), cotes = P.val('etiquettes', {});
    let choix = [], vise = null;
    const groupe = P.groupe(champ), traits = P.groupe(), apercu = P.groupe();
    if (!quarts) MEP.objetsRepere(traits, c, droites.map(function (d, i) { const l = MEP.lireDroiteRepere(d); return l.x ? ['verticale', l.x, noms[i], { style: i % 4 + 1 }] : ['droite', l.a, l.b, noms[i], { style: i % 4 + 1 }]; }));
    P.finir();
    const ecrire = function () { return choix.slice().sort(function (a, b) { return a - b; }).join(' '); };
    const colorier = function (g, id, coche) {
      if (!regions[id]) return;
      const d = 'M' + I.chemin(c, regions[id]) + 'Z', p = P.lieu(centre(regions[id]));
      MEP.svg('path', { 'class': 'marque pleine rep-zone', d: d }, g);
      MEP.svg('path', { d: d, fill: I.hachures(c, P.scene) }, g);
      MEP.svg('circle', { 'class': 'halo', cx: p[0], cy: p[1], r: 15 }, g);
      if (coche && !g.classList.contains('bon') && !g.classList.contains('corrige')) MEP.svg('circle', { 'class': 'marque pleine rep-choix', cx: p[0], cy: p[1], r: 6 }, g); // choisi, pas encore jugé
      else MEP.svg('path', { 'class': 'marque', d: coche ? 'M' + (p[0] - 7) + ' ' + p[1] + 'l5 6l10 -12' : 'M' + (p[0] - 6) + ' ' + (p[1] - 6) + 'l12 12m0 -12l-12 12' }, g);
    };
    const montrer = function () {
      MEP.vider(groupe);
      choix.forEach(function (id) { colorier(groupe, id, true); });
      groupe.setAttribute('data-valeur', ecrire());
      MEP.vider(apercu);
      if (vise) MEP.svg('path', { 'class': 'curseur-svg', d: 'M' + I.chemin(c, regions[vise]) + 'Z' }, apercu);
      P.dire(vise && cotes[vise] ? cotes[vise] : nombre === 1 ? 'Touche une région du plan.' : 'Touche les régions voulues ; touche encore pour enlever.');
    };
    const basculer = function (id) {
      P.passe.push(choix.slice());
      choix = choix.indexOf(id) >= 0 ? choix.filter(function (i) { return i !== id; }) : nombre === 1 ? [id] : choix.concat(id);
      groupe.classList.remove('faute');
      montrer();
      changer();
    };
    s.glisser(P.toucher, function () {}, function (p, appui, annule) {
      if (!appui || annule || P.dehors(p)) return;
      const b = c.bords, q = c.inverse([Math.max(b[0], Math.min(b[2], p[0])), Math.max(b[1], Math.min(b[3], p[1]))]);
      const id = ids.filter(function (i) { // polygone convexe parcouru dans un seul sens
        const poly = regions[i];
        return poly.every(function (a, k) { const e = poly[(k + 1) % poly.length]; return (e[0] - a[0]) * (q[1] - a[1]) - (e[1] - a[1]) * (q[0] - a[0]) >= -1e-9; });
      })[0];
      vise = null;
      if (id) basculer(id);
    });
    P.annuler(function (e) { choix = e; montrer(); changer(); });
    s.noeud.prise = function (id) { const p = P.lieu(centre(regions[id])); return s.ecran(p[0], p[1]); };
    montrer();
    const elements = {};
    elements[options.nom || 'repere'] = s.noeud;
    return {
      elements: elements, ou: 'consigne',
      lire: function () { const r = {}; r[champ] = ecrire(); return r; },
      clavier: function (e) {
        return auClavier(P, e, function (dx, dy) { const n = ids.indexOf(vise); vise = ids[(n + (dx > 0 || dy < 0 ? 1 : n < 0 ? 0 : -1) + ids.length) % ids.length]; montrer(); }, function () { if (vise) basculer(vise); });
      },
      marquer: function (f) { if (f.indexOf(champ) >= 0) groupe.classList.add('faute'); },
      corriger: function (bonnes) {
        const l = bonnes[champ].split(' ').filter(Boolean), faux = choix.filter(function (i) { return l.indexOf(i) < 0; });
        vise = null;
        groupe.classList.remove('faute');
        const vieux = MEP.svg('g', { 'class': 'reponse-svg refuse' });
        P.scene.insertBefore(vieux, groupe);
        faux.forEach(function (id) { colorier(vieux, id, false); });
        groupe.classList.add(faux.length || l.length !== choix.length ? 'corrige' : 'bon');
        choix = l;
        montrer();
        groupe.setAttribute('data-valeur', bonnes[champ]);
        P.dire('En vert, avec une coche : la correction. En rouge, avec une croix : ce qu’il ne fallait pas choisir.');
      },
      bloquer: function () {
        const t = P.aide.textContent, juste = !groupe.classList.contains('corrige') && !groupe.classList.contains('bon');
        vise = null;
        if (juste) groupe.classList.add('bon');
        montrer();
        P.aide.textContent = juste ? '' : t;
        P.fermer();
      }
    };
  };
  MEP.saisies['repere:regions'].manipulable = true;

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
