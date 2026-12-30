/*
 * 4G5s4ex10.js — « Utilisation du volume du cône »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const exo = {
    id: '4G5s4ex10',
    titre: 'Utilisation du volume du cône',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'nombres', 'nombres-reels', 'formules', 'figures', 'solides', 'exercices/communs/4G5s4volumes'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['π', '²', '√'] },
    note: 'dernier',
    remarques: { vide: 'Il faut saisir une réponse !' },
    // 1 et 2 : volume exact ; 3 et 4 : volume arrondi à l'unité ; 5 : volume en litres. On cherche le rayon, ou la hauteur.
    tirer: function (numero, alea) {
      const loin = MEP.loinDuMilieu, un = function (c) { return MEP.arrondiReel(c, 0); };
      let q, bon;
      do {
        q = { n: numero, r: alea.entier(6, 15), h: alea.entier(8, 22), unite: alea.un(['cm', 'dm']), cherche: numero === 5 ? alea.un(['rayon', 'hauteur']) : numero % 2 ? 'rayon' : 'hauteur' };
        const n = q.r * q.r * q.h, calcul = n + '×π/3';
        bon = numero === 5 || (n % 3 === 0) === (numero < 3);
        if (!bon) continue;
        if (numero < 3) { q.V = String(n / 3); continue; }
        const rang = numero === 5 && q.unite === 'cm' ? -1 : 0; // au centième de litre
        bon = loin(calcul, rang);
        q.V = MEP.saisi(MEP.arrondiReel(calcul, rang));
        const c = exo.calculs(q), bonne = MEP.decimal(q.cherche === 'rayon' ? q.r : q.h, 0);
        bon = bon && loin(c[1], 0) && un(c[1]).egale(bonne) && un(c[1].replace(/(\d?)π/, function (t, k) { return (k && k + '×') + '3,14'; })).egale(bonne);
        if (bon && q.cherche === 'rayon') bon = loin(c[0], 0) && un(exo.calculs(q, MEP.saisi(un(c[0])))[1]).egale(bonne);
      } while (!bon);
      return q;
    },
    calculs: function (q, aire) {
      const exact = q.n < 3, a = aire || (q.cherche === 'rayon' && !exact ? '3×' + q.V + '/' + q.h : q.r * q.r + 'π');
      return [a, exact ? String(q.cherche === 'rayon' ? q.r : q.h) : q.cherche === 'rayon' ? '√((' + a + ')/π)' : '3×' + q.V + '/(' + q.r * q.r + 'π)'];
    },
    consigne: function (q) {
      const V = MEP.volumes4G5, L = q.n === 5;
      return [V.p('Ce cône a un volume ' + (q.n < 3 ? 'de ' + V.joli(q.V) + 'π' : 'd’environ ' + (L && q.unite === 'cm' ? MEP.reel(q.V + '/1000').nombre().texte() : V.joli(q.V))) + ' ' + (L ? 'L' : q.unite + '³') + '.' + (q.n < 3 ? '' : ' Utilise cette valeur dans tes calculs.')),
        V.p(q.cherche === 'rayon' ? 'Sa hauteur [SO] mesure ' + q.h + ' ' + q.unite + '.' : 'Son rayon [OA] mesure ' + q.r + ' ' + q.unite + '.')];
    },
    figure: function (q, zone) {
      const V = MEP.volumes4G5, dessiner = function (fini) {
        const signe = q.n < 3 ? ' = ' : ' ≈ ';
        V.dessinerCone(zone, q.r, q.h, [['S', 'O', q.cherche === 'rayon' ? q.h + ' ' + q.unite : fini ? 'h' + signe + q.h + ' ' + q.unite : 'h = ?'], ['O', 'A', q.cherche === 'hauteur' ? q.r + ' ' + q.unite : fini ? 'R' + signe + q.r + ' ' + q.unite : 'R = ?']]);
      };
      dessiner(false);
      return { bloquer: function () { MEP.vider(zone); dessiner(true); } }; // à la fin de la question : la longueur trouvée
    },
    temps: function (q) {
      const V = MEP.volumes4G5, u = q.unite, c = exo.calculs(q), exact = q.n < 3, a = q.r * q.r, pi = exact ? 'π' : '', rayon = q.cherche === 'rayon';
      const litres = q.n === 5 ? [u === 'cm' ? '1 L = 1 000 cm³, donc V ≈ ' + V.joli(q.V) + ' cm³.' : '1 L = 1 dm³, donc V ≈ ' + V.joli(q.V) + ' dm³.'] : [];
      const formule = 'Volume = aire de la base × hauteur ÷ 3, donc aire de la base × hauteur = 3 × volume.';
      let t1, A;
      if (rayon && !exact) {
        const o = { titre: 'Aire de la base', premier: true, question: 'Quel arrondi à l’unité de l’aire de la base peux-tu donner ?', avant: 'Aire', unite: u + '²', calcul: c[0], rang: 0 };
        A = V.ecritNombre(o);
        o.explication = litres.concat([formule, MEP.formule('"Aire" = (3×' + q.V + ')/' + q.h), 'L’aire est environ ' + V.joli(A) + ' ' + u + '².']);
        t1 = V.tempsNombre(o);
      } else t1 = V.tempsAire({ attendu: a + 'π', explication: rayon ? [formule, MEP.formule('"Aire" = (3×' + q.V + 'π)/' + q.h + ' = ' + a + 'π'), 'L’aire est ' + a + 'π ' + u + '².'] : V.explicationAireCone(q) });
      const o = { titre: rayon ? 'Rayon' : 'Hauteur', question: (rayon ? 'Calcule le rayon R du disque de base.' : 'Calcule la hauteur h du cône.') + (exact ? '' : ' Tu donneras l’arrondi à l’unité.'), avant: rayon ? 'R' : 'h', unite: u, calcul: c[1], rang: exact ? undefined : 0 };
      o.explication = !rayon ? litres.concat([formule, MEP.formule('h = (3×' + q.V + pi + ')/(' + a + 'π)'), 'h ' + (exact ? '= ' : '≈ ') + q.h + ' ' + u + '.'])
        : exact ? ['L’aire du disque est π × R², donc R² = ' + a + '.', 'R = ' + q.r + ' ' + u + ', car ' + q.r + ' × ' + q.r + ' = ' + a + '.']
          : ['L’aire du disque est π × R².', MEP.formule('R² ≈ ' + A + '/π ≈ ' + MEP.saisi(MEP.arrondiReel(A + '/π', 1))), MEP.formule('R ≈ √(' + MEP.saisi(MEP.arrondiReel(A + '/π', 1)) + ')'), 'R ≈ ' + q.r + ' ' + u + '.'];
      return [t1, V.tempsNombre(o)];
    },
    aide: function (zone) {
      const V = MEP.volumes4G5;
      V.aideVolume(zone, 'cone');
      zone.append(V.p('Quand on connaît le volume : aire de la base × hauteur = 3 × volume.'), V.p('Exemple : volume 12π cm³ et hauteur 4 cm. Aire de la base = 3 × 12π ÷ 4 = 9π cm². Comme 9 = 3 × 3, le rayon est 3 cm.'), V.p('Avec un volume arrondi, on divise l’aire par π, puis on utilise la touche √ de la calculatrice.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
