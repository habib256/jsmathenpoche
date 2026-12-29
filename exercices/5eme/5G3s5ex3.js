/*
 * 5G3s5ex3.js — « Avec le centre »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const definir = function () {
    const G = MEP.g3, K = MEP.particuliers;
    const TOLERANCE = 10, PAS = 20; // tolérance de l'original : 3 mm environ, un demi-carreau
    // Nom (ordre du contour) et côté donné, question par question.
    const NOMS = [['0123', '01'], ['0123', '23'], ['0123', '30'], ['0132', '01'], ['1023', '23']];
    return G.construire({
      id: '5G3s5ex3',
      titre: 'Avec le centre',
      modules: K.modules,
      remarques: { vide: function (q) { return 'Il faut placer les points ' + G.liste(q.cherches) + ' !'; }, absent: function (q, r) { return G.direManque(G.manquants(r, q.cherches)) + ' ' + G.ordre(q.cherches); } },
      messages: { un: 'Un seul point est bien placé !', inverse: function (q) { return 'Tu as inversé les deux points ' + G.liste(q.cherches) + ' !'; }, faux: 'Faux !' },
      // Questions 1 et 2 : deux figures différentes sur quadrillage ; 3 à 5 : les trois figures, aux instruments.
      preparer: function (alea) { return alea.parmi(2, K.TYPES).concat(alea.melange(K.TYPES)); },
      tirer: function (numero, alea, partie) {
        const type = partie.serie[numero - 1], l = K.lettres(alea, 5), lire = function (t) { return t.split('').map(function (i) { return l[i]; }); }, n = NOMS[numero - 1], grille = numero < 3;
        const q = { type: type, nom: lire(n[0]).join(''), donnes: lire(n[1]), centre: l[4], grille: grille };
        q.cherches = l.slice(0, 4).filter(function (x) { return q.donnes.indexOf(x) < 0; });
        for (;;) {
          const d = alea.parmi(2, [60, 80, 100]), c = [PAS * alea.entier(10, 26), PAS * alea.entier(8, 13)], demi = alea.entier(40, 139) * Math.PI / 360, cote = alea.un([90, 105, 120, 135]);
          const a = type === 'losange' && !grille ? [cote * Math.cos(demi), cote * Math.sin(demi)] : type === 'carre' ? [d[0], d[0]] : d;
          const S = K.sommets(type, a[0], a[1], c, grille ? 0 : -alea.entier(40, 79));
          if (!G.dedans(S, 45)) continue;
          q.P = K.nommer(q.nom, K.melanger(alea, S)); q.P[q.centre] = c;
          return q;
        }
      },
      consigne: function (q) { return 'Place les points ' + G.liste(q.cherches) + ' pour que le quadrilatère ' + q.nom + ' soit un ' + K.NOMS[q.type] + ' de centre ' + q.centre + '.' + (q.grille ? ' Aide-toi du quadrillage.' : ''); },
      plan: function (q) {
        const c = K.centre(q.P, q.nom), m = G.milieu(q.P[q.donnes[0]], q.P[q.donnes[1]]);
        const O = Object.assign(G.point(q.P[q.centre], q.centre), { lettre: G.lettreVers(q.P[q.centre], m) });
        return { outils: q.grille ? ['crayon', 'gomme'] : K.OUTILS.complet, modes: q.grille ? ['point', 'segment'] : ['point', 'segment', 'droite'], noms: q.cherches, objets: G.donnes(q.P, q.donnes, c).concat(O) };
      },
      figure: function (q, zone) {
        const plan = MEP.creerPlan(zone, this.plan(q)), moi = this;
        if (q.grille) { // sous la figure ; la classe le tient à l'écart du placement des noms
          const calque = plan.svg.querySelector('.calque-donnees'), g = MEP.svg('g', { 'class': 'calque-empreintes' });
          let t = '';
          for (let x = 0; x <= 720; x += PAS) t += 'M' + x + ' 0V420';
          for (let y = 0; y <= 420; y += PAS) t += 'M0 ' + y + 'H720';
          MEP.svg('path', { d: t, style: 'fill:none;stroke:#b7c4d1;stroke-width:1' }, g);
          calque.insertBefore(g, calque.firstChild);
        }
        return { lire: plan.lire, corriger: function () { plan.animer(moi.etapes(q)); }, bloquer: plan.bloquer };
      },
      verifier: function (q, r) {
        if (!r.gestes) return 'vide';
        if (G.manquants(r, q.cherches).length) return 'absent';
        const pres = function (n, but) { return G.distance(G.place(r, n), q.P[but]) <= TOLERANCE; }, c = q.cherches, bons = c.filter(function (n) { return pres(n, n); }).length;
        return bons === 2 ? 'juste' : pres(c[0], c[1]) && pres(c[1], c[0]) ? 'inverse' : bons ? 'un' : 'faux';
      },
      etapes: function (q) {
        const P = q.P, O = P[q.centre], e = [];
        q.donnes.forEach(function (n) {
          const x = K.autour(q.nom, n).oppose, t = q.centre + ' est le milieu de [' + n + x + ']';
          if (q.grille) { e.push({ texte: t + '. De ' + q.centre + ' à ' + x + ', on refait le même chemin que de ' + n + ' à ' + q.centre + '.', objets: [G.seg(P[n], P[x]), G.point(P[x], x)] }); return; }
          e.push({ texte: t + ' : on trace la droite (' + n + q.centre + ').', instruments: { regle: G.regle(P[n], O) }, objets: [G.droite(P[n], O, 'regle')] },
            { texte: 'Avec le compas, on reporte la longueur ' + q.centre + n + ' de l’autre côté de ' + q.centre + ' : on obtient ' + x + '.', instruments: { compas: G.compas(O, P[x]) }, objets: [G.arc(O, P[x]), G.point(P[x], x)] });
        });
        return e.concat({ texte: 'On trace le ' + K.NOMS[q.type] + ' ' + q.nom + '.', objets: G.contour(P, q.nom) });
      },
      explication: function (q) {
        const t = q.donnes.map(function (n) { return K.autour(q.nom, n).oppose + ' est le symétrique de ' + n; });
        return 'Le centre ' + q.centre + ' est le milieu des deux diagonales : ' + t.join(' et ') + ' par rapport à ' + q.centre + '.';
      },
      aide: function (zone) {
        const Q = { R: [80, 40], S: [240, 80], T: [240, 160], V: [80, 120], O: [160, 100] }, svg0 = K.dessin(zone, [20, 0, 280, 200], 'Quadrilatère RSTV de centre O sur un quadrillage : de R à O, 4 carreaux vers la droite et 3 vers le bas, puis le même chemin de O à T');
        let t = '';
        for (let x = 20; x <= 300; x += 20) t += 'M' + x + ' 0V200';
        for (let y = 0; y <= 200; y += 20) t += 'M20 ' + y + 'H300';
        MEP.svg('path', { d: t, style: 'fill:none;stroke:#b7c4d1;stroke-width:1' }, svg0);
        MEP.svg('path', { 'class': 'arc', style: 'stroke-width:3', d: 'M80 40H160V100H240V160' }, svg0);
        G.dessiner(svg0, { points: { R: Q.R, O: Q.O, T: Q.T }, tirets: ['RT'], centre: [160, 100], lettres: { O: [-14, 16] } });
        K.p(zone, 'Exemple : RSTV a pour centre O. O est le milieu de la diagonale [RT]. De R à O, on avance de 4 carreaux vers la droite et de 3 vers le bas. On refait le même chemin à partir de O : on arrive en T. On fait pareil avec l’autre diagonale.');
        const D = { R: [60, 70], O: [150, 100], T: [240, 130] }, svg = K.dessin(zone, [20, 30, 270, 130], 'Sans quadrillage : la droite (RO) et un arc de centre O et de rayon OR donnent T');
        MEP.trait([30, 60], [280, 143.3], svg); K.arc(svg, D.O, D.T, 14);
        G.dessiner(svg, { points: D, marques: { RO: 2, OT: 2 }, centre: [150, 160], lettres: { R: [2, -20], O: [2, -20], T: [8, 24] } });
        K.p(zone, 'Sans quadrillage : trace la droite (RO). Avec le compas, prends la longueur OR et reporte-la de l’autre côté de O : tu obtiens T.');
        K.p(zone, 'Les diagonales d’un rectangle ou d’un carré ont la même longueur : le cercle de centre O qui passe par un sommet passe par les quatre. Ce n’est pas vrai pour un losange.');
        K.p(zone, 'Attention à l’ordre des lettres dans le nom : les bouts d’une diagonale ne se suivent pas.');
      }
    });
  };

  // Ces fichiers sont chargés avant l'exercice, qui s'appuie sur eux.
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G3figures', '6G3construire', '5G3particuliers'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/5G3particuliers.js
