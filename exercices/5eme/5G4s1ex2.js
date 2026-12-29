/*
 * 5G4s1ex2.js — « Conversions »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const exo = {
    id: '5G4s1ex2',
    titre: 'Conversions',
    essais: 2,
    modules: ['champs', 'nombres', 'figures', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G7volumes', 'exercices/communs/6G8aires'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    // Règles de tirage de 6G8s3ex6 ; à partir de la question 5, l'hectare et l'are remplacent hm² et dam².
    tirer: function (numero, alea) {
      const q = MEP.aires.tirerConversion(numero, alea, true);
      if (numero === 1) q.nombre = q.nombre.replace('0,0', '0,').replace('00', '0'); // un chiffre × 0,1, 1 ou 10, comme dans l'original
      if (numero > 4) [q.de, q.vers].forEach(function (u) { u[0] = { 'hm²': 'ha', 'dam²': 'a' }[u[0]] || u[0]; });
      return q;
    },
    // Comme dans l'original, les espaces ne sont pas obligatoires ; mal placées, elles sont signalées.
    ranger: function (r) { const p = r.trim().split(','); if (/^\d{4,}$/.test(p[0])) p[0] = p[0].replace(/\B(?=(\d{3})+$)/g, ' '); return p.join(','); },
    verifier: function (q, r) { return MEP.decimaux.verifier(exo.ranger(r), MEP.decimaux.conversion.resultat(q)); },
    solution: function (q) { return MEP.saisi(MEP.decimaux.conversion.resultat(q)); },
    exemples: function (q) {
      const n = MEP.decimaux.conversion.resultat(q), l = MEP.decimaux.malEcrits(n);
      return l.concat([[n.texte(0, false), 'juste'], [MEP.saisi(n.fois(10)), 'faux'], [MEP.saisi(q.nombre), 'faux']]);
    },
    explication: function (q) {
      const s = [q.de[0], q.vers[0]], n = [];
      if (s.indexOf('ha') >= 0) n.push('1 ha = 1 hm²');
      if (s.indexOf('a') >= 0) n.push('1 a = 1 dam²');
      const t = MEP.decimaux.conversion.explication(q);
      return n.length ? ['Rappel : ' + n.join(' et ') + '. '].concat(t) : t;
    },
    consigne: function (q, champ) { return MEP.decimaux.conversion.consigne(q, champ); },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 16, etiquette: 'Résultat de la conversion' },
    outils: ['conversion-aires'],
    regles: function (zone) { MEP.decimaux.regles(zone); },
    aide: function (zone) {
      MEP.aires.aideTableau(zone, true);
      zone.append(MEP.aires.p('Pour les terrains, on utilise aussi l’are (a) et l’hectare (ha) : 1 a = 1 dam² = 100 m² et 1 ha = 1 hm² = 10 000 m².'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
