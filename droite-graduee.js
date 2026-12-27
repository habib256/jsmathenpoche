/*
 * droite-graduee.js — droite graduée : lire, placer, encadrer
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Dessin seul (lire une abscisse, encadrer) : MEP.dessinerDroite(zone, droite) renvoie { svg, x(rang) }.
// Points à placer au doigt :  saisie { type: 'droite', droite: droite ou fonction(question), points: ['A', 'B'] }
//   réponse { A: '12' } : rang de la graduation où la flèche est posée, '' si elle n'est pas posée.
// droite : { graduations: 28,                    nombre d'intervalles
//            grandes: { 5: '30', 15: '40' },     rang -> étiquette ; un texte, ou une fraction ['3', '4'] ; '' : grand trait seul
//            fixes: [{ rang: 12.5, nom: 'M' }] } points imprimés ; un rang peut tomber entre deux graduations
// Un champ sous un point : MEP.surFigure(d.svg, champ('A'), d.x(12), 190).
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.saisies = MEP.saisies || {};
  const LARGE = 720, HAUT = 220, AXE = 134, GAUCHE = 34, POINTE = 60; // POINTE : hauteur de la flèche

  const tracer = function (svg, d) {
    const pas = (LARGE - 2 * GAUCHE - 14) / d.graduations, x = function (rang) { return GAUCHE + rang * pas; };
    MEP.svg('path', { 'class': 'trait', d: 'M' + (GAUCHE - 18) + ' ' + AXE + 'H' + (LARGE - 6) + 'm-10 -6l10 6l-10 6' }, svg);
    for (let r = 0; r <= d.graduations; r++) {
      const grande = d.grandes && r in d.grandes, haut = grande ? 13 : 7;
      MEP.svg('path', { 'class': grande ? 'trait epais' : 'trait', d: 'M' + x(r) + ' ' + (AXE - haut) + 'v' + 2 * haut }, svg);
      if (grande && d.grandes[r] !== '') MEP.texteSvg(svg, x(r), AXE + (Array.isArray(d.grandes[r]) ? 42 : 30), d.grandes[r]);
    }
    (d.fixes || []).forEach(function (p) {
      MEP.croix(x(p.rang), AXE, svg);
      MEP.texteSvg(svg, x(p.rang), AXE - 28, p.nom, 'lettre');
    });
    return x;
  };
  MEP.dessinerDroite = function (zone, d) {
    const svg = MEP.svg('svg', { viewBox: '0 0 ' + LARGE + ' ' + HAUT, role: 'img', 'aria-label': 'Droite graduée' }, zone);
    return { svg: svg, x: tracer(svg, d) };
  };

  MEP.saisies.droite = function (options, question, changer) {
    const valeur = function (v) { return typeof v === 'function' ? v(question) : v; };
    const d = valeur(options.droite), noms = valeur(options.points), s = MEP.surface('droite', 'droite', LARGE, HAUT, 'Droite graduée. Flèches du clavier : déplacer le point choisi.');
    const x = tracer(s.svg, d), rangs = {}, fleches = {};
    const pas = x(1) - x(0), repos = function (nom) { return [GAUCHE + 10 + noms.indexOf(nom) * 64, 82]; }; // pointe, hors de la droite
    let choisi = noms[0];
    const lieu = function (nom) { return rangs[nom] === '' ? repos(nom) : [x(Number(rangs[nom])), AXE]; };
    const dessinerFleche = function (parent, nom, classe) { // classe 'refuse' : flèche sous la droite
      const k = classe ? -1 : 1, g = MEP.svg('g', { 'class': 'pointeur ' + classe }, parent);
      MEP.svg('path', { 'class': 'hampe', d: 'M0 ' + k * (16 - POINTE) + 'V' + -2 * k + 'M-7 ' + -13 * k + 'L0 ' + -k + 'L7 ' + -13 * k }, g);
      MEP.svg('circle', { 'class': 'rond', cy: -k * POINTE, r: 17 }, g);
      MEP.svg('text', { 'class': 'lettre', y: -k * POINTE, dy: '.35em' }, g, nom);
      return g;
    };
    const montrer = function () {
      noms.forEach(function (nom) {
        fleches[nom].setAttribute('transform', 'translate(' + lieu(nom).join(' ') + ')');
        fleches[nom].setAttribute('data-valeur', rangs[nom]);
        fleches[nom].classList.toggle('choisi', choisi === nom);
      });
    };
    const poser = function (nom, rang) {
      if (s.bloquee) return;
      rangs[nom] = rang === null ? '' : String(Math.max(0, Math.min(d.graduations, rang)));
      choisi = nom;
      fleches[nom].classList.remove('faute');
      montrer();
      changer();
    };
    const graduation = function (p) { // la plus proche, si l'on n'est ni trop haut, ni trop bas, ni trop à côté
      const r = Math.max(0, Math.min(d.graduations, Math.round((p[0] - GAUCHE) / pas)));
      return Math.abs(p[1] - AXE) < 48 && Math.abs(p[0] - x(r)) < Math.max(26, pas) ? r : null;
    };
    const fond = MEP.svg('rect', { 'class': 'toucher', width: LARGE, height: HAUT }, s.svg);
    s.glisser(fond, function () {}, function (p, appui, annule) {
      const r = graduation(p);
      if (appui && !annule && r !== null) poser(choisi, r);
    });
    noms.forEach(function (nom) {
      rangs[nom] = '';
      const g = fleches[nom] = dessinerFleche(s.svg, nom, '');
      g.setAttribute('data-champ', nom);
      const prise = MEP.svg('circle', { 'class': 'prise', cy: -POINTE, r: 24 }, g);
      s.taille(function (k) { prise.setAttribute('r', Math.max(24, 24 / k)); });
      s.glisser(g, function (p) {
        const depart = lieu(nom), dx = depart[0] - p[0], dy = depart[1] - p[1];
        choisi = nom;
        montrer();
        return function (q) { // près de la droite, la flèche saute de graduation en graduation : le doigt ne cache pas la pointe
          const bout = [q[0] + dx, q[1] + dy], r = graduation(bout);
          g.setAttribute('transform', 'translate(' + (r === null ? bout.join(' ') : x(r) + ' ' + AXE) + ')');
          g.bout = bout;
        };
      }, function (p, appui, annule) {
        s.svg.append(g); // au-dessus des autres ; jamais pendant le geste : le navigateur lâcherait le doigt
        if (appui || annule) { montrer(); return; }
        poser(nom, graduation(g.bout)); // lâchée ailleurs : retour au départ
      });
    });
    const decaler = function (sens) { poser(choisi, rangs[choisi] === '' ? 0 : Number(rangs[choisi]) + sens); };
    if (noms.length > 1) s.bas.append(MEP.html('span', { 'class': 'mode' }, 'Le point choisi est entouré.'));
    s.bouton('◄', 'Une graduation vers la gauche', function () { decaler(-1); });
    s.bouton('►', 'Une graduation vers la droite', function () { decaler(1); });
    s.noeud.position = function (rang) { return s.ecran(x(rang), AXE); };
    s.noeud.prise = function (nom) { const l = lieu(nom); return s.ecran(l[0], l[1] - POINTE); };
    montrer();
    return {
      elements: { droite: s.noeud }, ou: 'consigne',
      lire: function () { return Object.assign({}, rangs); },
      clavier: function (e) {
        if (s.bloquee || !/^Arrow(Left|Right)$/.test(e.key)) return false;
        decaler(e.key === 'ArrowLeft' ? -1 : 1);
        return true;
      },
      marquer: function (fautes) { fautes.forEach(function (n) { if (fleches[n]) fleches[n].classList.add('faute'); }); },
      corriger: function (bonnes) { // la flèche de l'élève passe sous la droite, barrée ; la bonne est verte
        choisi = null;
        noms.forEach(function (nom) {
          const juste = rangs[nom] === bonnes[nom], g = fleches[nom];
          g.classList.remove('faute');
          g.classList.add(juste ? 'bon' : 'corrige');
          if (!juste && rangs[nom] !== '') {
            const a = dessinerFleche(s.svg, nom, 'refuse');
            s.svg.insertBefore(a, g);
            a.setAttribute('transform', 'translate(' + lieu(nom).join(' ') + ')');
            MEP.svg('path', { d: 'M-15 ' + (POINTE + 15) + 'L15 ' + (POINTE - 15), 'class': 'barre' }, a);
          }
          rangs[nom] = bonnes[nom];
        });
        montrer();
      },
      bloquer: s.bloquer
    };
  };
  MEP.saisies.droite.manipulable = true;

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
