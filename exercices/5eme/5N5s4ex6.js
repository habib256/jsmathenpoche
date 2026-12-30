/*
 * 5N5s4ex6.js — « Reconnaître le mouvement uniforme »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.nb(n).texte(); };
  const d = function (n, r) { return MEP.decimal(n, r); };
  const jusqua = function (f, test) { return MEP.fractions.jusqua(f, test); };
  // [unité de temps, unité de distance, graduations possibles en temps, en distance]
  const UNITES = [['s', 'm', [1, 2, 5, 10], [1, 2, 5, 10]], ['min', 'm', [1, 2, 5, 10], [5, 10]], ['min', 'km', [5, 10], [1, 2]], ['h', 'km', [1, 2], [1, 2, 5, 10]]];
  const L = 10, H = 7; // carreaux d'un graphique
  const choix = function (nom) { return function () { return [['1', nom + ' 1'], ['2', nom + ' 2']]; }; };
  // Dernier point du tracé : au bord droit, ou en haut.
  const fin = function (alea, x, y) { return alea.entier(0, 1) ? [L, alea.entier(y, H)] : [alea.entier(x, L), H]; };

  // Graphiques : une droite passant par l'origine, et une courbe ou une ligne avec une pause.
  const graphiques = function (autre, dire) {
    return {
      tirer: function (alea) {
        const u = alea.entier(0, 3);
        return Object.assign({ bonne: alea.entier(1, 2), u: u, pasX: alea.un(UNITES[u][2]), pasY: alea.un(UNITES[u][3]), droite: fin(alea, 5, 3) }, autre(alea));
      },
      texte: function () { return ['Un mobile se déplace. Chaque graphique donne la distance parcourue en fonction de la durée.', 'Quel graphique correspond à un mouvement uniforme ?']; },
      choix: choix('Graphique'), bonne: function (q) { return String(q.bonne); },
      dire: function (q) { return ['Graphique ' + q.bonne + ' : la représentation est une droite qui passe par l’origine du repère. La distance est proportionnelle à la durée, donc le mouvement est uniforme.', 'Graphique ' + (3 - q.bonne) + ' : ' + dire]; },
      figure: function (q, zone) {
        const graduer = function (n, pas) { const l = []; for (let i = 0; i <= n; i++) l.push(String(i * pas)); return l; };
        const boite = MEP.html('div', { style: 'display:flex;flex-wrap:wrap;justify-content:center' });
        zone.append(boite);
        [1, 2].forEach(function (n) {
          const bon = n === q.bonne, c = MEP.html('div', { style: 'flex:1 1 270px;max-width:480px;margin:4px' }, [MEP.html('strong', { style: 'display:block;text-align:center' }, 'Graphique ' + n)]);
          boite.append(c);
          MEP.dessinerQuadrillage(c, {
            colonnes: L, lignes: H, titre: 'Graphique ' + n + (bon ? ' : tracé droit depuis l’origine' : q.pause ? ' : tracé en trois morceaux, dont un horizontal' : ' : tracé courbe depuis l’origine'),
            repere: { x: graduer(L, q.pasX), y: graduer(H, q.pasY), titreX: 'Durée (' + UNITES[q.u][0] + ')', titreY: 'Distance (' + UNITES[q.u][1] + ')' },
            fond: function (g, place) {
              const p = function (v) { return place(v[0], v[1]).join(' '); }, e = q.fin;
              const t = bon ? 'L' + p(q.droite) : q.pause ? 'L' + p(q.pause) + 'L' + p([q.pause[2], q.pause[1]]) + 'L' + p(e) : 'Q' + p([e[0] / 2, e[1] * q.creux / 10]) + ' ' + p(e);
              MEP.svg('path', { d: 'M' + p([0, 0]) + t, style: 'fill:none;stroke:#1b4f9c;stroke-width:5;stroke-linejoin:round' }, g);
            }
          });
        });
        return null;
      }
    };
  };
  // Tableaux : x, durées, de 2 à max ; k, distance pour une unité de durée ; k2, valeur fausse, employée dans la colonne j du second tableau.
  const tableaux = function (n, max, tirer) {
    const durees = [];
    for (let i = 2; i <= max; i++) durees.push(i);
    const lignes = function (q, bon) { return q.x.map(function (v, i) { return MEP.nb(v).fois(!bon && i === q.j ? q.k2 : q.k); }); };
    return {
      tirer: function (alea) {
        // La distance parcourue augmente avec la durée, même dans le tableau faux.
        return jusqua(function () {
          return Object.assign({ bonne: alea.entier(1, 2), u: alea.un([0, 1, 3]), x: alea.parmi(n, durees).sort(function (a, b) { return a - b; }), j: alea.entier(1, n - 1) }, tirer(alea));
        }, function (q) { return lignes(q, false).every(function (v, i, l) { return i === 0 || v.compare(l[i - 1]) > 0; }); });
      },
      texte: function (q) {
        return ['Un mobile se déplace. Chaque tableau donne la distance parcourue pour plusieurs durées.'].concat([1, 2].map(function (t) {
          return MEP.tableauDonnees([['Durée (' + UNITES[q.u][0] + ')'].concat(q.x.map(T)), ['Distance (' + UNITES[q.u][1] + ')'].concat(lignes(q, t === q.bonne).map(T))], { entetes: 'colonne', titre: 'Tableau ' + t });
        }), 'Quel tableau correspond à un mouvement uniforme ?');
      },
      choix: choix('Tableau'), bonne: function (q) { return String(q.bonne); },
      dire: function (q) {
        const bon = lignes(q, true), faux = lignes(q, false), quotients = function (l) { return q.x.map(function (v, i) { return T(l[i]) + ' ÷ ' + v + ' = ' + T(MEP.nb(l[i]).divise(v)); }).join(' ; '); };
        return ['On divise chaque distance par la durée.', 'Tableau ' + q.bonne + ' : ' + quotients(bon) + '. On trouve toujours ' + T(q.k) + ' : la distance est proportionnelle à la durée, donc le mouvement est uniforme.', 'Tableau ' + (3 - q.bonne) + ' : ' + quotients(faux) + '. Les résultats ne sont pas tous égaux : le mouvement n’est pas uniforme.'];
      }
    };
  };
  const ecarter = function (alea, k, max) { return jusqua(function () { return k + alea.signe() * alea.entier(1, max); }, function (v) { return v > 0; }); };
  const DROITE = 'ce n’est pas une droite. La distance n’est pas proportionnelle à la durée. ';

  const PROBLEMES = [
    graphiques(function (alea) { return { fin: fin(alea, 6, 4), creux: alea.un([0, 1, 9, 10]) }; }, DROITE + 'La vitesse change sans cesse.'),
    graphiques(function (alea) { return jusqua(function () { const x = alea.entier(2, 4); return { pause: [x, alea.entier(2, 4), x + alea.entier(2, 3)], fin: fin(alea, 8, 5) }; }, function (q) { return q.fin[1] > q.pause[1] + 1 && q.fin[0] > q.pause[2]; }); }, DROITE + 'Le mobile s’arrête, puis il repart.'),
    tableaux(2, 12, function (alea) { const k = alea.entier(4, 12); return { k: k, k2: ecarter(alea, k, Math.round((15 * k + 100) / 100)) }; }),
    tableaux(2, 16, function (alea) { const k = jusqua(function () { return alea.entier(11, 99); }, function (v) { return v % 10 !== 0; }); return { k: d(k, 1), k2: d(ecarter(alea, k, k < 50 ? 1 : 2), 1) }; }),
    tableaux(3, 20, function (alea) { const k = alea.entier(5, 20); return { k: d(5 * k, 1), k2: d(5 * ecarter(alea, k, k > 9 ? 2 : 1), 1) }; })
  ];

  const exo = {
    id: '5N5s4ex6',
    titre: 'Reconnaître le mouvement uniforme',
    questions: 5,
    modules: ['champs', 'choix', 'nombres', 'quadrillage', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes'],
    outils: ['calculatrice'],
    outilsPour: function (q) { return q.rang > 1 ? ['calculatrice'] : []; }, // comme dans l’original
    remarques: { vide: 'Il faut choisir une réponse !' },
    messages: { faux: 'Faux !' },
    liste: PROBLEMES,
    tirer: function (numero, alea, partie) { return MEP.grandeurs.tirer(exo, numero - 1, alea, partie); },
    verifier: function (q, r) { return MEP.grandeurs.verifier(exo, q, r); },
    fautes: function (q, r) { return MEP.grandeurs.fautes(exo, q, r); },
    solution: function (q) { return MEP.grandeurs.solution(exo, q); },
    explication: function (q) { return MEP.grandeurs.explication(exo, q); },
    consigne: function (q, champ) { return MEP.grandeurs.consigne(exo, q, champ); },
    exemples: function (q) { return MEP.grandeurs.exemples(exo, q); },
    saisie: function (q) { return MEP.grandeurs.saisie(exo, q); },
    figure: function (q, zone, champ) { return MEP.grandeurs.figure(exo, q, zone, champ); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('Un mouvement est uniforme quand la distance parcourue est proportionnelle à la durée : pendant des durées égales, le mobile parcourt toujours la même distance.'), p('Sur un graphique : la représentation d’une situation de proportionnalité est une droite qui passe par l’origine du repère, là où les deux axes marquent 0.'),
        p('Dans un tableau : on calcule la distance parcourue pendant 1 s, 1 min ou 1 h, dans chaque colonne. Exemple :'), MEP.tableauDonnees([['Durée (min)', '2', '5'], ['Distance (m)', '30', '80']], { entetes: 'colonne' }), liste(['30 ÷ 2 = 15, donc 15 m par minute.', '80 ÷ 5 = 16, donc 16 m par minute.', 'Ce n’est pas la même distance : le mouvement n’est pas uniforme.']), p('Vérifie toutes les colonnes.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
