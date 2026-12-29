/*
 * 5N4s4ex3.js — « Tester si un nombre est solution d’une équation »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // La lettre x seule ou après un nombre (3x), et non celle d'un mot (deux, égaux).
  const italique = function (t) { return t.replace(/(^|[^a-zà-ÿ])x(?![a-zà-ÿ])/g, '$1_').split('_').reduce(function (l, s, i) { return i ? l.concat(MEP.html('em', {}, 'x'), s) : [s]; }, []); };
  // Un membre : [coefficient de x, nombre] ; coefficient 0 : le nombre seul.
  const ecrire = function (m) { return (m[0] ? m[0] + 'x + ' : '') + m[1]; };
  const calculer = function (m, x) { return m[0] * x + m[1]; };
  const detailler = function (m, x) { return m[0] ? m[0] + ' × ' + x + ' + ' + m[1] + ' = ' + calculer(m, x) : String(m[1]); };

  const exo = {
    id: '5N4s4ex3',
    titre: 'Solution d’une équation',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Ta réponse est incomplète ! Calcule les deux membres.', choix: 'Il faut aussi choisir une des deux conclusions !' },
    // Questions 1, 3 et 4 : x est solution. Questions 2 et 5 : les deux membres diffèrent de peu.
    tirer: function (numero, alea) {
      const a = alea.entier(3, 11), b = alea.entier(5, 13), x = alea.entier(2, 13), v = a * x + b, m = [a, b];
      const q = { x: x, gauche: m, droite: [0, v], ordre: alea.melange(['oui', 'non']) };
      if (numero === 2) q.droite = [0, v + alea.signe() * alea.entier(1, 3)];
      if (numero === 3) { q.gauche = [0, v]; q.droite = m; }
      if (numero > 3) {
        const possibles = [], ecarts = numero === 4 ? [0] : [-4, -3, -2, -1, 1, 2, 3, 4];
        for (let c = 2; c < 14; c++) ecarts.forEach(function (e) { const d = v - c * x + e; if (c !== a && d >= 5 && d <= 80) possibles.push([c, d]); });
        q.droite = alea.un(possibles);
      }
      return q;
    },
    valeurs: function (q) { return { gauche: calculer(q.gauche, q.x), droite: calculer(q.droite, q.x) }; },
    verifier: function (q, r) {
      if (!r.gauche && !r.droite && !r.conclusion) return 'vide';
      if (!r.gauche || !r.droite) return 'incomplet';
      if (!r.conclusion) return 'choix';
      const b = exo.solution(q);
      return Number(r.gauche) === Number(b.gauche) && Number(r.droite) === Number(b.droite) && r.conclusion === b.conclusion ? 'juste' : 'faux';
    },
    // L'original ne signale que la conclusion fausse.
    fautes: function (q, r) { return r.conclusion === exo.solution(q).conclusion ? [] : ['conclusion']; },
    solution: function (q) { const v = exo.valeurs(q); return { gauche: String(v.gauche), droite: String(v.droite), conclusion: v.gauche === v.droite ? 'oui' : 'non' }; },
    explication: function (q) {
      const v = exo.valeurs(q), egal = v.gauche === v.droite;
      return italique('Pour x = ' + q.x + ', à gauche : ' + detailler(q.gauche, q.x) + ' ; à droite : ' + detailler(q.droite, q.x) + '. ' +
        (egal ? 'L’égalité est vérifiée : ' + q.x + ' est solution de l’équation.' : 'L’égalité n’est pas vérifiée : ' + q.x + ' n’est pas solution de l’équation.'));
    },
    exemples: function (q) {
      const b = exo.solution(q), autre = b.conclusion === 'oui' ? 'non' : 'oui', avec = function (o) { return Object.assign({}, b, o); };
      return [[avec({ gauche: String(Number(b.gauche) + 1) }), 'faux'], [avec({ droite: String(Number(b.droite) + 1) }), 'faux'], [avec({ conclusion: autre }), 'faux'],
        [avec({ droite: '' }), 'incomplet'], [avec({ gauche: '' }), 'incomplet'], [avec({ conclusion: '' }), 'choix']];
    },
    consigne: function (q, champ) {
      const h = MEP.html, p = function (l) { return h('p', {}, l); }, egalite = ecrire(q.gauche) + ' = ' + ecrire(q.droite);
      return [p(italique('Le nombre ' + q.x + ' est-il solution de l’équation ' + egalite + ' ?')),
        p(italique('Calcule les deux membres de cette égalité pour x = ' + q.x + ', puis choisis la bonne conclusion.')),
        p(italique('Pour x = ' + q.x + ', le membre de gauche vaut ').concat(champ('gauche'))), p(['et le membre de droite vaut ', champ('droite'), '.']), p('Conclusion :'), champ('conclusion')];
    },
    saisie: [
      { type: 'champs', touches: '1234567890'.split(''), champs: { gauche: { max: 4, etiquette: 'Valeur du membre de gauche' }, droite: { max: 4, etiquette: 'Valeur du membre de droite' } } },
      { type: 'choix', groupes: { conclusion: { etiquette: 'Conclusion' } }, choix: function (q) {
        const textes = { oui: 'Les deux membres ont la même valeur pour x = ' + q.x + ', donc ' + q.x + ' est solution de l’équation.',
          non: 'Les deux membres n’ont pas la même valeur pour x = ' + q.x + ', donc ' + q.x + ' n’est pas solution de l’équation.' };
        return q.ordre.map(function (c) { return [c, MEP.html('span', {}, italique(textes[c]))]; });
      } }
    ],
    aide: function (zone) {
      const h = MEP.html, p = function (t) { return h('p', {}, italique(t)); };
      const tableau = function (t, l) { return h('table', { 'class': 'tableau' }, [h('tr', {}, [h('th', {}, 'Membre de gauche'), h('th', {}, 'Membre de droite')]), h('tr', {}, l.map(function (c) { return h('td', {}, italique(c)); })), h('tr', {}, t.map(function (c) { return h('td', {}, c); }))]); };
      zone.append(p('On remplace x par le nombre donné, dans chaque membre. Si les deux résultats sont égaux, le nombre est solution de l’équation.'),
        p('Exemple 1. Le nombre 15 est-il solution de 2x + 3 = 3x − 9 ?'), tableau(['2 × 15 + 3 = 33', '3 × 15 − 9 = 36'], ['2x + 3', '3x − 9']), p('33 et 36 sont différents, donc 15 n’est pas solution.'),
        p('Exemple 2. Le nombre 20 est-il solution de 87 = 7 + 4x ?'), tableau(['87', '7 + 4 × 20 = 87'], ['87', '7 + 4x']), p('Les deux membres sont égaux à 87, donc 20 est solution.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
