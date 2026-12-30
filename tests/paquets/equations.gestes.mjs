// Gestes de test des équations, de l'axe et de la balance (chargés par tests/manipuler.mjs). GNU GPL v3 ou ultérieure.
import assert from 'node:assert';
const js = JSON.stringify;
export async function taper(o, champ, texte) { // un champ d'un composant, au pavé
  await o.appuyer('[data-champ=' + js(champ) + ']');
  if (await o.eval('document.querySelector(' + js('[data-champ="' + champ + '"]') + ').getAttribute("data-valeur")')) await o.appuyer('.reponse .pave .touche', 'Tout effacer');
  for (const c of texte) {
    const propre = '.reponse .pave [data-touche="' + c + '"]';
    if (await o.eval('!!document.querySelector(' + js(propre) + ')')) await o.appuyer(propre); else await o.appuyer('.reponse .pave .touche', c);
  }
}
export const gestes = {
  'equations:pas': async (o, r, d, { MEP, lire, suivant }) => {
    const nom = d.nom || 'pas', but = r[nom], p = await lire(o, nom);
    if (p === but) return;
    if (p) { // ce qui est commencé s'efface
      if (!await o.eval("document.querySelector('.eq-actions .touche:last-child').disabled")) await o.appuyer('.eq-actions .touche', 'Recommencer');
      for (const c of ['-gauche', '-droite']) if (await lire(o, nom + c)) { await o.appuyer('[data-champ=' + js(nom + c) + ']'); await o.appuyer('.reponse .pave .touche', 'Tout effacer'); }
    }
    if (!but) return;
    const eleve = await o.eval("[...document.querySelectorAll('.eq-op')].map(b=>b.getAttribute('data-op'))");
    let types = [];
    const l = MEP.lignesDePas(but);
    const depart = await o.eval('partie.question');
    try { types = MEP.pasDe(typeof d.equation === 'function' ? d.equation(depart) : d.equation); } catch (e) { types = []; }
    for (let i = 0; i < l.length; i++) {
      const x = MEP.lireRelation(l[i]), t = types[i];
      if (t && t.operation && t.ligne === l[i] && eleve.includes(t.operation) && suivant(2) === 0) {
        await o.appuyer('.eq-op[data-op=' + js(t.operation) + ']');
        await taper(o, nom + '-nombre', t.nombre);
        assert(await o.eval("!!document.querySelector('.eq-prevue .eq-ligne')"), 'ligne non réduite absente');
      }
      await taper(o, nom + '-gauche', x.g);
      await taper(o, nom + '-droite', x.d);
      for (let k = 0; x.s !== '=' && k < 5 && await o.eval("document.querySelector('.eq-sens').textContent") !== x.s; k++) await o.appuyer('.eq-sens');
      if (i < l.length - 1 || suivant(2)) await o.appuyer('.eq-ajouter'); // la dernière ligne peut rester dans les cases
    }
    assert.strictEqual(await lire(o, nom), but, 'lignes de ' + nom);
  },
  'equations:axe': async (o, r, d, { MEP, lire, place, prise, glisser, suivant }) => {
    const nom = d.nom || 'axe', but = r[nom], T = 'equations:axe';
    if (await lire(o, nom) === but) return;
    if (await lire(o, nom)) await o.appuyer('.eq-axe-saisie .touche', 'Tout effacer');
    if (!but) return;
    if (but === '∅') { await o.appuyer('.eq-axe-saisie .touche', 'Aucune solution'); return; }
    const l = MEP.lireIntervalles(but).liste, voulues = [];
    l.forEach(i => { if (!i.a.infini) voulues.push([i.a.texte, i.ouvertA ? ']' : '[']); if (!i.b.infini) voulues.push([i.b.texte, i.ouvertB ? '[' : ']']); });
    const lues = () => o.eval("[...document.querySelectorAll('[data-borne]')].map(e=>e.getAttribute('aria-label'))");
    if (!(await lues()).length) for (const [v] of voulues) {
      if (suivant(2)) await o.geste([await place(o, T, v)]);
      else { // posée à côté, puis tirée
        const n = Number(v), pris = voulues.map(b => Number(b[0])), a = [n + 1, n - 1, n + 2, n - 2].find(x => x > d.min && x < d.max && !pris.includes(x));
        await o.geste([await place(o, T, a)]);
        await glisser(o, await place(o, T, a), await place(o, T, v));
      }
    }
    const noms = await lues(), rang = v => noms.findIndex(t => t.startsWith('Crochet en ' + v.replace('-', '−').replace('.', ',') + ' '));
    for (const [v, c] of voulues) {
      const i = rang(v);
      assert(i >= 0, 'borne ' + v + ' absente : ' + noms);
      for (let k = 0; k < 2; k++) {
        if ((await lues())[i].endsWith(c === '[' ? 'la droite' : 'la gauche')) break;
        if (suivant(3)) await o.geste([await prise(o, T, 'borne', i)]);
        else { await o.eval('document.querySelector(' + js('[data-borne="' + i + '"]') + ').focus()'); await o.touche(' '); }
      }
    }
    // Toutes les parties d'un intervalle, même coupées par une borne donnée qui ne sert pas.
    for (const i of l) for (let k = i.a.infini ? 0 : rang(i.a.texte) + 1, fin = i.b.infini ? noms.length : rang(i.b.texte); k <= fin; k++) await o.geste([await prise(o, T, 'partie', k)]);
    assert.strictEqual(await lire(o, nom), but, 'axe, ' + nom);
  },
  'equations:balance': async (o, r, d, { MEP, lire }) => {
    const nom = d.nom || 'balance';
    if (await lire(o, nom) === r[nom]) return;
    if (!r[nom]) { await o.appuyer('.eq-masses .touche', 'Recommencer'); return; }
    const but = MEP.lireBalance(r[nom]), q = await o.eval('partie.question'), val = v => typeof v === 'function' ? v(q) : v, masses = val(d.masses);
    if (await lire(o, nom)) await o.appuyer('.eq-masses .touche', 'Recommencer');
    for (const cote of ['gauche', 'droite']) for (const m of masses) {
      const x = /\d/.test(m) ? '' : m, n = p => Number(MEP.polynome(p).terme(x).num), depart = val(d[cote]) || '0';
      let e = n(but[cote]) - n(depart);
      if (!x) e = Math.trunc(e / Number(m));
      for (let k = 0; k < Math.abs(e); k++) await o.appuyer('[data-cote="' + (d.ensemble ? 'deux' : cote) + '"][data-masse="' + m + '"][data-sens="' + Math.sign(e) + '"]');
      if (d.ensemble && cote === 'gauche' && m === masses[masses.length - 1]) { assert.strictEqual(await lire(o, nom), r[nom]); return; }
    }
    assert.strictEqual(await lire(o, nom), r[nom], 'balance');
  }
};
