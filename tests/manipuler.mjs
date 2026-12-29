/*
 * tests/manipuler.mjs — répond au doigt avec les composants à manipuler
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// navigateur.mjs s'en sert pour toute question qui utilise une droite graduée, un quadrillage, un diagramme, des dominos… :
// l'exercice n'a pas de gestes à écrire, seulement ses cas (tests/constructions/<id>.js).
// Les manières de faire alternent : glisser, toucher, boutons. La valeur obtenue est relue dans la page à chaque fois.
// Gestes d'un composant ajouté : tests/paquets/<module>.gestes.mjs, chargé à la première question qui s'en sert, avec
//   export const gestes = { 'repere:points': async (o, r, d, outils) => {…} };   outils : ceux d'ici (lire, place, prise, glisser, cadrer, suivant)
import assert from 'node:assert';
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
const { MEP } = createRequire(import.meta.url)('./commun.js');

const js = v => JSON.stringify(v), noeud = t => 'document.querySelector(' + js('[data-manipuler="' + t + '"]') + ')';
let tour = 0;
const suivant = n => tour++ % n;
const lire = (o, nom) => o.eval('document.querySelector(' + js('[data-champ="' + nom + '"]') + ').getAttribute("data-valeur")');
const place = (o, type, ...a) => o.eval(noeud(type) + '.position(' + a.map(js).join(',') + ')');
const prise = (o, type, ...a) => o.eval(noeud(type) + '.prise(' + a.map(js).join(',') + ')');
const milieu = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const glisser = (o, a, b) => o.geste([a, [a[0] + (b[0] - a[0]) / 4 + 6, a[1] + (b[1] - a[1]) / 4 - 9], milieu(a, b), b]);
const cadrer = (o, type) => o.eval('(()=>{const s=' + noeud(type) + '.querySelector("svg")||' + noeud(type) + ',r=s.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)s.scrollIntoView({block:"center"});})()');

export const manipuler = {
  async droite(o, r) {
    for (const nom of Object.keys(r)) {
      if (!r[nom] || await lire(o, nom) === r[nom]) continue;
      const but = await place(o, 'droite', Number(r[nom])), pas = Math.abs((await place(o, 'droite', 1))[0] - (await place(o, 'droite', 0))[0]);
      const facon = suivant(3);
      if (facon === 0) { // lâchée trop haut : la flèche revient à sa place de départ
        let a = await prise(o, 'droite', nom);
        await glisser(o, a, [but[0], a[1] - 5]);
        assert.strictEqual(await lire(o, nom), '', 'une flèche lâchée loin de la droite doit revenir au départ');
      }
      const a = await prise(o, 'droite', nom);
      if (facon === 1) { // toucher la flèche, puis la droite, un peu à côté de la graduation
        await o.geste([a]);
        await o.geste([[but[0] + pas * .3, but[1] + 14]]);
      } else {
        const pointe = await o.eval('(()=>{const p=document.querySelector(' + js('.pointeur[data-champ="' + nom + '"] .hampe') + ').getBoundingClientRect(),v=' + noeud('droite') + '.querySelector("svg").getScreenCTM().a;return [p.left+p.width/2,p.bottom+v-1.5*v];})()');
        const ecart = facon === 2 ? pas * (Number(r[nom]) > 0 ? -1 : 0) : pas * .3; // puis un cran au bouton
        await glisser(o, a, [a[0] + but[0] - pointe[0] + ecart, a[1] + but[1] - pointe[1] + 12]);
        if (facon === 2 && await lire(o, nom) !== r[nom]) await o.appuyer('.commandes .touche', '►');
      }
      assert.strictEqual(await lire(o, nom), r[nom], 'droite graduée, ' + nom + ' (façon ' + facon + ')');
    }
  },

  async quadrillage(o, r, d) {
    const noms = Object.keys(r).filter(n => d.champs[n]), onglet = async n => { if (Object.keys(d.champs).length > 1) await o.appuyer('.commandes .touche', d.champs[n].bouton || d.champs[n].etiquette || n); };
    const avant = {};
    for (const n of noms) avant[n] = await lire(o, n);
    if (noms.every(n => avant[n] === r[n])) return;
    if (noms.some(n => avant[n] && avant[n] !== r[n])) await o.appuyer('.commandes .touche', 'Tout effacer');
    const en = (x, y) => place(o, 'quadrillage', x, y), points = t => t.split(' ').map(p => p.split(';').map(Number));
    const relier = async (a, b) => {
      const p = await en(...a), q = await en(...b);
      if (suivant(2)) await glisser(o, [p[0] + 4, p[1] - 3], [q[0] - 4, q[1] + 3]);
      else { await o.geste([p]); await o.geste([q]); }
    };
    for (const n of noms) {
      if (!r[n] || await lire(o, n) === r[n]) continue;
      const genre = d.champs[n].genre;
      await onglet(n);
      if (genre === 'point' || genre === 'points') for (const p of points(r[n])) {
        const q = await en(...p), dedans = p[0] > d.colonnes / 2 ? -1 : 1, bas = q[1] > await o.eval('innerHeight/2') ? -1 : 1;
        if (suivant(2)) await o.geste([[q[0] + 3, q[1] - 3]]); else await o.geste([[q[0] + 40 * dedans, q[1] + 30 * bas], [q[0] + 20 * dedans, q[1] + 20 * bas], [q[0] + 2, q[1] + 2]]); // visé en glissant
      }
      if (genre === 'cases') for (const p of points(r[n])) await o.geste([await en(p[0] + .5, p[1] + .5)]);
      if (genre === 'demis') for (const t of r[n].split(' ')) { // milieu de la case, ou de la moitié
        const [x, y, coin] = t.split(';'), k = coin ? .25 : 0;
        if (coin) await o.geste([await en(Number(x) + .5 + (coin[1] === 'd' ? k : -k), Number(y) + .5 + (coin[0] === 'b' ? k : -k))]);
        else for (const e of [-.25, .25]) { if ((await lire(o, n)).split(' ').includes(x + ';' + y)) break; await o.geste([await en(Number(x) + .5 + e, Number(y) + .5 + e)]); }
      }
      if (genre === 'segments') for (const s of r[n].split(' ')) await relier(...s.split('_').map(p => p.split(';').map(Number)));
      if (genre === 'droite' || genre === 'droites') for (const e of r[n].split(' ')) {
        const [a, b, c] = e.split(':').map(Number), pas = d.demi ? .5 : 1, sur = [];
        for (let x = 0; x <= d.colonnes; x += pas) for (let y = 0; y <= d.lignes; y += pas) if (2 * (a * x + b * y) === c) sur.push([x, y]);
        assert(sur.length > 1, 'droite sans deux nœuds : ' + e);
        await relier(sur[0], sur[sur.length - 1]);
      }
      if (genre === 'choix') for (const id of r[n].split(' ')) { const [a, b] = d.champs[n].droites[id]; await o.geste([await en(a[0] + (b[0] - a[0]) * .2, a[1] + (b[1] - a[1]) * .2)]); }
      assert.strictEqual(await lire(o, n), r[n], 'quadrillage, ' + n);
    }
  },

  async barres(o, r) {
    for (const nom of Object.keys(r)) {
      if (!r[nom]) continue;
      const vu = await lire(o, nom);
      if (vu === r[nom]) continue;
      const a = await place(o, 'barres', nom, Number(vu || 0)), b = await place(o, 'barres', nom, Number(r[nom])), facon = suivant(2);
      if (facon || Math.abs(a[1] - b[1]) < 24) await glisser(o, [a[0], a[1] + 5], [b[0], b[1] + 5]); else await o.geste([b]);
      for (let i = 0; i < 6 && await lire(o, nom) !== r[nom]; i++) await o.appuyer('.commandes .touche', Number(await lire(o, nom)) < Number(r[nom]) ? '+' : '−');
      assert.strictEqual(await lire(o, nom), r[nom], 'barre ' + nom);
    }
  },

  async secteurs(o, r) {
    const noms = Object.keys(r).filter(n => r[n]), total = noms.reduce((s, n) => s + Number(r[n]), 0), but = noms.map((n, i) => noms.slice(0, i).reduce((s, m) => s + Number(r[m]), 0)).concat(total);
    const lues = () => o.eval(noeud('secteurs') + '.bornes()');
    for (let passe = 0; passe < 4; passe++) for (let k = 1; k < noms.length; k++) {
      const b = await lues();
      if (b[k] === but[k]) continue;
      const points = [];
      for (let i = 0; i <= 6; i++) points.push(await place(o, 'secteurs', b[k] + (but[k] - b[k]) * i / 6));
      await o.geste(points);
    }
    if ((await lues()).every((b, i) => b === but[i]) && await lire(o, noms[0]) === '') { await o.appuyer('.commandes .touche', '+'); await o.appuyer('.commandes .touche', '−'); }
    for (const n of noms) assert.strictEqual(await lire(o, n), r[n], 'part ' + n);
  },

  async dominos(o, r) {
    const places = Object.keys(r).filter(p => r[p]);
    for (let passe = 0; passe < 3; passe++) for (const p of places) {
      if (await lire(o, p) === r[p]) continue;
      const [id, sens] = r[p].split(':'), source = '[data-piece="' + id + '"]';
      if ((await lire(o, p)).split(':')[0] !== id) {
        const la = () => o.eval('!!document.querySelector(' + js(source) + ')');
        for (let i = 0; i < 4 && !await la(); i++) if (await o.eval('(()=>{const t=document.querySelector(".feuilles .mode").textContent.match(/\\d+/g);return t[0]===t[1];})()')) { for (let k = 0; k < 4; k++) await o.appuyer('.feuilles .touche', '◄'); } else await o.appuyer('.feuilles .touche', '►');
        await o.eval('(()=>{const e=document.querySelector(' + js(source) + '),q=e.getBoundingClientRect();if(q.top<0||q.bottom>innerHeight)e.scrollIntoView({block:"nearest"});})()');
        const centre = await o.eval('(()=>{const q=document.querySelector(' + js(source) + ').getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2];})()');
        let but = await place(o, 'dominos', p);
        if (but[1] > 0 && (suivant(2) || await lire(o, p))) await glisser(o, centre, [but[0] + 7, but[1] - 6]);
        else { await o.geste([centre]); await cadrer(o, 'dominos'); but = await place(o, 'dominos', p); await o.geste([but]); }
        assert.strictEqual((await lire(o, p)).split(':')[0], id, 'pièce ' + id + ' en ' + p);
        assert.strictEqual(await o.eval("document.querySelectorAll('.fantome').length"), 0);
      }
      for (let i = 0; i < 3 && (await lire(o, p)).split(':')[1] !== sens; i++) {
        if (!await o.eval('!!document.querySelector(' + js('.piece.choisi' + source) + ')')) { await cadrer(o, 'dominos'); await o.geste([await place(o, 'dominos', p)]); }
        await o.appuyer('.commandes .touche', 'Tourner');
      }
    }
    for (const p of places) assert.strictEqual(await lire(o, p), r[p], 'domino, ' + p);
  },

  async pieces(o, r) {
    const ids = Object.keys(r).filter(n => r[n]), lue = async n => ((await lire(o, n)) || '').split(';').map(Number);
    const bonne = async n => { const a = await lue(n), b = r[n].split(';').map(Number); return a.length === 4 && Math.hypot(a[0] - b[0], a[1] - b[1]) < .1 && // loin de tout sommet, rien n'attire la pièce : le doigt vise à 4 px près
      a[2] === b[2] && a[3] === b[3]; };
    let faux = 0;
    for (const n of Object.keys(r)) if (await lire(o, n) && !(r[n] && await bonne(n))) faux++;
    if (faux) await o.appuyer('.commandes .touche', 'Tout effacer');
    const noms = await o.eval("[...document.querySelectorAll('.commandes .touche')].map(b=>b.textContent)"), un = Object.keys(r).length === 1;
    for (const n of ids) {
      if (await bonne(n)) continue;
      const [x, y, tour, miroir] = r[n].split(';').map(Number), pose = async () => (await o.eval(noeud('pieces') + '.pose(' + js(n) + ')')).split(';').map(Number);
      const choisie = () => o.eval('document.querySelector(' + js('.piece[data-champ="' + n + '"]') + ').classList.contains("choisi")');
      if (!un && !await choisie()) await o.geste([await prise(o, 'pieces', n)]);
      assert(await choisie(), 'pièce ' + n + ' non choisie');
      if ((await pose())[3] !== miroir) await o.appuyer('.commandes .touche', noms.includes('Retourner') ? 'Retourner' : 'Basculer');
      for (let i = 0; i < 8 && (await pose())[2] !== tour; i++) await o.appuyer('.commandes .touche', noms.includes('Tourner à droite') && (!noms.includes('Tourner à gauche') || (tour - (await pose())[2] + 8) % 8 < 5) ? 'Tourner à droite' : 'Tourner à gauche');
      await cadrer(o, 'pieces');
      const a = await prise(o, 'pieces', n), b = await place(o, 'pieces', x, y);
      if (suivant(2) || await o.eval('document.elementFromPoint(' + b.join() + ').closest(".piece")!==null')) await glisser(o, a, [b[0] + 4, b[1] - 3]); else await o.geste([[b[0] - 3, b[1] + 3]]);
      assert(await bonne(n), 'pièce ' + n + ' : ' + await lire(o, n) + ' au lieu de ' + r[n]);
    }
  },

  async alignement(o, r) {
    for (let passe = 0; passe < 3; passe++) for (const l of Object.keys(r)) {
      if (!r[l] || await lire(o, l) === r[l]) continue;
      const [id, colonne] = r[l].split(':'), a = await prise(o, 'alignement', id), b = await place(o, 'alignement', l, Number(colonne));
      if (suivant(2) || await lire(o, l)) await glisser(o, a, [b[0] + 9, b[1] - 8]);
      else { if (!await o.eval('document.querySelector(' + js('[data-bande="' + id + '"]') + ').classList.contains("choisi")')) await o.geste([a]); await o.geste([b]); }
    }
    for (const l of Object.keys(r)) if (r[l]) assert.strictEqual(await lire(o, l), r[l], 'nombre du ' + l);
  },

  async virgule(o, r, d) {
    const nom = d.nom || 'reponse';
    if (r[nom] && await lire(o, nom) !== r[nom]) await o.appuyer('.intervalles [data-apres="' + r[nom] + '"]');
    assert.strictEqual(await lire(o, nom), r[nom], 'virgule');
  }
};

const outils = { MEP, lire, place, prise, glisser, cadrer, suivant };

// Répond à la main pour tous les composants à manipuler de la question ; renvoie les noms déjà traités.
export async function repondreAuDoigt(o, definitions, r) {
  const faits = new Set();
  for (const d of definitions) {
    const type = d.type;
    if (!manipuler[type]) {
      const f = new URL('./paquets/' + MEP.fichierDuType(type).split('/').pop() + '.gestes.mjs', import.meta.url);
      if (existsSync(f)) Object.assign(manipuler, (await import(f.href)).gestes);
    }
    if (!manipuler[type]) throw new Error('composant à manipuler sans gestes de test : écris « ' + type + ' » dans tests/paquets/' + MEP.fichierDuType(type) + '.gestes.mjs');
    // Le composant peut être en plusieurs morceaux (champs dans la consigne) : chacun porte data-manipuler.
    const noms = await o.eval('[...document.querySelectorAll(' + js('[data-manipuler="' + type + '"]') + ')].reduce((l,n)=>l.concat(n,...n.querySelectorAll("[data-champ]")),[]).map(e=>e.getAttribute("data-champ")).filter(n=>n)');
    const part = {};
    Object.keys(r).filter(n => noms.includes(n)).forEach(n => { part[n] = r[n]; faits.add(n); });
    await cadrer(o, type);
    await manipuler[type](o, part, d, outils);
  }
  return faits;
}
