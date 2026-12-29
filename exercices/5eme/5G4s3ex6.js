/*
 * 5G4s3ex6.js — « Calculer à partir de l’aire »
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
    id: '5G4s3ex6',
    titre: 'Calculer à partir de l’aire',
    essais: 2,
    modules: ['champs', 'nombres', 'surface', 'figures', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires', 'exercices/communs/5G4aires'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !', dixieme: 'Il faut une valeur arrondie au dixième !' },
    messages: { moitie: 'L’aire est la moitié de b × h : pense à multiplier l’aire par 2 !', arrondi: 'Presque ! Vérifie ton arrondi au dixième.' },
    // Questions 1 à 5 : l'aire est donnée, on cherche la base (questions impaires) ou la hauteur. Questions 6 à 10 : on cherche
    // la hauteur relative au côté « cherche », avec le côté « connu » et sa hauteur. 0 : [AB], 1 : [AC], 2 : [BC].
    tirer: function (numero, alea) {
      const q = MEP.aires5.tirerObtus(alea), c = [2, 0, 1][numero % 3];
      return numero < 6 ? Object.assign(q, { genre: numero % 2 ? 'base' : 'hauteur', connu: c, cherche: c }) : Object.assign(q, { genre: 'deux', connu: [1, 2, 0][numero % 3], cherche: [2, 0, 1][numero % 3] });
    },
    // Nombres en millimètres. produit : base × hauteur connues.
    donnees: function (q) {
      const m = MEP.aires5.obtus(q), p = m.cotes[q.connu] * m.hauteurs[q.connu];
      return { m: m, produit: p, attendu: q.genre === 'base' ? m.cotes[q.connu] : q.genre === 'hauteur' ? m.hauteurs[q.connu] : MEP.aires5.arrondir(p, m.cotes[q.cherche]) };
    },
    verifier: function (q, r) {
      const d = exo.donnees(q), P = MEP.aires5;
      if (q.genre === 'deux') return P.verifierDixieme(r, d.attendu, []);
      const lu = P.lire(r);
      return lu.code || (lu.valeur.egale(P.mm(d.attendu)) ? 'juste' : P.piege(lu.valeur, [[MEP.decimal(d.attendu * 5, 2), 'moitie']]));
    },
    solution: function (q) { return MEP.saisi(MEP.aires5.mm(exo.donnees(q).attendu)); },
    exemples: function (q) {
      const d = exo.donnees(q), n = MEP.aires5.mm(d.attendu), s = MEP.saisi(n);
      if (q.genre === 'deux') return MEP.aires5.exemplesDixieme(d.attendu, []);
      return [['0' + s, 'zeros'], [s + ',', 'ecriture'], [MEP.saisi(MEP.decimal(d.attendu * 5, 2)), 'moitie'], [MEP.saisi(n.plus(1000)), 'faux']].concat(n.decimales ? [] : [[s + ',0', 'juste']]);
    },
    explication: function (q) {
      const d = exo.donnees(q), P = MEP.aires5, t = function (n) { return P.mm(n).texte(); }, aire = MEP.decimal(d.produit * 5, 3), double = aire.fois(2).texte();
      const b = d.m.cotes[q.connu], h = d.m.hauteurs[q.connu], c = d.m.cotes[q.cherche];
      if (q.genre !== 'deux') return 'L’aire est la moitié de b × h, donc b × h = 2 × ' + aire.texte() + ' = ' + double + '. La ' + (q.genre === 'base' ? 'base' : 'hauteur') + ' cherchée est ' + double + ' ÷ ' + t(q.genre === 'base' ? h : b) + ' = ' + t(d.attendu) + ', donc ' + P.cm(d.attendu) + '.';
      return 'La base de ' + P.cm(b) + ' et la hauteur de ' + P.cm(h) + ' vont ensemble : b × h = ' + t(b) + ' × ' + t(h) + ' = ' + double + '. C’est le double de l’aire. Avec la base de ' + P.cm(c) + ', le produit est le même. La hauteur cherchée est donc ' + double + ' ÷ ' + t(c) + ', soit environ ' + P.cm(d.attendu) + '.';
    },
    consigne: function (q, champ) {
      const A = MEP.aires, deux = q.genre === 'deux';
      return [A.p(deux ? 'Calcule la longueur marquée d’un « ? », arrondie au dixième.' : 'Sachant que l’aire de ce triangle est ' + A.cm2(MEP.decimal(exo.donnees(q).produit * 5, 3)) + ', calcule la longueur marquée d’un « ? ».'), A.p('La figure n’est pas en vraie grandeur.', 'mode'), A.p(['Longueur : ', champ('reponse'), ' cm'])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 7, etiquette: 'Longueur en centimètres' },
    outils: ['calculatrice'],
    figure: function (q, zone) {
      const m = exo.donnees(q).m, cotes = ['', '', ''], hauteurs = [null, null, null], cm = MEP.aires5.cm;
      cotes[q.connu] = cm(m.cotes[q.connu]); hauteurs[q.connu] = cm(m.hauteurs[q.connu]);
      if (q.genre === 'deux') { cotes[q.cherche] = cm(m.cotes[q.cherche]); hauteurs[q.cherche] = '?'; }
      else (q.genre === 'base' ? cotes : hauteurs)[q.connu] = '?';
      MEP.aires5.dessinerObtus(zone, q, { cotes: cotes, hauteurs: hauteurs }, 'Triangle avec une longueur inconnue marquée « ? »');
    },
    aide: function (zone) {
      const A = MEP.aires;
      MEP.aires5.aideTriangle(zone);
      zone.append(A.p('Si tu connais l’aire et une des deux longueurs :'), A.liste(['b × h est le double de l’aire. Exemple : si l’aire est 21 cm², alors b × h = 42.', 'Si h = 4 cm, alors b = 42 ÷ 4 = 10,5, donc 10,5 cm.']),
        A.p('Un triangle a trois bases et trois hauteurs. Avec chaque base et sa hauteur, on trouve toujours la même aire.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
