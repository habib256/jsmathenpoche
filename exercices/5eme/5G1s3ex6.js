/*
 * 5G1s3ex6.js — « Symétrique de ton triangle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G5', 'exercices/communs/5G1', 'exercices/communs/5G1construire']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const gc = MEP.gc, L = 720, H = 420, LOIN = 60; // comme dans l'original : plus de 2 cm entre deux sommets, et entre un sommet et son symétrique (1 cm jusqu'au centre)
    const pose = function (r, n) { const o = r ? gc.pointsPoses(r).filter(function (t) { return t.nom === n; })[0] : null; return o ? o.p : null; };
    const tous = function (q) { return q.noms.concat([q.nomO], q.nomsImages); };
    const choix = function (q, r) { const l = q.noms.map(function (n) { return pose(r, n); }), O = pose(r, q.nomO); return O && l.every(Boolean) ? { points: l, O: O, images: l.map(function (p) { return gc.image(p, O); }) } : null; };
    const proches = function (q, r) { // deux points de départ trop près l'un de l'autre
      const n = q.noms.concat([q.nomO]);
      for (let i = 0; i < 4; i++) for (let k = i + 1; k < 4; k++) if (gc.dist(pose(r, n[i]), pose(r, n[k])) < (k === 3 ? LOIN / 2 : LOIN)) return [n[i], n[k]];
      return null;
    };
    const possible = function (c) { return c.images.every(function (p) { return p[0] >= 6 && p[1] >= 6 && p[0] <= L - 6 && p[1] <= H - 6; }); };
    const manque = function (q, r) { return tous(q).filter(function (n) { return !pose(r, n); }); };
    const exo = Object.assign(gc.triangle({ methode: 'regle' }), {
      id: '5G1s3ex6',
      titre: 'Symétrique de ton triangle',
      // Sept noms ; points, O et images : un exemple, montré si les points de l'élève ne permettent pas la construction.
      tirer: function (numero, alea) {
        let q;
        do { q = gc.tirerTriangle(alea, { cote: 0, min: 75, max: 195 }); } while (!MEP.g5.ecartes(q.points, LOIN + 5));
        const l = alea.lettres(7);
        return Object.assign(q, { noms: l.slice(0, 3), nomsImages: l.slice(3, 6), nomO: l[6], methode: 'regle' });
      },
      remarques: {
        vide: 'Il faut placer tous les points !',
        incomplet: function (q, r) { const m = manque(q, r); return 'Je ne vois pas ' + (m.length > 1 ? 'les points ' : 'le point ') + MEP.g5.liste(m) + ' !'; },
        pres: function (q, r) { const p = proches(q, r); return 'Les points ' + p[0] + ' et ' + p[1] + ' sont trop près l’un de l’autre ! Ce serait trop facile !'; },
        aplati: function (q) { return 'Les points ' + MEP.g5.liste(q.noms) + ' sont presque alignés : ce n’est pas un triangle !'; },
        hors: 'Attention, la position de tes points ne te permet pas de faire la figure ! Le symétrique sortirait de la feuille.'
      },
      verifier: function (q, r) {
        if (!r || !r.gestes || !gc.pointsPoses(r).length) return 'vide';
        if (manque(q, r).length) return 'incomplet';
        if (proches(q, r)) return 'pres';
        const c = choix(q, r);
        if (MEP.g5.hauteur(c.points) < 30) return 'aplati';
        if (!possible(c)) return 'hors';
        return gc.jugerTriangle(q.nomsImages.map(function (n) { return pose(r, n); }), Object.assign({}, q, c), gc.TOL, gc.PRESQUE);
      },
      consigne: function (q) {
        const g = MEP.g5, h = MEP.html;
        return [h('p', {}, 'Place les sept points comme tu le souhaites, afin que les points ' + g.liste(q.nomsImages) + ' soient les symétriques respectifs des points ' + g.liste(q.noms) + ' par rapport au point ' + q.nomO + '.'),
          h('p', {}, 'Commence par ton triangle ' + q.noms.join('') + ' et par le centre ' + q.nomO + '.')];
      },
      objets: function () { return []; },
      // Sans la feuille de l'élève : l'exemple, tout placé.
      etapes: function (q) {
        const point = function (p, n) { return { type: 'point', p: p, nom: n }; }, cotes = function (t) { return gc.cotes(t).map(function (c) { return { type: 'segment', a: c[0], b: c[1] }; }); };
        return [{ texte: 'Voici un exemple : on choisit le triangle ' + q.noms.join('') + ' et le centre ' + q.nomO + ', loin des bords.', cacher: ['regle', 'requerre', 'compas'], objets: cotes(q.points).concat(q.points.map(function (p, i) { return point(p, q.noms[i]); }), [point(q.O, q.nomO)]) },
          { texte: 'On place les symétriques : ' + q.nomO + ' est le milieu de chacun des segments ' + MEP.g5.liste(q.noms.map(function (n, i) { return '[' + n + q.nomsImages[i] + ']'; })) + '.', objets: cotes(q.images).concat(q.images.map(function (p, i) { return point(p, q.nomsImages[i]); })) }];
      },
      figure: function (q, zone) {
        return gc.feuille(zone, { outils: ['crayon', 'gomme', 'regle', 'requerre', 'compas'], objets: [], noms: tous(q), etapes: function (lu) {
          const c = lu && !manque(q, lu).length && !proches(q, lu) ? choix(q, lu) : null;
          if (!c || !possible(c)) return exo.etapes(q);
          const moi = Object.assign({}, q, c), l = c.points.reduce(function (t, p, i) { return t.concat(gc.etapesPoint('regle', p, c.O, c.images[i], q.noms[i], q.nomO, q.nomsImages[i])); }, []);
          return l.concat([{ texte: 'Le triangle ' + moi.nomsImages.join('') + ' est le symétrique du triangle ' + moi.noms.join('') + ' par rapport à ' + q.nomO + '.', cacher: ['regle', 'requerre', 'compas'], objets: gc.cotes(c.points).concat(gc.cotes(c.images)).map(function (s) { return { type: 'segment', a: s[0], b: s[1] }; }) }]);
        } });
      },
      aide: function (zone) {
        gc.aideConstruction(zone, 'regle', true);
        zone.append(MEP.html('p', {}, 'Place d’abord ton triangle d’un côté de la feuille et le centre vers le milieu : son symétrique aura la place de l’autre côté. Écarte bien tes points, d’au moins 2 cm.'));
      }
    });
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
