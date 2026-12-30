/*
 * exercices/communs/4G1egalites.js — égalité de Pythagore et démonstrations à compléter
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const G = MEP.g41 = MEP.g41 || {};
  const memes = function (a, b) { return MEP.g3.memesLettres(a, b); };

  /* ---------- Égalité de Pythagore ---------- */

  G.egalite = function (c) { return c[0] + c[1] + '²=' + c[0] + c[2] + '²+' + c[2] + c[1] + '²'; }; // c : 'ABC', rectangle en C
  G.jugerEgalite = function (r, c, lettres) {
    const code = MEP.comparerLongueurs(r, G.egalite(c), { lettres: lettres }).code;
    return code === 'parenthese' || code === 'signes' ? 'ecriture' : code === 'juste' || G.remarquesEgalite[code] || G.messagesEgalite[code] ? code : 'faux';
  };
  G.remarquesEgalite = { ecriture: 'Ta réponse est mal écrite !', relation: 'Il faut écrire une égalité !', double: 'Un point est nommé deux fois !' };
  G.messagesEgalite = { carre: 'Il manque un carré !', hypotenuse: 'L’hypoténuse est mal placée !' };
  G.ecartEgalite = function (c) { // exemples de réponses, avec leur code
    const h = c[0] + c[1], u = c[0] + c[2], v = c[2] + c[1];
    return [[v + '²+' + c[2] + c[0] + '²=' + c[1] + c[0] + '²', 'juste'], [h + '=' + u + '+' + v, 'carre'], [u + '²=' + h + '²+' + v + '²', 'hypotenuse'], [h + '²', 'relation'], [h + '²=', 'ecriture'], [h + '²=' + u + '²', 'faux']];
  };
  // Points du cercle de diamètre [12] : les triangles 123, 124, 125 sont rectangles. Angles en degrés, tournes : inclinaison.
  G.surCercle = function (angles, tourne) {
    return MEP.g3.cadrer([180, 0].concat(angles).map(function (a) { const t = (a + tourne) * Math.PI / 180; return [Math.cos(t), -Math.sin(t)]; }), [70, 50, 580, 300]);
  };

  /* ---------- Démonstration à compléter, une étape par question (4G1s2ex2, 4G1s3ex1) ---------- */
  // d.etapes : { texte, champs: { a: [genre, réponse, mots proposés] }, echange: ['b', 'c'], corrige }
  //   genres : mot, point, segment, polygone, nombre, expression ; corrige : la phrase complète, rappelée aux questions suivantes.
  // d : id, titre, touches (des expressions), lettres, enTete(q) -> textes, dessiner(zone, q), debut(numero) : première étape rappelée, aide.
  const ERREURS = ['Aucune erreur !', 'Une erreur !', 'Deux erreurs !', 'Trois erreurs !'];
  const juge = function (c, r) { // juste, faux ou ecriture
    if (c[0] === 'segment') return memes(r, c[1]) ? 'juste' : 'faux';
    if (c[0] === 'polygone') return MEP.g3.memePolygone(r, c[1]) ? 'juste' : 'faux';
    if (c[0] === 'nombre') { const v = MEP.lireNombre(r).valeur; return !v ? 'ecriture' : v.egale(MEP.lireNombre(c[1]).valeur) ? 'juste' : 'faux'; }
    if (c[0] === 'expression') { const k = MEP.comparerExpressions(r, c[1]).code; return k === 'juste' ? k : /^(ecriture|parenthese|signes)$/.test(k) ? 'ecriture' : 'faux'; }
    return r === c[1] ? 'juste' : 'faux';
  };
  G.exerciceDemonstration = function (d) {
    const de = function (q) { return d.etapes[q.etape]; };
    const fausses = function (q, r) {
      const e = de(q), noms = Object.keys(e.champs), essai = function (v) { return noms.filter(function (n) { return juge(e.champs[n], v[n]) !== 'juste'; }); };
      const l = [essai(r)];
      if (e.echange) {
        const v = Object.assign({}, r), a = e.echange[0], b = e.echange[1];
        v[a] = r[b]; v[b] = r[a];
        l.push(essai(v).map(function (n) { return n === a ? b : n === b ? a : n; }));
      }
      return l.sort(function (a, b) { return a.length - b.length; })[0];
    };
    const exo = {
      id: d.id, titre: d.titre, questions: d.etapes.length, essais: 2, large: true,
      modules: ['nombres', 'figures', 'champs', 'expressions', 'exercices/communs/6G3figures', 'exercices/communs/4G1calculer', 'exercices/communs/4G1egalites'],
      remarques: { vide: 'Il faut compléter la phrase !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Ta réponse est mal écrite !' },
      messages: { faux: function (q, r) { return ERREURS[fausses(q, r).length]; } },
      tirer: function (numero, alea) { // seul l'ordre des mots proposés change
        const c = d.etapes[numero - 1].champs, listes = {};
        Object.keys(c).forEach(function (n) { if (c[n][0] === 'mot') listes[n] = alea.melange(c[n][2]); });
        return { etape: numero - 1, listes: listes };
      },
      fautes: fausses,
      verifier: function (q, r) {
        const c = de(q).champs, noms = Object.keys(c), vides = noms.filter(function (n) { return !r[n]; }).length;
        if (vides) return vides === noms.length ? 'vide' : 'incomplet';
        if (noms.some(function (n) { return juge(c[n], r[n]) === 'ecriture'; })) return 'ecriture';
        return fausses(q, r).length ? 'faux' : 'juste';
      },
      solution: function (q) { const c = de(q).champs, s = {}; Object.keys(c).forEach(function (n) { s[n] = c[n][1]; }); return s; },
      autresJustes: function (q) {
        const e = de(q), s = exo.solution(q), l = (e.autres || []).map(function (o) { return Object.assign({}, s, o); });
        if (e.echange) { const v = Object.assign({}, s); v[e.echange[0]] = s[e.echange[1]]; v[e.echange[1]] = s[e.echange[0]]; l.push(v); }
        Object.keys(e.champs).forEach(function (n) { if (e.champs[n][0] === 'segment') { const o = {}; o[n] = MEP.g3.retourne(s[n]); l.push(Object.assign({}, s, o)); } });
        return l;
      },
      exemples: function (q) {
        const c = de(q).champs, s = exo.solution(q), l = [];
        Object.keys(c).forEach(function (n) {
          const o = {}, vide = {}, mal = {};
          vide[n] = '';
          l.push([Object.assign({}, s, vide), Object.keys(c).length > 1 ? 'incomplet' : 'vide']);
          o[n] = c[n][0] === 'mot' ? c[n][2].filter(function (m) { return m !== c[n][1]; })[0] : c[n][0] === 'nombre' ? '100' : c[n][0] === 'expression' ? d.touches[0] + '+' + d.touches[0] : c[n][1].slice(1) + d.lettres.filter(function (x) { return c[n][1].indexOf(x) < 0; })[0];
          l.push([Object.assign({}, s, o), 'faux']);
          if (c[n][0] === 'expression') { mal[n] = '+'; l.push([Object.assign({}, s, mal), 'ecriture']); }
        });
        return l;
      },
      explication: function (q) { return de(q).explication; },
      consigne: function (q, champ) {
        const l = [G.enTete(d.enTete(q), function (z) { d.dessiner(z, q); })], avant = d.etapes.slice(d.debut(q.etape), q.etape);
        if (avant.length) l.push(MEP.html('div', { 'class': 'mode' }, avant.map(function (e) { return MEP.g3.phrase(e.corrige, champ); })));
        const p = MEP.g3.phrase(de(q).texte, champ); // les angles sont surmontés d'un chapeau
        p.style.fontWeight = '600';
        l.push(p);
        l.forEach(function (n) { [].forEach.call(n.querySelectorAll('.phrase'), function (x) { x.classList.remove('phrase'); }); });
        p.classList.remove('phrase');
        return l;
      },
      saisie: {
        type: 'champs', touches: d.touches,
        champs: function (q) {
          const c = de(q).champs, r = {}, noms = { mot: 'Mot qui manque', point: 'Point', segment: 'Extrémités du segment', polygone: 'Nom du quadrilatère', nombre: 'Nombre', expression: 'Expression' };
          Object.keys(c).forEach(function (n) {
            const g = c[n][0];
            r[n] = g === 'mot' ? { choix: q.listes[n].map(function (m) { return [m, m]; }) } : g === 'nombre' ? { max: 4, touches: '1234567890'.split('') } : g === 'expression' ? { max: 9 }
              : { max: { point: 1, segment: 2, polygone: 4 }[g], touches: d.lettres, accepte: /^[A-Z]$/ };
            r[n].etiquette = noms[g];
          });
          return r;
        }
      },
      aide: d.aide
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
