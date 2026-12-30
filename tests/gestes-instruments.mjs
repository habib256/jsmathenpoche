/*
 * tests/gestes-instruments.mjs — gestes sur les instruments de géométrie, pour les tests
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Fonctions reprises de tests/instruments-navigateur.mjs. Points et longueurs en unités de la feuille.
//   o.outil(nom)  o.inst(nom)  o.etat()  o.toucher(p)  o.glisser(a, b)
//   o.amener(nom, but)  o.tourner(nom, rotation)  o.ecarter(but)  o.tracerArc(degres)
import assert from 'node:assert';
const pause = ms => new Promise(r => setTimeout(r, ms));

export function equiper(o, geo) {
  // Repère de la feuille.
  o.repere = async () => {
    await o.eval("(()=>{const r=document.querySelector('.plan-feuille').getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)scrollTo(0,0);})()");
    const m = await o.eval("(()=>{const m=document.querySelector('.plan-feuille').getScreenCTM();return [m.a,m.e,m.f];})()");
    return p => [m[1] + m[0] * p[0], m[2] + m[0] * p[1]];
  };
  // Doigt qui tremble : la trajectoire oscille de 3 unités.
  o.glisser = async (a, b, avantFin) => {
    const e = await o.repere(), points = [];
    for (let i = 0; i <= 14; i++) { const t = i / 14, s = i && i < 14 ? 3 * Math.sin(i * 2.1) : 0; points.push(e([a[0] + t * (b[0] - a[0]) + s, a[1] + t * (b[1] - a[1]) - s])); }
    await o.geste(points, avantFin);
  };
  o.toucher = async p => { const e = await o.repere(); await o.geste([e(p)]); };
  o.etat = () => o.eval('plan.lire()');
  o.inst = async n => (await o.etat()).instruments[n];
  o.outil = async n => { if (!await o.eval("document.querySelector('[data-outil=" + n + "]').classList.contains('actif')")) await o.appuyer('[data-outil=' + n + ']'); };
  o.poignee = (n, action, i) => o.eval("(()=>{const l=[...document.querySelectorAll('.calque-instruments ." + n + " .poignee[data-prise=" + action + "]')].map(p=>{const m=p.getScreenCTM(),s=document.querySelector('.plan-feuille').getScreenCTM();return [(m.e-s.e)/s.a,(m.f-s.f)/s.a];}).filter(p=>p[0]>5&&p[0]<715&&p[1]>5&&p[1]<415);return l[" + (i || 0) + ']||null;})()');
  // Amène l'origine d'un instrument sur un point : prise loin des poignées, arrivée à 5 unités près.
  o.amener = async (n, but, ecart, avantFin) => {
    const e = await o.inst(n), l = { regle: [235, 35], equerre: [70, -15], rapporteur: [0, -40], requerre: [-60, 38], compas: null }[n];
    let prise;
    if (n === 'compas') {
      const h = Math.sqrt(170 * 170 - e.ecart * e.ecart / 4), libres = [1, -1].map(s => geo.versPlan(e, [e.ecart / 5, -s * h * 0.4]));
      const surCompas = await o.repere();
      for (const p of libres) { const q = surCompas(p); if (await o.eval('(()=>{const v=document.elementFromPoint(' + q + ");return !!v&&v.classList.contains('touche-compas')||!!v&&v.classList.contains('branches');})()")) prise = p; }
    } else prise = geo.versPlan(e, l);
    assert(prise, 'prise introuvable : ' + JSON.stringify(e));
    const f = ecart || [4, -3];
    await o.glisser(prise, [prise[0] + but[0] + f[0] - e.x, prise[1] + but[1] + f[1] - e.y], avantFin);
  };
  // Tourne un instrument avec sa poignée jusqu'à la rotation voulue, à 1,5° près.
  o.tourner = async (n, rotation) => {
    const e = await o.inst(n), p = await o.poignee(n, 'tourner'), c0 = [e.x, e.y], r = geo.distance(c0, p), a = geo.cap(c0, p), d = geo.ecartAngle(e.rotation, rotation) + 1.4;
    const ecran = await o.repere(), arc = [];
    for (let i = 0; i <= 24; i++) arc.push(ecran(geo.polaire(c0, r, a + d * i / 24)));
    await o.geste(arc);
  };
  o.ecarter = async (but, avantFin) => { // la mine va au but
    const m = geo.mine(await o.inst('compas')), p = await o.poignee('compas', 'ecarter');
    await o.glisser(p, [p[0] + but[0] - m[0] + 3, p[1] + but[1] - m[1] - 3], avantFin);
  };
  o.tracerArc = async (degres, avantFin) => {
    const e = await o.inst('compas'), p = await o.poignee('compas', 'tracer'), c0 = [e.x, e.y], r = geo.distance(c0, p), a = geo.cap(c0, p);
    const ecran = await o.repere(), arc = [];
    for (let i = 0; i <= 24; i++) arc.push(ecran(geo.polaire(c0, r + 5 * Math.sin(i), a + degres * i / 24)));
    await o.geste(arc, avantFin);
  };
  o.finCorrection = async () => {
    const etat = () => o.eval("document.querySelector('.plan').getAttribute('data-correction')");
    for (let i = 0; i < 900 && await etat() !== 'finie'; i++) await pause(100);
    assert.strictEqual(await etat(), 'finie', 'la correction animée ne se termine pas (figure.corriger doit appeler plan.animer)');
  };
}
