/*
 * 4G5s4ex9.js — « Utilisation du volume de la pyramide »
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
    id: '4G5s4ex9',
    titre: 'Utilisation du volume de la pyramide',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'nombres', 'nombres-reels', 'formules', 'figures', 'solides', 'exercices/communs/4G5s4volumes'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['π', '²', '√'] },
    note: 'dernier',
    remarques: { vide: 'Il faut saisir une réponse !' },
    // 1 et 2 : volume exact ; 3 et 4 : volume arrondi à l'unité ; 5 : volume en litres, l'aire puis la hauteur, ou l'aire puis le côté.
    tirer: function (numero, alea) {
      const V = MEP.volumes4G5, cas = [1, 2, 5, 8, 4][numero - 1], loin = MEP.loinDuMilieu;
      let q, bon;
      do {
        q = { n: numero, cas: cas, unite: alea.un(['cm', 'dm']), AB: alea.entier(60, 110), AD: alea.entier(60, 110), AE: alea.entier(60, 110) };
        if (numero === 2 || numero === 3 || numero === 5) q.AD = q.AB;
        if (numero === 5) q.cherche = alea.un(['hauteur', 'cote']);
        const calcul = V.coefPyramide(q);
        bon = numero > 2 || q.AB * q.AD * q.AE % 3 === 0;
        if (!bon || (numero > 2 && !loin(calcul, 0))) { bon = false; continue; }
        q.V = MEP.saisi(numero < 3 ? MEP.reel(calcul).nombre() : MEP.arrondiReel(calcul, 0)); // en unite³
        if (numero < 3) continue;
        const c = exo.calculs(q);
        bon = loin(c[1], 1) && (q.n === 3 || q.cherche === 'hauteur' || (loin(c[0], 2) && MEP.arrondiReel(exo.calculs(q, MEP.saisi(MEP.arrondiReel(c[0], 2)))[1], 1).egale(MEP.arrondiReel(c[1], 1))));
      } while (!bon);
      return q;
    },
    // [aire de la base, longueur cherchée]
    calculs: function (q, aire) {
      const V = MEP.volumes4G5, d = V.dix, connue = q.n === 1 || q.n === 3 || q.cherche === 'hauteur';
      const a = aire || (connue ? V.coefAire(q) : '3×' + q.V + '/' + d(q.n === 4 ? q.AB : q.AE));
      return [a, connue ? '3×' + q.V + '/(' + a + ')' : q.n === 4 ? '2×(' + a + ')/' + d(q.AD) : '√(' + a + ')'];
    },
    consigne: function (q) {
      const V = MEP.volumes4G5, d = V.PYRAMIDES[q.cas], L = function (n) { return V.longueur(q[n], q); }, l = [];
      l.push(V.p('Le solide ' + d.nom + ' est une pyramide à base ' + ['', 'rectangulaire', 'carrée', 'triangulaire', 'triangulaire', 'carrée'][q.n] + ', inscrite dans le pavé droit ABCDEFGH.' + (d.precise ? ' ' + d.precise.replace('rectangle', 'carré') : '')));
      const volume = 'Le volume de la pyramide est ' + (q.n < 3 ? 'égal à ' : 'd’environ ') + (q.n === 5 && q.unite === 'cm' ? MEP.reel(q.V + '/1000').nombre().texte() : V.joli(q.V)) + ' ' + (q.n === 5 ? 'L' : q.unite + '³') + '.' + (q.n < 3 ? '' : ' Utilise cette valeur dans tes calculs.');
      const donnee = { 1: 'AB = ' + L('AB') + ' et AD = ' + L('AD') + '.', 2: 'AE = ' + L('AE') + '.', 3: 'AB = AD = ' + L('AB') + '.', 4: 'AB = ' + L('AB') + ' et AD = ' + L('AD') + '.', 5: 'ABCD est un carré' + (q.cherche === 'hauteur' ? ' avec AB = ' + L('AB') + '.' : ', et AE = ' + L('AE') + '.') }[q.n];
      return l.concat([V.p(donnee), V.p(volume)]);
    },
    figure: function (q, zone) { const V = MEP.volumes4G5, t = V.dessinerInscrite(zone, q); return { bloquer: function () { V.corrigerInscrite(t, q); } }; }, // à la fin de la question : la hauteur apparaît
    temps: function (q) {
      const V = MEP.volumes4G5, d = V.PYRAMIDES[q.cas], j = V.joli, c = exo.calculs(q), u = q.unite, connue = q.n === 1 || q.n === 3 || q.cherche === 'hauteur', exact = q.n < 3;
      const litres = q.n === 5 ? [u === 'cm' ? '1 L = 1 000 cm³, donc V ≈ ' + j(q.V) + ' cm³.' : '1 L = 1 dm³, donc V ≈ ' + j(q.V) + ' dm³.'] : [];
      const formule = 'Volume = aire de la base × hauteur ÷ 3, donc aire de la base × hauteur = 3 × volume.', haut = V.dix(q.n === 4 ? q.AB : q.AE);
      const e1 = connue || q.n === 2 ? null : V.ecritNombre({ calcul: c[0], rang: 2 });
      const aire = connue ? (q.n === 5 ? ['La base JKLM est un carré dont les diagonales [JL] et [KM] mesurent autant que AB.'] : [d.nature]).concat(V.explicationAire(q).slice(1))
        : litres.concat([formule, q.n === 4 ? 'La hauteur issue de F est FE, et FE = AB.' : q.n === 5 ? 'La hauteur issue de I est égale à AE.' : 'La hauteur issue de I est égale à AE.', MEP.formule('"Aire"(' + d.base + ') = (3×' + q.V + ')/' + haut + (exact ? ' = ' + V.ecritNombre({ calcul: c[0] }) : ' ≈ ' + e1)), 'L’aire est ' + (exact ? '' : 'environ ') + j(exact ? V.ecritNombre({ calcul: c[0] }) : e1) + ' ' + u + '².']);
      const t1 = V.tempsNombre({ titre: 'Aire de la base', premier: true, question: connue || exact ? 'Calcule l’aire exacte de la base ' + d.base + '.' : 'Quel arrondi au centième de l’aire de la base ' + d.base + ' peux-tu donner ?', avant: 'Aire(' + d.base + ')', unite: u + '²', calcul: c[0], rang: connue || exact ? undefined : 2, explication: aire });
      const nom = ['', 'AE', 'AB', 'AE', 'HD', q.cherche === 'hauteur' ? 'h' : 'JK'][q.n], arrondi = ' Tu donneras l’arrondi au dixième.';
      const question = q.n === 1 ? 'Calcule la valeur exacte, en ' + u + ', de la hauteur [AE] de la pyramide ' + d.nom + '.' : q.n === 2 ? 'Calcule la valeur exacte, en ' + u + ', du côté [AB] du carré ABCD.'
        : q.n === 3 ? 'Calcule la hauteur [AE] de la pyramide ' + d.nom + '.' + arrondi : q.n === 4 ? 'Calcule la longueur du côté [HD] de la base ADH.' + arrondi
          : q.cherche === 'hauteur' ? 'Calcule, en ' + u + ', la hauteur h de la pyramide ' + d.nom + '.' + arrondi : 'Calcule la longueur du côté [JK] de la base JKLM.' + arrondi;
      const o = { titre: q.n === 1 || q.n === 3 || q.cherche === 'hauteur' ? 'Hauteur' : 'Côté de la base', question: question, avant: nom, unite: u, calcul: c[1], rang: exact ? undefined : 1 }, fin = V.ecritNombre(o), signe = exact ? ' = ' : ' ≈ ';
      const a = connue ? V.aire(q) : exact ? V.ecritNombre({ calcul: c[0] }) : e1;
      o.explication = connue ? litres.concat([formule, MEP.formule(nom + ' = (3×' + q.V + ')/' + a), nom + signe + j(fin) + ' ' + u + '.'])
        : q.n === 4 ? ['Le triangle ADH est rectangle en D : son aire est AD × HD ÷ 2.', MEP.formule('HD ≈ (2×' + a + ')/' + V.dix(q.AD)), 'HD ≈ ' + j(fin) + ' ' + u + '.']
          : ['La base est un carré : on cherche le nombre positif dont le carré est ' + j(a) + '.', MEP.formule(nom + signe + '√(' + a + ')' + signe + fin), nom + signe + j(fin) + ' ' + u + '.'];
      return [t1, V.tempsNombre(o)];
    },
    aide: function (zone) {
      const V = MEP.volumes4G5;
      V.aideVolume(zone, 'pyramide');
      zone.append(V.p('Quand on connaît le volume : aire de la base × hauteur = 3 × volume.'), V.p('Exemple : volume 20 cm³ et aire de la base 12 cm². La hauteur est 3 × 20 ÷ 12 = 5 cm.'), V.p('Un carré d’aire 49 cm² a des côtés de 7 cm, car 7 × 7 = 49. La touche √ de la calculatrice donne ce côté.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
