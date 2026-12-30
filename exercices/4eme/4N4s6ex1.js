/*
 * 4N4s6ex1.js — « Développer puis substituer »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Enlève les parenthèses d'une somme, sans rien réduire : 3x−(x²−2) devient 3x−x²+2. Renvoie null s'il reste un produit de parenthèses.
  const ouvrir = function (t) {
    for (let m; (m = /(^|[+−])\(([^()]*)\)(?=$|[+−])/.exec(t));) {
      const s = /^[+−]/.test(m[2]) ? m[2] : '+' + m[2], v = m[1] === '−' ? s.replace(/[+−]/g, function (c) { return c === '+' ? '−' : '+'; }) : s;
      t = t.slice(0, m.index) + v + t.slice(m.index + m[0].length);
    }
    return /[()]/.test(t) ? null : t.replace(/^\+/, '');
  };
  const exo = {
    id: '4N4s6ex1',
    titre: 'Développer puis substituer',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'nombres', 'exercices/communs/4N4litteral', 'exercices/communs/4N4s5resultat', 'formules'],
    // Questions 1 et 2 : même expression ; questions 3 et 4 : même expression.
    preparer: function (alea) {
      const n = function () { return alea.entier(2, 9); }, L = MEP.litteral;
      const u = L.jusqua(function () { return { a: n(), b: n(), c: n(), d: n(), k: n() }; }, function (t) {
        const m = t.a * t.d - t.b * t.c - t.c * t.k;
        return Math.abs(m) > 1 && Math.abs(m) < 100 && t.b * t.d % m === 0;
      });
      const v = L.jusqua(function () { return { a: n(), b: n(), c: n() }; }, function (t) { const m = t.b * t.b - 2 * t.a * t.c; return m !== 0 && m > -100; });
      return [u, v, { p: alea.entier(5, 8) }].map(function (t) { const x = L.lettre(alea); return Object.assign({ x: x, nom: L.nom(alea, [x]) }, t); });
    },
    tirer: function (numero, alea, partie) { return Object.assign({ numero: numero }, partie.serie[Math.floor((numero - 1) / 2)]); },
    // Expression, développements successifs et forme réduite.
    calcul: function (q) {
      const R = MEP.resultat4N4s5, P = R.plus, x = q.x, a = q.a, b = q.b, c = q.c, d = q.d, k = q.k, x2 = x + '²';
      if (q.numero < 3) return { depart: '(' + a + x + '+' + b + ')(' + d + '−' + c + x + ')−' + c + x + '(' + k + '−' + a + x + ')',
        suite: [a * d + x + '−' + a * c + x2 + '+' + b * d + '−' + b * c + x + '−' + k * c + x + '+' + a * c + x2], fin: R.mono(a * d - b * c - c * k, x) + '+' + b * d };
      if (q.numero < 5) return { depart: 2 * a + '(' + b + x + '−' + c + ')−(' + a + x + '−' + b + ')(−' + a + x + '+' + b + ')',
        suite: [2 * a * b + x + '−' + 2 * a * c + '−(−' + a * a + x2 + '+' + a * b + x + '+' + a * b + x + '−' + b * b + ')', 2 * a * b + x + '−' + 2 * a * c + '+' + a * a + x2 + '−' + a * b + x + '−' + a * b + x + '+' + b * b], fin: a * a + x2 + P(b * b - 2 * a * c) };
      return { depart: '(' + x + '+2)(' + x + '−1)+(' + x + '−1)(' + x + '+1)−(2' + x + '+2)(' + x + '−1)',
        suite: [x2 + '−' + x + '+2' + x + '−2+' + x2 + '+' + x + '−' + x + '−1−(2' + x2 + '−2' + x + '+2' + x + '−2)', '2' + x2 + '+' + x + '−3−2' + x2 + '+2'], fin: x + '−1' };
    },
    developper: function (q) { return q.numero === 1 || q.numero === 3; },
    // Valeur de la lettre, comme on l'écrit.
    pour: function (q) {
      if (q.numero === 2) return String(-q.b * q.d / (q.a * q.d - q.b * q.c - q.c * q.k)).replace('-', '−');
      return q.numero === 4 ? '1/' + q.a : MEP.nb(Math.pow(10, q.p) + 1).texte();
    },
    valeur: function (q) { return q.numero === 2 ? 0 : q.numero === 4 ? 1 + q.b * q.b - 2 * q.a * q.c : Math.pow(10, q.p); },
    remarques: { vide: function (q) { return exo.developper(q) ? 'Il faut compléter les deux lignes !' : 'Il faut compléter la dernière case !'; }, incomplet: 'Il faut compléter les deux lignes !',
      ecriture: 'Une réponse est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : il manque des parenthèses !', lettres: 'Tu as employé une lettre qui n’est pas dans l’énoncé !' },
    messages: {
      faux: 'Faux !', ligne: 'Faux ! La première ligne n’est pas égale à l’expression de départ !', fin: 'Faux ! La dernière ligne est fausse !',
      effectue: 'Il ne faut pas réduire lors de la première étape !', simplifie: 'À la première ligne, écris chaque produit simplement, sans le signe × !', non_developpee: 'Il reste des produits à développer !', non_reduite: 'Il faut réduire lors de la dernière étape !'
    },
    // { code, fautes }
    examiner: function (q, r) {
      if (!exo.developper(q)) {
        if (!r.fin) return { code: 'vide', fautes: [] };
        const lu = MEP.lireNombre(r.fin);
        return !lu.valeur ? { code: 'ecriture', fautes: ['fin'] } : { code: lu.valeur.egale(exo.valeur(q)) ? 'juste' : 'faux', fautes: ['fin'] };
      }
      if (!r.ligne || !r.fin) return { code: r.ligne || r.fin ? 'incomplet' : 'vide', fautes: [] };
      const c = exo.calcul(q), o = { forme: 'termes', lettres: [q.x] }, attendue = c.suite[c.suite.length - 1], f = MEP.resultat4N4s5.juger(r.fin, c.fin, [q.x]);
      let l = MEP.comparerExpressions(r.ligne, attendue, o).code;
      if (exo.remarques[l]) return { code: l, fautes: ['ligne'] };
      if (exo.remarques[f]) return { code: f, fautes: ['fin'] };
      const plate = l === 'non_developpee' ? ouvrir(r.ligne) : null;   // −(3x²+x) : une somme entre parenthèses est permise à cette étape
      if (plate) l = MEP.comparerExpressions(plate, attendue, o).code;
      if (l !== 'juste') return { code: l === 'effectue' || l === 'non_developpee' ? l : l === 'non_reduite' ? 'simplifie' : l === 'autre_calcul' ? 'effectue' : 'ligne', fautes: f === 'juste' ? ['ligne'] : ['ligne', 'fin'] };
      return { code: f === 'faux' ? 'fin' : f, fautes: ['fin'] };
    },
    verifier: function (q, r) { return exo.examiner(q, r).code; },
    fautes: function (q, r) { return exo.examiner(q, r).fautes; },
    solution: function (q) {
      const c = exo.calcul(q);
      return exo.developper(q) ? { ligne: c.suite[0], fin: c.fin } : { ligne: '', fin: String(exo.valeur(q)).replace('-', '−') };
    },
    explication: function (q) {
      const R = MEP.resultat4N4s5, F = R.F, c = exo.calcul(q), v = exo.developper(q) ? '' : exo.pour(q);
      if (exo.developper(q)) return ['On développe chaque produit, puis on réduit :', R.lignes(q.nom, [c.depart].concat(c.suite, c.fin))];
      const m = q.a * q.d - q.b * q.c - q.c * q.k, fin = MEP.nb(exo.valeur(q)).texte().replace('-', '−'), s = q.b * q.b - 2 * q.a * q.c;
      if (q.numero === 2) return ['On remplace ', F(q.x), ' par ', F(v), ' dans la forme réduite, la plus simple :', R.lignes(q.nom, [c.fin, String(m).replace('-', '−') + '×' + (v[0] === '−' ? '(' + v + ')' : v) + '+' + q.b * q.d, fin])];
      if (q.numero === 4) return ['On remplace ', F(q.x), ' par ', F(v), ' dans la forme réduite, la plus simple :', R.lignes(q.nom, [c.fin, q.a * q.a + '×(1/' + q.a + ')²' + R.plus(s), q.a * q.a + '÷' + q.a * q.a + R.plus(s), '1' + R.plus(s), fin])];
      return ['Le calcul est très long avec l’expression de départ. On la développe et on la réduit d’abord :', R.lignes(q.nom, [c.depart].concat(c.suite, c.fin)), 'Donc, pour ', F(q.x + ' = ' + v), ', on a ', F(q.nom + ' = ' + fin), '.'];
    },
    consigne: function (q, champ) {
      const R = MEP.resultat4N4s5, F = R.F, c = exo.calcul(q), n = q.nom + ' = ';
      if (exo.developper(q)) return [R.p([F(q.x), ' désigne un nombre quelconque. Développe puis réduis :']), R.lignes(q.nom, [c.depart]),
        R.p('Développe les produits de tête, sans réduire :'), R.p([n, champ('ligne')]), R.p('Donne le résultat final réduit :'), R.p([n, champ('fin')])];
      return [R.p(['Calcule la valeur de ' + q.nom + ' pour ', F(q.x + ' = ' + exo.pour(q)), ' :']), R.lignes(q.nom, q.numero === 5 ? [c.depart] : [c.depart].concat(c.suite, c.fin)),
        R.p('Tu peux te servir de cette ligne de calcul, qui ne sera pas évaluée :'), R.p([n, champ('ligne')]), R.p(['Donne ici la valeur de ' + q.nom + ' pour ', F(q.x + ' = ' + exo.pour(q)), ' :']), R.p([n, champ('fin')])];
    },
    saisie: function (q) {
      const d = exo.developper(q);
      return { type: 'expressions', lettres: [q.x], avec: d ? [] : ['/', '÷'], max: 24, champs: { ligne: { max: 44, facultatif: !d, etiquette: d ? 'Expression développée, non réduite' : 'Ligne de calcul libre, non évaluée' }, fin: { max: 14, etiquette: 'Résultat final' } } };
    },
    exemples: function (q) {
      const s = exo.solution(q), c = exo.calcul(q), avec = function (l, f) { return { ligne: l, fin: f }; };
      if (!exo.developper(q)) return [[avec('3+', s.fin), 'juste'], [avec(s.fin, ''), 'vide'], [avec('', '3−'), 'ecriture'], [avec('', '7' + s.fin.replace('−', '')), 'faux']];
      return [[avec(c.fin, c.fin), 'effectue'], [avec(c.depart, c.fin), 'non_developpee'], [avec(s.ligne, s.ligne), q.numero === 3 ? 'non_developpee' : 'non_reduite'], [avec(s.ligne, c.fin + '+' + q.x + '−' + q.x), 'non_reduite'], [avec(q.x, c.fin), 'ligne'],
        [avec(s.ligne, q.x), 'fin'], [avec(s.ligne.replace(q.x, '×' + q.x), c.fin), 'simplifie'], [avec('', c.fin), 'incomplet'], [avec(s.ligne + '+', c.fin), 'ecriture'], [avec(c.suite[c.suite.length - 1], c.fin), 'juste']];
    },
    aide: function (zone) {
      const R = MEP.resultat4N4s5, F = R.F;
      zone.append(R.p('Pour développer, on distribue chaque terme. Quand une soustraction porte sur un produit, développe d’abord ce produit entre parenthèses, puis change tous les signes.'),
        R.lignes('E', ['(k+4)(k−3)−2(5k−1)', 'k²−3k+4k−12−(10k−2)', 'k²−3k+4k−12−10k+2', 'k²−9k−10']),
        R.p(['Pour calculer la valeur de ', F('E'), ', choisis l’écriture la plus simple : la forme réduite. Pour ', F('k = −1'), ' :']),
        R.lignes('E', ['(−1)²−9×(−1)−10', '1+9−10', '0']),
        R.p('Un nombre négatif ou une fraction se met entre parenthèses quand il remplace la lettre dans un produit ou un carré.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
