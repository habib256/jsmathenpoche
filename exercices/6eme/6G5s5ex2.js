/*
 * 6G5s5ex2.js — « Jeu des cinq erreurs »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G5', 'exercices/communs/6G5placer', 'exercices/communs/6G5erreurs']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const g5 = MEP.g5, NOMBRES = ['', 'une erreur', 'deux erreurs', 'trois erreurs', 'quatre erreurs', 'cinq erreurs'];
        const PORTEE = 45; // l'appui choisit l'objet le plus proche, à moins de 45 unités
        const exo = {
          id: '6G5s5ex2',
          titre: 'Jeu des cinq erreurs',
          questions: 5,
          essais: 1,
          modules: ['figures', 'exercices/communs/6G5', 'exercices/communs/6G5placer', 'exercices/communs/6G5erreurs'],
          remarques: { vide: 'Touche une erreur sur la figure 2 !' },
          messages: { rien: 'Non ! Tu n’as pas touché une erreur !', corrigee: 'Non ! Cette erreur a déjà été corrigée !', faux: 'Non ! Tu n’as pas touché une erreur !' },
          // Un dessin et cinq erreurs parmi dix, pour toute la partie.
          preparer: function (alea) { return { scene: alea.entier(0, g5.scenes.length - 1), erreurs: alea.parmi(5, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]) }; },
          // Une erreur trouvée, ou montrée après un appui faux, est corrigée sur le dessin : la question garde celle qui a été traitée.
          tirer: function (numero, alea, partie) {
            const traitees = [];
            partie.precedentes.forEach(function (p) { traitees.push(p.traitee === undefined ? p.restantes[0] : p.traitee); });
            return { scene: partie.serie.scene, corrigees: traitees, restantes: partie.serie.erreurs.filter(function (e) { return traitees.indexOf(e) < 0; }) };
          },
          verifier: function (q, r) {
            if (!r.zone) return 'vide';
            const i = /^\d$/.test(r.zone) ? Number(r.zone) : -1, trouvee = q.restantes.indexOf(i) >= 0;
            q.traitee = trouvee ? i : q.restantes[0];
            return trouvee ? 'juste' : q.corrigees.indexOf(i) >= 0 ? 'corrigee' : i < 0 ? 'rien' : 'faux';
          },
          solution: function (q) { return { zone: String(q.restantes[0]) }; },
          autresJustes: function (q) { return q.restantes.slice(1).map(function (i) { return { zone: String(i) }; }); },
          exemples: function (q) {
            const bon = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(function (i) { return q.restantes.indexOf(i) < 0 && q.corrigees.indexOf(i) < 0; });
            return bon.map(function (i) { return [{ zone: String(i) }, 'faux']; }).concat(q.corrigees.map(function (i) { return [{ zone: String(i) }, 'corrigee']; }), [[{ zone: 'rien' }, 'rien'], [{ zone: '' }, 'vide']]);
          },
          explication: function (q) { return 'Une erreur est maintenant entourée et corrigée sur la figure 2 : ' + g5.direErreur(q.scene, q.restantes[0]) + '.'; },
          consigne: function (q) {
            const n = q.restantes.length;
            return [MEP.html('p', {}, 'La figure 2 devrait être la symétrique de la figure 1 par rapport à la droite (d), mais il reste ' + NOMBRES[n] + '.'),
              MEP.html('p', {}, n > 1 ? 'Touche une des ' + NOMBRES[n] + ' de la figure 2, puis valide.' : 'Touche cette erreur sur la figure 2, puis valide.'),
              MEP.html('p', { 'class': 'mode' }, 'Si un dessin a été oublié, touche l’endroit où il devrait être.'),
              MEP.html('p', { 'class': 'mode' }, 'Au clavier : Tab pour aller sur la figure 2, les flèches, Espace pour choisir, Entrée pour valider.')];
          },
          saisie: [],
          figure: function (q, zone) {
            const L = g5.largeurScene, H = g5.hauteurScene, svg = g5.feuille(zone, L, H, 'Deux figures de part et d’autre de la droite (d) : ' + g5.scenes[q.scene].nom + ' et son symétrique, avec des erreurs');
            const dessin = MEP.svg('g', {}, svg), marques = MEP.svg('g', { 'pointer-events': 'none' }, svg);
            let choix = '', bloque = false;
            g5.dessinerScene(dessin, q.scene, q.restantes);
            const entourer = function (p, couleur, tirets, r) { MEP.svg('circle', { cx: p[0], cy: p[1], r: r, fill: 'none', stroke: couleur, 'stroke-width': 4, 'stroke-dasharray': tirets }, marques); };
            const vider = function (n) { while (n.firstChild) n.removeChild(n.firstChild); };
            const choisir = function (p) { // p : endroit touché, ou zone choisie au clavier
              let mieux = PORTEE, ou = p;
              choix = 'rien';
              g5.scenes[q.scene].objets.forEach(function (o, i) {
                (q.restantes.indexOf(i) >= 0 ? [false, true] : [false]).forEach(function (faux) { const c = g5.centreObjet(q.scene, i, faux), d = g5.dist(p, c); if (d < mieux) { mieux = d; choix = String(i); ou = c; } });
              });
              vider(marques);
              entourer(ou, '#1f4e79', '8 5', 36);
            };
            svg.addEventListener('click', function (e) {
              if (bloque) return;
              const m = svg.getScreenCTM(), p = [(e.clientX - m.e) / m.a, (e.clientY - m.f) / m.d];
              if (p[0] <= L / 2) return; // seule la figure 2 se touche
              choisir(p);
              zones.forEach(function (z) { z.noeud.setAttribute('aria-selected', 'false'); });
            });
            // Clavier : la figure 2 est une liste de zones. Leurs noms ne disent que leur place ; le doigt et la souris passent au travers.
            svg.setAttribute('role', 'group');
            const liste = MEP.svg('g', { role: 'listbox', tabindex: 0, 'data-champ': 'zone', 'aria-label': 'Figure 2. Flèches pour changer de zone, Espace pour choisir, Entrée pour valider.', 'pointer-events': 'none', style: 'outline:none' }, svg);
            const zones = [], repere = MEP.svg('g', { visibility: 'hidden', 'pointer-events': 'none', 'aria-hidden': 'true' }, svg);
            [['#1c2733', 9], ['#ffb02e', 5]].forEach(function (t) { MEP.svg('rect', { rx: 6, fill: 'none', stroke: t[0], 'stroke-width': t[1] }, repere); });
            const rangees = g5.zonesScene(q.scene);
            rangees.forEach(function (r, i) { r.forEach(function (p, j) { zones.push({ p: p, rangee: i, noeud: MEP.svg('circle', { id: 'zone-' + (zones.length + 1), role: 'option', 'aria-selected': 'false', cx: p[0], cy: p[1], r: 26, fill: 'none', 'aria-label': 'rangée ' + (i + 1) + ', place ' + (j + 1) + ' sur ' + r.length }, liste) }); }); });
            let ici = 0;
            const aller = function (i) {
              ici = Math.max(0, Math.min(zones.length - 1, i));
              // Un carré autour du rond du choix, coupé au bord de la feuille : les deux repères restent visibles ensemble.
              const p = zones[ici].p, x = Math.max(L / 2 + 6, p[0] - 45), y = Math.max(6, p[1] - 45);
              [].forEach.call(repere.childNodes, function (n) { n.setAttribute('x', x); n.setAttribute('y', y); n.setAttribute('width', Math.min(L - 6, p[0] + 45) - x); n.setAttribute('height', Math.min(H - 6, p[1] + 45) - y); });
              liste.setAttribute('aria-activedescendant', zones[ici].noeud.id);
            };
            // Haut et bas : la zone la plus proche, à la verticale, dans la rangée voisine.
            const sauter = function (sens) {
              const x = zones[ici].p[0], r = zones[ici].rangee + sens;
              let mieux = ici, ecart = 1e9;
              zones.forEach(function (z, i) { const d = Math.abs(z.p[0] - x); if (z.rangee === r && d < ecart) { ecart = d; mieux = i; } });
              aller(mieux);
            };
            const TOUCHES = { ArrowRight: function () { aller(ici + 1); }, ArrowLeft: function () { aller(ici - 1); }, ArrowDown: function () { sauter(1); }, ArrowUp: function () { sauter(-1); }, Home: function () { aller(0); }, End: function () { aller(zones.length - 1); },
              ' ': function () {
                choisir(zones[ici].p);
                zones.forEach(function (z, i) { z.noeud.setAttribute('aria-selected', String(i === ici)); });
                svg.dispatchEvent(new Event('pointerdown', { bubbles: true })); // comme un appui : la remarque affichée s'efface
              } };
            aller(0);
            liste.addEventListener('focus', function () { repere.setAttribute('visibility', 'visible'); });
            liste.addEventListener('blur', function () { repere.setAttribute('visibility', 'hidden'); });
            liste.addEventListener('keydown', function (e) {
              if (bloque || e.ctrlKey || e.metaKey || e.altKey || !TOUCHES[e.key]) return; // Entrée remonte jusqu'à la page, qui valide
              e.preventDefault();
              TOUCHES[e.key]();
            });
            return {
              lire: function () { return { zone: choix }; },
              corriger: function () { // l'erreur montrée est corrigée et entourée ; le choix de l'élève reste visible, en pointillés
                const i = q.restantes[0];
                vider(dessin);
                g5.dessinerScene(dessin, q.scene, q.restantes.slice(1));
                entourer(g5.centreObjet(q.scene, i, false), '#1d6b32', 'none', 42);
              },
              bloquer: function () {
                bloque = true;
                liste.removeAttribute('tabindex');
                repere.setAttribute('visibility', 'hidden');
                if (q.restantes.indexOf(Number(choix)) >= 0 && choix !== '') { vider(dessin); g5.dessinerScene(dessin, q.scene, q.restantes.filter(function (i) { return i !== Number(choix); })); }
              }
            };
          },
          aide: function (zone) {
            g5.puces(zone, ['Imagine que tu plies la feuille le long de (d) : les deux figures devraient se superposer.', 'Prends les petits dessins de la figure 1 un par un, et cherche leur symétrique dans la figure 2.', 'Pour chacun, vérifie qu’il existe, qu’il est à la même distance de (d) et à la même hauteur, qu’il a la même taille.', 'Vérifie aussi qu’il est retourné : ce qui est tourné vers (d) dans la figure 1 l’est aussi dans la figure 2.']);
          }
        };
        return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
