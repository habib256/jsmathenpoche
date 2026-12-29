/*
 * tests/demos/demo128.js — Thalès rédigé ligne par ligne, en plusieurs temps
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const modele = q => MEP.modeleThales({ petit: 'AMN', grand: 'ABC', valeurs: { AM: q.v[0], AB: q.v[1], AC: q.v[2], BC: q.v[3] }, cherche: ['MN'] }, { lignes: ['paralleles', 'rapports', 'nombres', 'calcul', 'resultat'] });
  const exo = {
    id: 'demo128',
    titre: 'Calculer une longueur avec Thalès',
    questions: 5,
    essais: 2,
    modules: ['demonstration'],
    remarques: { vide: 'Il faut compléter cette ligne !', incomplet: 'Il reste des cases vides !', ecriture: 'Une réponse est mal écrite !' },
    messages: { faux: 'Regarde les cases entourées de tirets !' },
    tirer: (numero, alea) => { const a = alea.entier(2, 5); return { v: [a, a + alea.entier(1, 4), alea.entier(6, 12), alea.entier(6, 12)].map(String) }; },
    consigne: q => 'M est sur [AB], N est sur [AC] et (MN) est parallèle à (BC). AM = ' + q.v[0] + ' cm, AB = ' + q.v[1] + ' cm, AC = ' + q.v[2] + ' cm et BC = ' + q.v[3] + ' cm. Calcule MN.',
    temps: q => modele(q).temps({ messages: { faux: 'Regarde les cases entourées de tirets !' } }),
    aide: zone => { zone.append(MEP.html('p', {}, 'Avec RS/RU = ST/UV, on calcule ST par ST = RS × UV ÷ RU.')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
