/*
 * 4G4s3ex3.js — « Synthèse (calculatrice) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MODULES = ['nombres', 'figures', 'champs', 'formules', 'nombres-reels', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2cosinus', 'exercices/communs/4G4s3cosinus'];
  // 1 : cosinus à calculer ; 0 : angle à trouver. La partie commence à un endroit tiré au hasard.
  const CHOIX = [1, 0, 0, 1, 1, 0, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 1];
  const exo = {
    id: '4G4s3ex3',
    titre: 'Synthèse (calculatrice)',
    questions: 10,
    essais: 2,
    modules: MODULES,
    outils: ['calculatrice-scientifique'],
    calculatrice: { sans: ['sin', 'tan', 'asin', 'atan', 'π', '^', 'inverse', '×10^'] },
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: function (q, r) { return MEP.cos4G4.erreurs(q, r); }, tronque: 'Faux ! Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Faux ! Regarde bien l’arrondi demandé !', confusion: 'Tu confonds cos et cos⁻¹ !' },
    preparer: function (alea) { return { debut: alea.entier(0, 10) }; },
    tirer: function (numero, alea, partie) {
      const K = MEP.cos4G4, debut = partie && partie.serie && partie.serie.debut || 0, cos = CHOIX[debut + numero] === 1, rang = cos ? [2, 1, 3][numero % 3] : numero % 2;
      return K.nouveau(partie, function () {
        let v, calcul;
        do {
          v = cos ? String(K.angle(alea, 1, 89)) : MEP.saisi(MEP.decimal(alea.entier(1, 999), 3));
          calcul = (cos ? 'cos(' : 'acos(') + v + ')';
        } while (v === '0,5' || v === '0,453' || v === '61' || !K.net(calcul, rang));
        return { cle: v, cos: cos, v: v, rang: rang, n: {}, att: { x: K.resultat(calcul, rang, cos ? 'Cosinus' : 'Mesure de l’angle') } };
      });
    },
    confondu: function (q) { return q.cos ? '' : MEP.saisi(MEP.arrondiReel('cos(' + q.v + ')', q.rang)); },
    verifier: function (q, r) { const c = MEP.cos4G4.verifier(q, r); return c !== 'juste' && r && r.x && r.x === exo.confondu(q) ? 'confusion' : c; },
    fautes: function (q, r) { return MEP.cos4G4.fautes(q, r); },
    solution: function (q) { return MEP.cos4G4.solution(q); },
    exemples: function (q) { const x = exo.confondu(q); return (x && x !== MEP.cos4G4.solution(q).x ? [[{ x: x }, 'confusion']] : []).concat(MEP.cos4G4.exemples(q).filter(function (e) { return e[0].x !== x; })); },
    autresJustes: function (q) { return MEP.cos4G4.autresJustes(q); },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(','), max: 7, majuscules: true, champs: function (q) { return MEP.cos4G4.saisie.champs(q); } },
    consigne: function (q, champ) {
      const K = MEP.cos4G4;
      if (q.cos) return [K.p('Avec la calculatrice, réglée en degrés, donne la valeur arrondie de ce cosinus.'), K.p(K.f('cos(' + q.v + '"°") ≈ {x}', champ), K.arrondi(q.rang))];
      return [K.p('Avec la calculatrice, réglée en degrés, donne la valeur arrondie de la mesure de l’angle aigu a.'), K.p('Si ', K.f('cos(a) = ' + q.v), ', alors ', K.f('a ≈ {x}"°"', champ), K.arrondi(q.rang))];
    },
    explication: function (q) {
      const K = MEP.cos4G4;
      if (q.cos) return [K.f('cos(' + q.v + '"°") ≈ ' + MEP.saisi(MEP.reel('cos(' + q.v + ')').tronque(7)) + '…'), ' ; valeur arrondie ' + K.RANGS[q.rang] + ' : ' + K.solution(q).x + '.'];
      return [K.f('acos(' + q.v + ') ≈ ' + MEP.saisi(MEP.reel('acos(' + q.v + ')').tronque(5)) + '…'), ' ; mesure arrondie ' + K.RANGS[q.rang] + ' : ' + K.solution(q).x + '°.'];
    },
    aide: function (zone) {
      const K = MEP.cos4G4;
      zone.append(K.p('Demande-toi d’abord ce que tu connais.'));
      K.liste(zone, [
        ['Tu connais l’angle et tu cherches son cosinus : touche cos. Exemple : cos 61° ≈ 0,485 au millième. C’est un nombre entre 0 et 1.'],
        ['Tu connais le cosinus et tu cherches l’angle : touche cos⁻¹. Exemple : si cos b = 0,453, alors b ≈ 63° à l’unité.']]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
