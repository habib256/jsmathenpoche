/*
 * tests/corrections.mjs — affiche la correction de chaque question (verdict « faux » forcé)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 *
 * node tests/corrections.mjs [ids] : une question ratée ne doit jamais bloquer la page.
 */
import { createRequire } from 'node:module';
import { ouvrir, arreter, pause } from './chrome.mjs';
const { choisir } = createRequire(import.meta.url)('./commun.js');
const ids = choisir(process.argv.slice(2)).filter(id => !/^demo/.test(id));
let rates = 0;
// La réponse reste vide : seul le verdict est forcé, et les fautes à marquer sont testées par logique.js.
const forcer = "(()=>{const e=window.partie.etape||window.exoPartie;if(e.force)return;e.force=true;e.verifier=()=>'faux';e.messages=Object.assign({},e.messages,{faux:'Faux !'});if(e.fautes)e.fautes=()=>[];})()";
const clic="(()=>{const b=[...document.querySelectorAll('button.principal')].filter(e=>e.getClientRects().length&&!e.disabled);if(!b.length)return 'aucun';const t=b[b.length-1].textContent;b[b.length-1].click();return t})()";
for(const id of ids){let o,mal=[],nq=0,textes=0;try{
 o=await ouvrir('exercice.html?id='+id+'&graine=3',[1280,800,1],true);
 for(let i=0;i<100&&!await o.eval("!!document.querySelector('.panneau .principal')");i++)await pause(50);
 await pause(120);
 for(let i=0;i<40;i++){const b=await o.eval("(()=>{const b=[...document.querySelectorAll('.principal')].find(e=>e.tagName==='BUTTON'&&e.getClientRects().length&&/Commencer/.test(e.textContent));if(b)b.click();return !!b})()");if(!b)break;await pause(60);}
 let tot=await o.eval('window.partie?window.partie.total:0');if(!tot)mal.push('pas de partie');
 for(let n=1;n<=tot;n++){nq=n;let k=0,t='';
  while(!await o.eval('!!window.partie.close')&&k++<60){await o.eval(forcer);t=await o.eval(clic);if(o.erreurs.length||t==='aucun')break;await pause(10);}
  const e=await o.eval("({close:!!window.partie.close,num:window.partie.numero,txt:document.querySelector('.panneau').innerText})");
  if(o.erreurs.length){mal.push('q'+n+' ERREUR '+o.erreurs[0].slice(0,300).replace(/\n/g,' | '));break;}
  if(!e.close){mal.push('q'+n+' non close, bouton '+t);break;}
  if(e.num!==n){mal.push('numero '+e.num+' au lieu de '+n);break;}
  if(/correction/.test(e.txt))textes++;
  const x=/.{0,40}(undefined|NaN|\[object|\bnull\b).{0,40}/.exec(e.txt);if(x)mal.push('q'+n+' texte '+x[0]);
  if(n<tot){await pause(20);await o.eval(clic);await pause(40);for(let i=0;i<20&&await o.eval('window.partie.numero')===n;i++){await pause(50);await o.eval(clic);}}
 }}catch(e){mal.push('SCRIPT '+String(e.message).slice(0,250).replace(/\n/g,' '));}
 if(mal.length)rates++;
 console.log(id+' : '+(mal.length?mal.join(' ; '):'OK, '+nq+' questions, '+textes+' corrections'));
 if(o)try{await o.fermer()}catch(e){}}
await arreter();
console.log(rates ? 'Corrections : ' + rates + ' exercice(s) en échec' : 'Corrections : OK');
process.exit(rates ? 1 : 0);
