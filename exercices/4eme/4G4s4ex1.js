/*
 * 4G4s4ex1.js — « Nature du triangle à préciser »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MODULES = ['nombres', 'figures', 'champs', 'choix', 'formules', 'nombres-reels', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2cosinus', 'exercices/communs/4G4s3cosinus'];
  // Triangles rectangles à côtés entiers : AB (hypoténuse), BC, AC.
  const TRIPLETS = [[17, 15, 8], [26, 24, 10], [37, 35, 12], [13, 12, 5], [20, 16, 12], [29, 21, 20], [25, 24, 7], [34, 30, 16], [41, 40, 9], [50, 48, 14], [40, 32, 24], [5, 4, 3]];
  const PROPRIETES = ['',
    'Si, dans un triangle, deux angles sont complémentaires, alors ce triangle est rectangle.',
    'Si deux droites sont perpendiculaires à une même droite, alors ces deux droites sont parallèles.',
    'Si deux droites sont parallèles, alors toute droite perpendiculaire à l’une est perpendiculaire à l’autre.',
    'Si un quadrilatère a ses diagonales de même milieu et de même longueur, alors c’est un rectangle.',
    'Si un quadrilatère est un losange, alors ses diagonales sont perpendiculaires.',
    'Si un triangle est inscrit dans un cercle et si l’un de ses côtés est un diamètre, alors c’est un triangle rectangle.',
    'Réciproque du théorème de Pythagore : si le carré d’un côté est égal à la somme des carrés des deux autres, alors le triangle est rectangle.'];
  const BONNE = [0, 6, 3, 7, 3, 7];
  const exo = {
    id: '4G4s4ex1',
    titre: 'Nature du triangle à préciser',
    questions: 10,
    essais: 2,
    modules: MODULES,
    outils: ['calculatrice-scientifique', 'brouillon'],
    calculatrice: { sans: ['sin', 'tan', 'asin', 'atan', 'π', '^', 'inverse', '×10^'] },
    brouillon: function (q) { return { lettres: Object.keys(q.n).map(function (r) { return q.n[r]; }).sort(), avec: ['cos(', '≈'] }; },
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: function (q, r) { return MEP.cos4G4.erreurs(q, r); }, tronque: 'Faux ! Tu as coupé le nombre au lieu de l’arrondir !', rang: 'Faux ! Regarde bien l’arrondi demandé !', propriete: 'Faux ! Cette propriété ne permet pas de conclure ici.' },
    // Cinq figures ; chacune sert à deux questions : la propriété qui prouve l'angle droit, puis le calcul.
    preparer: function (alea) {
      const K = MEP.cos4G4, triplets = alea.melange(TRIPLETS), f = [];
      let v;
      do v = { m: K.angle(alea, 25, 65), adj: alea.entier(2, 22) }; while (!K.net(v.adj + '/cos(' + v.m + ')', 1));
      f.push(v);
      do { v = { adj: alea.entier(5, 9) }; v.hyp = v.adj + 4; } while (!K.net('acos(' + v.adj + '/' + v.hyp + ')', 0));
      f.push(v, { adj: triplets[0][1], hyp: triplets[0][0], opp: triplets[0][2] });
      do v = { m: K.angle(alea, 25, 60), hyp: alea.entier(3, 22) }; while (!K.net(v.hyp + '×cos(' + v.m + ')', 1));
      f.push(v, { adj: triplets[1][1], hyp: triplets[1][0], opp: triplets[1][2] });
      return { figures: f.map(function (x, i) { x.fig = i + 1; x.n = K.noms(alea, [4, 5, 3, 5, 3][i]); x.k = alea.entier(140, 170) / 100; return K.pose(x, alea); }) };
    },
    tirer: function (numero, alea, partie) {
      const s = partie && partie.serie && partie.serie.figures || exo.preparer(alea).figures, q = Object.assign({ rang: numero, choix: numero % 2 === 1 }, s[Math.ceil(numero / 2) - 1]);
      if (q.choix) q.ordre = alea.melange([1, 2, 3, 4, 5, 6, 7]); else q.att = exo.attendus(q);
      return q;
    },
    attendus: function (q) {
      const K = MEP.cos4G4, a = { t: K.nomTriangle(q, 'ABC'), s: K.nomPoint(q, 'C') };
      if (q.fig === 5) return Object.assign(a, { y: K.resultat('acos(' + q.opp + '/' + q.hyp + ')', 0, 'Mesure du premier angle'), x: K.resultat('acos(' + q.adj + '/' + q.hyp + ')', 0, 'Mesure du second angle') });
      return Object.assign(a, { a: K.nomAngle(q, ['ABC'].concat(q.fig === 2 ? ['ABE', 'DBC', 'DBE'] : [])), n: K.longueur(q, 'CB', 'Numérateur'), d: K.longueur(q, 'AB', 'Dénominateur'),
        x: K.resultat(!q.m ? 'acos(' + q.adj + '/' + q.hyp + ')' : q.hyp ? q.hyp + '×cos(' + q.m + ')' : q.adj + '/cos(' + q.m + ')', q.m ? 1 : 0) });
    },
    verifier: function (q, r) { return !q.choix ? MEP.cos4G4.verifier(q, r) : !r ? 'vide' : r === String(BONNE[q.fig]) ? 'juste' : 'propriete'; },
    fautes: function (q, r) { return q.choix ? [] : MEP.cos4G4.fautes(q, r); },
    solution: function (q) { return q.choix ? String(BONNE[q.fig]) : MEP.cos4G4.solution(q); },
    exemples: function (q) { return q.choix ? [['1', 'propriete'], ['5', 'propriete']] : MEP.cos4G4.exemples(q); },
    autresJustes: function (q) { return q.choix ? [] : MEP.cos4G4.autresJustes(q); },
    saisie: function (q) {
      if (q.choix) return { type: 'choix', choix: q.ordre.map(function (i) { return [String(i), PROPRIETES[i]]; }), colonnes: 1 };
      return Object.assign({}, exo.pave, { champs: MEP.cos4G4.saisie.champs(q) });
    },
    pave: { type: 'champs', touches: '1234567890'.split('').concat(','), max: 7, majuscules: true },
    donnees: function (q) {
      const n = function (s) { return MEP.t4.nom(q, s); }, cm = ' cm';
      if (q.fig === 1) return ['Les points ' + n('A') + ', ' + n('B') + ' et ' + n('C') + ' sont sur le cercle de centre ' + n('D') + ', et ' + n('D') + ' est le milieu de [' + n('AB') + '].'];
      if (q.fig === 2 || q.fig === 4) return ['Les droites (' + n('CA') + ') et (' + n('DE') + ') sont parallèles ; ' + n('AB') + ' = ' + q.hyp + cm + (q.adj ? ' et ' + n('BC') + ' = ' + q.adj + cm : '') + '.'];
      return ['On connaît les trois longueurs du triangle ' + n('ABC') + ' : ' + n('AB') + ' = ' + q.hyp + cm + ', ' + n('BC') + ' = ' + q.adj + cm + ' et ' + n('AC') + ' = ' + q.opp + cm + '.'];
    },
    consigne: function (q, champ) {
      const K = MEP.cos4G4, n = function (s) { return MEP.t4.nom(q, s); }, l = [K.p.apply(null, exo.donnees(q))];
      if (q.choix) return l.concat(K.p('Quelle propriété permet de prouver que le triangle ' + n('ABC') + ' est rectangle ?'));
      const droit = K.p('Le triangle ', champ('t'), ' est rectangle en ', champ('s'), '.');
      if (q.fig === 5) return l.concat(K.p('Trouve la mesure des deux angles aigus, au degré près.'), droit, K.p(K.f(K.ang(q, 'BAC') + ' ≈ {y}"°"', champ)), K.p(K.f(K.ang(q, 'ABC') + ' ≈ {x}"°"', champ)));
      const cote = q.hyp ? n('BC') : n('AB');
      return l.concat(q.m ? K.p('Trouve la longueur du segment [' + cote + '].') : K.p('Trouve la mesure de l’angle ', MEP.chapeau(n('ABC')), '.'), droit, K.p(K.cos(champ('a'), champ('n'), champ('d'))),
        q.m ? K.p('Donc : ', K.f(cote + ' ≈ {x} "cm"', champ), K.auMm) : K.p('Donc : ', K.f(K.ang(q, 'ABC') + ' ≈ {x}"°"', champ), K.auDegre));
    },
    explication: function (q) {
      const K = MEP.cos4G4, n = function (s) { return MEP.t4.nom(q, s); };
      if (q.choix) {
        if (q.fig === 1) return 'Le triangle ' + n('ABC') + ' est inscrit dans le cercle et [' + n('AB') + '] est un diamètre : il est rectangle en ' + n('C') + '.';
        if (q.fig === 2 || q.fig === 4) return '(' + n('CA') + ') et (' + n('DE') + ') sont parallèles et (' + n('BC') + ') est perpendiculaire à (' + n('DE') + '), donc (' + n('BC') + ') est perpendiculaire à (' + n('CA') + ').';
        return [K.f(n('BC') + '²+' + n('AC') + '² = ' + q.adj * q.adj + '+' + q.opp * q.opp + ' = ' + q.hyp * q.hyp + ' = ' + n('AB') + '²'), ' : le triangle est rectangle en ' + n('C') + '.'];
      }
      const s = K.solution(q), l = K.expliquer(q, 'ABC', { adj: q.adj, hyp: q.hyp, m: q.m }, s.x);
      if (q.fig === 5) return K.lignes(K.expliquer(q, 'BAC', { adj: q.opp, hyp: q.hyp }, s.y).concat(l));
      return K.lignes(l);
    },
    figure: function (q, zone) {
      const K = MEP.cos4G4, r = Math.PI / 180, m = q.m || Math.acos(q.adj / q.hyp) / r, hyp = q.hyp || q.adj / Math.cos(m * r), f = { points: K.rectangle(m, hyp), tour: q.tour, cote: q.cote, polygones: ['ABC'], titre: 'Figure de l’énoncé', angles: [], mesures: [] }, P = f.points;
      if (q.fig === 1) { P.D = [P.A[0] / 2, P.A[1] / 2]; f.rond = ['D', hyp / 2]; f.marques = { AD: 2, DB: 2 }; f.lettres = {}; f.mesures = [['BC', K.cm(q.adj), 'A']]; f.angles = [['ABC', q.m + '°']]; f.muets = []; f.plus = function (svg, W) { MEP.croix(W.D[0], W.D[1], svg); }; }
      if (q.fig === 2 || q.fig === 4) {
        const k = q.fig === 2 ? q.k : 1 - q.k; // k négatif : figure en papillon
        P.D = [P.A[0] * k, P.A[1] * k]; P.E = [P.C[0] * k, 0]; f.polygones = []; f.droits = ['BED'];
        f.segments = q.fig === 2 ? ['BD', 'BE', 'DE', 'AC'] : ['AD', 'CE', 'DE', 'AC'];
        if (q.fig === 4) { const l = K.polaire(24, 90 + m / 2); f.lettres = { B: K.tourner([l[0], -l[1] * q.cote], q.tour) }; } // dans l'angle libre du papillon
        f.mesures = [['AB', K.cm(q.hyp), 'C']].concat(q.adj ? [['BC', K.cm(q.adj), 'A']] : []); if (q.m) f.angles = [['ABC', q.m + '°']];
      }
      if (q.opp) f.mesures = [['AB', K.cm(q.hyp), 'C'], ['BC', K.cm(q.adj), 'A'], ['AC', K.cm(q.opp), 'B']];
      if (!q.choix && !q.m) f.angles.push(['ABC', '?']);
      if (!q.choix && q.fig === 5) f.angles.push(['BAC', '?']);
      K.figure(zone, q, f);
    },
    aide: function (zone) {
      const K = MEP.cos4G4;
      zone.append(K.p('Pour prouver qu’un triangle est rectangle, regarde ce que tu sais :'));
      K.liste(zone, [
        'le triangle est inscrit dans un cercle : l’un de ses côtés est-il un diamètre ?',
        'deux droites sont parallèles : une troisième droite est-elle perpendiculaire à l’une d’elles ?',
        ['les trois longueurs sont connues : le carré du plus grand côté est-il égal à la somme des carrés des deux autres ? Exemple : ', K.f('13² = 5²+12²'), '.']]);
      K.exemple(zone);
      zone.append(K.p('Ensuite, dans le triangle DFG rectangle en D : ', K.f('cos(ang(GFD)) = FD/FG'), ' (côté adjacent sur hypoténuse).'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
