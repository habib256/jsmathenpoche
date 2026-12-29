// Gestes de test du composant témoin (chargés par tests/manipuler.mjs). GNU GPL v3 ou ultérieure.
export const gestes = {
  'tests/paquets/temoin:compteur': async (o, r, d, { lire }) => {
    for (const nom of Object.keys(r)) while (await lire(o, nom) !== r[nom] && r[nom]) await o.appuyer('.temoin .touche', Number(await lire(o, nom)) < Number(r[nom]) ? '+' : '−');
  }
};
