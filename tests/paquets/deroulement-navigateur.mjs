/*
 * tests/paquets/deroulement-navigateur.mjs — clavier, exemples de la documentation et cas limites, dans Chrome
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// node tests/paquets/deroulement-navigateur.mjs
import assert from 'node:assert';
import { ouvrir, arreter, pause, miseEnPage } from '../chrome.mjs';
const V = "const dv=n=>document.querySelector('[data-champ=\"'+n+'\"]').getAttribute('data-valeur');";
// Une question faite avec cette saisie, réponse juste impossible : on lit window.lue après « Valider ».
async function monter(format, saisie, plus) {
  const o = await ouvrir('tests/demo.html', format, true);
  await o.eval("MEP.lancer(Object.assign({id:'demo0',titre:'Essai',questions:1,essais:1,modules:['deroulement','formules'],tirer:()=>({r:3,a:20,nb:'une',valeur:'-3/5'}),remarques:{},messages:{},"
    + "verifier:(q,r)=>'faux',solution:()=>'',explication:()=>'',consigne:(q,champ)=>'Réponse : ',aide:z=>z.append('Aide'),saisie:" + saisie + "}," + (plus || '{}') + '))');
  for (let i = 0; i < 100 && !await o.eval("!!document.querySelector('[data-champ]')"); i++) await pause(30);
  await pause(150);
  o.dv = n => o.eval('(()=>{' + V + 'return dv(' + JSON.stringify(n) + ');})()');
  o.pave = async t => { for (const c of t) await o.appuyer('.pave .touche', c); };
  o.taper = async t => { for (const c of t) await o.touche(c); };
  o.finir = async ou => { await miseEnPage(o, ou); assert.deepStrictEqual(o.erreurs, [], ou); await o.fermer(); };
  return o;
}
let code = 0;
try {
  for (const format of [[1280, 800, 1.5], [800, 1280, 1.5]]) {
    // Outil réservé à un temps : le bouton paraît avec lui ; un outil ouvert se ferme s'il n'est plus permis.
    let c = await monter(format, 'undefined', "{outils:['calculatrice'],outilsPour:(q,rang)=>rang===1?['calculatrice']:[],verifier:undefined,temps:()=>[0,1,2].map(i=>({consigne:(q,champ)=>['Temps '+i+' : ',champ('reponse')],saisie:{type:'champs',touches:['1','2']},verifier:(q,r)=>r==='1'?'juste':'faux',solution:()=>'1',explication:()=>'',messages:{},remarques:{}}))}");
    const etat = () => c.eval("[[...document.querySelectorAll('.barre-outils button')].filter(b=>b.getClientRects().length).map(b=>b.textContent).join(),!document.querySelector('.outil').hidden]");
    assert.deepStrictEqual(await etat(), ['', false]);
    await c.taper('1'); await c.touche('Enter'); await pause(200);
    assert.deepStrictEqual(await etat(), ['Calculatrice', false]);
    await c.appuyer('.barre-outils button', 'Calculatrice');
    assert.deepStrictEqual(await etat(), ['Calculatrice', true]);
    await c.appuyer('.pave .touche', '1'); await c.appuyer('.actions button', 'Valider'); await pause(200);
    assert.deepStrictEqual(await etat(), ['', false]);
    await c.finir('outil par temps');
    // Outil ouvert à côté d'une figure : trois colonnes sur un écran large, sauf si la figure est un tableau qui n'y tient pas.
    for (const [mots, trois] of [['12', true], ['une grandeur assez longue', false]]) {
      c = await monter(format, "{type:'champs',touches:['1']}", "{outils:['calculatrice'],figure:(q,zone)=>{zone.append(MEP.html('table',{style:'white-space:nowrap'},MEP.html('tr',{},[0,1,2].map(()=>MEP.html('td',{},'" + mots + "')))));}}");
      await c.appuyer('.barre-outils button', 'Calculatrice');
      assert.strictEqual(await c.eval("document.querySelector('main').classList.contains('trois-colonnes')"), format[0] < 1200 || trois, 'trois colonnes, ' + mots);
      await c.finir('outil et tableau, ' + mots);
    }
    // Liste : les boutons marchent au clavier ; après le doigt, Entrée valide au lieu d'ajouter.
    let o = await monter(format, "{type:'deroulement:liste',nom:'f',min:2,max:10,separateur:'×',ajouter:'Ajouter un facteur',enlever:'Enlever un facteur'}", "{solution:()=>({f:'2 ; 3 ; 7'})}");
    await o.eval("document.querySelector('.ajouter').focus()");
    await o.touche(' ', 'Space'); await o.touche('Enter');
    assert.strictEqual(await o.eval("[...document.querySelectorAll('.element-liste')].filter(e=>!e.hidden).length"), 4, 'ajouter au clavier');
    await o.appuyer('.enlever'); await o.appuyer('.ajouter');
    await o.taper('5');
    assert.match(await o.dv('f'), /5/);
    await o.touche('Enter');
    assert.strictEqual(await o.dv('f'), '2 ; 3 ; 7', 'Entrée valide après un appui sur « Ajouter »');
    await o.finir('liste');

    // Forme : unité cachée tant que la forme n'est pas choisie, espace choisit un bouton, signe seulement devant.
    o = await monter(format, "{type:'deroulement:forme',nom:'r',formes:['decimal','fraction','pi-fraction'],avant:'Aire =',unite:'cm²'}", "{solution:()=>({r:'−3/5'})}");
    const unites = () => o.eval("[...document.querySelectorAll('.unite-forme')].map(e=>e.getClientRects().length>0).join()");
    assert.strictEqual(await unites(), 'false,false');
    await o.eval("document.querySelectorAll('[data-champ=r_forme] input')[1].focus()");
    await o.touche(' ', 'Space');
    assert.strictEqual(await unites(), 'true,true');
    await o.taper('3-1/5');
    assert.strictEqual(await o.dv('r'), '31/5', 'pas de signe au milieu d’un nombre, « / » va au dénominateur');
    await o.appuyer('[data-champ=r_forme] label:nth-child(3)');
    assert.strictEqual(await o.dv('r'), '', 'changer de forme efface');
    await o.appuyer('[data-champ=r_pi_fraction_den]'); await o.pave('3');
    assert.strictEqual(await o.dv('r'), '(π)/3', 'π/3 sans nombre devant π');
    await o.appuyer('[data-champ=r_forme] label:nth-child(2)'); await o.pave('−');
    await o.appuyer('[data-champ=r_fraction_den]'); await o.pave('0');
    assert.strictEqual(await o.dv('r'), '−/0');
    await o.appuyer('.actions .principal');
    assert.strictEqual(await o.dv('r'), '−3/5');
    await o.finir('forme');

    // egal : une autre écriture juste n'est pas barrée quand c'est un autre champ qui est faux.
    o = await monter(format, "[{type:'deroulement:duree',nom:'d',formes:[['h','min'],['min']],egal:(a,b)=>MEP.comparerDuree(a,7500)==='juste'},{type:'champs',champs:{n:{}}}]",
      "{solution:()=>({d:'2 h 05 min',n:'4'}),consigne:(q,champ)=>['Durée : ',champ('d'),' n = ',champ('n')]}");
    await o.appuyer('[data-champ=d_forme] label:nth-child(2)'); await o.pave('125');
    await o.appuyer('[data-champ=n]'); await o.pave('5'); await o.appuyer('.actions .principal');
    assert.deepStrictEqual(await o.eval("[document.querySelector('[data-champ=d]').className.includes('bon'),document.querySelectorAll('.ancienne').length]"), [true, 1]);
    await o.finir('egal');

    // Règles emboîtées, écrites dans le désordre ; cases à cocher qui commandent des champs.
    o = await monter(format, "{type:'champs',selon:[{champ:'b',valeurs:{u:['x']}},{champ:'a',valeurs:{o:['b']}}],champs:{a:{boutons:true,choix:[['o','Oui'],['n','Non']]},b:{boutons:true,choix:[['u','Un'],['z','Zéro']]},x:{}}}",
      "{consigne:()=>'{a} {zone:a} {zone:b}',solution:()=>({a:'n',b:'',x:''})}");
    await o.appuyer('[data-champ=a] label:nth-child(1)'); await o.appuyer('[data-champ=b] label:nth-child(1)'); await o.pave('7');
    await o.appuyer('[data-champ=a] label:nth-child(2)');
    assert.strictEqual(await o.eval("document.querySelector('[data-champ=x]').getClientRects().length"), 0, 'champ de la règle emboîtée caché');
    assert.strictEqual(await o.dv('x'), '');
    await o.finir('règles emboîtées');

    // Libellés faits avec la frappe : ce que l'élève avait lu reste lisible dans la correction.
    o = await monter(format, "{type:'champs',champs:{a:{},k:{choix:[['f',lu=>'12 × sin('+(lu.a||'…')+'°)'],['p',lu=>'12 ÷ sin('+(lu.a||'…')+'°)']]}}}", "{consigne:()=>'{a} {k}',solution:()=>({a:'35',k:'f'})}");
    const options = () => o.eval("[...document.querySelectorAll('option')].slice(1).map(e=>e.textContent).join('|')");
    assert.match(await options(), /sin\(…°\)/);
    await o.pave('40');
    assert.match(await options(), /× sin\(40°\)\|12 ÷ sin\(40°\)/);
    await o.eval("(e=>{e.value='p';e.dispatchEvent(new Event('change',{bubbles:true}))})(document.querySelector('select'))");
    await o.appuyer('.actions .principal');
    assert.match(await options(), /× sin\(35°\)/);
    assert.match(await o.eval("[...document.querySelectorAll('.ancienne')].map(e=>e.textContent).join('|')"), /40\|12 ÷ sin\(40°\)/);
    await o.photo('deroulement-libelles-' + format[0]);
    await o.finir('libellés');

    // Exemples de la documentation, tels quels : champs selon un choix, lignes, mots et nombres, temps.
    for (const [nom, s, plus] of [
      ['lignes', "{ type: 'deroulement:liste', max: 6, lignes: ['a', 'b'], modele: '15 = {a} × {b}' }", "{solution:()=>'1|15 ; 3|5'}"],
      ['mots', "{type:'champs',champs: { n: { max: 3 }, mot: { touches: () => MEP.TOUCHES.lettres, max: 15, classe: 'mot-libre' } }}", "{consigne:()=>'{n} {mot}',solution:()=>({n:'3',mot:'côtés'})}"],
      ['mot', "{ type: 'deroulement:mot' }", "{solution:()=>'médiane'}"],
      ['durée', "{ type: 'deroulement:duree', unites: ['j', 'h', 'min', 's'] }", "{solution:()=>'1 j 02 h 05 min 09 s'}"],
      ['toutes les formes', "{ type: 'deroulement:forme', formes: Object.keys(MEP.FORMES), depart: 'fraction' }", "{solution:()=>'4−2√7'}"]
    ]) {
      o = await monter(format, 'q=>(' + s + ')', plus);
      await miseEnPage(o, nom);
      await o.eval("document.querySelector('.pave .touche').click()");
      await o.appuyer('.actions .principal');
      assert.strictEqual(await o.eval("document.querySelectorAll('.corrige').length>0"), true, nom);
      if (nom === 'toutes les formes') await o.photo('deroulement-formes-' + format[0]);
      await o.finir(nom);
    }
    o = await monter(format, 'null', "{essais:2,consigne:q=>'On cherche une valeur arrondie de l’aire d’un disque de rayon '+q.r+' cm.',temps:q=>["
      + "{titre:'Valeur exacte',consigne:'Aire = {reponse} × π cm²',saisie:{type:'champs'},verifier:(q,r)=>!r?'vide':Number(r)===q.r*q.r?'juste':Number(r)===2*q.r?'perimetre':'faux',messages:{perimetre:'C’est le périmètre !'},solution:q=>String(q.r*q.r),explication:q=>q.r+' × '+q.r+'.'},"
      + "{titre:'Conclusion',essais:1,consigne:(q,champ,reponses)=>['Aire ≈ '+reponses[0]+' × 3, soit environ ',champ('reponse'),' cm²'],saisie:{type:'champs'},verifier:(q,r,reponses)=>!r?'vide':Number(r)===3*Number(reponses[0])?'juste':'faux',solution:(q,reponses)=>String(3*Number(reponses[0])),explication:'On remplace π par 3.'}]}");
    await o.taper('6'); await o.touche('Enter');
    assert.match(await o.message(), /périmètre/);
    await o.touche('Backspace'); await o.taper('9'); await o.touche('Enter'); await o.taper('27'); await o.touche('Enter');
    assert.match(await o.message(), /Bravo/);
    assert.deepStrictEqual(await o.eval('window.partie.reponses'), ['9', '27']);
    await o.finir('temps');
  }
  console.log('Déroulement, navigateur : OK');
} catch (e) { code = 1; console.error(e); }
await arreter();
process.exitCode = code;
