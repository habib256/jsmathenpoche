/*
 * 5N6s3ex5.js — « Au rapporteur »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.stats.T(n); };
  // Fabriqués au premier usage : 5N6commun.js n'est pas encore chargé à la lecture de ce fichier.
  let problemes = null;
  const fabriquer = function () {
    const S = MEP.stats;
    return [
      S.angles({ angle: 360, tableau: 'complet', ligne: 'Effectif', noms: ['Demi-pensionnaires', 'Externes', 'Internes'], phrase: 'Le tableau représente la répartition des élèves d’un collège suivant leur régime.', tirer: function (alea) { return S.repartir(alea, 360, 250, 850, [30, 60], 85); } }),
      S.angles({ angle: 180, tableau: 'complet', ligne: 'Dépenses (€)', noms: ['Transport', 'Hébergement', 'Visites'], phrase: 'Le tableau donne la répartition des dépenses d’un touriste lors d’un voyage.', tirer: function (alea) { return S.repartir(alea, 180, 1000, 1600, [40, 60], 75); } }),
      S.angles({ angle: 360, tableau: 'complet', ligne: 'Visiteurs', noms: ['Site A', 'Site B', 'Site C'], phrase: 'Le tableau indique le nombre de visiteurs, pendant une journée, dans trois grands sites touristiques.', tirer: function (alea) { return S.repartir(alea, 360, 2000, 6000, [40, 60], 75); } }),
      S.angles({ angle: 180, tableau: 'complet', ligne: 'Effectif', legende: 'Âge A (ans)', noms: ['A < 30', '30 ≤ A < 40', '40 ≤ A < 50', '50 ≤ A'], phrase: 'Le tableau indique les âges des employés d’une entreprise.', tirer: function (alea) { return S.repartir(alea, 180, 100, 500, [30, 40], 85, [20, 30]); } }),
      S.angles({ angle: 360, tableau: 'complet', ligne: 'Pourcentage', noms: ['Sport', 'Télévision', 'Lecture', 'Autre'], phrase: 'Le tableau indique, en pourcentage, la répartition du temps de loisirs de Jérôme.', tirer: S.cent })
    ];
  };

  /* ---------- Le diagramme, à construire avec le rapporteur ---------- */

  const RAYON = 160, X = 250, Y = 250, POIGNEE = 226; // les ronds sont hors du rapporteur, dont le rayon est 200
  const LETTRES = 'ABCD', demi = function (q) { return q.rang % 2 === 1; }, tour = function (q) { return demi(q) ? 180 : 360; };
  const noms = function (q) { return exo.liste[q.rang].noms; };
  const parts = function (q) { const t = MEP.stats.somme(q.n); return q.n.map(function (v) { return tour(q) * v / t; }); };
  // Le diagramme commence à gauche pour un demi-disque, en haut pour un disque, et tourne comme les aiguilles d'une montre.
  const direction = function (q, d) { return (demi(q) ? 180 : -90) + d; };

  const dessiner = function (q, zone) {
    const n = q.n.length, svg = MEP.svg('svg', { viewBox: '0 0 500 ' + (demi(q) ? 290 : 500), 'class': 'mobile avec-commandes' }, zone), scene = MEP.svg('g', { id: 'scene' }, svg);
    let bornes = [0].concat(q.n.map(function (v, i) { return (i + 1) * tour(q) / n; })), touche = false, choisi = 1, bloque = false, mesures = false;
    const secteurs = q.n.map(function (v, i) { return MEP.svg('path', { 'class': 'contour part' + i }, scene); });
    const outils = MEP.html('div', { 'class': 'outils', style: 'flex:1 1 300px', role: 'group', 'aria-label': 'Tourner le rapporteur' }), commandes = MEP.html('div', { 'class': 'commandes', style: 'margin-right:10px' });
    const rapporteur = MEP.creerRapporteur(svg, scene, { largeur: 500, hauteur: demi(q) ? 290 : 500, position: demi(q) ? [240, 275] : [215, 455], cible: [X, Y] }, outils);
    const cotes = MEP.svg('g', { 'class': 'cotes' }, scene), lettres = MEP.svg('g', {}, svg);
    const loupe = svg.querySelector('.loupe');
    const legende = MEP.html('p', {}), poignees = [], point = function (r, d) { return MEP.polaire(X, Y, r, direction(q, d)); };

    const montrer = function () {
      secteurs.forEach(function (s, i) {
        const a = point(RAYON, bornes[i]), b = point(RAYON, bornes[i + 1]);
        s.setAttribute('d', 'M' + X + ' ' + Y + 'L' + a.join(' ') + 'A' + RAYON + ' ' + RAYON + ' 0 ' + (bornes[i + 1] - bornes[i] > 180 ? 1 : 0) + ' 1 ' + b.join(' ') + 'Z');
      });
      cotes.textContent = '';
      lettres.textContent = '';
      bornes.slice(0, demi(q) ? n + 1 : n).forEach(function (d) { MEP.trait([X, Y], point(213, d), cotes); });
      q.n.forEach(function (v, i) { // une part étroite ne porte que sa lettre, loin du centre
        const mesure = bornes[i + 1] - bornes[i], etroite = mesure < 45, p = point(etroite ? 130 : mesures ? 100 : 62, (bornes[i] + bornes[i + 1]) / 2);
        MEP.texteSvg(lettres, p[0], p[1], LETTRES[i] + (mesures && !etroite ? ' : ' + mesure + '°' : ''), 'lettre');
      });
      legende.textContent = noms(q).map(function (t, i) { return LETTRES[i] + ' : ' + t + (mesures ? ', ' + (bornes[i + 1] - bornes[i]) + '°' : ''); }).join(' ; ');
      poignees.forEach(function (g, i) { g.setAttribute('transform', 'translate(' + point(POIGNEE, bornes[i + 1]).join(' ') + ')'); g.classList.toggle('choisi', choisi === i + 1); });
    };
    const regler = function (k, d) { // entre les deux traits voisins ; au degré près
      if (bloque) return;
      choisi = k;
      touche = true;
      bornes[k] = Math.max(bornes[k - 1] + 1, Math.min(bornes[k + 1] - 1, Math.round(d)));
      montrer();
    };
    const lire = function (e) { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const r = p.matrixTransform(svg.getScreenCTM().inverse()); return ((MEP.direction([X, Y], [r.x, r.y]) - direction(q, 0)) % 360 + 360) % 360; };
    for (let k = 1; k < n; k++) {
      const g = MEP.svg('g', { 'class': 'poignee-part', tabindex: 0, role: 'group', 'data-trait': k, 'aria-label': 'Trait ' + k + '. Flèches gauche et droite : déplacer d’un degré.' });
      const prise = MEP.svg('circle', { 'class': 'prise', r: 24 }, g);
      MEP.svg('circle', { 'class': 'rond', r: 15 }, g);
      MEP.texteSvg(g, 0, 0, k);
      svg.insertBefore(g, loupe);
      poignees.push(g);
      let doigt = null;
      g.addEventListener('pointerdown', function (e) { if (bloque || doigt !== null || e.button) return; e.stopPropagation(); doigt = e.pointerId; g.setPointerCapture(doigt); choisi = k; montrer(); });
      g.addEventListener('pointermove', function (e) {
        if (e.pointerId !== doigt) return;
        let d = lire(e);
        if (demi(q) && d > 180) d = d > 270 ? 0 : 180; // le doigt est passé sous le diamètre
        if (Math.abs(d - bornes[k]) < tour(q) / 2) regler(k, d);
      });
      ['pointerup', 'pointercancel'].forEach(function (t) { g.addEventListener(t, function (e) { if (e.pointerId === doigt) doigt = null; }); });
      g.addEventListener('keydown', function (e) {
        const pas = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
        if (!pas || bloque) return;
        e.preventDefault();
        e.stopPropagation();
        regler(k, bornes[k] + pas);
      });
      const ajuster = function () { const m = svg.getScreenCTM(); if (m && m.a) prise.setAttribute('r', Math.max(20, 24 / m.a)); };
      window.addEventListener('resize', ajuster);
      setTimeout(ajuster, 0);
    }
    [['−', -1, 'reculer d’un degré'], ['+', 1, 'avancer d’un degré']].forEach(function (b) {
      commandes.append(MEP.html('button', { type: 'button', 'class': 'touche', 'aria-label': 'Trait choisi : ' + b[2], clic: function () { regler(choisi, bornes[choisi] + b[1]); } }, b[0]));
    });
    zone.append(MEP.html('p', { 'class': 'mode' }, 'Fais glisser les ronds numérotés pour déplacer les traits ; − et + déplacent le trait choisi d’un degré.'), MEP.html('div', { style: 'display:flex;flex-wrap:wrap;align-items:center' }, [commandes, outils]), legende);
    montrer();
    return {
      lire: function (saisi) { return Object.assign({}, saisi, { angles: touche ? q.n.map(function (v, i) { return bornes[i + 1] - bornes[i]; }).join(' ') : '' }); },
      corriger: function () { // le diagramme juste, avec ses mesures ; en pointillés, les traits de l'élève
        const avant = bornes.slice(1, n);
        let somme = 0;
        bornes = [0].concat(parts(q).map(function (v) { return somme += v; }));
        mesures = true;
        scene.querySelector('.rapporteur').setAttribute('visibility', 'hidden');
        choisi = 0;
        montrer();
        if (touche) avant.forEach(function (d, i) { if (d !== bornes[i + 1]) { const p = point(195, d); MEP.svg('path', { d: 'M' + X + ' ' + Y + 'L' + p.join(' '), style: 'fill:none;stroke:#7f0a0d;stroke-width:3;stroke-dasharray:5 6' }, cotes); } });
      },
      bloquer: function () { bloque = true; rapporteur.bloquer(); }
    };
  };

  const exo = {
    id: '5N6s3ex5',
    titre: 'Au rapporteur',
    questions: 5,
    essais: 2,
    modules: ['rapporteur', 'champs', 'choix', 'nombres', 'tableaux', 'graphiques', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun'],
    outils: ['calculatrice'],
    outilsPour: function (q) { return q.rang > 1 ? ['calculatrice'] : []; }, // comme dans l’original
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !', tableau: 'Il faut commencer par remplir le tableau !', regler: 'Règle aussi les parts du diagramme !' },
    messages: { e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', e4: 'Quatre erreurs !', e5: 'Cinq erreurs !', e6: 'Six erreurs !', diagramme: 'Le tableau est bien rempli, mais le diagramme est faux !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    tirer: function (numero, alea, partie) { return MEP.stats.tirer(exo, numero, alea, partie); },
    consigne: function (q, champ) { return MEP.stats.consigne(exo, q, champ); },
    explication: function (q) { return MEP.stats.explication(exo, q); },
    saisie: function (q) { return MEP.stats.saisie(exo, q); },
    solution: function (q) { return MEP.stats.solution(exo, q); },
    // Réponse : les champs du tableau, et angles, les mesures des parts dans l'ordre ('' si aucun trait n'a bougé).
    reponseJuste: function (q) { return Object.assign(exo.solution(q), { angles: parts(q).join(' ') }); },
    verifier: function (q, r) {
      const code = MEP.stats.verifier(exo, q, r);
      if (code !== 'juste') return r.angles && (code === 'vide' || code === 'incomplet') ? 'tableau' : code;
      return !r.angles ? 'regler' : r.angles === parts(q).join(' ') ? 'juste' : 'diagramme';
    },
    fautes: function (q, r) { return MEP.stats.fautes(exo, q, r); },
    exemples: function (q) {
      const bon = exo.reponseJuste(q), avec = function (o) { return Object.assign({}, bon, o); }, p = parts(q);
      const decaler = function (i, j) { const l = p.slice(); l[i]--; l[j]++; return avec({ angles: l.join(' ') }); };
      return MEP.stats.exemples(exo, q).map(function (e) { return [Object.assign({ angles: '' }, e[0]), e[1] === 'juste' ? 'regler' : e[1]]; }).concat([[decaler(0, 1), 'diagramme'], [decaler(2, 1), 'diagramme'], [avec({ angles: '' }), 'regler'], [avec({ r0: '' }), 'tableau']]);
    },
    regles: function (zone) { MEP.stats.regles(zone); },
    figure: function (q, zone) { return dessiner(q, zone); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('Exemple : sur 40 livres prêtés, 10 sont des romans et 30 sont des bandes dessinées. Le total correspond à 360°.'), liste(['Romans : 10 × 360 ÷ 40 = 90, donc 90°.', 'Bandes dessinées : 30 × 360 ÷ 40 = 270, donc 270°.', 'Pour un diagramme semi-circulaire, on remplace 360 par 180.']));
      const svg = MEP.svg('svg', { viewBox: '-215 -215 430 235', 'class': 'schema', role: 'img', 'aria-label': 'Rapporteur bien placé sur un angle de 40 degrés' }, zone);
      MEP.secteur(0, 0, 62, -40, 40, svg);
      MEP.dessinerRapporteur(svg);
      [0, -40].forEach(function (d) { MEP.trait([0, 0], MEP.polaire(0, 0, 213, d), svg); });
      zone.append(liste(['Remplis d’abord le tableau.', 'Pose le centre du rapporteur au centre du diagramme. Tourne-le pour qu’un zéro soit sur le trait de départ d’une part.', 'Suis la même ligne de graduation jusqu’à la mesure voulue, puis place le trait suivant à cet endroit. Ici, l’angle mesure 40°.', 'Recommence pour la part suivante, à partir du trait que tu viens de placer.', 'Pour un angle de plus de 180°, règle plutôt les autres parts : la dernière sera juste aussi.', 'Le bouton « Loupe » agrandit les graduations.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
