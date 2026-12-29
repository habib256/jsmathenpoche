/*
 * 5N4balance.js — tester une égalité ou une inégalité avec une balance (5N4, séries 4 et 5)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « equations » et « formules ».
// Question : { x, y (facultatif), g: [a, b] ou [a, b, c], d: idem, signe: '=' '<' ou '>', ordre } ; un membre [a, b] vaut ax + b, [a, b, c] vaut ax + by + c.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const p = function (c) { return MEP.html('p', {}, c); }, f = function (t) { return MEP.html('span', { style: t.length < 14 ? 'display:inline-block;white-space:nowrap' : '' }, MEP.formule(t)); };

  const B = MEP.balance5N4 = {
    jusqua: function (g, si) { for (;;) { const q = g(); if (si(q)) return q; } },
    membre: function (m) { return (m[0] ? m[0] + 'x+' : '') + (m.length > 2 ? m[1] + 'y+' : '') + m[m.length - 1]; },
    valeur: function (q, m) { return m[0] * q.x + (m.length > 2 ? m[1] * q.y : 0) + m[m.length - 1]; },
    calcul: function (q, m) { return m[0] ? m[0] + '×' + q.x + '+' + (m.length > 2 ? m[1] + '×' + q.y + '+' : '') + m[m.length - 1] + ' = ' + B.valeur(q, m) : String(m[m.length - 1]); },
    relation: function (q) { return B.membre(q.g) + ' ' + q.signe + ' ' + B.membre(q.d); },
    vraie: function (q) { const g = B.valeur(q, q.g), d = B.valeur(q, q.d); return q.signe === '=' ? g === d : q.signe === '<' ? g < d : g > d; },
    // fin : la ponctuation qui suit, gardée sur la même ligne que la dernière égalité
    pour: function (q, fin) {
      const x = f('x = ' + q.x), y = q.y ? f('y = ' + q.y) : null, dernier = MEP.html('span', { style: 'display:inline-block;white-space:nowrap' }, [y || x, fin || '']);
      return y ? ['pour ', x, ' et ', dernier] : ['pour ', dernier];
    },
    etat: function (g, d) { return g > d ? 'gauche' : g < d ? 'droite' : 'equilibre'; },
    dessiner: function (zone, o) { const s = MEP.svg('svg', { viewBox: '0 0 720 304', 'class': 'eq-balance' }); zone.append(s); return MEP.dessinerBalance(s, o); },

    figure: function (q, zone) {
      const b = B.dessiner(zone, { gauche: B.membre(q.g), droite: B.membre(q.d), etat: { '=': 'bloque', '<': 'droite', '>': 'gauche' }[q.signe] });
      return { bloquer: function () { b.pencher(B.etat(B.valeur(q, q.g), B.valeur(q, q.d))); } }; // la question est finie : la balance donne la vraie position
    },
    consigne: function (q, champ) {
      const nom = q.signe === '=' ? 'égalité' : 'inégalité';
      return [p((q.signe === '=' ? ['Cette balance bloquée est-elle en équilibre '] : ['Cette balance penche-t-elle bien ainsi ']).concat(B.pour(q, ' ?'))),
        p(['Autrement dit, l’' + nom + ' ', f(B.relation(q)), ' est-elle vérifiée quand on calcule ses deux membres ' ].concat(B.pour(q, ' ?'))),
        p(['Le membre de gauche vaut ', champ('gauche')]), p(['et le membre de droite vaut ', champ('droite'), '.']), p('Conclusion :'), champ('conclusion')];
    },
    choix: function (q) {
      const pour = function () { return B.pour(q, ' :'); }, t = q.signe === '='
        ? { oui: ['Les deux membres ont la même valeur '].concat(pour(), ' l’égalité est vérifiée.'), non: ['Les deux membres n’ont pas la même valeur '].concat(pour(), ' l’égalité n’est pas vérifiée.') }
        : { oui: [MEP.html('span', {}, 'On a bien '), f(B.relation(q)), ' '].concat(pour(), ' l’inégalité est vérifiée.'), non: ['On n’a pas ', f(B.relation(q)), ' '].concat(pour(), ' l’inégalité n’est pas vérifiée.') };
      return q.ordre.map(function (c) { return [c, MEP.html('span', {}, t[c])]; });
    },
    saisie: function (q) {
      return [{ type: 'champs', touches: '1234567890'.split(''), champs: { gauche: { max: 3, etiquette: 'Valeur du membre de gauche' }, droite: { max: 3, etiquette: 'Valeur du membre de droite' } } },
        { type: 'choix', groupes: { conclusion: { etiquette: 'Conclusion' } }, choix: B.choix(q) }];
    },
    verifier: function (q, r) {
      if (!r.gauche && !r.droite && !r.conclusion) return 'vide';
      if (!r.gauche || !r.droite) return 'incomplet';
      if (!r.conclusion) return 'choix';
      const s = B.solution(q);
      return Number(r.gauche) === Number(s.gauche) && Number(r.droite) === Number(s.droite) && r.conclusion === s.conclusion ? 'juste' : 'faux';
    },
    fautes: function (q, r) { return r.conclusion === B.solution(q).conclusion ? [] : ['conclusion']; }, // l'original ne signale que la conclusion fausse
    solution: function (q) { return { gauche: String(B.valeur(q, q.g)), droite: String(B.valeur(q, q.d)), conclusion: B.vraie(q) ? 'oui' : 'non' }; },
    explication: function (q) {
      const g = B.valeur(q, q.g), d = B.valeur(q, q.d), v = B.vraie(q), signe = g === d ? ' = ' : g < d ? ' < ' : ' > ';
      return ['À gauche : ', f(B.calcul(q, q.g)), ' ; à droite : ', f(B.calcul(q, q.d)), '. ', f(g + signe + d), q.signe === '='
        ? (v ? ' : l’égalité est vérifiée, la balance est en équilibre.' : ' : les deux membres sont différents. L’égalité n’est pas vérifiée, la balance n’est pas en équilibre.')
        : (v ? ' : l’inégalité est vérifiée, la balance penche bien de ce côté.' : ' : l’inégalité n’est pas vérifiée. ' + (g === d ? 'La balance est en équilibre.' : 'La balance penche de l’autre côté.'))];
    },
    exemples: function (q) {
      const s = B.solution(q), avec = function (o) { return Object.assign({}, s, o); }, plus = function (t) { return String(Number(t) + 1); };
      return [[avec({ gauche: plus(s.gauche) }), 'faux'], [avec({ droite: plus(s.droite) }), 'faux'], [avec({ conclusion: s.conclusion === 'oui' ? 'non' : 'oui' }), 'faux'],
        [avec({ gauche: '' }), 'incomplet'], [avec({ droite: '' }), 'incomplet'], [avec({ conclusion: '' }), 'choix']];
    },
    // Exemple d'aide : une question fictive, avec la conclusion
    exemple: function (zone, q, numero) {
      zone.append(p([MEP.html('strong', {}, 'Exemple ' + numero + '. '), 'L’' + (q.signe === '=' ? 'égalité ' : 'inégalité '), f(B.relation(q)), ' est-elle vérifiée '].concat(B.pour(q, ' ?'))), p(B.explication(q)));
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
