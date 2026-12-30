/*
 * 3G2s4ex3.js — « Angle lié à la relation »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MODULES = ['nombres', 'figures', 'champs', 'formules', 'nombres-reels', 'deroulement', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2cosinus', 'exercices/communs/4G4s3cosinus', 'exercices/communs/3G2s4trigo', 'exercices/communs/4G1commun', 'exercices/communs/4G4s1triangles'];
  // Scènes de MEP.g44 : nom, triangles (angle droit au milieu), nombre de points.
  const SCENES = [
    ['deux', ['143', '123'], 4],
    ['cercle', ['143', '123'], 4],
    ['diametre', ['124', '134'], 4],
    ['toit', ['123', '124'], 4],
    ['cerf', ['154', '253'], 5]
  ];
  const exo = {
    id: '3G2s4ex3',
    titre: 'Angle lié à la relation',
    questions: 10,
    essais: 2,
    modules: MODULES,
    remarques: { vide: 'Il faut donner une réponse !', trois: 'Plusieurs angles ont ce sommet : écris le nom de l’angle avec trois lettres !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      const R = MEP.trigo3G2s4, K = MEP.cos4G4, fn = alea.un(R.FONCTIONS);
      if (numero < 6) {
        const q = R.poser({ rang: numero, fn: fn, degres: R.angleFigure(alea), cotes: 'ABC' }, alea);
        q.att = { a: K.nomAngle(q, 'ABC') };
        q.att.a.noms.push(q.n.B);
        return q;
      }
      const s = SCENES[numero - 6], l = MEP.g3.lettres(alea, s[2], 3), t = alea.un(s[1]), sens = alea.entier(0, 1) ? t[0] + t[2] : t[2] + t[0], q = { rang: numero, fn: fn, scene: s[0], l: l, n: {}, cotes: sens[0] + sens[1] + t[1] };
      l.forEach(function (x, i) { q.n[i + 1] = x; });
      q.t = alea.melange(t.split('').map(function (x) { return q.n[x]; })).join('');
      // Autres noms du même angle : un côté peut aller plus loin que le triangle. La lettre du sommet suffit s'il n'y a qu'un angle.
      const f = MEP.g44.scene(q.scene, l), S = q.n[q.cotes[1]], cap = function (x) { return Math.round(MEP.direction(f.points[S], f.points[x])); }, noms = [], caps = {};
      const memes = function (r) { return l.filter(function (x) { return x !== S && cap(x) === cap(q.n[r]); }).sort(function (a) { return a === q.n[r] ? -1 : 1; }); };
      memes(q.cotes[0]).forEach(function (a) { memes(q.cotes[2]).forEach(function (b) { noms.push(a + S + b, b + S + a); }); });
      f.segments.forEach(function (x) { if (x.indexOf(S) >= 0) caps[cap(x.replace(S, ''))] = true; });
      q.att = { a: { genre: 'angle', noms: noms, etiquette: 'Nom de l’angle' } };
      if (Object.keys(caps).length === 2) noms.push(S); else q.att.a.seul = true;
      return q;
    },
    verifier: function (q, r) { return MEP.trigo3G2s4.verifier(q, r); },
    fautes: function (q, r) { return MEP.trigo3G2s4.fautes(q, r); },
    solution: function (q) { return MEP.trigo3G2s4.solution(q); },
    exemples: function (q) { return MEP.trigo3G2s4.exemples(q); },
    autresJustes: function (q) { return MEP.trigo3G2s4.autresJustes(q); },
    saisie: function (q) { return MEP.trigo3G2s4.saisie(q); },
    consigne: function (q, champ) {
      const R = MEP.trigo3G2s4, r = exo.roles(q);
      return [R.p('Dans le triangle ' + q.t + ' rectangle en ' + r.n.C + ', on a :'), R.p(R.f(R.quotientDe(q.fn, r) + ' = '), ' ' + q.fn + ' ( ', champ('a'), ' )'), q.rang > 3 && q.rang < 6 ? R.p('Fais un dessin pour t’aider.') : null].filter(Boolean);
    },
    // q.cotes : bout de l'hypoténuse, sommet de l'angle, angle droit.
    roles: function (q) { return { n: { A: q.n[q.cotes[0]], B: q.n[q.cotes[1]], C: q.n[q.cotes[2]] } }; },
    explication: function (q) {
      const R = MEP.trigo3G2s4, r = exo.roles(q), haut = R.HAUT[q.fn], bas = R.BAS[q.fn];
      return R.lignes([
        q.fn === 'tan' ? ['L’hypoténuse est [' + R.nom(r, 'AB') + ']. La tangente est le quotient du côté opposé par le côté adjacent.'] : ['L’hypoténuse est [' + R.nom(r, 'AB') + ']. ' + (q.fn === 'cos' ? 'Le cosinus est le quotient du côté adjacent par l’hypoténuse.' : 'Le sinus est le quotient du côté opposé par l’hypoténuse.')],
        ['[' + R.nom(r, haut) + '] est ' + R.COTE[haut] + (q.fn === 'tan' ? ' et [' + R.nom(r, bas) + '] est ' + R.COTE[bas] : '') + ' pour l’angle ', R.chapeau(r, 'ABC'), '.'],
        ['Donc ', R.f(R.quotientDe(q.fn, r) + ' = ' + q.fn + '(' + R.ang(r, 'ABC') + ')'), '.']]);
    },
    // Figure visible aux questions 1 à 3 et 6 à 10 ; aux questions 4 et 5, elle n'apparaît qu'à la correction.
    figure: function (q, zone) {
      const R = MEP.trigo3G2s4;
      return R.montrer(zone, function (z, corrige) {
        if (!q.scene) { R.triangle(z, q, { arc: corrige }); return; }
        const svg = MEP.g44.dessinerScene(z, q.scene, q.l), P = MEP.g44.scene(q.scene, q.l).points, r = exo.roles(q).n;
        if (corrige) MEP.t4.angle(MEP.svg('g', { 'class': 'reponse-svg corrige' }, svg), P[r.A], P[r.B], P[r.C], '', 44);
      }, false, true, q.rang > 3 && q.rang < 6);
    },
    aide: function (zone) {
      const R = MEP.trigo3G2s4;
      R.aideRapports(zone);
      zone.append(R.p('Repère d’abord l’hypoténuse du triangle, puis cherche pour quel angle les côtés du quotient conviennent. Nomme cet angle avec trois lettres, le sommet au milieu.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
