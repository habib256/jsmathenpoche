/*
 * 4N4s5ex4.js — « Longueurs (bis) »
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
    id: '4N4s5ex4',
    titre: 'Longueurs (bis)',
    questions: 5,
    essais: 2,
    large: true,
    modules: ['champs', 'nombres', 'figures', 'exercices/communs/4N4litteral'],
    // Cinq couples différents : b parts sur n = a + b parts égales (b et n premiers entre eux).
    preparer: function (alea) {
      const serie = [];
      while (serie.length < 5) {
        const a = alea.entier(2, 11), b = alea.entier(2, 7);
        if (MEP.litteral.pgcd(a, b) === 1 && serie.every(function (s) { return s.a !== a && s.b !== b; })) serie.push({ a: a, b: b });
      }
      return serie;
    },
    // Questions 1 et 2 : le segment partagé [AB] mesure x, on cherche AC (b parts). Questions 3 à 5 : les b parts [AB] mesurent x.
    tirer: function (numero, alea, partie) {
      const s = partie.serie[numero - 1], x = MEP.litteral.lettre(alea), lettres = 'ABCDEFGHIJKLMNPQRSTUVWXYZ'.split('').filter(function (l) { return l !== x.toUpperCase(); });
      return { numero: numero, x: x, b: s.b, n: s.a + s.b, plus: numero === 5 ? alea.entier(2, 9) : 0, noms: alea.parmi(4, lettres) };
    },
    attendu: function (q) { return q.numero < 3 ? { num: q.b, den: q.n } : { num: q.n, den: q.b }; },
    remarques: { vide: 'Il faut compléter les cases !', incomplet: 'Il faut compléter toutes les cases !', ecriture: 'Un nombre est mal écrit !', zero: 'Le dénominateur d’une fraction ne peut pas être 0 !' },
    messages: { faux: 'Faux !', inverse: 'Faux ! Tu as échangé le numérateur et le dénominateur !' },
    examiner: function (q, r) {
      const L = MEP.litteral, a = exo.attendu(q), attendus = q.plus ? { num: a.num, den: a.den, plus: q.plus } : a, lu = L.entiers(r, attendus);
      if (lu.code !== 'faux') return lu;
      const n = L.entier(r.num).valeur, d = L.entier(r.den).valeur, plus = q.plus && !L.entier(r.plus).valeur.egale(q.plus) ? ['plus'] : [];
      if (d.signe() === 0) return { code: 'zero', fautes: ['den'] };
      if (n.fois(a.den).egale(d.fois(a.num))) return { code: plus.length ? 'faux' : 'juste', fautes: plus }; // fraction égale
      return { code: n.egale(a.den) && d.egale(a.num) ? 'inverse' : 'faux', fautes: lu.fautes };
    },
    verifier: function (q, r) { return exo.examiner(q, r).code; },
    fautes: function (q, r) { return exo.examiner(q, r).fautes; },
    solution: function (q) {
      const a = exo.attendu(q), r = { num: String(a.num), den: String(a.den) };
      if (q.plus) r.plus = String(q.plus);
      return r;
    },
    explication: function (q) {
      const L = MEP.litteral, E = L.E, n = q.noms, a = exo.attendu(q), fin = q.plus ? n[3] : q.numero < 3 ? n[1] : n[2], petit = q.numero < 3 ? n[2] : n[1];
      const l = ['[' + n[0] + fin + '] est partagé en ' + q.n + ' segments de même longueur. Il faut ' + q.b + ' de ces segments pour obtenir [' + n[0] + petit + ']. '];
      if (q.numero < 3) l.push(E(n[0] + n[1] + ' = ' + q.x), ', donc un petit segment mesure ', E('{1/' + q.n + '}' + q.x), '. ');
      else l.push(E(n[0] + n[1] + ' = ' + q.x), ', donc un petit segment mesure ', E('{1/' + q.b + '}' + q.x), ', et ' + n[0] + fin + ' en compte ' + q.n + '. ');
      if (q.plus) l.push('Il faut encore ajouter ' + q.plus + ' pour atteindre ' + n[2] + '. ');
      return l.concat('Donc ', E(n[0] + n[2] + ' = {' + a.num + '/' + a.den + '}' + q.x + (q.plus ? ' + ' + q.plus : '')), '.');
    },
    consigne: function (q, champ) {
      const L = MEP.litteral, n = q.noms;
      return [L.p([L.E(q.x), ' est un nombre positif quelconque. Les petits segments marqués // ont la même longueur.']), L.p(['Exprime ' + n[0] + n[2] + ' en fonction de ', L.E(q.x), ' :']),
        L.p([n[0] + n[2] + ' = ', MEP.fraction(champ('num'), champ('den')), L.E(q.x)].concat(q.plus ? [' + ', champ('plus')] : []))];
    },
    saisie: function (q) {
      const c = { num: { etiquette: 'Numérateur' }, den: { etiquette: 'Dénominateur' } };
      if (q.plus) c.plus = { etiquette: 'Nombre ajouté' };
      return { type: 'champs', touches: MEP.TOUCHES.entier, max: 3, champs: c };
    },
    autresJustes: function (q) { const s = exo.solution(q); return [Object.assign({}, s, { num: String(2 * s.num), den: String(2 * s.den) })]; },
    exemples: function (q) {
      const s = exo.solution(q), avec = function (o) { return Object.assign({}, s, o); };
      return [[avec({ num: s.den, den: s.num }), 'inverse'], [avec({ den: '' }), 'incomplet'], [avec({ den: '0' }), 'zero'], [exo.autresJustes(q)[0], 'juste'], [avec({ num: String(Number(s.num) + 1) }), 'faux']];
    },
    figure: function (q, zone) {
      const n = q.noms, L0 = 40, L1 = q.plus ? 560 : 680, y = 80, X = function (k) { return L0 + (L1 - L0) * k / q.n; };
      const svg = MEP.svg('svg', { viewBox: '0 0 720 150', role: 'img', style: 'width:100%;max-height:210px',
        'aria-label': 'Segment partagé en ' + q.n + ' segments de même longueur' }, zone);
      const ligne = function (x1, y1, x2, y2, style) { return MEP.svg('line', { x1: x1, y1: y1, x2: x2, y2: y2, style: 'stroke:#1c2733;stroke-width:2.5;' + (style || '') }, svg); };
      const fleche = function (a, b, h) {
        ligne(a + 2, h, b - 2, h, 'stroke:#0b4f9e;stroke-width:1.8');
        MEP.svg('path', { d: 'M' + (a + 11) + ' ' + (h - 5) + 'L' + (a + 2) + ' ' + h + 'l9 5M' + (b - 11) + ' ' + (h - 5) + 'L' + (b - 2) + ' ' + h + 'l-9 5', style: 'fill:none;stroke:#0b4f9e;stroke-width:1.8' }, svg);
      };
      ligne(L0, y, q.plus ? 680 : L1, y);
      for (let k = 0; k <= q.n; k++) {
        const bout = k === 0 || k === q.n || k === q.b, x = X(k);
        ligne(x, y - (bout ? 12 : 7), x, y + (bout ? 12 : 7), bout ? 'stroke-width:3.5' : 'stroke-width:1.8');
        if (k) { const m = (X(k - 1) + x) / 2; [-3, 3].forEach(function (e) { ligne(m + e - 2, y + 7, m + e + 2, y - 7, 'stroke:#8a4b00;stroke-width:1.6'); }); }
      }
      const nom = function (x, t) { MEP.lettre(x, y - 30, t, svg); };
      const valeur = function (x, h, t, italique) { MEP.svg('text', { x: x, y: h, style: 'font-size:24px;font-weight:bold;fill:#0b4f9e' + (italique ? ';font-style:italic' : '') }, svg, t); };
      nom(L0, n[0]);
      if (q.numero < 3) { nom(X(q.b), n[2]); nom(L1, n[1]); fleche(L0, L1, y + 26); valeur((L0 + L1) / 2, y + 52, q.x, true); }
      else {
        nom(X(q.b), n[1]); nom(L1, q.plus ? n[3] : n[2]); fleche(L0, X(q.b), y + 26); valeur((L0 + X(q.b)) / 2, y + 52, q.x, true);
        if (q.plus) { ligne(680, y - 12, 680, y + 12, 'stroke-width:3.5'); nom(680, n[2]); fleche(L1, 680, y + 26); valeur(620, y + 52, String(q.plus)); }
      }
    },
    aide: function (zone) {
      const L = MEP.litteral, E = L.E;
      zone.append(L.p('Repère d’abord le segment qui mesure la longueur donnée, et compte en combien de petits segments il est partagé.'),
        L.p(['Exemple : un segment de longueur ', E('k'), ' est partagé en 20 segments de même longueur. Chacun mesure ', E('{1/20}k'), '.']),
        L.liste([['Avec 11 de ces petits segments, on obtient ', E('{11/20}k'), '. C’est plus court que ', E('k'), '.'], ['Avec 23 de ces petits segments, on obtient ', E('{23/20}k'), '. C’est plus long que ', E('k'), '.'], ['Si on ajoute ensuite une longueur de 15, on obtient ', E('{23/20}k + 15'), '.']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
