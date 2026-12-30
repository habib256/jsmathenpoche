/*
 * 4G4s2ex1.js — « Découverte »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;


  const O = [60, 45], U = 60; // figure d'origine agrandie deux fois : 60 unités pour 1 unité du programme d'origine
  const place = function (x, y) { return ['point', O[0] + U * x, O[1] + U * y]; };
  const K = 5 * U / Math.sqrt(1 + .3 * .3); // D : à 5 unités de O sur la demi-droite [OC)

  const exo = {
    id: '4G4s2ex1',
    titre: 'Découverte',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'figures', 'champs', 'formules', 'choix', 'figure-dynamique', 'exercices/communs/6G3figures', 'exercices/communs/4G1commun', 'exercices/communs/4G4s1triangles'],
    sansFaute: function (q) { return q.numero === 5; }, // comme dans l'original, observer donne toujours le point
    remarques: { rapport: 'Regarde les rapports quand tu tires D : la longueur OD change, mais pas l’angle. Choisis l’autre fin de phrase !', vide: 'Il faut saisir toutes les réponses !', choisir: 'Choisis la fin de la phrase !', placer: 'Déplace d’abord le point !', bouger: 'Déplace les points A et D, et observe les rapports !', autreA: 'Déplace aussi le point A !', autreD: 'Déplace aussi le point D !', ecriture: 'Ta réponse est mal écrite !', double: 'Tu as écrit deux fois le même point !' },
    messages: {
      angle: function (q) { return 'Faux ! L’angle en ' + (q.numero === 1 ? 'A' : 'D') + ' n’est pas droit.'; },
      echange: 'Faux ! Tu as échangé l’hypoténuse et le côté adjacent.', hypotenuse: 'Faux ! Vérifie l’hypoténuse.', adjacent: 'Faux ! Vérifie le côté adjacent.', faux: 'Faux !'
    },
    tirer: function (numero) { return { numero: numero }; },

    /* ---------- Figure : A sur une demi-droite, B et D sur l'autre ---------- */

    figureDe: function (q) {
      const n = q.numero, c = { cache: true, inerte: true };
      const o = { O: place(0, 0), A: place(2, 2.5), Z: ['point', O[0] + (n === 1 ? 640 : 610), O[1] + (n === 1 ? 64 : 183), c], a1: ['demi-droite', 'O', 'A', { style: '1' }], a2: ['demi-droite', 'O', 'Z', { style: '1' }] };
      const mesures = [], long = function (a, b) { mesures.push({ nom: a + b, valeur: function (g) { return g.distance(a, b); }, unite: 'cm', arrondi: 2 }); }, angle = function (nom, a, s, b, cache) { mesures.push({ nom: nom, valeur: function (g) { return g.angle(a, s, b); }, unite: '°', arrondi: 0, visible: !cache }); }, rapport = function (a, b) { mesures.push({ nom: a + '/' + b, valeur: function (g) { return g.distance(a[0], a[1]) / g.distance(b[0], b[1]); }, arrondi: 2 }); };
      if (n === 1) {
        Object.assign(o, { R1: ['point', O[0] + 60, O[1] + 6, c], r: ['segment', 'R1', 'Z', c], B: ['sur', 'r', .33], s: ['segment', 'A', 'B'], m: ['angle', 'B', 'A', 'O', { mesure: 'Angle BAO' }] });
        angle('Angle BAO', 'B', 'A', 'O');
        return { objets: o, mobiles: ['B'], mesures: mesures, titre: 'Demi-droites [OA) et [OB), segment [AB]', conseil: 'Tire le point B.' };
      }
      Object.assign(o, { p1: ['perpendiculaire', 'a1', 'A', c], B: ['intersection', 'p1', 'a2'], s1: ['segment', 'A', 'B'], d1: ['angle', 'B', 'A', 'O', { droit: true }] });
      if (n === 5) Object.assign(o, { D: ['sur', 'a2', K / 610] }); else if (n > 2) o.D = place(K / U, .3 * K / U);
      if (n === 3) {
        Object.assign(o, { R1: ['point', O[0] + 24, O[1] + 30, c], R2: ['point', O[0] + 280, O[1] + 350, c], r: ['segment', 'R1', 'R2', c], E: ['sur', 'r', .5], s2: ['segment', 'E', 'D'], m: ['angle', 'E', 'D', 'O', { mesure: 'Angle EDO' }] });
        angle('Angle EDO', 'E', 'D', 'O');
        return { objets: o, mobiles: ['E'], mesures: mesures, titre: 'Demi-droites [OA) et [OD), segment [ED]', conseil: 'Tire le point E.' };
      }
      long('O', 'B'); long('O', 'A'); angle('Angle AOB', 'A', 'O', 'B'); rapport('OA', 'OB');
      if (n > 3) {
        Object.assign(o, { p2: ['perpendiculaire', 'a2', 'D', c], E: ['intersection', 'p2', 'a1'], s2: ['segment', 'D', 'E'], d2: ['angle', 'O', 'D', 'E', { droit: true }] });
        long('O', 'E'); long('O', 'D'); angle('Angle EOD', 'E', 'O', 'D'); rapport('OD', 'OE');
      }
      o.v = ['angle', 'A', 'O', 'B', { rayon: 34 }];
      const d = { objets: o, mobiles: n === 5 ? ['A', 'D'] : [], mesures: mesures, titre: 'Triangle OAB rectangle en A' + (n > 3 ? ' et triangle ODE rectangle en D' : '') };
      if (n === 5) { // les deux triangles restent sur la feuille, avec un angle ni trop petit, ni trop grand
        d.conseil = 'Tire les points A et D.';
        d.accepte = function (g) {
          return g.existe('B') && g.existe('E') && ['A', 'B', 'D', 'E'].every(function (k) { const p = g.point(k); return p[0] > 20 && p[0] < 700 && p[1] > 20 && p[1] < 400; }) && g.angle('A', 'O', 'B') > 12 && g.angle('A', 'O', 'B') < 75 && g.distance('O', 'A') > 60 && g.distance('O', 'D') > 60 && g.point('A')[1] - O[1] > .3 * (g.point('A')[0] - O[0]);
        };
      }
      return d;
    },
    deplace: function (q, r, n) { const d = exo.figureDe(q), a = MEP.figureDe(d, '').point(n), b = MEP.figureDe(d, r.figure).point(n); return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) > 3; },

    /* ---------- Réponses ---------- */

    solution: function (q) {
      const d = exo.figureDe(q), u = Math.sqrt(41) / 2, tan = 2.5 / 2; // u : longueur OA d'origine
      if (q.numero === 2) return { hyp: 'OB', adj: 'OA' };
      if (q.numero === 4) return { hyp: 'OE', adj: 'OD' };
      if (q.numero === 5) return { figure: MEP.ecrireFigure(d, { A: [O[0] + 170, O[1] + 130], D: 370 / 610 }), fin: 'angle' };
      if (q.numero === 1) { const x = u * u * U / (2 + 2.5 * .1); return { figure: MEP.ecrireFigure(d, { B: (x - 60) / 580 }) }; } // OA · OB = OA²
      const e = K * (1 + .09) / (1 + .3 * tan); // OE · OD = OD²
      return { figure: MEP.ecrireFigure(d, { E: (e - 24) / 256 }) };
    },
    verifier: function (q, r) {
      const n = q.numero, m = MEP.g3.memesLettres;
      if (n === 2 || n === 4) {
        const s = exo.solution(q), l = [r.hyp, r.adj];
        if (!r.hyp || !r.adj) return 'vide';
        if (l.some(function (t) { return !/^[A-Z]{2}$/.test(t); })) return 'ecriture';
        if (l.some(function (t) { return t[0] === t[1]; })) return 'double';
        const h = m(r.hyp, s.hyp), a = m(r.adj, s.adj);
        return h && a ? 'juste' : m(r.hyp, s.adj) && m(r.adj, s.hyp) ? 'echange' : h ? 'adjacent' : a ? 'hypotenuse' : 'faux';
      }
      if (n === 5) { const a = !!r.figure && exo.deplace(q, r, 'A'), d = !!r.figure && exo.deplace(q, r, 'D'); return a && d ? !r.fin ? 'choisir' : r.fin === 'angle' ? 'juste' : 'rapport' : a ? 'autreD' : d ? 'autreA' : 'bouger'; }
      if (!r.figure) return 'placer';
      const g = MEP.figureDe(exo.figureDe(q), r.figure), v = n === 1 ? g.angle('B', 'A', 'O') : g.angle('E', 'D', 'O');
      return Math.abs(v - 90) <= (n === 1 ? .5 : .6) ? 'juste' : 'angle'; // tolérances d'origine
    },
    autresJustes: function (q) { const s = exo.solution(q), r = MEP.g3.retourne; return s.hyp ? [{ hyp: r(s.hyp), adj: r(s.adj) }, { hyp: s.hyp, adj: r(s.adj) }] : []; },
    exemples: function (q) {
      const s = exo.solution(q);
      if (!s.hyp) return [];
      const o = q.numero === 2 ? 'AB' : 'DE';
      return [[{ hyp: s.adj, adj: s.hyp }, 'echange'], [{ hyp: o, adj: s.adj }, 'hypotenuse'], [{ hyp: s.hyp, adj: o }, 'adjacent'], [{ hyp: o, adj: o }, 'faux'], [{ hyp: 'OO', adj: s.adj }, 'double'], [{ hyp: 'O', adj: s.adj }, 'ecriture']];
    },
    consigne: function (q, champ) {
      const n = q.numero, p = MEP.g3.phrase;
      if (n === 1) return p('Déplace le point B pour que le segment [AB] soit perpendiculaire à la demi-droite [OA).');
      if (n === 3) return p('Déplace le point E pour que le segment [ED] soit perpendiculaire à la demi-droite [OD).');
      if (n === 5) return [p('Déplace A et D, et observe les rapports et la mesure de l’angle en O. Puis termine la phrase.'), p('La valeur du rapport dépend…'), champ('fin')];
      const t = n === 2 ? ['OAB', 'A', 'BOA'] : ['ODE', 'D', 'EOD'];
      return [p('Dans le triangle ' + t[0] + ' rectangle en ' + t[1] + ', l’hypoténuse est le segment [{hyp}].', champ), p('Le côté adjacent à l’angle ^' + t[2] + '^ est le segment [{adj}].', champ)];
    },
    saisie: function (q) {
      if (q.numero === 5) return [Object.assign({ type: 'figure-dynamique' }, exo.figureDe(q)), { type: 'choix', groupes: { fin: { choix: [['longueurs', 'des longueurs OA et OD'], ['angle', 'de la mesure de l’angle en O']], etiquette: 'Fin de la phrase' } } }];
      if (q.numero % 2) return Object.assign({ type: 'figure-dynamique' }, exo.figureDe(q));
      return { type: 'champs', touches: q.numero === 2 ? ['A', 'B', 'O'] : ['A', 'B', 'D', 'E', 'O'], majuscules: true, champs: { hyp: { max: 2, etiquette: 'Hypoténuse' }, adj: { max: 2, etiquette: 'Côté adjacent' } } };
    },
    figure: function (q, zone, champ) {
      if (q.numero % 2) { zone.append(champ('figure')); return; }
      return { bloquer: MEP.creerFigure(zone, exo.figureDe(q)).bloquer };
    },
    explication: function (q) {
      return MEP.g3.phrase([
        '[AB] est perpendiculaire à [OA) quand l’angle ^BAO^ mesure 90°.',
        'L’angle droit a pour sommet A : l’hypoténuse est le côté opposé, [OB]. L’autre côté de l’angle ^BOA^ est [OA] : c’est le côté adjacent.',
        '[ED] est perpendiculaire à [OD) quand l’angle ^EDO^ mesure 90°.',
        'L’angle droit a pour sommet D : l’hypoténuse est le côté opposé, [OE]. L’autre côté de l’angle ^EOD^ est [OD] : c’est le côté adjacent.',
        'Les deux triangles ont le même angle en O : les deux rapports sont égaux. Leur valeur ne dépend pas des longueurs, mais de l’angle.'][q.numero - 1]);
    },
    aide: function (zone, c) {
      const G = MEP.g44, t = G.texte, n = c && c.question ? c.question.numero : 1, svg = MEP.g3.feuille(zone, [0, 0, 460, 225], 'M sur une demi-droite d’origine O, N sur l’autre, triangle OMN rectangle en M', 'schema');
      G.tracer(svg, { points: { O: [50, 185], M: [230, 185], N: [230, 50] }, segments: ['OM', 'MN', 'ON'], droits: ['OMN'], angles: { MON: { rayon: 46 } } });
      if (n % 2 && n < 5) { zone.append(t('Deux droites sont perpendiculaires quand elles forment un angle droit, qui mesure 90°. Ici, (MN) est perpendiculaire à (OM).'), t('Déplace le point lentement et surveille la mesure affichée.')); return; }
      if (n < 5) { zone.append(t('Dans le triangle OMN rectangle en M, l’hypoténuse est le côté opposé à l’angle droit : [ON].'), t('Le côté adjacent à l’angle ^MON^ est l’autre côté de cet angle : [OM].')); return; }
      zone.append(t('Si l’angle en O reste fixe, le rapport de OM à ON ne dépend pas de la position de M :'), MEP.html('p', {}, [MEP.formule('3/5 = {a}/{b} = {c}/9 = 0,6'.replace('{a}', '4,5').replace('{b}', '7,5').replace('{c}', '5,4'))]),
        t('Si l’angle en O change, le rapport change aussi. Par exemple, avec OM = 3 :'), MEP.html('p', {}, [MEP.formule('3/4 = 0,75'), ' ; ', MEP.formule('3/6 = 0,5')]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
