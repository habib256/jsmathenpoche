/*
 * 4G3s5ex4.js — « Tangente, Pythagore »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const definir = function () {
    const K = MEP.calculs43, n = K.nom;
    const s = K.s;
    return K.exercice({
      id: '4G3s5ex4',
      titre: 'Tangente, Pythagore',
      parTemps: true,
      calculatrice: { avec: ['√', '²'] },
      messages: { faux: 'Faux !' },
      preparer: function (alea) { return { oui: alea.melange([true, false]), cotes: alea.melange(['OB', 'AB', 'OA']) }; },
      tirer: function (numero, alea, partie) {
        for (;;) {
          const base = { type: 'cercle', n: Object.assign({ O: 'O' }, K.lettres(alea, 'AB', 'ABDEF')), tour: alea.un([0, 180]) + alea.entier(-28, 28), miroir: alea.un([false, true]) };
          if (numero < 3) { const oui = partie.serie.oui[numero - 1], t = oui ? K.cercle(alea, true) : K.cerclePresque(alea); return Object.assign(base, { genre: 'ouinon', oui: oui, l: { AB: t.AB, OA: t.OA, OB: t.OB } }); }
          const t = K.cercle(alea, numero === 5), c = partie.serie.cotes[numero - 3], q = Object.assign(base, { genre: 'nombre', tol: numero === 5 ? '' : '0,1', c: c, l: {} });
          ['OA', 'OB', 'AB'].forEach(function (r) { if (r !== c) q.l[r] = t[r]; });
          const a = c === 'OA' ? 'OB' : 'OA', b = c === 'AB' ? 'OB' : 'AB';
          q.calcul = '√(' + s(t[a]) + '²' + (c === 'OA' ? '+' : '−') + s(t[b]) + '²)';
          q.pieges = ['√(' + s(t.OA) + '²+' + s(t[b]) + '²)'];
          if (numero === 5 || K.net(q)) return q;
        }
      },
      consigne: function (q, champ) {
        const N = function (r) { return n(q, r); }, d = K.donne(q, Object.keys(q.l));
        if (q.genre === 'ouinon') return [K.phrase('On donne ' + d[0] + ', ' + d[1] + ' et ' + d[2] + '.'), K.phrase('La droite (' + N('AB') + ') est-elle tangente au cercle de centre O qui passe par ' + q.n.B + ' ?'), champ('reponse')];
        return [K.phrase('La droite (' + N('AB') + ') est tangente en ' + q.n.B + ' au cercle de centre O.'), K.phrase('On donne ' + d.join(' et ') + '.'), K.phrase(['Alors ' + N(q.c) + (q.tol ? ' ≈ ' : ' = '), K.unite(champ('reponse'))]), K.precision(q)];
      },
      explication: function (q) {
        const N = function (r) { return n(q, r); };
        if (q.genre === 'nombre') return K.lignes([['La tangente est perpendiculaire au rayon [' + N('OB') + '].']].concat(K.pythagore(q, 'OBA', q.c)));
        return K.lignes(K.comparer(q, 'OA', 'OB', 'AB').concat(q.oui ? [['Les deux résultats sont égaux : d’après la réciproque du théorème de Pythagore, ' + N('OAB') + ' est rectangle en ' + q.n.B + '.'], ['La droite (' + N('AB') + ') est perpendiculaire au rayon [' + N('OB') + '] en ' + q.n.B + ' : elle est tangente au cercle.']]
          : [['Les deux résultats sont différents : d’après le théorème de Pythagore, ' + N('OAB') + ' n’est pas rectangle en ' + q.n.B + '.'], ['La droite (' + N('AB') + ') n’est pas perpendiculaire au rayon [' + N('OB') + '] : elle n’est pas tangente au cercle.']]));
      },
      aide: function (zone) { K.aidePythagore(zone, [K.aideTangente + ' Une droite qui passe par un point du cercle sans être perpendiculaire au rayon n’est pas tangente.'], K.aideReciproque); }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/4G3s1calculs.js').then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
