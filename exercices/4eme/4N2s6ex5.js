/*
 * 4N2s6ex5.js — « Problèmes (niveau 2) »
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
    id: '4N2s6ex5',
    titre: 'Problèmes (niveau 2)',
    questions: 5,
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'exercices/communs/6N4fractions', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N2s5etapes'],
    essais: 2,
    toujoursExpliquer: true, // comme dans l'original, la solution suit aussi une réponse juste
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', non_simplifie: 'Correct, mais simplifie ce résultat !' },
    messages: { denominateur_nul: 'Faux ! Il est interdit de diviser par 0 !', faux: 'Faux !' },
    outils: ['calculatrice'],

    // y/t et r/t : les deux premières parts ; m/(t−y−r) : la part du reste ; k/t : ce qui reste à la fin.
    preparer: function (alea) { return alea.entier(1, 5); },
    tirer: function (numero, alea, partie) {
      const D = MEP.divisions4N2;
      let t, y, r, m;
      do { t = alea.entier(30, 59); y = alea.entier(1, 20); r = alea.entier(1, 20); m = alea.entier(1, 20); } while (t - y - r - m <= 0 || D.pgcd(y, t) === 1 || D.pgcd(r, t) === 1 || D.pgcd(y, t) === D.pgcd(r, t));
      const age = alea.entier(1, 3);
      return { numero: numero, sujet: numero === 3 ? 0 : (partie.serie + numero) % 5 + 1, t: t, y: y, r: r, m: m, ages: [10 * age, 10 * (age + 1 + alea.entier(0, 2))] };
    },
    resultat: function (q) { return q.sujet ? [q.t - q.y - q.r - q.m, q.t] : [(q.t - q.y) * (q.t - q.r), q.t * q.t]; },
    parts: function (q) { const s = MEP.divisions4N2.simple; return [s([q.y, q.t]), s([q.r, q.t]), s([q.m, q.t - q.y - q.r])]; },
    consigne: function (q, champ) {
      const D = MEP.divisions4N2, f = exo.parts(q).map(D.ensemble), les = q.m === 1 || (q.t - q.y - q.r) % q.m === 0 ? '' : 'les ';
      const t = [
        ['Dans un club sportif, ', f[0], ' des adhérents ont moins de ' + q.ages[0] + ' ans et ', f[1], ' des autres ont plus de ' + q.ages[1] + ' ans. Quelle fraction des adhérents représentent ceux qui ont entre ' + q.ages[0] + ' et ' + q.ages[1] + ' ans ?'],
        ['Yann mange ', f[0], ' d’un gâteau et Rafael ', f[1], ' de ce gâteau. Michel mange ' + les, f[2], ' du reste. Katia termine le gâteau. Quelle fraction du gâteau Katia a-t-elle mangée ?'],
        ['Lors d’une visite médicale, un médecin rencontre ', f[0], ' des élèves du collège le lundi et ', f[1], ' des élèves du collège le mardi. Le mercredi, il rencontre ' + les, f[2], ' des élèves qu’il n’a pas encore vus et, le jeudi, le reste des élèves. Quelle fraction des élèves a-t-il rencontrée le jeudi ?'],
        ['Sur le parking à vélos du collège, ', f[0], ' des vélos sont rouges, ', f[1], ' des vélos sont noirs et ' + les, f[2], ' des vélos restants sont blancs. Quelle est la fraction des vélos qui ne sont ni blancs, ni rouges, ni noirs ?'],
        ['Laurent répartit l’argent dont il dispose pour les cadeaux de Noël : ', f[0], ' de son budget pour son fils, ', f[1], ' de son budget pour sa fille et ' + les, f[2], ' du reste pour sa femme. Quelle fraction de son budget lui reste-t-il pour son cadeau personnel ?'],
        ['Les adhérents d’un club sportif pratiquent chacun un seul sport : ', f[0], ' des adhérents font du football, ', f[1], ' des adhérents font du rugby et ' + les, f[2], ' du reste pratiquent le tennis. Les autres font du cyclisme. Quelle fraction des adhérents de ce club pratiquent le cyclisme ?']
      ][q.sujet];
      return [MEP.html('p', {}, t), MEP.html('p', {}, ['Réponse : ', MEP.fraction(champ('num'), champ('den'))])];
    },
    explication: function (q) {
      const D = MEP.divisions4N2, s = D.simple, e = D.ensemble, f = exo.parts(q), p = D.p, t = q.t, fin = s(exo.resultat(q));
      if (!q.sujet) return [p(['Ceux qui ont ' + q.ages[0] + ' ans ou plus : ', e('1−' + f[0] + '=' + s([t - q.y, t])), ' des adhérents.']),
        p(['Parmi eux, ', e(f[1]), ' ont plus de ' + q.ages[1] + ' ans, donc ', e('1−' + f[1] + '=' + s([t - q.r, t])), ' d’entre eux ont entre ' + q.ages[0] + ' et ' + q.ages[1] + ' ans.']),
        p(['Prendre une fraction d’un nombre, c’est multiplier : ', e(s([t - q.r, t]) + '×' + s([t - q.y, t]) + '=' + fin), ' des adhérents.'])];
      const quoi = ['du gâteau', 'des élèves', 'des vélos', 'du budget', 'des adhérents'][q.sujet - 1], R = t - q.y - q.r;
      return [p(['Les deux premières parts : ', e(f[0] + '+' + f[1] + '=' + s([q.y + q.r, t])), ' ' + quoi + '.']),
        p(['Il reste ensuite : ', e('1−' + s([q.y + q.r, t]) + '=' + s([R, t])), ' ' + quoi + '.']),
        p(['On prend ', e(f[2]), ' de ce reste, donc il en reste ', e('1−' + f[2] + '=' + s([R - q.m, R])), '.']),
        p(['À la fin, il reste donc : ', e(s([R - q.m, R]) + '×' + s([R, t]) + '=' + fin), ' ' + quoi + '.'])];
    },
    aide: function (zone) { MEP.etapes4N2.aideProblemes(zone); },
    saisie: function () { return MEP.etapes4N2.saisieFraction(); },
    verifier: function (q, r) { return MEP.etapes4N2.verifierFraction(exo.resultat(q), r); },
    solution: function (q) { return MEP.etapes4N2.solutionFraction(exo.resultat(q)); },
    exemples: function (q) { return MEP.etapes4N2.exemplesFraction(exo.resultat(q)); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
