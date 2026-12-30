/*
 * 5G4s5ex1.js — « Aires ou périmètres (valeurs approchées) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const RANGS = ['à l’unité', 'au dixième', 'au centième'], CHIFFRES = ['des unités', 'des dixièmes', 'des centièmes'];
  const unite = function (q) { return q.aire ? 'cm²' : 'cm'; }, quoi = function (q) { return q.aire ? 'aire' : 'périmètre'; };
  const pi = function (n) { return MEP.saisi(n) + 'π'; };

  const exo = {
    id: '5G4s5ex1',
    titre: 'Aires ou périmètres (valeurs approchées)',
    essais: 2,
    echec: 'clore',
    modules: ['champs', 'nombres', 'nombres-reels', 'surface', 'figures', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G7volumes', 'exercices/communs/6G8aires', 'exercices/communs/5G4aires'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: {
      faux: 'Faux !', diametre: 'As-tu bien utilisé le rayon ?', confusion: 'Tu confonds arrondi et troncature !', rang: 'Regarde bien le rang demandé !', trois14: 'Avec 3,14, le résultat n’est pas assez précis : utilise la touche π de la calculatrice !',
      approche: 'Garde π dans le résultat : écris seulement le nombre placé devant π !'
    },
    // r : rayon en dixièmes de centimètre ; diametre : c'est le diamètre qui est donné ; rang : 0 unité, 1 dixième, 2 centième.
    tirer: function (numero, alea) {
      const e = alea.entier;
      return { numero: numero, r: numero === 1 || numero === 7 ? 10 * e(2, 10) : numero === 2 ? 50 : numero === 8 ? 50 * alea.un([1, 10]) : e(10, 100), diametre: numero > 6, aire: e(0, 1) === 1, rang: e(0, 2), tronquee: e(0, 1) === 1 };
    },
    rayon: function (q) { return MEP.decimal(q.r, 1); },
    devant: function (aire, r) { return aire ? r.fois(r) : r.fois(2); }, // nombre placé devant π
    exact: function (q) { return exo.devant(q.aire, exo.rayon(q)); },
    pieges: function (q) { const p = { grandeur: exo.devant(!q.aire, exo.rayon(q)) }; if (q.diametre) p.diametre = exo.devant(q.aire, exo.rayon(q).fois(2)); return p; },
    couper: function (q, calcul, tronquee) { const v = MEP.reel(calcul); return tronquee ? v.tronque(q.rang) : v.arrondi(q.rang); },
    approche: function (q) { return exo.couper(q, pi(exo.exact(q)), q.tronquee); },
    verifierExact: function (q, r) {
      // Une réponse sans espaces (« 2500 ») est acceptée, comme dans l'original.
      const t = r.trim(), lu = MEP.decimaux.lire(/\s/.test(t) ? t : t.replace(/^\d+/, function (e) { return e.replace(/\B(?=(\d{3})+$)/g, ' '); }));
      if (lu.code) return lu.code;
      const p = exo.pieges(q), n = exo.exact(q);
      if (lu.valeur.egale(n)) return 'juste';
      return Object.keys(p).filter(function (k) { return lu.valeur.egale(p[k]); })[0] || (lu.valeur.egale(exo.approche(q)) ? 'approche' : 'faux');
    },
    verifierApproche: function (q, r) {
      const n = exo.exact(q), autre = '3,14×' + MEP.saisi(n), c = exo.couper(q, autre, q.tronquee).egale(exo.approche(q)) ? {} : { trois14: autre };
      const code = MEP.comparerReels(r, pi(n), { forme: q.tronquee ? 'tronquee' : 'arrondie', rang: q.rang, confusions: c, renommer: { tronque: 'confusion', arrondi: 'confusion', signe: 'ecriture', incomplet: 'ecriture', denominateur_nul: 'ecriture', approche: 'faux', non_simplifie: 'faux' } });
      return code;
    },
    consigne: function (q) {
      return [MEP.aires.p('Un disque a pour ' + (q.diametre ? 'diamètre ' + MEP.aires.texte(exo.rayon(q).fois(2)) : 'rayon ' + MEP.aires.texte(exo.rayon(q))) + ' cm.')];
    },
    temps: function (q) {
      const juste = function (l) { return l.filter(function (x) { return x[1] !== 'juste'; }); }, son = q.aire ? 'son aire' : 'son périmètre';
      return [
        { titre: 'Valeur exacte', consigne: function (a, champ) { return [MEP.aires.p('Calcule la valeur exacte de ' + son + ' en fonction de π.'), MEP.aires.p([(q.aire ? 'Aire' : 'Périmètre') + ' = ', champ('reponse'), ' × π ' + unite(q)])]; },
          saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 10, etiquette: 'Nombre devant π' },
          messages: { grandeur: q.aire ? 'Tu confonds avec le calcul du périmètre !' : 'Tu confonds avec le calcul de l’aire !' },
          verifier: exo.verifierExact, solution: function (a) { return MEP.saisi(exo.exact(a)); },
          exemples: function (a) {
            const n = exo.exact(a), p = exo.pieges(a), l = [MEP.saisi(n) + ',', '0' + MEP.saisi(n), MEP.saisi(n.fois(7)), MEP.saisi(exo.approche(a))];
            Object.keys(p).forEach(function (k) { l.push(MEP.saisi(p[k])); });
            return juste(l.map(function (x) { return [x, exo.verifierExact(a, x)]; }));
          },
          explication: function (a) {
            const t = MEP.aires.texte, r = exo.rayon(a), n = t(exo.exact(a));
            return (a.diametre ? 'Le rayon est la moitié du diamètre : ' + t(r.fois(2)) + ' ÷ 2 = ' + t(r) + ', donc r = ' + t(r) + ' cm. ' : '') + (a.aire ? 'Aire = π × r × r = π × ' + t(r) + ' × ' + t(r) : 'Périmètre = 2 × π × r = 2 × π × ' + t(r)) + ' = ' + n + ' × π, donc ' + n + ' × π ' + unite(a) + '.';
          } },
        { titre: 'Valeur approchée', consigne: function (a, champ) { return [MEP.aires.p('Donne la valeur ' + (q.tronquee ? 'tronquée' : 'arrondie') + ' de ce résultat ' + RANGS[q.rang] + '.'), MEP.aires.p(['Soit environ ', champ('reponse'), ' ' + unite(q)])]; },
          saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 11, etiquette: 'Valeur approchée' },
          verifier: exo.verifierApproche, solution: function (a) { return MEP.saisi(exo.approche(a)); },
          exemples: function (a) {
            const n = exo.exact(a), bon = exo.approche(a), v = MEP.reel(pi(n));
            return juste([MEP.saisi(exo.couper(a, pi(n), !a.tronquee)), MEP.saisi(exo.couper(a, '3,14×' + MEP.saisi(n), a.tronquee)), MEP.saisi(a.tronquee ? v.tronque(a.rang + 1) : v.arrondi(a.rang + 1)), MEP.saisi(bon.fois(3)), MEP.saisi(bon.plus(20)), MEP.saisi(bon) + ',', '0' + MEP.saisi(bon)].map(function (x) { return [x, exo.verifierApproche(a, x)]; }));
          },
          explication: function (a) {
            const n = exo.exact(a), t = MEP.aires.texte;
            return 'La calculatrice donne ' + t(n) + ' × π ≈ ' + MEP.reel(pi(n)).tronque(a.rang + 2).texte(a.rang + 2) + '… ' + (a.tronquee ? 'Tronquer ' + RANGS[a.rang] + ', c’est couper après le chiffre ' + CHIFFRES[a.rang] : 'Arrondir ' + RANGS[a.rang] + ', c’est prendre la valeur la plus proche à ce rang') + ' : ' + t(exo.approche(a)) + ' ' + unite(a) + '.';
          } }
      ];
    },
    outils: ['calculatrice-scientifique'],
    outilsPour: function (q, rang) { return rang || [3, 4].indexOf(q.numero) >= 0 ? ['calculatrice-scientifique'] : []; }, // valeur exacte : questions 3 et 4 seulement, comme dans l’original
    calculatrice: { avec: ['π', '²'] },
    figure: function (q, zone) { MEP.aires5.disque(zone, MEP.aires.cm(exo.rayon(q).fois(q.diametre ? 2 : 1)), q.diametre); },
    aide: function (zone) {
      const A = MEP.aires;
      zone.append(A.p('Commence par la valeur exacte, écrite avec π. Remplace ensuite π à la calculatrice.'),
        A.liste(['Périmètre d’un disque de rayon r = 2 × π × r. Aire de ce disque = π × r × r.', 'Exemple : pour un rayon de 11 cm, le périmètre est 22 × π cm et l’aire est 121 × π cm².', 'Si le diamètre est donné, calcule d’abord le rayon : c’est la moitié du diamètre.',
          'Tronquer, c’est couper le nombre après le rang demandé. Arrondir, c’est choisir la valeur la plus proche. Exemple : 4 × π ≈ 12,566… Au dixième, la valeur tronquée est 12,5 et la valeur arrondie est 12,6.', 'Avec 3,14 à la place de π, le résultat peut être faux : utilise la touche π.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
