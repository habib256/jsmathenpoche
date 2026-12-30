/*
 * 5N4s3ex1.js — « Distributivité (découverte) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const exo = {
    id: '5N4s3ex1',
    titre: 'Distributivité (découverte)',
    essais: 2,
    modules: ['figures', 'expressions', 'exercices/communs/5N4litteral', 'exercices/communs/5N4aires'],
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Il faut compléter toutes les cases !', ecriture: 'Ta réponse est mal écrite ! Relis-la.', parenthese: 'Il manque une parenthèse !', signes: 'Il y a deux signes à la suite !' },
    messages: { faux: 'Faux !', envers: 'Écriture incorrecte !', non_factorisee: 'Faux ! On attend ici un produit.', non_developpee: 'Faux ! On attend ici une écriture sans parenthèses.', non_reduite: 'Ton écriture peut être plus simple !' },
    tirer: function (numero) {
      const n = numero > 5 ? numero - 5 : numero, moins = numero > 5, s = moins ? '−' : '+', somme = 'ka' + s + 'kb', produit = 'k(a' + s + 'b)', L4 = ['A', 'B', 'C', 'D', 'M', 'N'];
      const cote = 'On veut exprimer de deux façons différentes l’aire du rectangle ABCD. Les lettres _k_, _a_ et _b_ désignent des nombres positifs quelconques' + (moins ? ', avec _b_ inférieur à _a_.' : '.'), nom = moins ? 'différence' : 'somme', par = moins ? 'la soustraction' : 'l’addition';
      const rect = function (v, t) { return { v: v, genre: 'rectangle', lettres: L4, titre: t }; }, ex = function (v, t) { return { v: v, titre: t, fois: true }; };
      const q = { n: n, moins: moins, lettres: ['k', 'a', 'b'], sans: ['²'], somme: somme, produit: produit };
      if (n === 1) {
        q.convention = cote; q.enonce = 'Complète avec le nom des rectangles, puis avec _k_, _a_ et _b_ :';
        q.lignes = ['"Aire"(ABCD) = "Aire"({r1})' + s + '"Aire"({r2})', '"Aire"(ABCD) = {r3}' + s + '{r4}'];
        q.champs = { r1: rect('AMND', 'Premier rectangle'), r2: rect('MBCN', 'Deuxième rectangle'), r3: ex('ka', 'Première aire'), r4: ex('kb', 'Deuxième aire') };
        if (!moins) q.croises = true;
        q.correction = [moins ? 'On enlève l’aire de MBCN à celle de AMND :' : 'Le rectangle ABCD est formé de AMND et de MBCN :', '$"Aire"(ABCD) = "Aire"(AMND)' + s + '"Aire"(MBCN)', '$"Aire"(ABCD) = k×a' + s + 'k×b = ' + somme];
      } else if (n === 2) {
        q.convention = cote; q.enonce = 'Regarde maintenant le rectangle ABCD en entier (figure 2). Complète avec _k_, _a_ et _b_ :';
        q.lignes = ['AD = {r1}', 'AB = {r2}', '"Aire"(ABCD) = {r3}×({r4})'];
        q.champs = { r1: ex('k', 'Largeur AD'), r2: ex('a' + s + 'b', 'Longueur AB'), r3: ex('k', 'Largeur'), r4: ex('a' + s + 'b', 'Longueur') };
        q.correction = ['L’aire d’un rectangle est le produit de sa largeur par sa longueur :', '$AD = k', '$AB = a' + s + 'b', '$"Aire"(ABCD) = k×(a' + s + 'b)'];
      } else if (n === 3) {
        q.convention = 'Figure 1 : aire(ABCD) = _ka_ ' + s + ' _kb_. Figure 2 : aire(ABCD) = _k_(_a_ ' + s + ' _b_).'; q.enonce = 'En comparant ces deux résultats, donne une écriture de ce produit sans parenthèses :';
        q.lignes = [produit + ' = {reponse}']; q.champs = { reponse: { v: somme, fois: true } };
        q.correction = ['La multiplication est distributive par rapport à ' + par + '. On dit que l’on a développé le produit :', '$' + produit + ' = ' + somme];
      } else if (n === 4) {
        q.convention = 'Figure 1 : aire(ABCD) = _ka_ ' + s + ' _kb_. Figure 2 : aire(ABCD) = _k_(_a_ ' + s + ' _b_). Écrire _k_(_a_ ' + s + ' _b_) = _ka_ ' + s + ' _kb_, c’est développer le produit : la multiplication est distributive par rapport à ' + par + '.';
        q.enonce = 'En comparant ces deux résultats, donne une écriture de cette ' + nom + ' sous la forme d’un produit :';
        q.lignes = [somme + ' = {reponse}']; q.champs = { reponse: { v: produit, genre: 'produit', fois: true } };
        q.correction = ['On dit que l’on a factorisé cette ' + nom + ' par _k_, ou que l’on a mis _k_ en facteur (_k_ est le facteur commun aux deux termes) :', '$' + somme + ' = ' + produit];
      } else {
        q.enonce = 'Complète ces deux formules, où _k_, _a_ et _b_ désignent des nombres quelconques. Elles traduisent la distributivité de la multiplication par rapport à ' + par + '.';
        q.lignes = ['"Développement : "' + produit + ' = {r1}', '"Factorisation : "' + somme + ' = {r3}'];
        q.champs = { r1: ex(somme, 'Développement'), r3: { v: produit, genre: 'produit', fois: true, titre: 'Factorisation' } };
        q.correction = ['Développer, c’est transformer un produit en ' + nom + ' ; factoriser, c’est transformer une ' + nom + ' en produit :', '$' + produit + ' = ' + somme, '$' + somme + ' = ' + produit];
      }
      if (q.convention) q.convention = q.convention.replace(/ ([+−]) /g, '\xa0$1\xa0'); // pas de coupure dans une expression
      return q;
    },
    // Pour une somme, l'ordre des deux rectangles et celui des deux aires sont libres.
    juger: function (q, r) {
      const L = MEP.litteral5N4, essais = !q.croises ? [r] : [r, { r1: r.r2, r2: r.r1, r3: r.r3, r4: r.r4 }, { r1: r.r1, r2: r.r2, r3: r.r4, r4: r.r3 }, { r1: r.r2, r2: r.r1, r3: r.r4, r4: r.r3 }];
      const l = essais.map(function (e) { return L.juger(q, e); });
      return l.filter(function (j) { return j.code === 'juste'; })[0] || l[0];
    },
    verifier: function (q, r) { return exo.juger(q, r).code; },
    fautes: function (q, r) { return exo.juger(q, r).fautes; },
    solution: function (q) { return MEP.litteral5N4.solution(q); },
    explication: function (q) { return MEP.litteral5N4.explication(q); },
    consigne: function (q, champ) { return MEP.litteral5N4.consigne(q, champ); },
    saisie: function (q) {
      const s = MEP.litteral5N4.saisie(q);
      s.chiffres = false;
      Object.keys(q.champs).forEach(function (n) { if (q.champs[n].genre === 'rectangle') Object.assign(s.champs[n], { max: 4, touches: function () { return q.champs[n].lettres; } }); });
      return s;
    },
    autresJustes: function (q) {
      const L = MEP.litteral5N4, s = q.moins ? '−' : '+', ech = q.moins ? '−kb+ak' : 'bk+ka', prod = '(a' + s + 'b)k';
      return q.n === 1 ? (q.moins ? [] : [L.avec(q, { r1: 'NCBM', r2: 'DAMN' }), L.avec(q, { r3: 'k×b', r4: 'ak' })]).concat(L.avec(q, { r1: 'MNDA' })) : q.n === 2 ? (q.moins ? [] : [L.avec(q, { r2: 'b+a' })]) : q.n === 3 ? ['k×a' + s + 'k×b', ech] : q.n === 4 ? ['k×(a' + s + 'b)', prod] : [{ r1: ech, r3: prod }];
    },
    exemples: function (q) {
      const L = MEP.litteral5N4, s = q.moins ? '−' : '+', a = function (c) { return L.avec(q, c); };
      if (q.n === 1) return [[a({ r1: 'ABCD' }), 'faux'], [a({ r3: 'k' }), 'faux'], [a({ r4: '' }), 'incomplet'], [a({ r3: 'k+' }), 'ecriture'], [a({ r3: 'ka+b−b' }), 'non_reduite']];
      if (q.n === 2) return [[a({ r2: 'a' }), 'faux'], [a({ r2: 'ab' }), 'faux'], [a({ r3: '' }), 'incomplet'], [a({ r4: 'a' + s }), 'ecriture']];
      if (q.n === 3) return [['ka' + s + 'b', 'faux'], [q.produit, 'non_developpee'], ['k(a', 'parenthese']];
      if (q.n === 4) return [['ka' + s + 'b', 'faux'], [q.somme, 'non_factorisee'], ['k(a' + s + 'b', 'parenthese']];
      return [[a({ r1: 'ka' + s + 'b' }), 'faux'], [a({ r1: q.produit }), 'non_developpee'], [a({ r3: q.somme }), 'non_factorisee'], [a({ r3: '' }), 'incomplet']];
    },
    figure: function (q, zone) {
      if (q.n === 5) { zone.hidden = true; return; }
      const deux = q.n > 1, haut = q.moins ? (deux ? 212 : 250) : 215, svg = MEP.svg('svg', { viewBox: q.moins && deux ? '0 25 420 432' : '0 0 420 ' + (deux ? 2 * haut : haut), role: 'img', 'aria-label': (q.moins ? 'Rectangle AMND de largeur k et de longueur a. À droite, on lui enlève le rectangle MBCN de longueur b ; il reste le rectangle ABCD.' : 'Rectangle ABCD de largeur k, partagé en deux rectangles : AMND de longueur a et MBCN de longueur b.') }, zone);
      if (deux) svg.style.maxHeight = '410px'; // les deux figures et la réponse sur un écran de 800 × 1280
      const une = function (i, coupe) {
        const y = i * haut + (q.moins ? 80 : 45);
        MEP.aires5N4(svg, y, { moins: q.moins, coupe: coupe, a: 'a', b: 'b', k: 'k' });
        MEP.svg('text', { x: 220, y: y + 150, 'text-anchor': 'middle', style: 'font-size:17px' }, svg, 'Figure ' + (i + 1));
      };
      une(0, true); if (deux) une(1, false);
    },
    aide: function (zone) {
      const L = MEP.litteral5N4, svg = MEP.svg('svg', { viewBox: '0 0 420 170', 'class': 'schema', role: 'img', 'aria-label': 'Rectangle EFGH de hauteur u, partagé en deux rectangles EPRH et PFGR de longueurs t et v' }, zone);
      const t = function (x, y, s, i) { MEP.svg('text', { 'class': 'lettre', x: x, y: y, dy: '.35em', style: i ? 'font-style:italic' : '' }, svg, s); };
      MEP.svg('path', { 'class': 'forme', d: 'M90 40H330V130H90Z' }, svg); MEP.svg('path', { 'class': 'trait', d: 'M230 40V130' }, svg);
      t(76, 28, 'E'); t(344, 28, 'F'); t(344, 144, 'G'); t(76, 144, 'H'); t(230, 26, 'P'); t(230, 148, 'R'); t(160, 26, 't', 1); t(280, 26, 'v', 1); t(68, 85, 'u', 1);
      L.aide(zone, ['L’aire d’un rectangle est le produit de sa longueur par sa largeur. On peut calculer l’aire de EFGH de deux façons.', 'En entier : EF = _t_ + _v_, donc l’aire est _u_ × (_t_ + _v_), que l’on écrit _u_(_t_ + _v_).', 'Par morceaux : aire(EPRH) + aire(PFGR) = _u_ × _t_ + _u_ × _v_, que l’on écrit _ut_ + _uv_.', 'Si le rectangle est ce qui reste après en avoir enlevé un autre, on soustrait les longueurs, ou les aires.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
