/*
 * 5G4s6ex4.js — « Utiliser l’aire dans un calcul »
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
    id: '5G4s6ex4',
    titre: 'Utiliser l’aire dans un calcul',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'surface', 'figures', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G8aires', 'exercices/communs/5G4aires'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Pense aux espaces !', zeros: 'Supprime les zéros inutiles !', dixieme: 'Il faut une valeur arrondie au dixième !' },
    messages: { arrondi: 'Presque ! Vérifie ton arrondi au dixième.' },
    // Longueurs en millimètres. Parallélogramme : base b et hauteur h, second côté c et sa hauteur k ; losange : diagonales x et y, côté c et hauteur k.
    tirer: function (numero, alea) {
      const e = alea.entier;
      if (numero < 3) return { forme: 'parallelogramme', h: e(40, 49), b: e(40, 49), d: e(17, 50), cherche: numero === 1 ? 'k' : 'b' };
      let q, m;
      // Le côté cherché peut aussi se déduire des diagonales : on garde les tirages où les deux calculs donnent le même dixième.
      do { q = { forme: 'losange', x: e(50, 59), y: e(30, 49), cherche: ['k', 'c', 'x'][numero - 3] }; m = exo.mesures(q); } while (q.cherche === 'c' && m.attendu !== m.c);
      return q;
    },
    mesures: function (q) { // k est arrondi au dixième ; la longueur cherchée se calcule avec les longueurs écrites
      const r = MEP.aires5.arrondir, m = Object.assign({}, q);
      if (q.x) {
        m.c = Math.round(Math.hypot(q.x, q.y) / 2); m.k = r(q.x * q.y, 2 * m.c);
        m.attendu = q.cherche === 'k' ? m.k : q.cherche === 'c' ? r(q.x * q.y, 2 * m.k) : r(2 * m.c * m.k, q.y);
      } else { m.c = Math.round(Math.hypot(q.h, q.d)); m.k = r(q.b * q.h, m.c); m.attendu = q.cherche === 'k' ? m.k : r(m.c * m.k, q.h); }
      return m;
    },
    verifier: function (q, r) { return MEP.aires5.verifierDixieme(r, exo.mesures(q).attendu, []); },
    solution: function (q) { return MEP.saisi(MEP.aires5.mm(exo.mesures(q).attendu)); },
    exemples: function (q) { return MEP.aires5.exemplesDixieme(exo.mesures(q).attendu, []); },
    explication: function (q) {
      const m = exo.mesures(q), P = MEP.aires5, t = function (n) { return P.mm(n).texte(); }, fin = ', soit environ ' + P.cm(m.attendu) + '.';
      if (!q.x) {
        const p = q.cherche === 'k' ? [m.b, m.h, m.c] : [m.c, m.k, m.h], a = MEP.decimal(p[0] * p[1], 2).texte();
        return 'Aire du parallélogramme = base × hauteur = ' + t(p[0]) + ' × ' + t(p[1]) + ' = ' + a + '. Avec l’autre base et sa hauteur, l’aire est la même. La longueur cherchée est ' + a + ' ÷ ' + t(p[2]) + fin;
      }
      if (q.cherche === 'x') {
        const a = MEP.decimal(m.c * m.k, 2);
        return 'Aire du losange = côté × hauteur = ' + t(m.c) + ' × ' + t(m.k) + ' = ' + a.texte() + '. C’est aussi D × d ÷ 2, donc D × d = 2 × ' + a.texte() + ' = ' + a.fois(2).texte() + '. La diagonale cherchée est ' + a.fois(2).texte() + ' ÷ ' + t(m.y) + fin;
      }
      const a = MEP.decimal(m.x * m.y * 5, 3).texte();
      return 'Aire du losange = D × d ÷ 2 = ' + t(m.x) + ' × ' + t(m.y) + ' ÷ 2 = ' + a + '. C’est aussi côté × hauteur. La longueur cherchée est ' + a + ' ÷ ' + t(q.cherche === 'k' ? m.c : m.k) + fin;
    },
    consigne: function (q, champ) {
      const A = MEP.aires;
      return [A.p('Calcule la longueur marquée d’un « ? », arrondie au dixième.'), A.p('La figure n’est pas en vraie grandeur.', 'mode'), A.p(['Longueur : ', champ('reponse'), ' cm']),
        MEP.html('details', {}, [MEP.html('summary', { style: 'min-height:44px;line-height:44px' }, 'Coup de pouce'), A.p('Commence par calculer l’aire de ce ' + MEP.aires5.NOMS[q.forme] + ' !')])];
    },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 6, etiquette: 'Longueur en centimètres' },
    outils: ['calculatrice'],
    figure: function (q, zone) {
      const P = MEP.aires5, m = exo.mesures(q), t = function (n) { return n === q.cherche ? '?' : P.cm(m[n]); }, titre = P.NOMS[q.forme] + ' avec une longueur inconnue marquée « ? »';
      if (q.x) {
        const c = P.contour(q), o = P.losange(q, t('x'), t('y'));
        P.feuille(zone, titre, Object.assign(o, { hauteurs: [{ s: c[0], u: c[3], v: c[2], texte: t('k') }], cotes: [{ a: c[3], b: c[2], texte: t('c') }] }));
        return;
      }
      const c = P.contour({ a: 0, g: q.b, b: q.d, p: q.b, h: q.h });
      P.feuille(zone, titre, { contour: c, hauteurs: [{ s: c[3], u: c[0], v: c[1], texte: t('h') }, { s: c[0], u: c[1], v: c[2], texte: t('k') }], cotes: [{ a: c[0], b: c[1], texte: t('b') }, { a: c[1], b: c[2], texte: t('c') }] });
    },
    aide: function (zone) {
      const A = MEP.aires;
      zone.append(A.p('On peut souvent calculer la même aire de deux façons.'), A.liste(['Parallélogramme : aire = base × hauteur relative à cette base. Il y a deux bases possibles, chacune avec sa hauteur.', 'Losange : aire = D × d ÷ 2, avec ses diagonales. C’est aussi un parallélogramme : aire = côté × hauteur.',
        'Exemple : un parallélogramme a une base de 12 cm ; la hauteur relative mesure 5 cm. Son aire est 12 × 5 = 60, donc 60 cm². Son autre base mesure 7 cm : sa hauteur est 60 ÷ 7 ≈ 8,57, soit 8,6 cm environ.', 'Pour arrondir au dixième, regarde le chiffre des centièmes : à partir de 5, on ajoute un dixième.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
