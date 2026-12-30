/*
 * 3G3s2ex8.js — « Calculs concrets »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // texte, rayon dans l'unité de la réponse, unité, options. Terre : rayon 6,4 en milliers de kilomètres.
  const OBJETS = [
    { nom: 'La Terre', texte: 'La Terre est assimilée à une boule d’environ 6 400 km de rayon.', r: '6,4', u: 'km', terre: true, cote: '6 400 km' },
    { nom: 'La balle', texte: 'Une balle de tennis est assimilée à une boule de 3,3 cm de rayon.', r: '3,3', u: 'cm', cote: '3,3 cm' },
    { nom: 'L’orange', texte: 'Une orange est assimilée à une boule de 5 cm de rayon.', r: '5', u: 'cm', cote: '5 cm' },
    { nom: 'La tente', texte: 'Une tente a la forme d’une demi-boule de 2 m de diamètre.', r: '1', u: 'm', cote: '2 m', d: true, demi: true, sol: ' (sans le tapis de sol)' },
    { nom: 'La boule', texte: 'Une boule de billard a un diamètre de 51 mm.', r: '2,55', u: 'cm', cote: '51 mm', d: true, conversion: '51 mm = 5,1 cm.' },
    { nom: 'Le pamplemousse', texte: 'Un pamplemousse est assimilé à une boule de 12 cm de diamètre.', r: '6', u: 'cm', cote: '12 cm', d: true },
    { nom: 'Le glaçon', texte: 'Un glaçon est assimilé à une boule de 1,4 cm de rayon.', r: '1,4', u: 'cm', cote: '1,4 cm' },
    { nom: 'La boule', texte: 'Une boule de pétanque a un diamètre de 75 mm.', r: '3,75', u: 'cm', cote: '75 mm', d: true, conversion: '75 mm = 7,5 cm.' },
    { nom: 'Le ballon', texte: 'Un ballon de football est assimilé à une boule de 11 cm de rayon.', r: '1,1', u: 'dm', cote: '11 cm', conversion: '11 cm = 1,1 dm.' },
    { nom: 'La coupole', texte: 'Le plafond d’une salle est une coupole en forme de demi-boule de 8 m de rayon.', r: '8', u: 'm', cote: '8 m', demi: true, sol: ' (sans le sol)' },
    { nom: 'Le ballon', texte: 'Un ballon à hydrogène a la forme d’une boule de 10,5 m de diamètre. Il est recouvert de tissu enduit de caoutchouc.', r: '5,25', u: 'm', cote: '10,5 m', d: true, ballon: true }
  ];

  const exo = {
    id: '3G3s2ex8',
    titre: 'Calculs concrets',
    questions: 5,
    essais: 2,
    modules: ['deroulement', 'champs', 'nombres-reels', 'formules', 'figures', 'solides', 'exercices/communs/3G3s1calculs'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['π', '²', '³'] },
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'L’écriture de ce nombre est incorrecte !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Tes calculs sont incorrects !', pi: 'Faux ! La valeur exacte doit être exprimée en fonction de π !', non_decimal: 'La valeur exacte n’est pas un nombre décimal multiplié par π : écris une fraction !', arrondi: 'Ton arrondi est incorrect !', rang: 'Regarde bien le rang demandé pour l’arrondi !', approche: 'On demande une valeur arrondie, sans π !', diametre: 'As-tu confondu le rayon et le diamètre ?', tiers: 'As-tu bien divisé par 3 ?', autre: 'As-tu confondu l’aire et le volume ?', moitie: 'As-tu oublié que ce n’est qu’une moitié ?', denominateur_nul: 'On ne divise pas par zéro !' },
    preparer: function (alea) { return alea.parmi(5, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]); },
    // Pour la Terre, toujours une valeur arrondie ; sinon volume ou aire, exact ou arrondi.
    tirer: function (numero, alea, partie) { const o = partie.serie[numero - 1]; return { objet: o, volume: alea.entier(0, 1) === 1, exact: o > 0 && alea.entier(0, 1) === 1 }; },
    unite: function (q) { return OBJETS[q.objet].u + (q.volume ? '³' : '²'); },
    donnees: function (q) {
      const K = MEP.ronds3G3, o = OBJETS[q.objet], f = q.volume ? K.volume : K.aire, e = { diametre: f(o.d ? '2×' + o.r : '2×' + o.r, o.demi), autre: (q.volume ? K.aire : K.volume)(o.r, o.demi) };
      if (q.volume) e.tiers = (o.demi ? '2' : '4') + '×(' + o.r + ')³';
      if (o.demi) e.moitie = f(o.r);
      return { coef: f(o.r, o.demi), exact: q.exact, rang: 0, unite: exo.unite(q), erreurs: e };
    },
    verifier: function (q, r) { return MEP.ronds3G3.verifier(exo.donnees(q), r); },
    solution: function (q) { return MEP.ronds3G3.solution(exo.donnees(q)); },
    autresJustes: function (q) { return MEP.ronds3G3.autresJustes(exo.donnees(q)); },
    exemples: function (q) { return MEP.ronds3G3.exemples(exo.donnees(q), q.exact); },
    puissance: function (q) { return q.volume ? '9' : '6'; },
    consigne: function (q, champ) {
      const K = MEP.ronds3G3, o = OBJETS[q.objet], u = exo.unite(q), quoi = q.volume ? o.ballon ? 'volume d’hydrogène' : 'volume' : o.ballon ? 'aire du tissu' : 'aire' + (o.sol || ''), p = q.volume ? 'le ' : 'l’', de = q.volume ? 'du ' : 'de l’', suite = o.ballon ? '' : o.nom === 'La Terre' ? ' de la Terre' : '';
      if (o.terre) return [K.p(o.texte), K.p(['Calcule ' + p + quoi + suite + ' en ' + u + ' sous la forme a × ', MEP.puissance('10', exo.puissance(q)), ', où a est un nombre entier. Arrondis pour trouver a.']), K.p([q.volume ? 'V ≈ ' : 'A ≈ ', champ('reponse'), ' × ', MEP.puissance('10', exo.puissance(q)), ' ' + u])];
      return [K.p(o.texte), K.p('Calcule ' + (q.exact ? 'la valeur exacte ' + de : p) + quoi + ', en ' + u + '.' + (q.exact ? '' : ' Arrondis le résultat à l’unité.'))].concat(q.exact ? [] : [K.p([q.volume ? 'V ≈ ' : 'A ≈ ', champ('reponse'), ' ' + u])]);
    },
    saisie: function (q) { return q.exact ? MEP.ronds3G3.formes(exo.donnees(q), q.volume ? 'V' : 'A') : { type: 'champs', touches: MEP.touchesReel(',π'), max: 10, etiquette: q.volume ? 'Volume' : 'Aire' }; },
    explication: function (q) {
      const K = MEP.ronds3G3, o = OBJETS[q.objet], c = exo.donnees(q), a = [];
      if (o.conversion) a.push(o.conversion);
      if (o.d) a.push('Le rayon est la moitié du diamètre : ' + o.r + ' ' + o.u + '.');
      if (o.terre) {
        a.push(MEP.html('span', {}, ['6 400 km = 6,4 milliers de kilomètres. En prenant ' + (q.volume ? '1 000³ = ' : '1 000² = '), MEP.puissance('10', exo.puissance(q)), ' km' + (q.volume ? '³' : '²') + ' pour unité :']));
        c.unite = ''; const l = K.explication(c, q.volume ? 'V' : 'A', o.r, false, a).slice(0, 4);
        return l.concat(MEP.html('div', {}, [(q.volume ? 'V' : 'A') + ' ≈ ' + K.arrondi(c).texte() + ' × ', MEP.puissance('10', exo.puissance(q)), ' ' + exo.unite(q)]));
      }
      return K.explication(c, q.volume ? 'V' : 'A', o.r, o.demi, a);
    },
    figure: function (q, zone) { const o = OBJETS[q.objet]; MEP.ronds3G3.boule(zone, o.cote, o.d, o.demi ? 'Demi-boule' : 'Boule', 0, o.demi); },
    aide: function (zone) {
      const K = MEP.ronds3G3, p = function (t) { zone.append(K.p(t)); };
      p(['Aire d’une sphère de rayon R : ', MEP.formule('A = 4×π×R²')]); p(['Volume d’une boule de rayon R : ', MEP.formule('V = (4×π×R³)/3')]);
      p('Étapes : 1. Trouve le rayon : c’est la moitié du diamètre. 2. Convertis-le dans l’unité de la réponse. 3. Applique la formule. 4. Pour la moitié d’une boule, divise par 2.');
      p(['Exemple : une bille a un diamètre de 20 mm. Son rayon est 10 mm, soit 1 cm. ', MEP.formule('A = 4×π×1² = 4π'), ' cm², soit 13 cm² à l’unité. ', MEP.formule('V = (4×π×1³)/3 = (4π)/3'), ' cm³, soit 4 cm³ à l’unité.']);
      p(['Pour un très grand rayon, change d’unité. Par exemple, 1 700 km = 1,7 millier de kilomètres. Un cube de 1 000 km de côté a un volume de ', MEP.puissance('10', '9'), ' km³ ; un carré de 1 000 km de côté a une aire de ', MEP.puissance('10', '6'), ' km².']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
