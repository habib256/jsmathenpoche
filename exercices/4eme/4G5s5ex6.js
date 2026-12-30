/*
 * 4G5s5ex6.js — « Synthèse (niveau 1) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const v1 = function (q) { return MEP.mesures4G5.v(q.g); };

  const exo = {
    id: '4G5s5ex6',
    titre: 'Synthèse (niveau 1)',
    questions: 5,
    essais: 2,
    modules: ['solides', 'demonstration', 'nombres', 'nombres-reels', 'formules', 'champs', 'exercices/communs/4G5s3solides', 'exercices/communs/4G5s3mesures'],
    outils: ['calculatrice-scientifique', 'brouillon'],
    calculatrice: { sans: ['sin', 'tan', 'asin', 'atan', '^', 'inverse', '×10^'] },
    brouillon: { avec: ['cos(', 'π', '≈'] },
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', non_simplifie: 'Effectue le calcul du nombre placé devant π !' },
    messages: {
      faux: function (q) { return 'Faux ! ' + ['Volume d’un cône = (rayon² × π × hauteur) ÷ 3, et 1 L = 1 000 cm³.', 'Utilise la propriété de Pythagore dans un triangle rectangle.', 'Utilise la propriété de Thalès : écris des quotients égaux.', 'Le petit cône a pour rayon IM et pour hauteur SI.', 'Utilise le cosinus de l’angle OSA dans le triangle SOA rectangle en O.'][q.n - 1]; },
      pi: 'La valeur exacte doit être exprimée en fonction de π !', millieme: 'L’arrondi au millième de litre est faux ! 1 L = 1 000 cm³.', tronque: 'Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Regarde bien l’arrondi demandé !'
    },
    preparer: function (alea) { // un seul cône pour les cinq questions ; longueurs en dixièmes de centimètre
      const K = MEP.mesures4G5;
      return K.jusqua(function () {
        const q = { r: alea.entier(100, 150), h: alea.entier(120, 220), k: alea.entier(2, 7) };
        if (q.r * q.h % 300) return null; // pour que le volume exact soit décimal
        q.g = Number(MEP.arrondiReel('√(' + (q.r * q.r + q.h * q.h) + ')', 0).texte());
        return [1, 2, 4, 5].every(function (n) { const x = Object.assign({ n: n }, q); return K.net(exo.calcul(x), exo.rang(x)); }) ? q : null;
      });
    },
    tirer: function (numero, alea, partie) { return Object.assign({ n: numero }, partie.serie); },
    volume: function (q) { return MEP.decimal(q.r * q.r * q.h / 3, 3); }, // nombre placé devant π, en cm³
    petit: function (q) { return { r: MEP.saisi(MEP.decimal(q.r * (10 - q.k), 2)), h: MEP.saisi(MEP.decimal(q.h * (10 - q.k), 2)) }; },
    rang: function (q) { return [3, 1, 2, 3, 0][q.n - 1]; },
    calcul: function (q) {
      const v = MEP.mesures4G5.v, x = exo.petit(q);
      return [MEP.saisi(exo.volume(q)) + '×π/1000', '√(' + v(q.r) + '²+' + v(q.h) + '²)', x.r, x.r + '²×π×' + x.h + '/3', 'acos(' + v(q.h) + '/' + v(q.g) + ')'][q.n - 1];
    },
    verifier: function (q, r) {
      const arrondi = function (t) { return MEP.comparerReels(t, exo.calcul(q), { forme: 'arrondie', rang: exo.rang(q), renommer: { approche: 'rang' } }); };
      if (q.n === 3) return MEP.comparerReels(r || '', exo.calcul(q));
      if (q.n > 1) return arrondi(r || '');
      const l = [r && r.exact, r && r.litres].filter(Boolean).length;
      if (l < 2) return l ? 'incomplet' : 'vide';
      const a = MEP.comparerReels(r.exact, MEP.saisi(exo.volume(q)) + '×π', { forme: 'simplifiee', renommer: { valeur_exacte: 'pi', pi_oublie: 'pi' } }), b = arrondi(r.litres);
      const mal = [a, b].filter(function (c) { return c === 'ecriture' || c === 'zeros' || c === 'non_simplifie'; })[0];
      return mal || (a !== 'juste' ? a : b === 'juste' ? 'juste' : 'millieme');
    },
    fautes: function (q, r) {
      if (q.n > 1) return ['reponse'];
      const s = exo.solution(q), l = [];
      if (MEP.comparerReels(r.exact, s.exact) !== 'juste') l.push('exact');
      if (MEP.comparerReels(r.litres, s.litres) !== 'juste') l.push('litres');
      return l;
    },
    solution: function (q) { const f = MEP.saisi(MEP.arrondiReel(exo.calcul(q), exo.rang(q))); return q.n === 1 ? { exact: MEP.saisi(exo.volume(q)) + 'π', litres: f } : f; },
    exemples: function (q) {
      const s = exo.solution(q);
      if (q.n === 1) return [[{ exact: MEP.saisi(exo.volume(q)), litres: s.litres }, 'pi'], [{ exact: s.exact, litres: '1' }, 'millieme'], [{ exact: '2π', litres: s.litres }, 'faux'], [{ exact: s.exact, litres: '' }, 'incomplet'], [{ exact: '2×3π', litres: s.litres }, 'faux']];
      if (q.n === 3) return [['1', 'faux']];
      const v = MEP.reel(exo.calcul(q)), n = exo.rang(q), l = [['1', 'faux']];
      if (!v.tronque(n).egale(v.arrondi(n))) l.push([MEP.saisi(v.tronque(n)), 'tronque']);
      if (!v.arrondi(n + 1).egale(v.arrondi(n)) && !v.arrondi(n + 1).egale(v.tronque(n + 1))) l.push([MEP.saisi(v.arrondi(n + 1)), 'rang']);
      return l;
    },
    explication: function (q) {
      const K = MEP.mesures4G5, v = K.v, x = exo.petit(q), s = exo.solution(q), so = v(q.h), oa = v(q.r);
      if (q.n === 1) return [K.p('Volume = (OA² × π × SO) ÷ 3 = (' + oa + '² × π × ' + so + ') ÷ 3 = ' + s.exact + ', en cm³.'), K.p('Pour convertir en litres, on divise par 1 000 : environ ' + s.litres + ' L.')];
      if (q.n === 2) return [K.p('Le triangle SOA est rectangle en O, donc d’après la propriété de Pythagore : SA² = SO² + OA² = ' + so + '² + ' + oa + '².'), K.p(['SA = ', K.f('√(' + MEP.saisi(MEP.decimal(q.r * q.r + q.h * q.h, 2)) + ')'), ' ≈ ' + s + ' cm.'])];
      if (q.n === 3) return [K.p(['(IM) est parallèle à (OA), donc d’après la propriété de Thalès : ', K.f('SI/SO = IM/OA'), '.']), K.p('IM = (OA × SI) ÷ SO = (' + oa + ' × ' + x.h + ') ÷ ' + so + ' = ' + x.r + ' cm.')];
      if (q.n === 4) return K.p('Volume du petit cône = (IM² × π × SI) ÷ 3 = (' + x.r + '² × π × ' + x.h + ') ÷ 3 ≈ ' + s.split(' ').join(K.NB) + ' cm³.');
      return K.p(['Dans le triangle SOA rectangle en O : ', K.f('cos(ang(OSA)) = SO/SA'), ' ≈ ' + so + ' ÷ ' + v(q.g) + '. La touche cos⁻¹ donne environ ' + s + '°.']);
    },
    consigne: function (q, champ) {
      const K = MEP.mesures4G5, x = exo.petit(q), l = [K.p('On considère le cône de révolution de sommet S, dont la base est le disque de centre O et de rayon [OA]. OA = ' + K.cm(q.r) + ' et SO = ' + K.cm(q.h) + '.')];
      const ligne = function (avant, nom, unite) { return K.p([avant + ' ', MEP.html('span', { style: 'white-space:nowrap' }, [champ(nom), K.NB + unite])]); };
      if (q.n === 1) return l.concat([K.p('Calcule le volume de ce cône. Donne la valeur exacte en cm³, puis l’arrondi au millième de litre.'), ligne('Volume =', 'exact', 'cm³'), ligne('Volume ≈', 'litres', 'L')]);
      if (q.n === 2) return l.concat([K.p('Calcule la longueur de la génératrice [SA], arrondie au millimètre.'), ligne('SA ≈', 'reponse', 'cm')]);
      if (q.n === 3) return l.concat([K.p('I est un point de [SO] et M un point de [SA]. Sachant que SI = ' + x.h + ' cm et que (IM) est parallèle à (OA), calcule la longueur IM (valeur exacte).'), ligne('IM =', 'reponse', 'cm')]);
      if (q.n === 4) return l.concat([K.p('Le plan parallèle à la base qui passe par I coupe le cône. On sait que SI = ' + x.h + ' cm et IM = ' + x.r + ' cm.'), K.p('Calcule le volume du petit cône de sommet S et de rayon [IM], arrondi au millimètre cube.'), ligne('Volume ≈', 'reponse', 'cm³')]);
      return l.concat([K.p(['En utilisant ' + v1(q) + ' cm comme valeur approchée de SA, calcule la mesure de l’angle ', MEP.formule('ang(OSA)'), ', arrondie au degré.']), K.p([MEP.formule('ang(OSA)'), ' ≈ ', champ('reponse'), ' °'])]);
    },
    saisie: function (q) {
      if (q.n === 1) return MEP.aires4G5.saisiePi({ exact: { etiquette: 'Volume exact en cm³', max: 9 }, litres: { etiquette: 'Volume en litres', max: 6 } }, 12, true);
      return { type: 'champs', touches: '1234567890, '.split(''), max: 10, champs: { reponse: { etiquette: ['', 'Longueur SA en cm', 'Longueur IM en cm', 'Volume en cm³', 'Angle en degrés'][q.n - 1] } } };
    },
    figure: function (q, zone) {
      const K = MEP.mesures4G5, c = { h: K.cm(q.h), r: K.cm(q.r) }, o = { cotes: c }, t = (10 - q.k) / 10;
      if (q.n === 3 || q.n === 4) { delete c.h; o.plus = { points: { I: ['sur', 'S', 'O', t], M: ['sur', 'S', 'A', t] }, segments: [['I', 'M']], section: { plan: { hauteur: q.h * q.k / 100 } }, droits: [['S', 'O', 'A'], ['S', 'I', 'M']] }; }
      if (q.n === 5) { c.g = '≈ ' + K.cm(q.g); o.angles = [{ points: ['O', 'S', 'A'], nom: '?' }]; }
      K.cone(zone, Object.assign({ l: ['S', 'O', 'A'] }, q), o);
    },
    aide: function (zone) {
      const K = MEP.mesures4G5;
      K.cone(zone, { l: ['K', 'P', 'R'], r: 60, h: 80, g: 100 }, { cotes: { h: '8 cm', r: '6 cm' }, plus: { points: { T: ['sur', 'K', 'P', .5], U: ['sur', 'K', 'R', .5] }, segments: [['T', 'U']], section: { plan: { hauteur: 4 } } } });
      K.exemple(zone, ['Exemple : cône de rayon 6 cm et de hauteur 8 cm.', 'Volume = (6² × π × 8) ÷ 3 = 96π ≈ 301,593 cm³, soit environ 0,302 L, car 1 L = 1 000 cm³.', 'Le triangle KPR est rectangle en P : KR² = 8² + 6² = 100, donc KR = 10 cm.', ['(TU) est parallèle à (PR) : ', K.f('KT/KP = TU/PR'), '. Si KT = 4 cm, TU = (6 × 4) ÷ 8 = 3 cm.'], [K.f('cos(ang(PKR)) = KP/KR = 8/10'), ' : l’angle mesure environ 37°.']]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
