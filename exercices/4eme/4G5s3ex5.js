/*
 * 4G5s3ex5.js — « Aire et cônes »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const h = function (nom, contenu) { return MEP.html(nom, {}, contenu); };

  const exo = {
    id: '4G5s3ex5',
    titre: 'Aire et cônes',
    questions: 5,
    essais: 2,
    modules: ['solides', 'nombres', 'nombres-reels', 'formules', 'champs', 'deroulement', 'exercices/communs/4G5s3solides'],
    outils: ['calculatrice-scientifique', 'brouillon'],
    calculatrice: { sans: ['cos', 'sin', 'tan', 'acos', 'asin', 'atan', '^', 'inverse', '×10^'] },
    brouillon: { avec: ['π', '≈'] },
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', non_simplifie: 'Effectue le calcul du nombre placé devant π !' },
    messages: {
      faux: 'Faux !', exacte: 'Tu dois donner la valeur exacte, pas une valeur approchée !', pi_oublie: 'Tu as oublié π !', approche: 'Tu dois donner un arrondi, pas la valeur exacte !',
      rang: 'L’arrondi ne correspond pas à celui qui est demandé !', laterale: 'Faux ! C’est l’aire latérale : il manque l’aire du disque de base.', disque: 'Faux ! C’est l’aire du disque de base.'
    },
    preparer: function (alea) { return alea.melange([1, 2, 3]).slice(0, 2).concat(alea.melange([1, 2, 3])); }, // 1 : valeur exacte ; 2 : à l'unité ; 3 : au dixième
    tirer: function (numero, alea, partie) {
      const q = { solide: 'cone', type: numero < 3 ? 'laterale' : 'totale', forme: partie.serie[numero - 1] };
      do { q.r = alea.entier(40, 80); q.g = Math.floor((q.r * alea.entier(25, 35) + 5) / 10); } while (q.forme > 1 && !MEP.loinDuMilieu(exo.calcul(q), q.forme - 2));
      return q;
    },
    calcul: function (q) { return MEP.aires4G5.pi(MEP.aires4G5.coefficient(q)); },
    verifier: function (q, r) {
      const v = q.type === 'totale' ? (r || {}).reponse : r, parties = q.type === 'totale' ? MEP.aires4G5.morceaux(q) : null, l = parties && { laterale: MEP.aires4G5.pi(parties[0].n), disque: MEP.aires4G5.pi(parties[1].n) };
      if (!v) return 'vide';
      return MEP.comparerReels(v, exo.calcul(q), { forme: q.forme === 1 ? 'simplifiee' : 'arrondie', rang: q.forme - 2, confusions: l || {}, renommer: { valeur_exacte: 'exacte', tronque: 'rang' } });
    },
    fautes: function () { return ['reponse']; },
    solution: function (q) {
      const K = MEP.aires4G5, n = K.coefficient(q), s = q.forme === 1 ? K.ecrirePi(n) : MEP.saisi(MEP.arrondiReel(exo.calcul(q), q.forme - 2)), m = K.morceaux(q);
      return q.type === 'totale' ? { lat: K.ecrirePi(m[0].n), disque: K.ecrirePi(m[1].n), reponse: s } : s;
    },
    autresJustes: function (q) { return q.type === 'totale' ? [{ lat: '', disque: '', reponse: exo.solution(q).reponse }] : []; },
    exemples: function (q) {
      const K = MEP.aires4G5, n = K.coefficient(q), dire = function (t) { return q.type === 'totale' ? { lat: '', disque: '', reponse: t } : t; }, m = K.morceaux(q);
      const e = q.forme === 1 ? [[MEP.saisi(n), 'pi_oublie'], [MEP.saisi(MEP.arrondiReel(exo.calcul(q), 1)), 'exacte'], [MEP.saisi(MEP.decimal(q.r, 1)) + '×' + MEP.saisi(MEP.decimal(q.g, 1)) + 'π', q.type === 'totale' ? 'laterale' : 'non_simplifie']] : [[K.ecrirePi(n), 'approche'], [MEP.saisi(MEP.arrondiReel(exo.calcul(q), 5)), 'rang']];
      if (q.type === 'totale') m.forEach(function (x, i) { e.push([q.forme === 1 ? K.ecrirePi(x.n) : MEP.saisi(MEP.arrondiReel(K.pi(x.n), q.forme - 2)), i ? 'disque' : 'laterale']); });
      return e.map(function (x) { return [dire(x[0]), x[1]]; });
    },
    explication: function (q) { return MEP.aires4G5.correctionRonde(q, q.forme === 1 ? undefined : q.forme - 2); },
    consigne: function (q, champ) {
      const K = MEP.aires4G5, totale = q.type === 'totale', l = [K.p('Ce cône de révolution a un disque de base de rayon ' + K.cm(q.r) + '. Une génératrice mesure ' + K.cm(q.g) + '.')];
      l.push(K.p('Aire latérale = R × a × π, avec R le rayon du disque de base et a la longueur d’une génératrice.'));
      if (totale) l.push(K.p('Ces deux cases peuvent t’aider. Seule l’aire totale est évaluée.'), K.champ(champ, 'lat', 'Valeur exacte de l’aire latérale :'), K.champ(champ, 'disque', 'Valeur exacte de l’aire du disque de base :'));
      l.push(K.p([totale ? 'Calcule l’aire totale de ce cône. ' : 'Calcule l’aire latérale de ce cône. ', h('strong', q.forme === 1 ? 'Donne la valeur exacte.' : 'Donne l’arrondi ' + (q.forme === 2 ? 'à l’unité.' : 'au dixième.'))]), K.champ(champ, 'reponse', totale ? 'Aire totale :' : 'Aire latérale :'));
      return l;
    },
    saisie: function (q) {
      const c = q.type === 'totale' ? { reponse: { etiquette: 'Aire totale en cm²' }, lat: { facultatif: true, etiquette: 'Aire latérale, case non évaluée' }, disque: { facultatif: true, etiquette: 'Aire du disque de base, case non évaluée' } } : { reponse: { etiquette: 'Aire latérale en cm²' } };
      return MEP.aires4G5.saisiePi(c);
    },
    figure: function (q, zone) { const K = MEP.aires4G5; K.cone(zone, { r: q.r, h: K.hauteurCone(q.r, q.g) }, { cotes: [['_O', '_A', K.cm(q.r)], ['_S', '_A', K.cm(q.g)]], etiquette: 'Cône de rayon ' + K.cm(q.r) + ' et de génératrice ' + K.cm(q.g) }); },
    aide: function (zone) { MEP.aires4G5.aideCone(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
