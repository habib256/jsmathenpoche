/*
 * 4G1s1ex1.js — « Vocabulaire du triangle rectangle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const NOMS = { hyp: 'l’hypoténuse', droit: 'un côté de l’angle droit', quelconque: 'un côté quelconque' };

  const exo = {
    id: '4G1s1ex1',
    titre: 'Vocabulaire du triangle rectangle',
    essais: 1,
    modules: ['nombres', 'figures', 'choix', 'exercices/communs/6G3figures', 'exercices/communs/4G1commun'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    messages: { faux: 'Faux !', code: 'Rien n’indique que ce triangle est rectangle !', oppose: 'Faux ! Repère d’abord le sommet de l’angle droit.' },
    // Cas 1 à 5 : une figure ; cas 6 à 10 : un texte. Chacun sort une fois dans la partie.
    preparer: function (alea) { return alea.melange([1, 2, 3, 4, 5]).concat(alea.melange([6, 7, 8, 9, 10])); },
    tirer: function (numero, alea, partie) {
      const g = MEP.g41, cas = partie.serie[numero - 1], l = MEP.g3.lettres(alea, 3, 3), droit = cas <= 3 ? cas - 1 : cas >= 6 && cas <= 8 ? cas - 6 : -1;
      const rang = alea.entier(0, 2), q = { cas: cas, l: l, droit: droit, cote: G(l, rang) };
      q.attendu = droit < 0 ? 'quelconque' : rang === droit ? 'hyp' : 'droit';
      if (cas <= 5) q.points = droit >= 0 ? g.triangleRectangle(alea, droit) : g.trianglePresque(alea, cas - 4);
      else if (droit >= 0) q.forme = alea.un(['rectangle', 'angle']);
      else q.grand = G(l, alea.entier(0, 2));
      q.ordre = alea.melange(Object.keys(NOMS));
      return q;
    },
    verifier: function (q, r) { return !r ? 'vide' : r === q.attendu ? 'juste' : q.droit < 0 ? 'code' : r === 'quelconque' ? 'faux' : 'oppose'; },
    solution: function (q) { return q.attendu; },
    explication: function (q) {
      const nom = q.l.join('');
      if (q.droit < 0) return (q.cas <= 5 ? 'Aucun angle droit n’est codé' : 'On sait seulement quel est le plus grand côté, et tout triangle qui n’est pas équilatéral peut en avoir un') + ' : on ne peut pas dire que le triangle ' + nom + ' est rectangle, ni parler d’hypoténuse.';
      return 'L’angle droit a pour sommet ' + q.l[q.droit] + '. Le côté opposé, [' + G(q.l, q.droit) + '], est l’hypoténuse ; les deux autres sont les côtés de l’angle droit.';
    },
    consigne: function (q, champ) {
      const nom = q.l.join(''), s = q.l[q.droit], donnee = q.cas <= 5 ? [] : [MEP.g3.phrase(q.droit < 0 ? 'Le plus grand côté du triangle ' + nom + ' est [' + q.grand + '].'
        : q.forme === 'rectangle' ? nom + ' est un triangle rectangle en ' + s + '.' : nom + ' est un triangle tel que ^' + MEP.g41.angle(q.l, q.droit) + '^ = 90°.')];
      return donnee.concat(MEP.html('p', {}, 'Complète : dans le triangle ' + nom + ', [' + q.cote + '] est…'), champ('reponse'));
    },
    saisie: { type: 'choix', choix: function (q) { return q.ordre.map(function (n) { return [n, NOMS[n]]; }); } },
    figure: function (q, zone) {
      if (q.cas > 5) { zone.hidden = true; return; }
      MEP.g3.dessiner(MEP.g3.feuille(zone, [0, 0, 720, 400], 'Triangle ' + q.l.join('') + (q.droit < 0 ? '' : ', angle droit codé en ' + q.l[q.droit])),
        { points: MEP.g41.nommer(q.l, q.points), polygones: [q.l.join('')], droits: q.droit < 0 ? [] : [MEP.g41.angle(q.l, q.droit)] });
    },
    aide: function (zone) {
      MEP.g41.aideVocabulaire(zone);
      zone.append(MEP.html('p', {}, 'Attention : si l’angle droit n’est ni codé ni donné par le texte, on ne sait pas que le triangle est rectangle. Ses côtés sont alors des côtés quelconques.'));
    }
  };
  // Côté opposé au sommet de rang i.
  function G(l, i) { return [l[1] + l[2], l[0] + l[2], l[0] + l[1]][i]; }

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
