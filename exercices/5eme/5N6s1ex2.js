/*
 * 5N6s1ex2.js — « Classe »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.stats.T(n); };
  // Listes de valeurs regroupées en classes. noms : classes ; vides : cases à compléter ; tirer(alea) -> { n: effectifs, l: liste mélangée }
  const regrouper = function (o) {
    return {
      tirer: function (alea) {
        const S = MEP.stats, n = MEP.fractions.jusqua(function () { return o.effectifs(alea); }, function (l) { return l[4] > 0; });
        const l = S.remplir(alea, n, o.bornes.map(function (b) { return function () { return alea.entier(b[0], b[1]); }; }));
        return { n: n, l: l, vides: o.vides === 5 ? [0, 1, 2, 3, 4] : alea.parmi(o.vides, [0, 1, 2, 3, 4]).sort() };
      },
      texte: function (q, champ) {
        return [o.phrase(q.l.length), MEP.tableauDonnees([[o.legende].concat(o.noms), ['Effectif'].concat(q.n.map(function (v, i) { return q.vides.indexOf(i) < 0 ? v : champ('c' + i); }))], { debout: true })];
      },
      reponses: function (q) { const r = {}; q.vides.forEach(function (i) { r['c' + i] = [q.n[i], o.noms[i] + ', effectif']; }); return r; },
      dire: function (q) {
        return q.vides.map(function (i) {
          const l = q.l.filter(function (v) { return v >= o.bornes[i][0] && v <= o.bornes[i][1]; }).sort(function (a, b) { return a - b; });
          return 'Classe « ' + o.noms[i] + ' » : ' + (l.length ? l.join(' ; ') + '. Il y a ' + l.length + ' valeur' + (l.length > 1 ? 's.' : '.') : 'aucune valeur, l’effectif est 0.');
        }).concat('Vérification : la somme des effectifs est ' + q.n.join(' + ') + ' = ' + q.l.length + '.');
      },
      figure: function (q, zone) { zone.append(MEP.stats.liste(q.l)); return null; }
    };
  };
  const reste = function (total, l) { return l.concat(total - MEP.stats.somme(l)); };
  const PHRASE = ' Ces données ont été regroupées en classes dans le tableau. Complète ';

  // Dernière question : les classes sont à écrire. Cinq lignes ; celles qui ne servent pas restent vides.
  const LIGNES = [0, 1, 2, 3, 4], MOTS = ['', 'une classe', 'deux classes', 'trois classes', 'quatre classes'];
  const CHEQUES = {
    tirer: function (alea) {
      const S = MEP.stats, k = alea.entier(3, 5), pas = { 3: 50, 4: 20, 5: 10 }[k];
      const n = MEP.fractions.jusqua(function () { return LIGNES.slice(0, k).map(function () { return alea.entier(5, 10); }); }, function (l) { return S.somme(l) < 31; });
      return { n: n, pas: pas, l: S.remplir(alea, n, n.map(function (v, i) { return function () { return i ? alea.entier(i * pas + 1, (i + 1) * pas) : alea.entier(pas === 50 ? 10 : 3, pas); }; })) };
    },
    texte: function (q, champ) {
      return ['Voici les montants x, en euros, des ' + q.l.length + ' chèques encaissés par un magasin durant une semaine.', 'Regroupe ces montants par classes de ' + q.pas + ' en ' + q.pas + ', à partir de 0. Le tableau a cinq lignes : laisse vides celles qui ne servent pas.',
        MEP.tableauDonnees([['Montant x (€)'].concat(LIGNES.map(function (i) { return MEP.html('span', { style: 'white-space:nowrap' }, [champ('a' + i), ' < x ≤ ', champ('b' + i)]); })), ['Effectif'].concat(LIGNES.map(function (i) { return champ('n' + i); }))], { debout: true })];
    },
    dire: function (q) {
      return ['Il faut ' + q.n.length + ' classes de ' + q.pas + ' en ' + q.pas + ' pour ranger tous les montants, jusqu’à ' + Math.max.apply(null, q.l) + ' €.'].concat(q.n.map(function (v, i) {
        return 'Classe de ' + i * q.pas + ' à ' + (i + 1) * q.pas + ' : ' + q.l.filter(function (x) { return x > i * q.pas && x <= (i + 1) * q.pas; }).sort(function (a, b) { return a - b; }).join(' ; ') + '. Effectif : ' + v + '.';
      }));
    },
    figure: function (q, zone) { zone.append(MEP.stats.liste(q.l)); return null; }
  };
  const cheques = { // réponses de la dernière question
    noms: LIGNES.reduce(function (l, i) { return l.concat('a' + i, 'b' + i, 'n' + i); }, []),
    ecrire: function (lignes) { const r = {}; LIGNES.forEach(function (i) { ['a', 'b', 'n'].forEach(function (c, j) { r[c + i] = lignes[i] ? String(lignes[i][j]) : ''; }); }); return r; },
    juste: function (q) { return q.n.map(function (v, i) { return [i * q.pas, (i + 1) * q.pas, v]; }); },
    examiner: function (q, brut) {
      const r = MEP.grandeurs.lisser(brut), lignes = LIGNES.map(function (i) { return ['a' + i, 'b' + i, 'n' + i]; }), bon = function (c) { return { code: c, fautes: [] }; };
      const pleines = lignes.filter(function (l) { return l.some(function (c) { return r[c].trim(); }); });
      if (!pleines.length) return bon('vide');
      if (pleines.some(function (l) { return l.some(function (c) { return !r[c].trim(); }); })) return bon('incomplet');
      const codes = pleines.reduce(function (l, p) { return l.concat(p.map(function (c) { return MEP.fractions.verifierNombre(r[c], 0); })); }, []);
      if (codes.indexOf('ecriture') >= 0) return bon('ecriture');
      if (codes.indexOf('zeros') >= 0) return bon('zeros');
      const attendues = cheques.juste(q), d = pleines.length - attendues.length;
      if (d) return bon((d < 0 ? 'manque' : 'trop') + Math.abs(d));
      // Les classes peuvent être écrites dans n'importe quel ordre, sans doublon.
      const vues = [], fautes = [];
      pleines.forEach(function (l) {
        const v = l.map(function (c) { return MEP.nb(r[c]); }), i = attendues.findIndex(function (a) { return v[0].egale(a[0]) && v[1].egale(a[1]); });
        if (i < 0 || vues.indexOf(i) >= 0) { fautes.push(l[0], l[1]); return; }
        vues.push(i);
        if (!v[2].egale(attendues[i][2])) fautes.push(l[2]);
      });
      return { code: fautes.length ? 'corrige' : 'juste', fautes: fautes };
    }
  };

  const PROBLEMES = [
    regrouper({ legende: 'Âge', noms: ['Moins de 20 ans', 'De 20 à 29 ans', 'De 30 à 39 ans', 'De 40 à 49 ans', '50 ans ou plus'], bornes: [[18, 19], [20, 29], [30, 39], [40, 49], [50, 62]], vides: 1,
      effectifs: function (alea) { return reste(30, [alea.entier(3, 7), alea.entier(9, 13), alea.entier(5, 9), alea.entier(4, 8)]); }, phrase: function (t) { return 'Voici les âges des ' + t + ' employés d’une entreprise.' + PHRASE + 'l’effectif manquant.'; } }),
    regrouper({ legende: 'Taille T (cm)', noms: ['T < 160', '160 ≤ T < 165', '165 ≤ T < 170', '170 ≤ T < 175', '175 ≤ T'], bornes: [[150, 159], [160, 164], [165, 169], [170, 174], [175, 180]], vides: 2,
      effectifs: function (alea) { return reste(24, [alea.entier(3, 6), alea.entier(5, 8), alea.entier(7, 11), alea.entier(2, 5)]); }, phrase: function (t) { return 'Voici les tailles, en centimètres, des ' + t + ' élèves d’une classe de cinquième.' + PHRASE + 'les deux effectifs manquants.'; } }),
    regrouper({ legende: 'Note x', noms: ['0 ≤ x ≤ 4', '4 < x ≤ 8', '8 < x ≤ 12', '12 < x ≤ 16', '16 < x ≤ 20'], bornes: [[0, 4], [5, 8], [9, 12], [13, 16], [17, 20]], vides: 2,
      effectifs: function (alea) { const c = alea.entier(0, 1); return reste(alea.entier(22, 30), [alea.entier(3, 5), c * alea.entier(5, 10), (1 - c) * alea.entier(5, 10), alea.entier(7, 12)]); }, phrase: function (t) { return 'Voici les notes du dernier contrôle de mathématiques des ' + t + ' élèves d’une classe de cinquième.' + PHRASE + 'les deux effectifs manquants.'; } }),
    regrouper({ legende: 'Vitesse V (km/h)', noms: ['V ≤ 50', '50 < V ≤ 70', '70 < V ≤ 80', '80 < V ≤ 90', '90 < V'], bornes: [[40, 50], [51, 70], [71, 80], [81, 90], [91, 101]], vides: 5,
      effectifs: function (alea) { const l = [alea.entier(2, 5), alea.entier(10, 15), alea.entier(0, 5)], f = alea.entier(1, 3), t = alea.entier(20, 30) - f - MEP.stats.somme(l); return t > 0 ? l.concat(t, f) : [0, 0, 0, 0, 0]; }, phrase: function (t) { return 'Voici les vitesses, en km/h, relevées par un gendarme lors de ' + t + ' contrôles sur une route. Complète le tableau.'; } }),
    CHEQUES
  ];

  const exo = {
    id: '5N6s1ex2',
    titre: 'Classe',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', e4: 'Quatre erreurs !', e5: 'Cinq erreurs !', corrige: 'Il y a des erreurs dans ton tableau !', manque1: 'Il manque une classe !', manque2: 'Il manque deux classes !', manque3: 'Il manque trois classes !', manque4: 'Il manque quatre classes !', trop1: 'Il y a une classe en trop !', trop2: 'Il y a deux classes en trop !' },
    liste: PROBLEMES,
    tirer: function (numero, alea, partie) { return MEP.stats.tirer(exo, numero, alea, partie); },
    consigne: function (q, champ) { return MEP.stats.consigne(exo, q, champ); },
    explication: function (q) { return MEP.stats.explication(exo, q); },
    figure: function (q, zone, champ) { return MEP.stats.figure(exo, q, zone, champ); },
    saisie: function (q) {
      if (q.rang < 4) return MEP.stats.saisie(exo, q);
      const champs = {}, dire = { a: 'borne de gauche', b: 'borne de droite', n: 'effectif' };
      cheques.noms.forEach(function (n) { champs[n] = { max: 5, facultatif: true, etiquette: 'Ligne ' + (Number(n[1]) + 1) + ', ' + dire[n[0]] }; });
      return { type: 'champs', touches: MEP.TOUCHES.decimalEspaces, champs: champs };
    },
    solution: function (q) { return q.rang < 4 ? MEP.stats.solution(exo, q) : cheques.ecrire(cheques.juste(q)); },
    verifier: function (q, r) { return q.rang < 4 ? MEP.stats.verifier(exo, q, r) : cheques.examiner(q, r).code; },
    fautes: function (q, r) { return q.rang < 4 ? MEP.stats.fautes(exo, q, r) : cheques.examiner(q, r).fautes; },
    exemples: function (q) {
      if (q.rang < 4) return MEP.stats.exemples(exo, q);
      const l = cheques.juste(q), k = l.length, e = cheques.ecrire, m = function (f) { return e(l.map(f)); }, cas = [
        [e([]), 'vide'], [m(function (x, i) { return i ? x : [x[0], '', x[2]]; }), 'incomplet'], [m(function (x, i) { return i ? x : [x[0], x[1], '0' + x[2]]; }), 'zeros'], [m(function (x, i) { return i ? x : [x[0], x[1], '1,,2']; }), 'ecriture'],
        [e(l.slice().reverse()), 'juste'], [e(l.slice(1)), 'manque1'], [e(l.slice(0, 1)), 'manque' + (k - 1)], [m(function (x, i) { return i ? x : [x[0], x[1], x[2] + 1]; }), 'corrige'], [m(function (x, i) { return i ? x : l[1]; }), 'corrige'], [m(function (x) { return [x[1], x[0], x[2]]; }), 'corrige']];
      for (let i = k; i < 5; i++) cas.push([e(l.concat(LIGNES.slice(k, i + 1).map(function (j) { return [j * q.pas, (j + 1) * q.pas, 0]; }))), 'trop' + (i + 1 - k)]);
      return cas;
    },
    regles: function (zone) { MEP.stats.regles(zone); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('Regrouper des valeurs en classes, c’est les ranger par intervalles. L’effectif d’une classe est le nombre de valeurs rangées dans cette classe.'),
        p('Exemple : 8 paquets pèsent 3 kg ; 5 kg ; 6 kg ; 10 kg ; 12 kg ; 13 kg ; 15 kg ; 18 kg.'), MEP.tableauDonnees([['Masse m (kg)', '0 < m ≤ 5', '5 < m ≤ 10', '10 < m ≤ 15', '15 < m ≤ 20'], ['Effectif', '2', '2', '3', '1']], { debout: true }),
        liste(['« 5 < m ≤ 10 » veut dire : m est plus grand que 5, et plus petit que 10 ou égal à 10. Le paquet de 5 kg n’est donc pas dans cette classe, mais celui de 10 kg y est.', 'Barre chaque valeur de la liste dès que tu l’as comptée. Une classe peut être vide : son effectif est alors 0.', 'Vérifie : la somme des effectifs est le nombre total de valeurs. Ici, 2 + 2 + 3 + 1 = 8.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
