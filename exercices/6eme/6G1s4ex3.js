/*
 * 6G1s4ex3.js — « Mesurer un rayon ou un diamètre (règle) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const L = 720, H = 420;

  const exo = {
    id: '6G1s4ex3',
    titre: 'Mesurer un rayon ou un diamètre (règle)',
    essais: 2,
    modules: ['nombres', 'instruments', 'exercices/communs/6G1'],
    styles: ['instruments'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ta réponse est mal écrite !' },
    messages: {
      diametre: 'Tu as donné le diamètre : on demande le rayon !', rayon: 'Tu as donné le rayon : on demande le diamètre !',
      unite: 'Attention à l’unité : la réponse est demandée en centimètres !', faux: 'Faux !'
    },
    // Question impaire : rayon ; question paire : diamètre. Un cercle de plus toutes les deux questions. r en unités : 3 pour 1 mm.
    tirer: function (numero, alea) {
      const n = Math.ceil(numero / 2);
      for (;;) {
        const cercles = [];
        for (let e = 0; cercles.length < n && e < 300; e++) {
          const r = 3 * alea.entier(25, 35), c = [alea.entier(20 + r, L - 20 - r), alea.entier(20 + r, H - 20 - r)];
          if (cercles.every(function (k) { return MEP.g1.dist(k.c, c) >= 60; })) cercles.push({ c: c, r: r });
        }
        const k = cercles[n - 1]; // le bout gauche du diamètre reste loin des autres cercles : la règle n’est pas attirée par une intersection ni par un centre
        if (cercles.length === n && cercles.slice(0, -1).every(function (o) { const d = MEP.g1.dist([k.c[0] - k.r, k.c[1]], o.c); return d >= 15 && Math.abs(d - o.r) >= 15; })) return { rayon: numero % 2 === 1, cercles: cercles, noms: alea.lettres(n) };
      }
    },
    cercle: function (q) { return q.cercles[q.cercles.length - 1]; },
    mm: function (q) { return exo.cercle(q).r / 3 * (q.rayon ? 1 : 2); },
    verifier: function (q, r) {
      const lu = MEP.lireNombre(r && r.texte || ''), mm = exo.mm(q);
      if (lu.code === 'vide') return 'vide';
      if (!lu.valeur) return 'ecriture';
      const pres = function (n) { const e = lu.valeur.moins(MEP.decimal(n, 1)); return (e.signe() < 0 ? e.oppose() : e).compare('0,1') <= 0; }; // à 1 mm près, comme dans l'original
      if (pres(mm)) return 'juste';
      if (q.rayon ? pres(2 * mm) : pres(mm / 2)) return q.rayon ? 'diametre' : 'rayon';
      return lu.valeur.egale(mm) ? 'unite' : 'faux';
    },
    solution: function (q) { return MEP.saisi(MEP.decimal(exo.mm(q), 1)); },
    etapes: function (q) {
      const k = exo.cercle(q), n = q.noms[q.cercles.length - 1], t = MEP.decimal(exo.mm(q), 1).texte(), x = k.c[0] - (q.rayon ? 0 : k.r);
      return [{ texte: q.rayon ? 'Le zéro est sur le centre ' + n + '. Le bord de la règle coupe le cercle à la graduation ' + t + '.' : 'Le zéro est sur le cercle et le bord de la règle passe par le centre ' + n + '. De l’autre côté, on lit ' + t + '.',
        instruments: { regle: { x: x, y: k.c[1], rotation: 0 } }, objets: [{ type: 'segment', a: [x, k.c[1]], b: [k.c[0] + k.r, k.c[1]] }], garder: true }]; // la règle montre la mesure
    },
    explication: function (q) { return MEP.g1.riche((q.rayon ? 'Le rayon' : 'Le diamètre') + ' du cercle (C' + q.cercles.length + ') mesure ' + MEP.decimal(exo.mm(q), 1).texte() + ' cm.' + (q.rayon ? '' : ' C’est le double du rayon.')); },
    consigne: function (q, champ) { return MEP.g1.riche('Mesure le ' + (q.rayon ? 'rayon' : 'diamètre') + ' du cercle (C' + q.cercles.length + ') : ').concat(champ('reponse'), ' cm (réponse au millimètre près)'); },
    saisie: { type: 'champs', max: 5, touches: '1234567890'.split('').concat(',') },
    figure: function (q, zone) {
      const g1 = MEP.g1, obstacles = q.cercles.map(function (k) { return { c: k.c, r: k.r }; }), objets = [];
      q.cercles.forEach(function (k) { obstacles.push({ p: k.c }); });
      q.cercles.forEach(function (k, i) {
        const l = [], p = g1.placer(g1.autour(k.c, 20), obstacles.filter(function (o) { return o.p !== k.c; }), [0, 0, L, H], 19);
        obstacles.push({ p: p });
        objets.push({ type: 'point', p: k.c, nom: q.noms[i], lettre: [p[0] - k.c[0], p[1] - k.c[1]] });
        [20, -20].forEach(function (d) { for (let a = 0; a < 360; a += 10) l.push(MEP.polaire(k.c[0], k.c[1], k.r + d, a - 45)); });
        const n = g1.placer(l, obstacles, [6, 0, L - 6, H], 20), a = MEP.polaire(k.c[0], k.c[1], k.r, -45); // le plan place les noms depuis ce point
        obstacles.push({ p: n }, { a: [n[0] - 14, n[1]], b: [n[0] + 14, n[1]] });
        objets.push({ type: 'cercle', centre: k.c, rayon: k.r, classe: 'teinte' + i, nom: '(C' + (i + 1) + ')', lettre: [n[0] - a[0], n[1] - a[1]] });
      });
      zone.append(MEP.html('style', {}, g1.TEINTES.map(function (t, i) { return '.plan .teinte' + i + ' .trace{stroke:' + t + '}.plan .teinte' + i + ' .lettre{fill:' + t + '}'; }).join('')));
      const plan = MEP.creerPlan(zone, { outils: ['regle'], actif: 'regle', aimants: { point: 7 }, instruments: { regle: { x: 130, y: 355, rotation: 0 } }, objets: objets });
      g1.indices(zone);
      return { lire: function (texte) { return { texte: texte, plan: plan.lire() }; }, corriger: function () { plan.animer(exo.etapes(q)); }, bloquer: plan.bloquer };
    },
    aide: function (zone) {
      const h = MEP.html, g1 = MEP.g1, svg = g1.feuille(zone, 520, 175, 'Règle posée sur un cercle de centre E, le zéro sur E ; le cercle coupe le bord à 2,8', 'schema');
      g1.cercle(svg, [120, 86], 84);
      MEP.dessinerInstrument('regle', MEP.svg('g', { transform: 'translate(120 86) scale(.85)' }, svg));
      g1.cercle(svg, [120, 86], 84, { 'stroke-dasharray': '5 4' });
      MEP.trait([120, 86], [204, 86], svg);
      MEP.croix(120, 86, svg); MEP.lettre(120, 64, 'E', svg);
      zone.append(h('p', {}, 'Rayon : distance du centre à un point du cercle. Pose le zéro de la règle sur le centre, puis lis la graduation où le bord coupe le cercle. Le rayon est ici de 3,3 cm.'),
        h('p', {}, 'Diamètre : distance entre deux points du cercle, en passant par le centre. Pose le zéro sur le cercle, fais passer le bord par le centre et lis de l’autre côté. Le diamètre est le double du rayon : ici 6,6 cm.'),
        h('p', {}, 'Repère bien le cercle demandé : son nom est écrit à côté du trait.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
