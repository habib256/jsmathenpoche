/*
 * tests/paquets/solides.gestes.mjs — gestes de test des solides (chargés par tests/manipuler.mjs)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
import assert from 'node:assert';
const js = v => JSON.stringify(v), liste = t => t ? t.split(' ') : [];
const focus = (o, s) => o.eval('(()=>{const e=document.querySelector(' + js(s) + ');if(!e)return false;e.focus();return document.activeElement===e;})()');
const quitter = o => o.eval('document.activeElement.blur()');
const image = o => o.eval('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(1))))').catch(() => {});

export const gestes = {
  // On tourne jusqu'à ce que l'élément soit touchable ; le doigt et le clavier alternent.
  'solides:tourner': async (o, r, d, { lire, place, glisser, cadrer, suivant }) => {
    const nom = d.nom || 'solide', ici = '[data-champ=' + js(nom) + ']';
    if (r[nom] === undefined) return;
    if (!d.choisir) { if (r[nom] && !await lire(o, nom)) await o.appuyer(ici + ' .commandes .touche', '►'); return; }
    const lues = async () => liste(await lire(o, nom)), voulues = liste(r[nom]);
    const toucher = async id => {
      if (suivant(3) === 2) { assert(await focus(o, ici + ' [data-element=' + js(id) + ']'), 'élément sans focus : ' + id); await o.touche(' '); await quitter(o); return; }
      await cadrer(o, 'solides:tourner');
      let p = await place(o, 'solides:tourner', id);
      for (let i = 0; i < 44 && !p; i++) {
        if (i % 4 === 3) await o.appuyer(ici + ' .commandes .touche', i < 16 ? '▲' : '▼'); // par-dessous, puis par-dessus
        else if (suivant(2)) await o.appuyer(ici + ' .commandes .touche', '►');
        else { const c = await o.eval('(()=>{const b=document.querySelector(' + js(ici + ' svg') + ').getBoundingClientRect();return [b.left+b.width/2,b.top+b.height/2];})()'), avant = await lire(o, nom); await glisser(o, c, [c[0] + 50, c[1] + 6]); assert.strictEqual(await lire(o, nom), avant, 'tourner le solide ne doit rien choisir'); }
        await image(o);
        p = await place(o, 'solides:tourner', id);
      }
      assert(p, 'élément impossible à toucher : ' + id);
      await o.geste([p]);
    };
    if (d.ordre) {
      let l = await lues();
      while (l.some((x, i) => x !== voulues[i])) { await o.appuyer(ici + ' .commandes .touche', suivant(2) ? 'Enlever le dernier point' : 'Tout effacer'); l = await lues(); }
      for (const id of voulues.slice(l.length)) await toucher(id);
    } else {
      if (d.nombre !== 1 || !voulues.length) for (const id of await lues()) if (!voulues.includes(id)) await toucher(id);
      for (const id of voulues) if (!(await lues()).includes(id)) await toucher(id);
    }
    assert.strictEqual(await lire(o, nom), r[nom], 'solide, ' + nom);
  },
  'solides:globe': async (o, r, d, { lire, place, cadrer, suivant }) => {
    const nom = d.nom || 'globe', ici = '[data-champ=' + js(nom) + ']', pas = d.pas || { longitude: 10, latitude: 15 };
    if (!r[nom] || await lire(o, nom) === r[nom]) return;
    await cadrer(o, 'solides:globe');
    const facon = suivant(3), but = r[nom].split(';').map(Number);
    if (facon < 2) { // au doigt, en tournant le globe s'il le faut
      let p = await place(o, 'solides:globe', r[nom]);
      for (let i = 0; i < 12 && !p; i++) { await o.appuyer(ici + ' .commandes .touche', 'Tourner le globe ►'); p = await place(o, 'solides:globe', r[nom]); }
      if (p) await o.geste(facon ? [p] : [[p[0] + 30, p[1] + 20], [p[0] + 12, p[1] + 8], p]);
    }
    for (let i = 0; i < 60 && await lire(o, nom) !== r[nom]; i++) { // boutons ou flèches
      const c = (await lire(o, nom) || d.depart || '0;0').split(';').map(Number), dlon = ((but[1] - c[1] + 540) % 360) - 180, nord = but[0] - c[0];
      const t = nord ? nord > 0 ? ['▲', 'ArrowUp'] : ['▼', 'ArrowDown'] : dlon > 0 ? ['► Est', 'ArrowRight'] : dlon < 0 ? ['◄ Ouest', 'ArrowLeft'] : ['► Est', 'ArrowRight'];
      if (facon === 2) await o.touche(t[1]); else await o.appuyer(ici + ' .commandes .touche', t[0]);
    }
    assert.strictEqual(await lire(o, nom), r[nom], 'globe, ' + nom);
  },
  'solides:patron': async (o, r, d, { lire, prise, glisser, cadrer, suivant }) => {
    const noms = (Array.isArray(d.reglages) ? d.reglages : Object.keys(d.reglages)).filter(n => r[n]);
    if (!noms.length) return;
    await cadrer(o, 'solides:patron');
    const vue = async n => Number(await o.eval('parseFloat(document.querySelector(' + js('[data-champ="' + n + '"] .pat-valeur') + ').textContent.replace(",","."))'));
    const bouton = (n, t) => o.appuyer('[data-champ="' + n + '"] .touche', t);
    for (let passe = 0; passe < 6; passe++) for (const n of noms) {
      const but = Number(r[n]);
      if (passe === 0 && d.poignees !== false && suivant(2) && Math.abs(await vue(n) - but) > 0) { // la poignée, puis les boutons
        const p = await o.eval('(()=>{const b=document.querySelector(' + js('[data-prise="' + n + '"]') + ').getBoundingClientRect();return [b.left+b.width/2,b.top+b.height/2];})()'), avant = await vue(n);
        const axe = n === 'generatrice' ? await o.eval('(()=>{const m=/rotate\\(([-\\d.]+)/.exec(document.querySelector(' + js('[data-prise="generatrice"]') + ').parentNode.querySelector(".pat-fleche").getAttribute("transform"));return Number(m[1])*Math.PI/180;})()') : 0, loin = but > avant ? 40 : -40;
        const deplace = n === 'generatrice' ? [loin * Math.cos(axe), loin * Math.sin(axe)] : n === 'hauteur' ? [0, but > avant ? -34 : 34] : n === 'angle' ? [but > avant ? 30 : -30, but > avant ? -30 : 30] : [but > avant ? 40 : -40, 0];
        await glisser(o, p, [p[0] + deplace[0], p[1] + deplace[1]]);
        assert((await vue(n) - avant) * (but - avant) >= 0, 'la poignée « ' + n + ' » va dans le mauvais sens');
      }
      for (let i = 0; i < 80; i++) {
        const e = but - await vue(n);
        if (Math.abs(e) < 1e-6) break;
        const avant = await vue(n), gros = await o.eval('/−−/.test(document.querySelector(' + js('[data-champ="' + n + '"]') + ').textContent)');
        const unPas = ((d.reglages[n] || {}).pas) || (n === 'longueur' ? .1 : n === 'angle' ? 5 : 1);
        await bouton(n, gros && Math.abs(e) > 12 * unPas ? e > 0 ? '++' : '−−' : e > 0 ? '+' : '−');
        if (await vue(n) === avant) break; // réglage impossible pour l'instant
      }
    }
    if (noms.some(n => !r[n])) return;
    if (!await lire(o, noms[0])) { await bouton(noms[0], '+'); await bouton(noms[0], '−'); if (await lire(o, noms[0]) !== r[noms[0]]) await bouton(noms[0], '+'); }
    for (const n of noms) assert.strictEqual(await lire(o, n), r[n], 'patron, ' + n);
  },
  'solides:perspective': async (o, r, d, { lire, place, glisser, cadrer, suivant, MEP }) => {
    const nom = d.nom || 'traits', ici = '[data-champ=' + js(nom) + ']';
    if (r[nom] === undefined || await lire(o, nom) === r[nom]) return;
    await cadrer(o, 'solides:perspective');
    const faits = MEP.lireTraits(await lire(o, nom)), buts = MEP.lireTraits(r[nom]), ecrit = l => MEP.ecrireTraits([l]);
    const en = p => place(o, 'solides:perspective', p[0], p[1]);
    for (const t of faits) if (!buts.some(b => ecrit(b) === ecrit(t))) {
      if (!buts.length) { await o.appuyer(ici + ' .commandes .touche', 'Tout effacer'); break; }
      await o.appuyer(ici + ' .commandes .touche', 'Gomme');
      const f = .5; await o.geste([await en([t[1][0] + (t[2][0] - t[1][0]) * f, t[1][1] + (t[2][1] - t[1][1]) * f])]);
    }
    for (const t of buts) {
      if (liste(await lire(o, nom)).includes(ecrit(t))) continue;
      await o.appuyer(ici + ' .commandes .touche', t[0] === 'p' ? 'Trait plein' : 'Pointillé');
      const a = await en(t[1]), b = await en(t[2]);
      if (suivant(2)) await glisser(o, [a[0] + 4, a[1] - 4], [b[0] - 4, b[1] + 4]); else { await o.geste([b]); await o.geste([a]); }
    }
    assert.strictEqual(await lire(o, nom), r[nom], 'perspective, ' + nom);
  }
};
