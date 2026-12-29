/*
 * 5N6s2ex4.js — « Diagramme »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const LETTRES = 'ABCDE';
  const TRANSPORTS = [['pied', 'À pied'], ['velo', 'À vélo'], ['bus', 'En bus'], ['auto', 'En voiture']];
  const REGIMES = [['ext', 'Externes'], ['dp', 'Demi-pensionnaires'], ['int', 'Internes']];
  const LIEUX = [['campagne', 'Campagne'], ['mer', 'Mer'], ['montagne', 'Montagne']];
  const SPORTS = [['foot', 'Football'], ['tennis', 'Tennis'], ['hand', 'Handball'], ['basket', 'Basket']];
  const INSTRUMENTS = [['violon', 'Violon'], ['flute', 'Flûte'], ['piano', 'Piano'], ['trompette', 'Trompette']];
  // parts : valeurs à distribuer au hasard, sur un total ; dire(valeur, nom) : ce que l'énoncé apprend ; demi : semi-circulaire
  const F = function (n, d) { return MEP.fraction(String(n), String(d)); };
  const cinq = function (n, a, b) { // n pourcentages différents, multiples de 5 ; le dernier complète à 100
    return function (alea) { return MEP.fractions.jusqua(function () { const l = alea.parmi(n - 1, MEP.stats.suite(5 * a, 5 * b, 5)); return l.concat(100 - MEP.stats.somme(l)); }, function (l) { return l[n - 1] >= 10 && MEP.stats.distincts(l); }); };
  };
  const entiers = function (alea) { // quatre pourcentages différents, de 10 à 40 ; le dernier complète à 100
    return MEP.fractions.jusqua(function () { const l = alea.parmi(3, MEP.stats.suite(10, 40)); return l.concat(100 - MEP.stats.somme(l)); }, function (l) { return l[3] >= 10 && MEP.stats.distincts(l); });
  };
  const GRAPHIQUES = [
    { noms: TRANSPORTS, barres: true, intro: 'Le diagramme en barres représente les moyens de transport utilisés par des élèves pour venir au collège.', dire: function (v, n) { return [v + ' élèves viennent ' + n.toLowerCase()]; } },
    { noms: REGIMES, parts: [6, 4, 2], total: 12, intro: 'Le diagramme circulaire représente la répartition des élèves d’un collège.', dire: function (v, n) { return [{ 6: F(1, 2), 4: F(1, 3), 2: F(1, 6) }[v], ' des élèves sont ' + n.toLowerCase()]; } },
    { noms: LIEUX, parts: [2, 3, 7], total: 12, demi: true, intro: 'Le diagramme semi-circulaire représente les lieux de vacances des élèves d’un collège.', dire: function (v, n) { return [{ 2: F(1, 6), 3: F(1, 4), 7: F(7, 12) }[v], ' des élèves sont allés à la ' + n.toLowerCase()]; } },
    { noms: SPORTS, parts: [50, 25, 17, 8], total: 100, intro: 'Le diagramme circulaire représente les sports pratiqués dans un club.', dire: function (v, n) { return [n + ' : ' + v + ' % des adhérents']; } },
    { noms: INSTRUMENTS, parts: [40, 30, 20, 10], total: 100, demi: true, intro: 'Le diagramme semi-circulaire représente les instruments joués par des élèves.', dire: function (v, n) { return [n + ' : ' + v + ' % des élèves']; } },
    { noms: TRANSPORTS, barres: true, intro: 'Le diagramme en barres représente les moyens de transport utilisés par des élèves pour venir au collège.', demande: function (n) { return 'Quel est le nombre d’élèves venant ' + n.toLowerCase() + ' ?'; }, unite: ' élèves' },
    // tirer(alea) : pourcentages ; celui qui est demandé est remplacé par « ? » sur le diagramme
    { noms: [['tech', 'Techniciens'], ['cadres', 'Cadres']], intro: 'Le diagramme circulaire représente la répartition, en pourcentages, des techniciens et des cadres d’une entreprise.', tirer: function (alea) { const x = 5 * alea.entier(2, 8); return [100 - x, x]; }, demande: function (n) { return 'Quelle est la fréquence, en pourcentage, des ' + n.toLowerCase() + ' dans cette entreprise ?'; }, unite: ' %' },
    { noms: LIEUX, demi: true, intro: 'Le diagramme semi-circulaire représente, en pourcentages, les lieux de vacances des élèves d’un collège.', tirer: cinq(3, 3, 10), demande: function (n) { return 'Quel est le pourcentage des élèves qui sont allés à la ' + n.toLowerCase() + ' ?'; }, unite: ' %' },
    { noms: SPORTS, intro: 'Le diagramme circulaire représente, en pourcentages, les sports pratiqués dans un club.', tirer: cinq(4, 2, 8), demande: function (n) { return 'Quel est le pourcentage des adhérents qui pratiquent le ' + n.toLowerCase() + ' ?'; }, unite: ' %' },
    { noms: INSTRUMENTS, demi: true, intro: 'Le diagramme semi-circulaire représente, en pourcentages, les instruments joués par des élèves.', tirer: entiers, demande: function (n) { return 'Quelle est la fréquence, en pourcentage, des élèves qui jouent ' + (/^(Fl|Tr)/.test(n) ? 'de la ' : 'du ') + n.toLowerCase() + ' ?'; }, unite: ' %' }
  ];

  const exo = {
    id: '5N6s2ex4',
    titre: 'Diagramme',
    essais: 2,
    modules: ['nombres', 'champs', 'etiquettes', 'graphiques', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/6N6donnees', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    // q.v[i] : valeur de noms[i] ; q.ordre : ordre sur le diagramme ; q.n : ce qui est demandé
    tirer: function (numero, alea) {
      const g = GRAPHIQUES[numero - 1], n = g.noms.length, i = g.noms.map(function (x, k) { return k; });
      const q = { g: numero - 1, n: alea.entier(0, n - 1), ordre: alea.melange(i) };
      do q.v = g.barres ? alea.parmi(n, MEP.stats.suite(numero === 1 ? 30 : 10, numero === 1 ? 180 : 160, 10)) : g.parts ? alea.melange(g.parts) : g.tirer(alea); while (g.barres && MEP.stats.somme(q.v) <= 300 || g.tirer && !MEP.donnees.lisible(q.ordre.map(function (k) { return q.v[k]; }), g.demi));
      return q;
    },
    place: function (q) { return LETTRES[q.ordre.indexOf(q.n)]; },
    verifier: function (q, r) {
      if (q.g >= 5) return MEP.fractions.verifierNombre(r, q.v[q.n]);
      const l = Object.keys(r).filter(function (c) { return r[c]; });
      return !l.length ? 'vide' : l[0] === exo.place(q) ? 'juste' : 'faux';
    },
    solution: function (q) {
      if (q.g >= 5) return String(q.v[q.n]);
      const s = {};
      q.ordre.forEach(function (k, i) { s[LETTRES[i]] = k === q.n ? 'nom' : ''; });
      return s;
    },
    fautes: function (q, r) { return q.g >= 5 ? ['reponse'] : Object.keys(r).filter(function (c) { return r[c]; }); },
    exemples: function (q) {
      if (q.g >= 5) return MEP.fractions.exemplesNombre(q.v[q.n]);
      return q.ordre.map(function (k, i) { const s = {}; q.ordre.forEach(function (x, j) { s[LETTRES[j]] = i === j ? 'nom' : ''; }); return [s, k === q.n ? 'juste' : 'faux']; }).filter(function (e) { return e[1] === 'faux'; });
    },
    explication: function (q) {
      const g = GRAPHIQUES[q.g], nom = g.noms[q.n][1], v = q.v[q.n];
      if (q.g < 5) return MEP.problemes6N5.blocs([[g.barres ? 'La barre ' + exo.place(q) + ' monte jusqu’à ' + v + ' : ' : 'Plus la part est grande, plus le secteur est grand. Le secteur ' + exo.place(q) + ' convient : '].concat(g.dire(v, nom), '.')]);
      if (g.barres) return 'La barre « ' + nom + ' » monte jusqu’à ' + v + '.';
      const autres = q.ordre.filter(function (k) { return k !== q.n; }).map(function (k) { return q.v[k]; });
      return 'Le total des pourcentages est 100 %. On enlève les autres parts : 100 − ' + autres.join(' − ') + ' = ' + v + '. La part « ' + nom + ' » représente ' + v + ' %.';
    },
    consigne: function (q, champ) {
      const g = GRAPHIQUES[q.g], p = MEP.problemes6N5.p;
      if (q.g >= 5) return [p(g.intro), p(g.demande(g.noms[q.n][1])), p('Réponse : {reponse}' + g.unite, champ)];
      return [p(g.intro), MEP.problemes6N5.liste(g.noms.map(function (n, k) { return g.dire(q.v[k], n[1]); })), p('Place l’étiquette « ' + g.noms[q.n][1] + ' » ' + (g.barres ? 'sous la bonne barre.' : 'à côté de la bonne lettre de la légende.'))];
    },
    saisie: function (q) {
      if (q.g >= 5) return { type: 'champs', max: 5 };
      const g = GRAPHIQUES[q.g], cibles = {};
      q.ordre.forEach(function (k, i) { cibles[LETTRES[i]] = { etiquette: (g.barres ? 'Barre ' : 'Secteur ') + LETTRES[i] }; });
      return { type: 'etiquettes', etiquettes: [['nom', g.noms[q.n][1]]], cibles: cibles };
    },
    figure: function (q, zone, champ) {
      const g = GRAPHIQUES[q.g], muet = q.g < 5, parts = q.ordre.map(function (k, i) { return [LETTRES[i], muet ? g.barres ? '' : LETTRES[i] : g.noms[k][1], q.v[k]]; });
      if (g.barres) {
        const d = MEP.dessinerBarres(zone, { barres: parts, max: 200, pas: 10, graduation: 50, titreY: 'Nombre d’élèves' });
        if (muet) parts.forEach(function (b) { const c = d.sous(b[0]); MEP.surFigure(d.svg, champ(b[0]), c[0], c[1]); });
        return null;
      }
      MEP.dessinerSecteurs(zone, { parts: parts, total: q.v.reduce(function (s, v) { return s + v; }, 0), demi: g.demi, valeurs: !muet, unite: muet ? '' : '%', inconnue: muet ? null : LETTRES[q.ordre.indexOf(q.n)] });
      if (muet) zone.append(MEP.html('div', { style: 'text-align:center' }, parts.map(function (b) { return MEP.html('span', { style: 'display:inline-block;margin:6px 10px;white-space:nowrap' }, [b[0] + ' : ', champ(b[0])]); })));
      return null;
    },
    aide: function (zone) {
      const p = MEP.problemes6N5.p;
      MEP.dessinerBarres(zone, { barres: [['a', 'Chats', 4], ['b', 'Chiens', 7], ['c', 'Lapins', 2]], max: 10, graduation: 5, titreY: 'Nombre d’animaux' });
      zone.append(p('Diagramme en barres : on lit sur l’axe vertical la hauteur de chaque barre. Il y a 4 chats, 7 chiens et 2 lapins.'));
      MEP.dessinerSecteurs(zone, { parts: [['a', 'Chats : un quart', 1], ['b', 'Chiens : trois quarts', 3]], total: 4 });
      zone.append(p('Diagramme circulaire ou semi-circulaire : plus la part est grande, plus le secteur est grand. La légende dit ce que représente chaque motif.'), p('Le total des pourcentages est toujours 100 %. S’il manque un pourcentage, on enlève tous les autres à 100. Exemple : une part inconnue et une part de 80 % : 100 − 80 = 20, donc 20 %.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
