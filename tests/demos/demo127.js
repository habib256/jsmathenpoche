/*
 * tests/demos/demo127.js — rédactions de Pythagore et du cosinus à compléter
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const modele = q => q.cos ? MEP.modeleTrigo({ triangle: q.t, droit: q.t[0], angle: q.t[1], cherche: q.cherche, mesure: q.angle, valeurs: q.valeurs, ordre: q.ordre }) : MEP.modelePythagore({ triangle: q.t, droit: q.t[0], cherche: q.cherche, valeurs: q.valeurs });
  const exo = {
    id: 'demo127',
    titre: 'Rédiger un calcul de longueur ou d’angle',
    questions: 5,
    essais: 2,
    modules: ['demonstration'],
    remarques: { vide: 'Il faut compléter la rédaction !', incomplet: 'Il reste des cases vides !', ecriture: 'Une réponse est mal écrite !' },
    messages: { faux: (q, r) => MEP.direFautes(modele(q).analyser(r).nombre) },
    tirer: (numero, alea) => {
      const l = alea.lettres(3), t = l.join ? l.join('') : l, a = alea.entier(3, 9), b = alea.entier(3, 9), v = {}, cas = numero % 4, ordre = alea.melange([0, 1, 2, 3]);
      if (cas === 1) { v[t[0] + t[1]] = String(a); v[t[0] + t[2]] = String(b); return { t: t, cherche: t[1] + t[2], valeurs: v }; }
      if (cas === 2) { v[t[1] + t[2]] = String(a + b); v[t[0] + t[2]] = String(b); return { t: t, cherche: t[0] + t[1], valeurs: v }; }
      v[t[0] + t[1]] = String(a);
      if (cas === 3) return { cos: true, t: t, cherche: 'hypotenuse', angle: String(alea.entier(20, 70)), valeurs: v, ordre: ordre };
      v[t[1] + t[2]] = String(a + b);
      return { cos: true, t: t, cherche: 'angle', valeurs: v, ordre: ordre };
    },
    verifier: (q, r) => modele(q).analyser(r).code,
    fautes: (q, r) => modele(q).analyser(r).fautes,
    solution: q => modele(q).solution,
    explication: q => modele(q).explication,
    consigne: (q, champ) => { const t = q.t, v = Object.keys(q.valeurs).map(n => n + ' = ' + q.valeurs[n] + ' cm'); return [q.t + ' est un triangle rectangle en ' + t[0] + ' : ' + v.join(', ') + (q.angle ? ' et l’angle de sommet ' + t[1] + ' mesure ' + q.angle + '°' : '') + '. Calcule ' + (!q.cos ? q.cherche : q.angle ? t[1] + t[2] : 'l’angle de sommet ' + t[1]) + '.', modele(q).dessin(champ)]; },
    saisie: q => modele(q).saisie,
    exemples: q => { const s = modele(q).solution; return [[Object.assign({}, s, { s: s.t[1] }), 'faux'], [Object.assign({}, s, { r: s.r + ',' }), 'ecriture']]; },
    aide: zone => { zone.append(MEP.html('p', {}, 'Commence par l’hypoténuse : c’est le côté opposé à l’angle droit. Écris l’égalité avec les noms, puis remplace ce que tu connais.')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
