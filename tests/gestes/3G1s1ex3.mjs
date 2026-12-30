// Q1 à 4 : une longueur à écrire ; Q5 à 7 : une fraction ; Q8 à 10 : un point à poser sur une graduation, du doigt.
import assert from 'node:assert';
const place = (o, cle) => o.eval('(()=>{const r=document.querySelector(\'[data-place="' + cle + '"]\').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2];})()');
let fois = 0;
export async function repondre(o, exo, q, reponse, outils) {
  if (q.type === 'longueur') { await outils.ecrire(o, 'reponse', reponse || ''); return; }
  if (q.type === 'lire') { for (const c of ['num', 'den']) await outils.ecrire(o, c, reponse[c] || ''); return; }
  await o.eval("document.querySelector('.figure svg.mobile').scrollIntoView({block:'center'})");
  const b = await place(o, reponse);
  if (fois++ % 2) await o.geste([[b[0] + 4, b[1] + 3]]); // en touchant à côté
  else { // en glissant depuis une autre graduation
    const a = await place(o, reponse === 'AB:1' ? 'AB:2' : 'AB:1');
    await o.geste([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], b]);
  }
  const l = await o.eval('figure && figure.lire ? figure.lire({}) : null').catch(() => null);
  if (l) assert.strictEqual(l, reponse);
}
