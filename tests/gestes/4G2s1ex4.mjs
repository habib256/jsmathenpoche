// Q1 à 5 : une fraction à écrire ; Q6 à 10 : un point à poser sur une graduation, du doigt.
import assert from 'node:assert';
const place = (o, cle) => o.eval('(()=>{const r=document.querySelector(\'[data-place="' + cle + '"]\').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2];})()');
let fois = 0;
export async function repondre(o, exo, q, reponse, outils) {
  if (!q.placer) { for (const c of ['num', 'den']) await outils.ecrire(o, c, reponse[c] || ''); return; }
  await o.eval("document.querySelector('.figure svg.mobile').scrollIntoView({block:'center'})");
  const b = await place(o, reponse);
  if (fois++ % 2) await o.geste([[b[0] + 6, b[1] + 5]]); // en touchant à côté
  else { // en glissant depuis une autre graduation
    const a = await place(o, q.cote + ':' + (q.rang === 1 ? 2 : 1));
    await o.geste([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], b]);
  }
  if (fois === 3) { // les flèches
    await o.appuyer('.figure .commandes .touche', '►');
    await o.appuyer('.figure .commandes .touche', '◄');
  }
  const l = await o.eval('figure && figure.lire ? figure.lire({}) : null').catch(() => null);
  if (l) assert.strictEqual(l, reponse);
  if (fois === 2) await o.photo('4G2s1ex4-z-place');
  if (fois === 5) { await o.eval(`(()=>{const v=MEP.lancer;return new Promise(ok=>{MEP.lancer=e=>{MEP.lancer=v;const z=document.querySelector('.figure');z.innerHTML='';const f=e.figure(${JSON.stringify(q)},z);f.corriger();ok(1);};const s=document.createElement('script');s.src='exercices/4eme/4G2s1ex4.js?2';document.head.append(s);});})()`); await o.photo('4G2s1ex4-z-corrige'); }
}
