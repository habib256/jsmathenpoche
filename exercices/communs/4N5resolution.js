/*
 * 4N5resolution.js — résoudre une équation étape par étape, puis conclure (4N5)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Une équation à résoudre : r = { e, s, dev, avant, libre }.
//   e : l'équation ('3x+5=11') ; s : '2', '−1/2', 'aucune' ou 'toutes' ; dev : l'équation sans dénominateurs ni parenthèses, si e en a ;
//   libre : true si seule la conclusion est évaluée ;
//   avant : lignes de correction qui expliquent le passage de e à dev.
// L'élève fait des opérations sur les deux membres (equations:pas, chaque ligne est vérifiée), puis il donne la conclusion (equations:solutions).
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const pgcd = function (a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { const t = a % b; a = b; b = t; } return a; };
  const n = function (x) { return x < 0 ? '−' + -x : String(x + 0); };

  const R = MEP.resolution4N5 = {
    // -4 et 6 -> '−2/3'
    quotient: function (a, b) { if (b < 0) { a = -a; b = -b; } const g = pgcd(a, b); return n(a / g) + (b / g > 1 ? '/' + b / g : ''); },
    // [3, 'x', -5] -> '3x−5' ; les coefficients 1, −1 et 0 sont écrits comme il faut
    somme: function (l) {
      let t = '';
      l.forEach(function (c) {
        const k = c[0], x = c[1] || '';
        if (!k) return;
        const v = x && Math.abs(k) === 1 ? x : Math.abs(k) + x;
        t += (k < 0 ? '−' : t ? '+' : '') + v;
      });
      return t || '0';
    },
    solutions: function (r) { return r.s === 'aucune' ? [] : r.s === 'toutes' ? 'toutes' : [r.s]; },
    remarques: { vide: 'Il faut choisir une conclusion et compléter la zone de saisie !', incomplet: 'Il faut compléter la zone de saisie !', inacheve: 'Tu n’as pas achevé la résolution avant de conclure : écris les étapes jusqu’à la valeur de l’inconnue !', ligne: 'La dernière ligne de ta résolution est à revoir avant de conclure !',
      ecriture: 'Ta réponse est mal écrite !', zeros: 'Supprime les zéros inutiles !', denominateur_nul: 'Un dénominateur n’est jamais égal à 0 !', non_simplifie: 'Tu n’as pas simplifié la fraction !', denominateur: 'Écris la fraction avec un dénominateur entier et positif !', valeur_exacte: 'Donne la valeur exacte ! Tu peux saisir une fraction en utilisant la touche « / ».' },
    messages: { faux: 'Faux !' },
    saisie: function (r) {
      return [{ type: 'equations:pas', equation: r.e, controle: true, avec: r.avec }, { type: 'equations:solutions', max: 1, toutes: true, lettre: /[a-z]/.exec(r.e)[0] }];
    },
    verifier: function (r, rep) {
      const c = MEP.comparerSolutions(rep, R.solutions(r));
      if (c === 'nombre' || c === 'manque' || c === 'une_fausse' || c === 'double') return 'faux';
      if (c !== 'juste') return c;
      const p = MEP.verifierPas(rep, r.e).code;
      if (r.s === 'aucune' || r.s === 'toutes') { // le travail est facultatif, mais il ne doit pas contredire la conclusion
        if (p === 'vide') return 'juste';
        const ecart = function (t) { const m = t.split('='); return MEP.polynome(m[0]).moins(m[1]); }, a = p === 'juste' || p === 'inacheve' ? ecart(rep.pas.split(' ; ').pop()) : null, b = ecart(r.e);
        if (!a) return 'ligne';
        if (r.s === 'toutes') return 'juste';
        // l'écart entre les deux membres ne change pas, sauf si l'élève a multiplié ou divisé les deux membres
        const v = function (t) { const c = t.terme(''); return Number(c.num) / Number(c.den); }, k = Math.abs(v(a) / v(b)), lettre = /[a-z]/.test(rep.pas.split(' ; ').pop());
        return k === 1 || lettre && (k % 1 === 0 || Math.abs(1 / k - Math.round(1 / k)) < 1e-9) ? 'juste' : 'ligne';
      }
      return p === 'juste' ? 'juste' : p === 'vide' || p === 'inacheve' ? (r.libre ? 'juste' : 'inacheve') : 'ligne';
    },
    fautes: function (r, rep) { return R.verifier(r, rep) === 'ligne' ? MEP.fautesPas(rep, r.e) : MEP.fautesSolutions(rep, R.solutions(r)); },
    solution: function (r) {
      const seul = r.s === 'aucune' || r.s === 'toutes';
      return { pas: (r.dev && !seul ? r.dev.replace('=', ' = ') + ' ; ' : '') + MEP.solutionPas(r.dev || r.e), nombre: r.s === 'aucune' ? '0' : r.s === 'toutes' ? 'toutes' : '1', s1: seul ? '' : r.s };
    },
    explication: function (r) {
      const I = MEP.ineg, x = /[a-z]/.exec(r.e)[0];
      return I.blocs(r.avant || []).concat([MEP.html('span', { style: 'display:block' }, MEP.expliquerPas ? MEP.expliquerPas(r.dev || r.e) : '')], I.blocs([
        r.s === 'aucune' ? 'Cette égalité est toujours fausse : l’équation n’a pas de solution.' : r.s === 'toutes' ? 'Cette égalité est toujours vraie : tous les nombres sont solutions.' : 'La solution de l’équation est $' + x + '=' + r.s + '$.']));
    },
    exemples: function (r) {
      const s = R.solution(r), l = [], avec = function (o) { return Object.assign({}, s, o); }, seul = r.s === 'aucune' || r.s === 'toutes';
      if (r.s !== 'aucune') l.push([avec({ nombre: '0', s1: '' }), 'faux']);
      if (r.s !== 'toutes') l.push([avec({ nombre: 'toutes', s1: '' }), 'faux']);
      l.push([avec({ nombre: '1', s1: '7777' }), 'faux']);
      if (!seul) {
        if (!r.libre) l.push([avec({ pas: '' }), 'inacheve']);
        const m = r.s.split('/');
        l.push([avec({ s1: n(2 * Number(m[0].replace('−', '-'))) + '/' + 2 * Number(m[1] || 1) }), 'non_simplifie']);
      }
      return l;
    },
    autresJustes: function (r) { // la dernière ligne seule suffit
      return r.s === 'aucune' || r.s === 'toutes' ? [Object.assign(R.solution(r), { pas: '' })] : [Object.assign(R.solution(r), { pas: /[a-z]/.exec(r.e)[0] + ' = ' + r.s })].concat(r.libre ? [Object.assign(R.solution(r), { pas: '' }), Object.assign(R.solution(r), { pas: R.solution(r).pas.split(' ; ').slice(0, -1).join(' ; ') })] : []);
    },
    consigne: function (r, champ, lignes) {
      const I = MEP.ineg;
      return (lignes || []).map(function (t) { return I.para(t); }).concat([I.para('Résous l’équation $' + r.e + '$. Choisis une opération à faire sur les deux membres, écris la nouvelle équation, et recommence jusqu’à trouver la valeur de l’inconnue.' + (r.libre ? ' Seule la conclusion est évaluée.' : '')), MEP.html('p', {}, MEP.html('strong', {}, 'Conclusion :')), champ('solutions')]);
    },
    figure: function (r, zone, champ) { zone.append(champ('pas')); },
    // Un temps (deroulement), pour l'équation r ; lignes : phrases placées avant
    temps: function (r, lignes) {
      return { essais: 2, figure: function (q, zone, champ) { R.figure(r, zone, champ); }, saisie: R.saisie(r), remarques: R.remarques, messages: R.messages, consigne: function (q, champ) { return R.consigne(r, champ, lignes); },
        verifier: function (q, rep) { return R.verifier(r, rep); }, fautes: function (q, rep) { return R.fautes(r, rep); }, solution: function () { return R.solution(r); },
        explication: function () { return R.explication(r); }, exemples: function () { return R.exemples(r); }, autresJustes: function () { return R.autresJustes(r); } };
    },
    aide: function (zone, l) {
      const I = MEP.ineg;
      zone.append(I.para('Une équation garde les mêmes solutions quand on ajoute ou soustrait un même nombre à ses deux membres, ou quand on les multiplie ou divise par un même nombre différent de 0.'));
      l.forEach(function (e) { zone.append(I.para('Exemple : $' + e + '$'), MEP.expliquerPas ? MEP.expliquerPas(e) : ''); });
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
