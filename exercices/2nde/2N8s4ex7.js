/*
 * 2N8s4ex7.js — « Extremum »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const E = function () { return MEP.courbes2N8s4; };
  const NOMS = { min: 'le minimum', minl: 'un minimum local', max: 'le maximum', maxl: 'un maximum local' };
  // Intervalle autour de l'extremum local, d'un changement de sens à l'autre
  const voisinage = function (q) { return [q.X[Math.max(0, q.rang - 1)], q.X[Math.min(q.X.length - 1, q.rang + 1)]]; };

  const exo = {
    id: '2N8s4ex7',
    titre: 'Extremum',
    essais: 2,
    toujoursExpliquer: true, // comme l'original
    modules: ['champs', 'nombres-reels', 'repere', 'fonctions-et-donnees', 'exercices/communs/2N8s4courbes'],
    remarques: { vide: 'Tu dois compléter la phrase !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', precis: 'C’est bien, mais tu peux être plus précis dans ta réponse !' },
    messages: { faux: 'Faux !', confusion: 'Tu confonds maximum et minimum !' },
    tirer: function (numero, alea) {
      const q = Object.assign({ numero: numero, f: alea.un(['f', 'g', 'h']) }, E().unites7(numero, alea));
      E().variations([0, 'droite', 'ligne', 'parabole', 'bosse', 'ligne', 'ligne', 'parabole', 'parabole', 'bosse', 'bosse'][numero], alea, q);
      q.tournure = alea.un([1, 2, 2, 3]);
      // Un minimum : la flèche d'avant descend et celle d'après monte (aux bornes, une seule flèche compte).
      const n = q.X.length, bas = [], haut = [], v = q.Y.map(E().nombre);
      for (let i = 0; i < n; i++) ((i ? q.sens[i - 1] === 'descend' : q.sens[0] === 'monte') ? bas : haut).push(i);
      const tri = function (a, b) { return v[a] - v[b]; };
      bas.sort(tri); haut.sort(tri).reverse();
      q.i = { min: bas[0], max: haut[0], minl: bas.slice(1), maxl: haut.slice(1) };
      const l = bas.length > 1 ? 'minl' : 'maxl', locaux = numero === 1 || q.tournure === 2 ? [] : n === 4 ? [alea.un(['minl', 'maxl'])] : [l];
      q.genre = alea.un(['min', 'max'].concat(locaux));
      q.rang = q.genre.length === 3 ? q.i[q.genre] : q.i[q.genre][0];
      return q;
    },
    verifier: function (q, r) {
      if (!r) return 'vide';
      if (q.tournure < 3) return r === q.genre ? 'juste' : r === q.genre + 'l' ? 'precis' : r.slice(0, 3) !== q.genre.slice(0, 3) && r.length === q.genre.length ? 'confusion' : 'faux';
      const l = MEP.lireRelatif(r);
      if (l.code) return l.code === 'zeros' ? 'zeros' : 'ecriture';
      const egal = function (i) { return l.valeur.egale(E().lireNombre(q.Y[i])); }, b = q.genre.slice(0, 3), autre = b === 'min' ? 'max' : 'min';
      if (egal(q.rang) || q.genre.length > 3 && (egal(q.i[b]) || q.i[b + 'l'].some(egal))) return 'juste';
      return (q.genre.length === 3 ? [q.i[autre]] : q.i[autre + 'l']).some(egal) ? 'confusion' : 'faux';
    },
    solution: function (q) { return q.tournure < 3 ? q.genre : q.Y[q.rang]; },
    autresJustes: function (q) { return q.tournure === 3 && q.genre.length > 3 ? [q.Y[q.i[q.genre.slice(0, 3)]]] : []; },
    exemples: function (q) {
      const b = q.genre.slice(0, 3), a = b === 'min' ? 'max' : 'min', local = q.genre.length > 3;
      if (q.tournure === 3) return [['777', 'faux'], ['−', 'ecriture'], ['05', 'zeros']].concat(local ? q.i[a + 'l'].map(function (i) { return [q.Y[i], 'confusion']; }) : [[q.Y[q.i[a]], 'confusion']]);
      return local ? [[b, 'faux'], [a, 'faux'], [a + 'l', 'confusion']] : [[b + 'l', 'precis'], [a, 'confusion'], [a + 'l', 'faux']];
    },
    consigne: function (q, champ) {
      const i = '[' + q.X[0] + ' ; ' + q.X[q.X.length - 1] + ']', c = champ('reponse');
      return [(q.numero < 5 ? E().presentation(q) + 'On donne aussi son tableau de variations. ' : q.numero % 2 ? 'On donne le tableau de variations d’une fonction ' + q.f + ' sur l’intervalle ' + i + '. ' : E().presentation(q)) + 'Certaines valeurs peuvent être arrondies.', MEP.html('br'), 'Complète la phrase.', MEP.html('br')]
        .concat(q.tournure === 1 ? [q.Y[q.rang] + ' est ', c, ' de la fonction ' + q.f + ' sur l’intervalle ' + i + '.'] : q.tournure === 2 ? ['Sur l’intervalle ' + i + ', ', c, ' de la fonction ' + q.f + ' est ' + q.Y[q.rang] + '.'] : [c, ' est ' + NOMS[q.genre] + ' de la fonction ' + q.f + ' sur l’intervalle ' + i + '.']);
    },
    saisie: function (q) { return { type: 'champs', touches: function () { return MEP.touchesReel(',−'); }, max: 8, champs: { reponse: q.tournure < 3 ? { choix: ['min', 'minl', 'max', 'maxl'].map(function (c) { return [c, NOMS[c]]; }), etiquette: 'Compléter la phrase' } : { max: 8 } } }; },
    figure: function (q, zone) {
      let l = null;
      if (q.numero < 5 || q.numero % 2) zone.append(E().p('Tableau de variations de ' + q.f + ' :'), E().dessinTableau(q));
      if (q.numero < 5 || q.numero % 2 === 0) {
        l = MEP.creerLecture(zone, { repere: E().repere(q, E().reperes(q, E().illisibles(q))), finesse: q.kx / 10, depart: -5 * q.kx });
        if (q.numero < 5) E().reduire(l.svg, 420);
      }
      return { corriger: function () { if (l) l.corriger([['point', E().nombre(q.X[q.rang]), E().nombre(q.Y[q.rang])], ['pointilles', E().nombre(q.X[q.rang]), E().nombre(q.Y[q.rang]), { valeurs: true }]].concat(q.genre.length > 3 ? [E().surAxe(q, E().nombre(voisinage(q)[0]), E().nombre(voisinage(q)[1]))] : [])); }, bloquer: l ? l.bloquer : undefined };
    },
    explication: function (q) {
      const v = q.genre.length > 3 ? voisinage(q) : [q.X[0], q.X[q.X.length - 1]], bas = q.genre.slice(0, 3) === 'min';
      return 'Pour tout réel x de l’intervalle [' + v[0] + ' ; ' + v[1] + '], ' + q.f + '(x) est ' + (bas ? 'supérieur' : 'inférieur') + ' ou égal à ' + q.Y[q.rang] + ', et cette valeur est atteinte en ' + q.X[q.rang] + '. Donc ' + q.Y[q.rang] + ' est ' + NOMS[q.genre] + ' de ' + q.f + (q.genre.length > 3 ? ' (ailleurs, ' + q.f + ' prend des valeurs plus ' + (bas ? 'petites).' : 'grandes).') : '.');
    },
    aide: function (zone) {
      MEP.dessinerRepere(zone, { x: { min: -4, max: 5, pas: 1 }, y: { min: -2, max: 3, pas: 1 }, objets: [['courbe', [[-4, -1], [-1, 2], [2, 1], [5, 3]], 'C_k'], ['pointilles', -4, -1], ['pointilles', -1, 2], ['pointilles', 2, 1], ['pointilles', 5, 3]] });
      zone.append(MEP.tableauVariations({ x: ['−4', '−1', '2', '5'], nom: 'k(x)', images: ['−1', '2', '1', '3'], sens: ['monte', 'descend', 'monte'] }),
        E().p('Sur [−4 ; 5], la plus petite valeur prise par k est −1 : c’est le minimum de k. La plus grande est 3 : c’est le maximum de k.'),
        E().p('2 est la plus grande valeur prise par k au voisinage de −1, par exemple sur [−4 ; 2], mais pas sur tout l’intervalle : 2 est un maximum local. De même, 1 est un minimum local.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
