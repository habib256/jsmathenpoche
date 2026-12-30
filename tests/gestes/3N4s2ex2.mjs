/*
 * tests/gestes/3N4s2ex2.mjs — deux balances à charger, puis réponses écrites
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
const lire = (o, nom) => o.eval('document.querySelector(\'[data-champ="' + nom + '"]\').getAttribute("data-valeur")');

export async function repondre(o, exo, q, reponse, { MEP, ecrire }) {
  for (const nom of Object.keys(reponse)) {
    const ici = '[data-champ="' + nom + '"] ';
    if (/^b\d$/.test(nom)) {
      if (await lire(o, nom) === reponse[nom]) continue;
      if (await lire(o, nom)) await o.appuyer(ici + '.touche', 'Recommencer');
      if (!reponse[nom]) continue;
      const p = MEP.polynome(MEP.lireBalance(reponse[nom]).gauche);
      for (const m of ['x', 'y']) for (let i = 0; i < Number(p.terme(m).num); i++) await o.appuyer(ici + '[data-cote="gauche"][data-masse="' + m + '"][data-sens="1"]');
      if (await lire(o, nom) !== reponse[nom]) throw new Error('balance ' + nom + ' : ' + await lire(o, nom));
    } else if (nom === 'bal') { if (reponse.bal) await o.appuyer('label:has(input[value="' + reponse.bal + '"])'); }
    else if (q.numero !== 4 || reponse.bal) await ecrire(o, nom, reponse[nom]);
  }
}
