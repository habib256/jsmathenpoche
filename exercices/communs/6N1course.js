/*
 * 6N1course.js — la course aux nombres (6N1s6) : dix nombres cachés, à effacer du plus grand au plus petit
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// q : { nombres: du plus grand au plus petit, places: [[x, y], …] }
// Réponse : { effaces: ['0', '1', …] rangs des nombres effacés, demandes: appuis de suite sur « Valider » sans avoir fini }
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const LARGE = 720, HAUT = 440, COLONNES = 6, LIGNES = 5, RAYON = 78;
  let parties = 0; // depuis l'ouverture de la page ; rien n'est enregistré

  const C = MEP.course = {
    // Dix cases sur trente, pour que deux nombres ne se touchent jamais.
    places: function (alea) {
      const cases = [];
      for (let i = 0; i < COLONNES * LIGNES; i++) cases.push(i);
      return alea.parmi(10, cases).map(function (i) {
        return [LARGE / COLONNES * (i % COLONNES + .5) + alea.entier(-4, 4), HAUT / LIGNES * (Math.floor(i / COLONNES) + .5) + alea.entier(-12, 12)];
      });
    },
    remarques: {
      vide: 'Efface d’abord les nombres cachés, du plus grand au plus petit !',
      incomplet: function (q, r) { const n = 10 - r.effaces.length; return 'Il reste ' + n + ' nombre' + (n > 1 ? 's' : '') + ' à effacer ! Pour arrêter la partie, touche « Valider » encore une fois.'; }
    },
    messages: { arret: 'Partie arrêtée !' },
    verifier: function (q, r) { return r.effaces.length === 10 ? 'juste' : !r.effaces.length ? 'vide' : r.demandes > 1 ? 'arret' : 'incomplet'; },
    entiere: function () { return { effaces: '0123456789'.split(''), demandes: 1 }; },
    exemples: function () { return [[{ effaces: ['0'], demandes: 2 }, 'arret'], [{ effaces: ['0', '1'], demandes: 1 }, 'incomplet'], [{ effaces: [], demandes: 3 }, 'vide'], [{ effaces: '012345678'.split(''), demandes: 1 }, 'incomplet']]; },
    explication: function (q) { return 'Il fallait les effacer dans cet ordre : ' + q.nombres.map(function (n) { return MEP.nb(n).texte(); }).join(' > ') + '.'; },
    consigne: 'Dix nombres sont cachés. Déplace le cercle pour les voir. Efface-les du plus grand au plus petit, le plus vite possible !',
    regle: function () {
      return MEP.html('ul', {}, ['Glisse le doigt n’importe où : le cercle suit ton mouvement. Un appui à côté du cercle l’amène à cet endroit.',
        'Pour effacer un nombre, touche-le dans le cercle.', 'Quand il n’y a plus de nombre, touche « Valider ».'].map(function (t) { return MEP.html('li', {}, t); }));
    },

    figure: function (q, zone) {
      const h = MEP.html, s = MEP.surface('jeu', 'course', LARGE, HAUT, 'Nombres cachés'), effaces = [], debut = performance.now();
      let x = LARGE / 2, y = HAUT / 2, erreurs = 0, demandes = 0, fin = null;
      parties++;
      const clip = MEP.svg('circle', { r: RAYON }, MEP.svg('clipPath', { id: 'cercle-course' }, MEP.svg('defs', {}, s.svg)));
      const rond = MEP.svg('circle', { 'class': 'halo', r: RAYON }, s.svg);
      const groupe = MEP.svg('g', { 'clip-path': 'url(#cercle-course)' }, s.svg);
      const textes = q.nombres.map(function (n, i) { return MEP.texteSvg(groupe, q.places[i][0], q.places[i][1], MEP.nb(n).texte(), 'lettre'); });
      const bord = MEP.svg('circle', { 'class': 'bord', r: RAYON }, s.svg);
      const dit = h('p', { role: 'status', style: 'min-height:1.4em;margin:4px;font-weight:bold' }), etat = h('p', { style: 'margin:4px' }), temps = h('span', {});
      const secondes = function () { return Math.floor(((fin || performance.now()) - debut) / 1000); };
      const duree = function () { const t = secondes(), m = Math.floor(t / 60); return (m ? m + ' min ' : '') + t % 60 + ' s'; };
      const compter = function () { temps.textContent = ' ; temps écoulé : ' + duree() + '.'; };
      const montrer = function () {
        [clip, rond, bord].forEach(function (c) { c.setAttribute('cx', x); c.setAttribute('cy', y); });
        MEP.vider(etat);
        etat.append('Nombres trouvés : ' + effaces.length + ' sur 10 ; erreurs : ' + erreurs + ' ; partie n° ' + parties, temps);
        s.noeud.setAttribute('data-effaces', effaces.length);
        compter();
      };
      const placer = function (nx, ny) { x = Math.max(0, Math.min(LARGE, nx)); y = Math.max(0, Math.min(HAUT, ny)); montrer(); };
      const horloge = setInterval(compter, 200), arreter = function () { if (!fin) fin = performance.now(); clearInterval(horloge); compter(); };
      // Un nombre se touche s'il est visible, même en partie, dans le cercle.
      const sous = function (p) {
        return q.nombres.map(function (n, i) { return i; }).filter(function (i) {
          const c = q.places[i];
          return effaces.indexOf(String(i)) < 0 && Math.abs(p[0] - c[0]) < 50 && Math.abs(p[1] - c[1]) < 32 && Math.hypot(c[0] - x, c[1] - y) < RAYON + 10;
        })[0];
      };
      const effacer = function (i) {
        if (i !== effaces.length) { erreurs++; dit.textContent = 'Il y a plus grand que ce nombre !'; montrer(); return; }
        effaces.push(String(i));
        textes[i].remove();
        const reste = 10 - effaces.length;
        dit.textContent = reste ? 'Bien joué, plus que ' + reste + ' !' : 'Bravo, tu as trouvé tous les nombres ! Touche « Valider ».';
        if (!reste) arreter();
        montrer();
      };
      const fond = MEP.svg('rect', { 'class': 'toucher', width: LARGE, height: HAUT }, s.svg);
      s.glisser(fond, function (p) {
        const dx = x - p[0], dy = y - p[1];
        demandes = 0;
        zone.dispatchEvent(new Event('pointerdown')); // la remarque affichée s'efface
        return function (r) { placer(r[0] + dx, r[1] + dy); };
      }, function (p, appui, annule) {
        if (!appui || annule) return;
        const i = Math.hypot(p[0] - x, p[1] - y) <= RAYON ? sous(p) : undefined;
        if (i !== undefined) effacer(i); else placer(p[0], p[1]);
      });
      // À la souris, le cercle suit le pointeur, comme dans l'original.
      fond.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse' && !e.buttons && !s.bloquee) { const p = s.point(e); placer(p[0], p[1]); } });
      zone.append(s.noeud, dit, etat);
      dit.textContent = 'Vite… le chrono tourne !';
      montrer();
      return {
        lire: function () { return { effaces: effaces.slice(), demandes: ++demandes }; },
        corriger: function () { groupe.removeAttribute('clip-path'); [rond, bord].forEach(function (c) { c.remove(); }); dit.textContent = 'Voici les nombres que tu n’as pas effacés.'; },
        bloquer: function () { arreter(); s.bloquer(); }
      };
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
