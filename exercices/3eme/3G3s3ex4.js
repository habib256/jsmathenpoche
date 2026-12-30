/*
 * 3G3s3ex4.js — « Problèmes »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Maquettes de la question 4 : hauteur, masse, unité, échelle, son cube, masses obtenues avec k ou k² au lieu de k³.
  const TOURS = [['15 cm', '0,9125', 'g', '2 000', '8 000 000 000', '3650000', '1825'], ['30 cm', '7,3', 'g', '1 000', '1 000 000 000', '7300000', '7300'], ['1 m', '270', 'g', '300', '27 000 000', '24333333', '81111'], ['1,5 m', '912,5', 'g', '200', '8 000 000', '36500000', '182500'], ['3 m', '7,3', 'kg', '100', '1 000 000', '73000', '730']];

  const exo = {
    id: '3G3s3ex4',
    titre: 'Problèmes',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres-reels', 'figures', 'formules', 'exercices/communs/3G3s1echelles'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['²', '³'] },
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'L’écriture de ce nombre est incorrecte !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', croise: 'As-tu confondu les aires et les volumes ?', pourcent: 'Cherche d’abord par quel nombre les longueurs sont multipliées !', lineaire: 'Un volume n’est pas multiplié par le même nombre que les longueurs !', carre: 'As-tu utilisé la règle des aires au lieu de celle des volumes ?', arrondi: 'Donne l’arrondi à l’unité !' },
    preparer: function (alea) { return alea.melange([-1, 1]); },
    tirer: function (numero, alea, partie) {
      const q = { numero: numero };
      if (numero < 3) { q.sens = partie.serie[numero - 1]; q.p = alea.entier(1, 9); }
      if (numero === 3) q.n = alea.entier(2, 6);
      if (numero === 4) q.tour = alea.entier(0, 4);
      if (numero === 5) { q.n = alea.entier(2, 8); q.v = alea.entier(10, 60); }
      return q;
    },
    k: function (q) { return { dix: 10 + q.sens * q.p }; },
    accru: function (q) { return q.v * (Math.pow(q.n, 3) - 1); },
    solution: function (q) { const s = exo.attendu(q); return q.numero < 3 ? s : s.reponse; }, // un seul champ « reponse » : le moteur attend un texte
    attendu: function (q) {
      const E = MEP.echelles3G3;
      if (q.numero < 3) return { aires: E.texte(E.puissance(exo.k(q), 2)), volumes: E.texte(E.puissance(exo.k(q), 3)) };
      return { reponse: q.numero === 3 ? String(Math.pow(q.n, 3)) : q.numero === 4 ? TOURS[q.tour][1] : String(q.v) };
    },
    // Erreurs reconnues : [réponse, code].
    erreurs: function (q) {
      const E = MEP.echelles3G3, s = exo.attendu(q);
      if (q.numero < 3) { const k = E.texte(E.puissance(exo.k(q), 1)), d = { dix: q.p }; return [[{ aires: s.volumes, volumes: s.aires }, 'croise'], [{ aires: k, volumes: k }, 'lineaire'], [{ aires: E.texte(E.puissance(d, 2)), volumes: E.texte(E.puissance(d, 3)) }, 'pourcent']]; }
      if (q.numero === 3) return [[{ reponse: String(q.n) }, 'lineaire'], [{ reponse: String(q.n * q.n) }, 'carre']];
      if (q.numero === 4) return [[{ reponse: TOURS[q.tour][5] }, 'lineaire'], [{ reponse: TOURS[q.tour][6] }, 'carre']].concat(q.tour === 2 ? [[{ reponse: '270,37' }, 'arrondi'], [{ reponse: '270,4' }, 'arrondi'], [{ reponse: '271' }, 'arrondi']] : []);
      return [[{ reponse: String(exo.accru(q) / (q.n - 1)) }, 'lineaire']];
    },
    egal: function (a, b) { return MEP.comparerReels(a, b, {}) === 'juste'; },
    verifier: function (q, r) {
      const s = exo.attendu(q), n = Object.keys(s), rep = typeof r === 'string' ? { reponse: r } : r, c = n.map(function (x) { return rep[x] ? MEP.lireNombre(rep[x]).code || '' : 'vide'; }), a = function (x) { return c.indexOf(x) >= 0; };
      if (c.every(function (x) { return x === 'vide'; })) return 'vide';
      if (a('vide')) return 'incomplet';
      if (a('ecriture')) return 'ecriture';
      if (a('zeros')) return 'zeros';
      const vaut = function (o) { return n.every(function (x) { return exo.egal(rep[x], o[x]); }); };
      if (vaut(s)) return 'juste';
      const e = exo.erreurs(q).filter(function (x) { return vaut(x[0]); })[0];
      return e ? e[1] : 'faux';
    },
    fautes: function (q, r) { const s = exo.attendu(q), rep = typeof r === 'string' ? { reponse: r } : r; return Object.keys(s).filter(function (x) { return !exo.egal(rep[x], s[x]); }); },
    exemples: function (q) {
      const s = exo.attendu(q), n = Object.keys(s), a = function (x) { const o = Object.assign({}, s); o[n[n.length - 1]] = x; return o; };
      const l = exo.erreurs(q).concat([[a('7777'), 'faux'], [a('07'), 'zeros'], [a('2,,5'), 'ecriture']], n.length > 1 ? [[a(''), 'incomplet']] : []).filter(function (x) { return exo.verifier(q, x[0]) === x[1]; });
      return q.numero < 3 ? l : l.map(function (x) { return [x[0].reponse, x[1]]; });
    },
    consigne: function (q, champ) {
      const p = MEP.echelles3G3.p;
      if (q.numero < 3) return [p('On ' + (q.sens < 0 ? 'diminue' : 'augmente') + ' les dimensions d’un solide de ' + 10 * q.p + ' %.'), p(['Alors les aires sont multipliées par ', champ('aires')]), p(['et les volumes sont multipliés par ', champ('volumes'), '.'])];
      if (q.numero === 3) return [p('On veut remplir un grand récipient à l’aide d’un récipient de même forme, mais plus petit : ses dimensions sont ' + q.n + ' fois plus petites que celles du grand.'), p('Complète la phrase :'), p(['Il faut vider ', champ('reponse'), ' fois le petit récipient dans le grand pour le remplir.'])];
      if (q.numero === 4) { const t = TOURS[q.tour]; return [p('La charpente métallique de la tour Eiffel a une masse d’environ 7 300 tonnes pour une hauteur d’environ 300 m. Elle est en fer puddlé. Sa masse est proportionnelle à son volume.'), p('On réalise une maquette de ' + t[0] + ' de haut, en fer puddlé comme le modèle original.'), p(['La maquette aura une masse de ', champ('reponse'), ' ' + t[2] + '.' + (q.tour === 2 ? ' Donne l’arrondi à l’unité.' : '')])]; }
      return [p('On a multiplié par ' + q.n + ' l’arête d’un cube. Son volume a alors augmenté de ' + MEP.nb(exo.accru(q)).texte() + ' cm³.'), p(['Le volume du cube initial était de ', champ('reponse'), ' cm³.'])];
    },
    saisie: function (q) { return { type: 'champs', touches: '1234567890'.split('').concat(','), max: 10, champs: q.numero < 3 ? { aires: { etiquette: 'Coefficient des aires' }, volumes: { etiquette: 'Coefficient des volumes' } } : { reponse: { etiquette: 'Ta réponse' } } }; },
    figure: function (q, zone) {
      const E = MEP.echelles3G3, k = q.numero < 3 ? (10 + q.sens * q.p) / 10 : 0;
      if (k) { const a = k > 1 ? 105 : 170; E.couple(zone, 'cube', [a, a * k], ['solide de départ', q.sens < 0 ? '− ' + 10 * q.p + ' %' : '+ ' + 10 * q.p + ' %'], '', 'Un solide et le solide obtenu'); }
      else if (q.numero === 3) E.couple(zone, 'cylindre', [210, 210 / q.n], ['grand récipient', 'petit récipient'], '', 'Deux récipients de même forme');
      else if (q.numero === 4) E.couple(zone, 'tour', [230, 80], ['tour : 300 m', 'maquette : ' + TOURS[q.tour][0]], 'Les tailles dessinées ne sont pas à l’échelle.', 'La tour Eiffel et sa maquette');
      else E.couple(zone, 'cube', [Math.max(20, 190 / q.n), 190], ['cube initial', 'arête × ' + q.n], '', 'Le cube initial et le cube agrandi');
    },
    explication: function (q) {
      const E = MEP.echelles3G3, l = function (t) { return MEP.html('div', { style: 'margin:.3em 0' }, t + ' '); }, s = exo.attendu(q);
      if (q.numero < 3) { const k = E.texte(E.puissance(exo.k(q), 1)); return [l('Longueurs : 100 % ' + (q.sens < 0 ? '− ' : '+ ') + 10 * q.p + ' % = ' + (100 + q.sens * 10 * q.p) + ' %. Elles sont multipliées par ' + k + '.'), l('Aires : ' + k + '² = ' + MEP.nb(s.aires).texte() + '.'), l('Volumes : ' + k + '³ = ' + MEP.nb(s.volumes).texte() + '.')]; }
      if (q.numero === 3) return 'Les dimensions du grand récipient sont ' + q.n + ' fois plus grandes. Son volume est donc ' + q.n + '³ = ' + s.reponse + ' fois plus grand que celui du petit.';
      if (q.numero === 4) {
        const t = TOURS[q.tour], kg = t[2] === 'kg';
        return [l('Les longueurs sont divisées par ' + t[3] + ' (300 m = ' + (q.tour < 2 ? '30 000 cm = ' : '') + t[3] + ' × ' + t[0] + ').'), l('Le volume, donc la masse, est divisé par ' + t[3] + '³ = ' + t[4] + '.'), l('7 300 t = ' + (kg ? '7 300 000 kg' : '7 300 000 000 g') + '. ' + (kg ? '7 300 000' : '7 300 000 000') + ' ÷ ' + t[4] + (q.tour === 2 ? ' ≈ 270,37, soit 270 g à l’unité.' : ' = ' + t[1] + ' ' + t[2] + '.'))];
      }
      const c = Math.pow(q.n, 3);
      return [l('Soit V le volume du cube initial. Le volume du cube agrandi est ' + q.n + '³ × V = ' + c + 'V.'), l('L’augmentation est ' + c + 'V − V = ' + (c - 1) + 'V = ' + MEP.nb(exo.accru(q)).texte() + '.'), l('V = ' + MEP.nb(exo.accru(q)).texte() + ' ÷ ' + (c - 1) + ' = ' + q.v + '. Le volume initial était de ' + q.v + ' cm³.')];
    },
    aide: function (zone) {
      const p = function (t) { zone.append(MEP.echelles3G3.p(t)); };
      p('Si toutes les longueurs d’un solide sont multipliées par k, ses aires sont multipliées par k² et son volume par k³.');
      p('Pourcentages : augmenter de 25 % revient à multiplier par 1,25 ; diminuer de 25 % revient à multiplier par 0,75, car 100 − 25 = 75. Exemple : pour une diminution de 25 %, les aires sont multipliées par 0,75² = 0,5625 et les volumes par 0,75³ = 0,421875.');
      p('Remplissage : cherche combien de fois le volume du grand récipient contient celui du petit. Exemple : avec des dimensions 10 fois plus petites, il faut 10³ = 1 000 petits récipients.');
      p('Maquette : l’échelle est le quotient de deux longueurs exprimées dans la même unité. Exemple : un bateau de 27 m a une maquette de 54 cm ; 54 ÷ 2 700 = 0,02. Le volume et la masse sont multipliés par 0,02³ = 0,000008. Pense à convertir : 1 t = 1 000 kg = 1 000 000 g.');
      p('Volume initial : appelle-le V. Exemple : on multiplie l’arête par 10, le volume devient 1 000 × V. Il a augmenté de 1 000V − V = 999V. S’il a augmenté de 4 995 cm³, alors V = 4 995 ÷ 999 = 5 cm³.');
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
