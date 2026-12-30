/*
 * 4N6s3ex6.js — « Lectures graphiques »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.problemes6N5.T(n); };
  const hm = function (s) { return MEP.n6.hm(s); };
  // Données d'une partie : durées en minutes (t1, pause, t2), distances en kilomètres (d1, d2) ; départ à 9 h.
  const NEUF = 540;
  const h = function (m) { return hm(60 * (NEUF + m)); }, duree = function (m) { return hm(60 * m); };
  const quotient = function (a, b) { return MEP.nb(a).divise(b); };
  const graphique = function (zone, o) { // un carreau : 15 min ou 20 km
    const x = [], y = [];
    for (let i = 0; i <= o.colonnes; i++) x.push(i % 4 ? '' : o.debut + i / 4 + ' h');
    for (let j = 0; j <= o.lignes; j++) y.push(j % 5 ? '' : String(20 * j));
    return MEP.dessinerQuadrillage(zone, { colonnes: o.colonnes, lignes: o.lignes, titre: o.titre, repere: { x: x, y: y, titreX: 'Heure', titreY: 'Distance (km)' }, fond: MEP.formes([['ligne', o.points]]) });
  };
  const points = function (q) { return [[0, 0], [q.t1 / 15, q.d1 / 20], [(q.t1 + q.pause) / 15, q.d1 / 20], [(q.t1 + q.pause + q.t2) / 15, (q.d1 + q.d2) / 20]]; };
  const figure = function (q, zone) { graphique(zone, { colonnes: 19, lignes: 17, debut: 9, points: points(q), titre: 'Graphique du trajet de Julien : distance parcourue en fonction de l’heure' }); };
  const probleme = function (o) { return Object.assign({ tirer: function (alea, partie) { return partie.serie; }, figure: figure }, o); };
  // vitesse moyenne sur une partie du trajet, sans arrêt
  const vitesse = function (debut, t, d, quand) {
    return probleme({
      texte: function (q) { return ['Quelle est la vitesse moyenne de Julien entre ' + h(debut(q)) + ' et ' + h(debut(q) + q[t]) + ' ?', 'Réponse : {reponse} km/h']; },
      reponses: function (q) { return { reponse: [60 * q[d] / q[t]] }; },
      dire: function (q) { const x = T(quotient(q[t], 60)), v = 60 * q[d] / q[t]; return [quand + ', Julien a roulé pendant ' + q[t] + ' min, c’est-à-dire ' + x + ' h, et a parcouru ' + q[d] + ' km.', 'v = d ÷ t : ' + q[d] + ' ÷ ' + x + ' = ' + v + '. Sa vitesse moyenne est ' + v + ' km/h.']; }
    });
  };
  const pleine = function (t) { return t.replace(/^(\d+) h … min$/, '$1 h 00 min'); }; // heure dont les minutes ne sont pas écrites
  const HEURE = { formes: [['h', 'min']], heure: true };


  const PROBLEMES = [
    probleme({
      texte: function (q, champ) { return ['Le graphique donne la distance parcourue par Julien, entre les villes A et B, en fonction de l’heure. Complète les informations suivantes.', 'Heure de départ : {dep}', 'Heure d’arrivée : {arr}', ['Distance entre les villes A et B : ', MEP.html('span', { style: 'white-space:nowrap' }, [champ('d'), ' ', champ('u')])]]; },
      reponses: function (q) { return { dep: [60 * NEUF, 'Heure de départ', 'duree', HEURE], arr: [60 * (NEUF + q.t1 + q.pause + q.t2), 'Heure d’arrivée', 'duree', HEURE], d: [q.d1 + q.d2, 'Distance'], u: ['km', 'Unité de la distance', 'choix', [['h', 'h'], ['min', 'min'], ['km', 'km'], ['m', 'm']]] }; },
      // Comme dans l'original, « 9 h » suffit pour 9 h 00 min : une case « min » laissée vide vaut 0. 240 000 m est aussi juste que 240 km.
      normaliser: function (q, lu) { const r = Object.assign({}, lu, { dep: pleine(lu.dep), arr: pleine(lu.arr) }), v = r.u === 'm' && MEP.lireNombre(r.d).valeur; return v ? Object.assign({}, r, { d: MEP.saisi(v.divise(1000)), u: 'km' }) : r; },
      exemples: function (q) { return [[Object.assign({}, MEP.n6.solution(exo, q), { d: MEP.saisi(1000 * (q.d1 + q.d2)), u: 'm' }), 'juste'], [Object.assign({}, MEP.n6.solution(exo, q), { dep: '9 h … min' }), 'juste'], [Object.assign({}, MEP.n6.solution(exo, q), { dep: '… h 00 min' }), 'incomplet']]; },
      dire: function (q) { const t = q.t1 + q.pause + q.t2; return ['Sur l’axe des heures, 4 carreaux représentent 1 h : 1 carreau représente 15 min. Sur l’axe des distances, 5 carreaux représentent 100 km : 1 carreau représente 20 km.', 'Le tracé commence à 9 h : Julien part à 9 h.', 'Le tracé se termine à ' + h(t) + ', à la distance ' + (q.d1 + q.d2) + ' km : Julien arrive à ' + h(t) + ' et a parcouru ' + (q.d1 + q.d2) + ' km.']; }
    }),
    probleme({
      texte: function () { return ['Julien a fait une pause pendant le trajet.', 'Quelle est la durée de cette pause ?', 'Réponse : {reponse}']; },
      reponses: function (q) { return { reponse: [60 * q.pause, 'Ta réponse', 'duree', { formes: [['min'], ['h', 'min'], ['h']] }] }; },
      dire: function (q) { const n = q.pause / 15; return ['Pendant la pause, la distance ne change pas : le tracé est horizontal.', 'Cette partie mesure ' + n + (n > 1 ? ' carreaux' : ' carreau') + ' de 15 min. La pause a duré ' + q.pause + ' min, de ' + h(q.t1) + ' à ' + h(q.t1 + q.pause) + '.']; }
    }),
    vitesse(function () { return 0; }, 't1', 'd1', 'Avant la pause'),
    vitesse(function (q) { return q.t1 + q.pause; }, 't2', 'd2', 'Après la pause'),
    probleme({
      texte: function () { return ['Quelle a été la vitesse moyenne de Julien pour rejoindre la ville B, pause comprise ? Arrondis ta réponse à l’unité.', 'Réponse : {reponse} km/h']; },
      reponses: function (q) { return { reponse: [MEP.n6.arrondi(60 * (q.d1 + q.d2), q.t1 + q.pause + q.t2, 0)] }; },
      pieges: function (q) { return MEP.n6.approches(60 * (q.d1 + q.d2), q.t1 + q.pause + q.t2, 0, 1); },
      dire: function (q) { const d = q.d1 + q.d2, t = q.t1 + q.pause + q.t2, v = T(MEP.n6.arrondi(60 * d, t, 0)), x = T(quotient(t, 60)); return ['Julien a parcouru ' + d + ' km en ' + duree(t) + (t % 60 ? ', c’est-à-dire en ' + x + ' h' : '') + '.', 'v = d ÷ t : ' + d + ' ÷ ' + x + ' ≈ ' + v + '. Sa vitesse moyenne a été d’environ ' + v + ' km/h.']; }
    })
  ];

  const exo = {
    id: '4N6s3ex6',
    titre: 'Lectures graphiques',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'tableaux', 'quadrillage', 'deroulement', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/4N6problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète ! Si un nombre est nul, écris 0. N’oublie pas l’unité de la distance.', ecriture: 'Ce nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', e4: 'Tout est faux !', faux_u: 'L’unité de la distance est fausse !', exces: 'Tu as donné la valeur approchée par excès !', defaut: 'Tu as donné la valeur approchée par défaut !', rang: 'Tu as arrondi au dixième !' },
    liste: PROBLEMES,
    preparer: function (alea) {
      const entiere = function (d, t, max) { return t !== 60 && 60 * d % t === 0 && 60 * d > 50 * t && 60 * d < max * t; };
      return MEP.fractions.jusqua(function () { return { t1: 15 * alea.entier(3, 7), d1: 20 * alea.entier(3, 7), pause: 15 * alea.entier(1, 3), t2: 15 * alea.entier(3, 7), d2: 20 * alea.entier(3, 9) }; }, function (q) {
        const d = q.d1 + q.d2, t = q.t1 + q.pause + q.t2;
        return entiere(q.d1, q.t1, 110) && entiere(q.d2, q.t2, 130) && d > 200 && d < 340 && t < 285 && 120 * d % t !== 0;
      });
    },
    tirer: function (numero, alea, partie) { return MEP.n6.tirer(exo, numero - 1, alea, partie); },
    verifier: function (q, r) { return MEP.n6.verifier(exo, q, r); },
    solution: function (q) { return MEP.n6.solution(exo, q); },
    explication: function (q) { return MEP.n6.explication(exo, q); },
    consigne: function (q, champ) { return MEP.n6.consigne(exo, q, champ); },
    exemples: function (q) { return MEP.n6.exemples(exo, q); },
    saisie: function (q) { // « 9 h » n'est pas barré quand une autre case est fausse
      const rep = MEP.n6.de(exo, q).reponses(q);
      return q.rang ? MEP.n6.saisie(exo, q) : MEP.n6.saisie(exo, q).map(function (c) { return c.type !== 'deroulement:duree' ? c : Object.assign({}, c, { egal: function (donnee) { return MEP.comparerDuree(pleine(donnee), rep[c.nom][0], { heure: true }) === 'juste'; } }); });
    },
    figure: function (q, zone, champ) { return MEP.n6.figure(exo, q, zone, champ); },
    regles: function (zone) { MEP.fractions.regles(zone); },
    aide: function (zone) {
      const p = MEP.n6.p, liste = MEP.n6.liste;
      zone.append(p('Exemple : ce graphique représente le trajet d’un train de Lille à Paris.'));
      const g = graphique(zone, { colonnes: 10, lignes: 12, debut: 14, points: [[0, 0], [2, 6], [5, 6], [8, 11]], titre: 'Graphique du trajet d’un train' });
      g.svg.setAttribute('class', 'schema');
      zone.append(liste(['4 carreaux représentent 1 h, donc 1 carreau représente 60 ÷ 4 = 15, soit 15 min. 5 carreaux représentent 100 km, donc 1 carreau représente 20 km.', 'Le train part à 14 h. Il roule 30 min et parcourt 120 km : 120 ÷ 0,5 = 240, donc sa vitesse moyenne est 240 km/h.', 'Quand la ligne est horizontale, la distance ne change plus : le train est arrêté pendant 45 min.', 'Il repart à 15 h 15 min et arrive à 16 h. Le trajet mesure 220 km et dure 2 h.', 'Vitesse moyenne de tout le trajet, arrêt compris : 220 ÷ 2 = 110, soit 110 km/h.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
