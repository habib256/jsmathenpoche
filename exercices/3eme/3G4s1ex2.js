/*
 * 3G4s1ex2.js — « Triangle et cercle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/3G4s1cercle']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const C = MEP.cercle3G4;
    const depart = function (q) {
      if (q.numero === 4) return { objets: { A: ['point', 270, q.a[1]], B: ['point', 450, q.a[1]], s: ['segment', 'A', 'B'], E: ['point', 40, 390], F: ['point', 40 + 3 * q.d, 390], e: ['segment', 'E', 'F'] }, mobiles: [] };
      return { objets: { A: ['point', 230, q.a[0]], B: ['point', 480, q.a[1]] }, mobiles: ['A', 'B'], accepte: function (g) { return g.distance('A', 'B') > 90; } };
    };
    const condition = function (q) {
      return function (g) {
        if (!g.existe('C')) return 'absent';
        if (g.confondus('C', 'A') || g.confondus('C', 'B') || !g.angleEgal(['A', 'C', 'B'], 90, .5)) return 'droit';
        return q.numero === 5 || Math.abs(g.distance('A', 'C') - 3 * q.d) < 1 ? true : 'longueur';
      };
    };
    return C.exercice({
      id: '3G4s1ex2',
      titre: 'Triangle et cercle',
      tirer: function (numero, alea) { return { numero: numero, d: alea.entier(15, 49), a: numero === 5 ? [alea.entier(190, 260), alea.entier(180, 290)] : [270, alea.entier(200, 220)] }; },
      page: function (q) {
        const n = q.numero, inscrit = C.motPresque(['inscrit'], ['inscri']);
        if (n === 1) return { texte: ['Complète la propriété suivante :', 'Si un triangle est {a} dans un cercle et s’il a pour côté un {b} de ce cercle,', 'alors ce triangle est un triangle rectangle.'], att: { a: inscrit, b: C.mot('diamètre') },
          exp: 'Si un triangle est inscrit dans un cercle et s’il a pour côté un diamètre de ce cercle, alors ce triangle est rectangle.' };
        if (n === 2) return { fig: { objets: { A: ['point', 210, 270], B: ['point', 510, 200], c: ['diametre', 'A', 'B'], C: ['sur', 'c', 250], t: ['polygone', 'A', 'B', 'C'] }, mobiles: ['C'], titre: 'Triangle ABC inscrit dans le cercle de diamètre [AB]', conseil: 'Tu peux tirer le point C.', accepte: function (g) { return g.distance('A', 'C') > 40 && g.distance('B', 'C') > 40; } },
          lettres: ['A', 'B', 'C'], texte: ['Complète la phrase :', 'Le triangle ABC est {a} dans le cercle de diamètre [ {b} ].', 'Donc ce triangle est {c} en {d}.'], att: { a: inscrit, b: C.segment('AB'), c: C.mot('rectangle'), d: C.point('C') },
          exp: 'Le triangle ABC est inscrit dans le cercle de diamètre [AB]. Donc ce triangle est rectangle en C : l’angle droit est en face du diamètre.' };
        if (n === 3) return { lettres: ['A', 'B', 'C'], texte: ['Complète la phrase :', 'Si le triangle ABC est {a} dans le cercle de diamètre [ {b} ],', 'alors ce triangle est rectangle en A.'], att: { a: inscrit, b: C.segment('BC') },
          exp: 'Si le triangle ABC est inscrit dans le cercle de diamètre [BC], alors il est rectangle en A : le diamètre est l’hypoténuse, le côté qui ne contient pas A.' };
        const d = MEP.saisi(MEP.decimal(q.d, 1));
        return {
          figure: {
            saisie: { type: 'figure-dynamique:outils', outils: ['point', 'droite', 'segment', 'milieu', 'cercle', 'compas', 'perpendiculaire', 'intersection', 'nommer'], noms: ['C'], depart: depart(q) },
            verifier: function (r) { return MEP.verifierConstruction(depart(q), r.figure, condition(q)); },
            solution: MEP.ecrireConstruction(n === 4 ? { p1: ['milieu', 'A', 'B'], c1: ['cercle', 'p1', 'A'], c2: ['cercle', 'A', 'E', 'F'], C: ['intersection', 'c1', 'c2', 1] } : { p1: ['milieu', 'A', 'B'], c1: ['cercle', 'p1', 'A'], C: ['sur', 'c1', 300] })
          },
          texte: n === 4 ? ['[AB] est un segment de longueur 6 cm et [EF] est un segment de longueur ' + d + ' cm.', 'Avec les outils, construis un point C tel que le triangle ABC soit rectangle en C et tel que AC = ' + d + ' cm.', 'Tu peux prendre la longueur EF avec le compas.']
            : ['A et B sont deux points du plan.', 'Avec les outils, construis un point C tel que le triangle ABC soit rectangle en C.'],
          exp: n === 4 ? ['ABC est un triangle rectangle en C, donc le point C appartient au cercle de diamètre [AB].', 'AC = ' + d + ' cm, donc C appartient au cercle de centre A et de rayon ' + d + ' cm.', 'Le point C est l’un des deux points d’intersection de ces deux cercles.']
            : 'Il suffit de placer C sur le cercle de diamètre [AB], mais pas en A ni en B : le triangle ABC est alors rectangle en C.'
        };
      },
      depart: function (q) { return depart(q); }, // pour tests/constructions/
      remarques: { vide: 'Il faut compléter la phrase, ou construire le point C !', absent: 'Je ne vois pas le point C ! Donne-lui son nom avec l’outil « Nommer ».' },
      messages: { droit: 'Faux ! Le triangle ABC n’est pas rectangle en C !', longueur: function (q) { return 'Le triangle ABC est rectangle en C, mais [AC] ne mesure pas ' + MEP.saisi(MEP.decimal(q.d, 1)) + ' cm !'; }, deforme: 'C’est juste à l’œil, mais ta construction se défait quand on déplace les points.' },
      aide: function (zone, c) {
        const n = c && c.question ? c.question.numero : 1;
        if (n > 1) zone.append(C.p('Propriété : si un triangle est inscrit dans un cercle et si un de ses côtés est un diamètre de ce cercle, alors ce triangle est rectangle, et ce diamètre est son hypoténuse.'));
        else C.puces(zone, ['Un polygone dont tous les sommets sont sur un cercle a un nom : cherche le mot qui commence comme « inscription ».', 'Une corde qui passe par le centre du cercle a aussi un nom.']);
        const d = MEP.html('div', {}); zone.append(d);
        MEP.creerFigure(d, { objets: { T: ['point', 200, 210], L: ['point', 520, 210], c: ['diametre', 'T', 'L'], M: ['sur', 'c', 240], t: ['polygone', 'T', 'L', 'M'], a: ['angle', 'T', 'M', 'L', { droit: 5 }] }, mobiles: [], titre: 'Triangle TLM, [TL] passe par le centre du cercle' });
        zone.append(C.p('Exemple : M est sur le cercle, et [TL] passe par le centre. Le triangle TLM est rectangle en M.'));
        if (n > 3) C.puces(zone, ['Pour que TLM soit rectangle en M, il suffit donc de placer M sur ce cercle, mais pas en T ni en L.', 'Pour tracer ce cercle : outil « Milieu », puis outil « Cercle ».', 'Outil « Compas » : touche le centre, puis les deux extrémités de l’écartement.']);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
