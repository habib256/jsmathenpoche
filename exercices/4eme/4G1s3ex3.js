/*
 * 4G1s3ex3.js — « Écrire la relation (bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const ERREURS = ['Aucune erreur !', 'Une erreur !', 'Deux erreurs !', 'Trois erreurs !'];

  const exo = {
    id: '4G1s3ex3',
    titre: 'Écrire la relation (bis)',
    essais: 2,
    modules: ['figures', 'champs', 'expressions', 'exercices/communs/6G3figures', 'exercices/communs/4G1calculer', 'exercices/communs/4G1egalites'],
    // Questions 1 à 6 : un, deux puis trois triangles rectangles de même hypoténuse [12] ; 7 à 10 : un renseignement, sans figure.
    tirer: function (numero, alea) {
      const n = numero > 6 ? 0 : Math.ceil(numero / 2), l = MEP.g3.lettres(alea, 5, 5), s = alea.entier(0, 1) ? 1 : -1;
      let a, b, c;
      do { a = alea.entier(35, 145); b = alea.entier(35, 145); c = alea.entier(35, 145); }
      while (Math.abs(a - c) < 45 || Math.abs(a + b - 180) < 15 || Math.abs(b + c - 180) < 15); // points séparés, et aucun autre diamètre : pas de triangle rectangle non codé
      const q = { numero: numero, l: l.slice(0, Math.max(3, n + 2)), cas: [], points: n ? MEP.g41.surCercle([s * a, -s * b, s * c].slice(0, n), alea.entier(-20, 20)) : [] };
      q.cas = q.l.slice(2).map(function (x) { return l[0] + l[1] + x; });
      if (n === 2) q.cas = q.cas.slice(0, 1); // le triangle est imposé
      return q;
    },
    remarques: { vide: 'Il faut compléter la phrase !', incomplet: 'Ta réponse est incomplète !', ecriture: 'L’égalité est mal écrite !', relation: 'Il faut écrire une égalité !', double: 'Un point est nommé deux fois !' },
    messages: { erreurs: function (q, r) { return ERREURS[exo.fautes(q, r).length]; }, faux: 'L’égalité est fausse !', carre: 'Il manque un carré !', hypotenuse: 'L’hypoténuse est mal placée !' },
    noms: function (q) { return (q.numero === 3 || q.numero === 4 ? [] : ['nom']).concat('sommet', 'egalite'); },
    solution: function (q) { return exo.avec(q, q.cas[0]); },
    avec: function (q, c) { const s = { nom: c, sommet: c[2], egalite: MEP.g41.egalite(c) }, r = {}; exo.noms(q).forEach(function (n) { r[n] = s[n]; }); return r; },
    // Le triangle choisi par l'élève parmi les triangles rectangles de la figure ; à défaut, le plus proche de sa réponse.
    fautes: function (q, r) {
      const nomme = q.cas.filter(function (c) { return r.nom && MEP.g3.memesLettres(r.nom, c); });
      return (nomme.length ? nomme : q.cas).map(function (c) {
        return exo.noms(q).filter(function (n) { return n === 'nom' ? !MEP.g3.memesLettres(r.nom, c) : n === 'sommet' ? r.sommet !== c[2] : exo.egalite(q, r, c) !== 'juste'; });
      }).sort(function (a, b) { return a.length - b.length; })[0];
    },
    egalite: function (q, r, c) { return MEP.g41.jugerEgalite(r.egalite, c, q.l); },
    verifier: function (q, r) {
      const noms = exo.noms(q), vides = noms.filter(function (n) { return !r[n]; }).length;
      if (vides) return vides === noms.length ? 'vide' : 'incomplet';
      const codes = q.cas.map(function (c) { return exo.egalite(q, r, c); }), f = exo.fautes(q, r);
      if (!f.length) return 'juste';
      if (/^(ecriture|relation|double)$/.test(codes[0])) return codes[0]; // ces codes ne dépendent pas du triangle
      if (f.length > 1 || f[0] !== 'egalite') return 'erreurs';
      return codes[r.nom ? Math.max(0, q.cas.map(function (c) { return MEP.g3.memesLettres(r.nom, c); }).indexOf(true)) : 0];
    },
    autresJustes: function (q) {
      const s = exo.solution(q), c = q.cas[0], l = q.cas.slice(1).map(function (x) { return exo.avec(q, x); });
      l.push(Object.assign({}, s, { egalite: MEP.g41.ecartEgalite(c)[0][0] }));
      if (s.nom) l.push(Object.assign({}, s, { nom: c[1] + c[2] + c[0] }));
      return l;
    },
    exemples: function (q) {
      const s = exo.solution(q), c = q.cas[0], avec = function (o) { return Object.assign({}, s, o); };
      const l = MEP.g41.ecartEgalite(c).map(function (e) { return [avec({ egalite: e[0] }), e[1]]; });
      l.push([avec({ sommet: c[0] }), 'erreurs'], [avec({ sommet: '' }), 'incomplet']);
      if (q.cas.length > 1) l.push([avec({ nom: q.cas[1] }), 'erreurs']); // un triangle, l'égalité de l'autre
      return l;
    },
    explication: function (q) {
      const c = q.cas[0], e = function (x) { return MEP.g41.egalite(x).replace('=', ' = ').replace('+', ' + '); };
      const raison = { 8: 'Un triangle inscrit dans un cercle, avec un côté pour diamètre, est rectangle. ', 9: '(' + c[0] + c[2] + ') et (' + c[1] + c[2] + ') sont perpendiculaires et se coupent en ' + c[2] + '. ', 10: 'Les deux angles à la base mesurent 45° et 180 − 45 − 45 = 90 : l’angle de sommet ' + c[2] + ' est droit. ' }[q.numero] || '';
      return raison + 'L’hypoténuse est [' + c[0] + c[1] + '].' + (q.cas.length > 1 ? ' Autres réponses : ' + q.cas.slice(1).map(function (x) { return e(x) + ' dans le triangle ' + x; }).join(' ; ') + '.' : '');
    },
    consigne: function (q, champ) {
      const l = q.l, nom = l.slice(0, 3).join(''), ligne = MEP.g41.ligne, textes = {
        7: 'Le triangle ' + nom + ' est rectangle en ' + l[2] + '.',
        8: 'Le triangle ' + nom + ' est inscrit dans un cercle de diamètre [' + l[0] + l[1] + '].',
        9: 'Le triangle ' + nom + ' est tel que les droites (' + l[0] + l[2] + ') et (' + l[1] + l[2] + ') sont perpendiculaires.',
        10: 'Le triangle ' + nom + ' est isocèle en ' + l[2] + ' et un des angles à la base mesure 45°.'
      };
      return [MEP.html('p', {}, textes[q.numero] || (q.cas.length > 1 ? 'Choisis un triangle rectangle de la figure, puis complète.' : 'Complète.')),
        ligne('Dans le triangle ' + (exo.noms(q)[0] === 'nom' ? '{nom}' : nom) + ' rectangle en {sommet}, d’après le théorème de Pythagore, on a : {egalite}', champ)];
    },
    saisie: function (q) {
      const lettres = q.l.slice().sort(), e = { nom: { max: 3, etiquette: 'Nom du triangle', touches: lettres }, sommet: { max: 1, etiquette: 'Sommet de l’angle droit', touches: lettres }, egalite: { max: 11, etiquette: 'Égalité' } }, champs = {};
      exo.noms(q).forEach(function (n) { champs[n] = e[n]; });
      return { type: 'champs', touches: lettres.concat('²', '+', '='), majuscules: true, curseur: true, champs: champs };
    },
    figure: function (q, zone) {
      if (!q.points.length) { zone.hidden = true; return; }
      const P = {}, f = { points: P, segments: ['12'], droits: [] };
      q.points.forEach(function (p, i) { P[i + 1] = p; if (i > 1) { f.segments.push('1' + (i + 1), (i + 1) + '2'); f.droits.push('1' + (i + 1) + '2'); } });
      MEP.g41.dessinerNumeros(MEP.g3.feuille(zone, [0, 0, 720, 400], 'Triangles rectangles, avec leurs angles droits codés'), q.l, f);
    },
    aide: function (zone) {
      MEP.g41.paragraphes(zone, ['Cherche d’abord l’angle droit : son sommet est le sommet du triangle rectangle.',
        'Un triangle inscrit dans un cercle, avec un côté pour diamètre, est rectangle. Ce diamètre est son hypoténuse.', 'La somme des angles d’un triangle est 180°, et les angles à la base d’un triangle isocèle ont la même mesure.',
        'Théorème de Pythagore : si KLM est rectangle en L, son hypoténuse est [KM] et KM² = KL² + LM².']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
