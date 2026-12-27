/*
 * 6N3problemes.js — énoncés de la série 6N3s6 (résolution de problèmes)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Énoncés réécrits d'après l'original : situations mises à jour, données sans ambiguïté. Les calculs notés servent à la correction.
// À charger après « nombres », « numeration » et « 6N1decimaux ».
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const h = function (b, a, c) { return MEP.html(b, a, c); };
  const liste = function (b, l) { return h(b, {}, l.map(function (t) { return h('li', {}, P.coller(t)); })); };
  const INSECABLE = String.fromCharCode(160);

  /* ---------- La bonne question : [énoncé, question juste, deux questions sans réponse possible, calcul] ---------- */

  const QUESTIONS = [[
    ['Lucie achète un compas à 2,30 €. Elle paie avec un billet de 10 €.', 'Quelle somme lui rend-on ?', ['Quelle somme Lucie avait-elle chez elle ?', 'Combien coûte une règle ?'], '10 − 2,30 = 7,70 €'],
    ['Camille achète un compas à 2,30 € et un rapporteur à 1,85 €.', 'Quelle somme Camille dépense-t-elle ?', ['Quelle somme rend-on à Camille ?', 'Combien de rapporteurs reste-t-il dans le magasin ?'], '2,30 + 1,85 = 4,15 €'],
    ['Jean parcourt 2,85 km pour aller chez Pierre, puis 6,8 km pour aller de chez Pierre à chez Paul.', 'Quelle distance Jean parcourt-il en tout ?', ['Combien de temps Jean met-il pour aller chez Paul ?', 'À quelle heure Jean arrive-t-il chez Pierre ?'], '2,85 + 6,8 = 9,65 km'],
    ['Une remorque contient 7,350 tonnes de terre. Une pelle mécanique en retire 1,380 tonne.', 'Quelle masse de terre reste-t-il dans la remorque ?', ['Quelle est la masse de la pelle mécanique ?', 'Combien de temps faut-il pour vider la remorque ?'], '7,350 − 1,380 = 5,97 tonnes'],
    ['Une agricultrice a deux champs de pommes de terre. Cette année, elle récolte 15,4 tonnes dans le premier et 7,84 tonnes dans le second. L’année dernière, elle avait récolté 45,8 tonnes en tout.', 'Quelle masse a-t-elle récoltée cette année ?', ['Quelle est la surface des deux champs ?', 'Quelle masse récoltera-t-elle l’année prochaine ?'], '15,4 + 7,84 = 23,24 tonnes']
  ], [
    ['Marc achète un carnet à 1,63 € et un livre à 13,28 €. Il paie avec un billet de 20 €.', 'Quelle somme Marc dépense-t-il ?', ['Combien de pages le livre a-t-il ?', 'Quelle somme Marc avait-il chez lui ?'], '1,63 + 13,28 = 14,91 €'],
    ['Un wagon vide a une masse de 5,5 tonnes. On y charge 4 tonnes de charbon.', 'Quelle est la masse du wagon chargé ?', ['Quel est le prix d’une tonne de charbon ?', 'Combien de temps faut-il pour charger le wagon ?'], '5,5 + 4 = 9,5 tonnes'],
    ['Une recette demande 1,520 L de lait, 0,015 L d’huile et 0,123 L de crème liquide.', 'Quel est le volume total de ces trois liquides ?', ['Combien de personnes pourront manger ?', 'Quel volume de lait reste-t-il dans la bouteille ?'], '1,520 + 0,015 + 0,123 = 1,658 L'],
    ['Sébastien marche 8,35 km le matin en 2 h 15 min, puis 15,365 km l’après-midi en 4 h 30 min.', 'Quelle distance Sébastien parcourt-il en tout ?', ['À quelle heure Sébastien est-il arrivé ?', 'Quelle distance parcourra-t-il demain ?'], '8,35 + 15,365 = 23,715 km'],
    ['Une cuve contient 72,3 L d’eau. On en retire 4,75 L, puis on en ajoute 3,85 L.', 'Quel volume d’eau y a-t-il maintenant dans la cuve ?', ['Quelle est la hauteur de la cuve ?', 'Combien de temps faut-il pour vider la cuve ?'], '72,3 − 4,75 = 67,55 ; 67,55 + 3,85 = 71,4 L']
  ], [
    ['François achète 5,5 kg de tomates à 2,40 € le kilogramme.', 'Combien François paie-t-il ?', ['Combien de tomates François achète-t-il ?', 'Quelle est la masse d’une tomate ?'], '5,5 × 2,40 = 13,20 €'],
    ['Paul possède 34,80 €. Gilles possède deux fois et demie cette somme.', 'Quelle somme Gilles possède-t-il ?', ['Quelle somme Gilles possédait-il le mois dernier ?', 'Quel est l’âge de Paul ?'], '2,5 × 34,80 = 87 €'],
    ['Katia verse deux arrosoirs et demi d’eau dans son potager. Un arrosoir plein contient 9,8 L.', 'Quel volume d’eau Katia verse-t-elle ?', ['Quelle est la surface du potager ?', 'Combien de temps Katia met-elle pour arroser ?'], '2,5 × 9,8 = 24,5 L'],
    ['Pierre fait trois tours et demi d’un parcours sportif. Un tour mesure 2,850 km.', 'Quelle distance Pierre parcourt-il ?', ['Combien de temps Pierre met-il pour faire un tour ?', 'Combien de personnes font ce parcours ?'], '3,5 × 2,850 = 9,975 km'],
    ['Les photos de Sébastien remplissent exactement trois cartes mémoire et demie. Une carte peut contenir 16 Go (gigaoctets).', 'Combien de gigaoctets ses photos occupent-elles ?', ['Combien de photos Sébastien a-t-il prises ?', 'Combien une carte mémoire coûte-t-elle ?'], '3,5 × 16 = 56 Go']
  ], [
    ['Trois amis se partagent 15,90 € en parts égales.', 'Quelle somme chacun reçoit-il ?', ['Quel est l’âge des trois amis ?', 'Quelle somme chacun avait-il avant le partage ?'], '15,90 ÷ 3 = 5,30 €'],
    ['5 kg de courgettes coûtent 9,50 €.', 'Quel est le prix d’un kilogramme de courgettes ?', ['Quelle est la masse d’une courgette ?', 'Combien de courgettes y a-t-il dans 5 kg ?'], '9,50 ÷ 5 = 1,90 €'],
    ['Hier, il est tombé 25 mm de pluie. Aujourd’hui, il en est tombé deux fois et demie moins.', 'Quelle hauteur de pluie est tombée aujourd’hui ?', ['Quelle hauteur de pluie tombera demain ?', 'Pendant combien d’heures a-t-il plu hier ?'], '25 ÷ 2,5 = 10 mm'],
    ['On partage une ficelle de 1,32 m en trois morceaux de même longueur.', 'Quelle est la longueur de chaque morceau ?', ['Combien la ficelle coûte-t-elle ?', 'Quelle est la masse de la ficelle ?'], '1,32 ÷ 3 = 0,44 m'],
    ['Laurent partage 0,250 kg de beurre en cinq parts de même masse.', 'Quelle est la masse de chaque part ?', ['Combien de gâteaux Laurent veut-il faire ?', 'Quelle masse de beurre reste-t-il dans le réfrigérateur ?'], '0,250 ÷ 5 = 0,05 kg']
  ], [
    ['Jacques a 28 ans et trois enfants. Paul a le double de l’âge de Jacques. Jean a trois ans de moins que Paul.', 'Quel est l’âge de Jean ?', ['Combien d’enfants Paul a-t-il ?', 'Quel est l’âge des enfants de Jacques ?'], '28 × 2 = 56 ; 56 − 3 = 53 ans'],
    ['5,4 kg de pommes coûtent 13,50 €. Joël achète 3 kg de ces pommes et paie avec un billet de 10 €.', 'Quelle somme lui rend-on ?', ['Combien de pommes Joël achète-t-il ?', 'Quelle somme Joël avait-il chez lui ?'], '13,50 ÷ 5,4 = 2,50 ; 3 × 2,50 = 7,50 ; 10 − 7,50 = 2,50 €'],
    ['Pour son gâteau, Marie utilise 1,350 L de lait et 0,125 kg de beurre. Elle a deux bouteilles contenant chacune 0,75 L de lait, et une plaque de beurre. Elle vide d’abord la première bouteille.', 'Quel volume de lait reste-t-il dans la deuxième bouteille ?', ['Quelle masse de beurre reste-t-il ?', 'Combien de temps faut-il pour cuire le gâteau ?'], '2 × 0,75 = 1,5 ; 1,5 − 1,350 = 0,15 L'],
    ['François fait 52 km à vélo. Il parcourt 25,8 km en une heure et demie, puis fait une pause de moins d’un quart d’heure. Il termine ensuite son parcours en deux heures.', 'Quelle distance parcourt-il après la pause ?', ['À quelle heure François arrive-t-il ?', 'Combien de temps exactement la pause dure-t-elle ?'], '52 − 25,8 = 26,2 km'],
    ['Lydie avait 11,80 €. Pour Noël, elle reçoit 27,30 €. Elle veut acheter trois livres au même prix, mais il lui manque 6,95 €.', 'Quel est le prix d’un livre ?', ['Quelle somme a-t-elle reçue pour son anniversaire ?', 'Combien de pages le premier livre a-t-il ?'], '11,80 + 27,30 = 39,10 ; 39,10 + 6,95 = 46,05 ; 46,05 ÷ 3 = 15,35 €']
  ]];

  /* ---------- Les bonnes données : [énoncé (nombres entre crochets), rangs des nombres utiles, calcul] ---------- */

  const DONNEES = [[
    ['Une agricultrice a récolté cette année [15,4 tonnes] de pommes de terre dans un champ et [7,84 tonnes] dans un autre. L’année dernière, elle en avait récolté [45,8 tonnes] dans ces deux champs. Quelle masse a-t-elle récoltée cette année dans ces deux champs ?', [0, 1], '15,4 + 7,84 = 23,24 tonnes'],
    ['Un garçon dépense [0,90 €] sur les [10 €] qu’il possède, puis il dépense encore [1,84 €]. Quelle somme a-t-il dépensée en tout ?', [0, 2], '0,90 + 1,84 = 2,74 €'],
    ['Marc fait un voyage de [784 km]. La première étape mesure [182,5 km] et la deuxième [257 km]. Quelle distance parcourt-il pendant ces deux étapes ?', [1, 2], '182,5 + 257 = 439,5 km'],
    ['Marie a grandi de [6,5 cm] cette année. Elle mesure maintenant [153 cm]. L’année dernière, elle avait grandi de [7,8 cm]. De combien de centimètres a-t-elle grandi pendant ces deux années ?', [0, 2], '6,5 + 7,8 = 14,3 cm'],
    ['Un marchand a vendu [53,6 kg] de pommes de terre aujourd’hui et [75,45 kg] hier. Hier, on lui en avait livré [189 kg]. Quelle masse de pommes de terre a-t-il vendue pendant ces deux jours ?', [0, 1], '53,6 + 75,45 = 129,05 kg']
  ], [
    ['Une personne n’a que des billets de [20 €]. Elle donne [100 €] pour payer [86,48 €] d’achats. Quelle somme lui rend-on ?', [1, 2], '100 − 86,48 = 13,52 €'],
    ['Le chien de Joël a une masse de [23,5 kg]. C’est [7,5 kg] de moins que le chien de Rafaël, mais [2,7 kg] de plus que le chien de Michel. Quelle est la masse du chien de Michel ?', [0, 2], '23,5 − 2,7 = 20,8 kg'],
    ['Il reste [32,5 km] à parcourir à Sébastien. Il veut arriver dans moins de [35 minutes]. Le trajet complet mesure [81 km]. Quelle distance a-t-il déjà parcourue ?', [0, 2], '81 − 32,5 = 48,5 km'],
    ['Julie veut acheter [2 pantalons] qui coûtent en tout [42,83 €], mais il lui manque [7,24 €]. Quelle somme possède-t-elle ?', [1, 2], '42,83 − 7,24 = 35,59 €'],
    ['François a déjà enregistré [137,3 Go] de données sur son disque dur, qui peut en contenir [500 Go]. Il va copier sur une clé [55,4 Go] de ces données, sans les effacer du disque. Combien de gigaoctets (Go) reste-t-il de libres sur le disque dur ?', [0, 1], '500 − 137,3 = 362,7 Go']
  ], [
    ['Laurent achète [5 stylos] à [1,47 €] l’un et paie avec un billet de [20 €]. Combien dépense-t-il ?', [0, 1], '5 × 1,47 = 7,35 €'],
    ['Pour un gâteau, Katia utilise [3 verres] contenant chacun [0,2 L] de crème. Elle obtient [0,85 L] de pâte. Quel volume de crème a-t-elle utilisé ?', [0, 1], '3 × 0,2 = 0,6 L'],
    ['Dans une bobine de [8,50 m] de fil, on coupe [7 morceaux] de [0,78 m] chacun. Quelle longueur totale de fil a-t-on coupée ?', [1, 2], '7 × 0,78 = 5,46 m'],
    ['Dans une plaque de beurre de [0,250 kg], on prélève [3 portions] de [0,065 kg] chacune. Quelle masse de beurre a-t-on prélevée ?', [1, 2], '3 × 0,065 = 0,195 kg'],
    ['On achète [7 boîtes] contenant chacune [6 œufs]. Chaque boîte pleine a une masse de [0,425 kg]. Quelle est la masse totale des boîtes pleines ?', [0, 2], '7 × 0,425 = 2,975 kg']
  ], [
    ['Vincent achète [12 verres] identiques pour [17,52 €] en tout. Il paie avec un billet de [20 €]. Quel est le prix d’un verre ?', [0, 1], '17,52 ÷ 12 = 1,46 €'],
    ['Dans une casserole qui peut contenir [1,25 L], Lydie verse [0,5 L] de lait avec [4 verres] remplis de la même façon. Quel volume de lait chaque verre contenait-il ?', [1, 2], '0,5 ÷ 4 = 0,125 L'],
    ['On coupe un morceau de [1,68 m] dans une pelote de [2,62 m] de laine, puis on partage ce morceau en [3 parts] de même longueur. Quelle est la longueur de chaque part ?', [0, 2], '1,68 ÷ 3 = 0,56 m'],
    ['Des élèves ont gagné en tout [64,50 €] en vendant des gâteaux. Ils sont [5 élèves] et ils vendaient chaque gâteau [1,50 €]. Ils se partagent l’argent en parts égales. Quelle somme chaque élève reçoit-il ?', [0, 1], '64,50 ÷ 5 = 12,90 €'],
    ['François achète aujourd’hui [5,5 kg] de tomates, soit [1,5 kg] de moins qu’hier, à [2,40 €] le kilogramme. Combien paie-t-il aujourd’hui ?', [0, 2], '5,5 × 2,40 = 13,20 €']
  ], [
    ['Pierre achète [3 caramels] pour [0,60 €] en tout et [2 sucettes] pour [0,90 €] en tout. Il avait [3,46 €]. Combien lui reste-t-il ?', [1, 3, 4], '0,60 + 0,90 = 1,50 ; 3,46 − 1,50 = 1,96 €'],
    ['Lucie participe à un cross de [5 km]. Elle court sur [2,8 km], puis marche sur [0,45 km] pendant [5 minutes]. Elle court encore sur [1,2 km], puis s’arrête pour boire. Quelle distance a-t-elle parcourue avant de s’arrêter ?', [1, 2, 4], '2,8 + 0,45 = 3,25 ; 3,25 + 1,2 = 4,45 km'],
    ['Un club de [24 joueurs] dispose de [1 420,50 €]. Il dépense [113,64 €] pour acheter [12 ballons] et [295,46 €] pour louer une salle. Quelle somme lui reste-t-il ?', [1, 2, 4], '113,64 + 295,46 = 409,10 ; 1 420,50 − 409,10 = 1 011,40 €'],
    ['Une carrière dispose de [128,3 tonnes] de gravier. On en charge [7,48 tonnes] dans un camion qui peut en porter [15 tonnes], et [2,6 tonnes] dans un camion qui peut en porter [7 tonnes]. Quelle masse de gravier reste-t-il à la carrière ?', [0, 1, 3], '7,48 + 2,6 = 10,08 ; 128,3 − 10,08 = 118,22 tonnes'],
    ['Je donne un billet de [10 €]. J’achète pour [2,73 €] de courgettes à [2,10 €] le kilogramme, et des haricots verts à [4,60 €] le kilogramme. On me rend [4,51 €]. Combien les haricots verts m’ont-ils coûté ?', [0, 1, 4], '10 − 4,51 = 5,49 ; 5,49 − 2,73 = 2,76 €']
  ]];

  /* ---------- Les bonnes opérations : [énoncé, opérations justes et leur résultat, opérations fausses, unité] ---------- */

  // Questions 1 à 3 : la dernière opération fausse utilise des nombres qui ne sont pas dans l'énoncé.
  const OPERATIONS = [[
    ['Marcel marche pendant 1,3 km, puis il fait 7,1 km à vélo. Quelle est la longueur totale de son parcours ?', ['1,3 + 7,1 = 8,4'], ['7,1 − 1,3', '7,1 × 1,3', '1,7 + 3,1'], 'km'],
    ['Un segment mesure 8,9 cm. Je le prolonge de 2,3 cm. Combien mesure-t-il maintenant ?', ['2,3 + 8,9 = 11,2'], ['8,9 − 2,3', '8,9 × 2,3', '2,9 × 8,3'], 'cm'],
    ['Edmée achète 1,3 kg de carottes, 2,1 kg de pommes de terre et 0,8 kg de concombres. Quelle est la masse totale de ses achats ?', ['1,3 + 2,1 + 0,8 = 4,2'], ['2,1 − 1,3 − 0,8', '2,1 × 1,3 × 0,8', '1,1 × 2,3'], 'kg'],
    ['Il est tombé 22,5 mm de pluie hier et 3,8 mm aujourd’hui. Quelle hauteur de pluie est tombée pendant ces deux jours ?', ['22,5 + 3,8 = 26,3'], ['22,5 − 3,8', '22,5 × 3,8', '25,2 + 8,3'], 'mm'],
    ['On veut carreler une cuisine de 17,3 m² et une salle à manger de 23,5 m². Quelle est la surface totale à carreler ?', ['17,3 + 23,5 = 40,8'], ['23,5 − 17,3', '23,5 × 17,3', '13,7 + 25,3'], 'm²']
  ], [
    ['Une bouteille contient 33 cL de jus de fruit. J’en bois 13,5 cL. Quel volume reste-t-il dans la bouteille ?', ['33 − 13,5 = 19,5'], ['13,5 − 33', '33 ÷ 13,5', '33,5 − 13'], 'cL'],
    ['Un fourgon vide peut contenir un volume de 12 m³. On y met une caisse de 1,76 m³. Quel volume reste-t-il de libre dans le fourgon ?', ['12 − 1,76 = 10,24'], ['1,76 − 12', '12 ÷ 1,76', '12,76 − 1'], 'm³'],
    ['Pour une fête, on fabrique une baguette de 120 m de long. J’en mange 0,38 m. Quelle longueur reste-t-il pour les autres ?', ['120 − 0,38 = 119,62'], ['0,38 − 120', '120 ÷ 0,38', '120,38 − 0'], 'm'],
    ['Une citerne contient 112,4 L d’eau. On en utilise 32,9 L. Quel volume d’eau reste-t-il dans la citerne ?', ['112,4 − 32,9 = 79,5'], ['32,9 − 112,4', '112,4 ÷ 32,9', '112,9 ÷ 32,4'], 'L'],
    ['Un réservoir plein contient 45 L d’essence. Pour le remplir, il a fallu ajouter 16,42 L. Quel volume d’essence restait-il avant de faire le plein ?', ['45 − 16,42 = 28,58'], ['16,42 − 45', '45 ÷ 16,42', '45,42 − 16'], 'L']
  ], [
    ['Une puce fait six bonds de 1,3 cm, toujours dans le même sens. Quelle distance parcourt-elle ?', ['6 × 1,3 = 7,8'], ['6 ÷ 1,3', '6 + 1,3', '6,3 − 1'], 'cm'],
    ['Un carton contient 12 bouteilles de 37,5 cL de limonade. Quel est le volume total de limonade ?', ['12 × 37,5 = 450'], ['12 ÷ 37,5', '12 + 37,5', '12,5 × 37'], 'cL'],
    ['Harry empile 17 cubes de 3,7 cm de côté. Quelle est la hauteur de sa tour ?', ['17 × 3,7 = 62,9'], ['17 ÷ 3,7', '17 + 3,7', '13,7 × 7'], 'cm'],
    ['Quelle est la masse totale de 9 pains de 0,340 kg chacun ?', ['9 × 0,340 = 3,06'], ['9 ÷ 0,340', '9 + 0,340', '9,340 + 0'], 'kg'],
    ['On empile 1 300 feuilles de 0,12 mm d’épaisseur. Quelle est la hauteur de la pile ?', ['1 300 × 0,12 = 156'], ['1 300 ÷ 0,12', '1 300 + 0,12', '1 300,12 − 0'], 'mm']
  ], [
    ['Le professeur partage un tableau de 1,72 m de large en 4 colonnes de même largeur. Quelle est la largeur d’une colonne ?', ['1,72 ÷ 4 = 0,43'], ['4 ÷ 1,72', '1,72 − 4', '4 − 1,72'], 'm'],
    ['Manu a bu trois fois plus d’eau que moi. Il en a bu 63 cL. Quel volume d’eau ai-je bu ?', ['63 ÷ 3 = 21'], ['3 ÷ 63', '63 − 3', '3 − 63'], 'cL'],
    ['On partage un gâteau de 0,692 kg en 8 parts de même masse. Quelle est la masse d’une part ?', ['0,692 ÷ 8 = 0,0865'], ['8 ÷ 0,692', '0,692 − 8', '8 − 0,692'], 'kg'],
    ['J’ai 6 notes. Leur somme est 91,8 points. Quelle est la moyenne de ces notes ?', ['91,8 ÷ 6 = 15,3'], ['6 ÷ 91,8', '91,8 − 6', '6 − 91,8'], 'points'],
    ['Marcel doit courir 2,76 km. Il partage ce parcours en 4 étapes de même longueur. Quelle est la longueur d’une étape ?', ['2,76 ÷ 4 = 0,69'], ['4 ÷ 2,76', '2,76 − 4', '4 − 2,76'], 'km']
  ], [
    ['En 3 jours, une ferme a produit en tout 87 L de jus de pomme. On remplit entièrement des bouteilles de 0,75 L avec tout ce jus. Combien de bouteilles remplit-on ?', ['87 ÷ 0,75 = 116'], ['0,75 ÷ 87', '3 × 87 ÷ 0,75', '3 × 87'], 'bouteilles'],
    ['Un éléphant de 5 ans mange 0,15 tonne de fourrage chaque jour. Quelle masse de fourrage mange-t-il en une semaine ?', ['7 × 0,15 = 1,05'], ['7 + 0,15', '5 × 7 × 0,15', '5 + 0,15'], 'tonne'],
    ['Christelle a payé 25 € pour 3,5 kg d’oranges, 2,3 kg de pêches et 1,6 kg de bananes. Quelle est la masse totale de ces fruits ?', ['3,5 + 2,3 + 1,6 = 7,4'], ['3,5 × 2,3 × 1,6', '25 + 3,5 + 2,3 + 1,6', '25 × 3,5'], 'kg'],
    ['À 15 h, un kangourou a franchi 12,9 m en 3 bonds de même longueur. Quelle est la longueur d’un bond ?', ['12,9 ÷ 3 = 4,3'], ['3 ÷ 12,9', '15 ÷ 12,9 ÷ 3', '15 ÷ 3'], 'm'],
    ['Un gâteau a une masse de 125,5 g. En 3 minutes, Luc en mange 100 g. Quelle masse de gâteau reste-t-il ?', ['125,5 − 100 = 25,5'], ['100 − 125,5', '125,5 − 100 − 3', '125,5 − 3'], 'g']
  ], [
    ['À 17 h, j’achète 3,3 kg d’oranges et 2,5 kg de clémentines. Les oranges et les clémentines sont au même prix : 2,10 € le kilogramme. Combien vais-je payer en tout ?', ['3,3 + 2,5 = 5,8', '5,8 × 2,10 = 12,18'], ['3,3 + 2,5 + 2,10', '17 × 3,3 + 2,5 × 2,10', '17 × 2,10'], '€'],
    ['À 27 ans, Sonia achète un ordinateur à 790 € et une imprimante à 89 €. On lui fait une remise de 50 € sur le total. Combien paie-t-elle ?', ['790 + 89 = 879', '879 − 50 = 829'], ['790 + 89 + 50', '27 + 790 + 89 + 50', '27 + 50'], '€'],
    ['Au kilomètre 210 de mon trajet, je m’arrête pour faire le plein. L’essence coûte 1,80 € le litre. Il ne reste que 5 L dans mon réservoir de 42 L. Combien vais-je payer ?', ['42 − 5 = 37', '37 × 1,80 = 66,60'], ['1,80 + 5 + 42', '210 × 1,80 + 42 − 5', '210 + 37 × 1,80'], '€'],
    ['Au numéro 43 de la rue, on repeint la façade avec 15 L de peinture blanche et 19 L de peinture rouge. Blanche ou rouge, la peinture coûte 8,50 € le litre. Combien dépense-t-on ?', ['15 + 19 = 34', '34 × 8,50 = 289'], ['15 + 19 × 8,50', '43 × 15 + 19 × 8,50', '43 − 8,50'], '€'],
    ['Pour appeler les pompiers, on compose le 18. Avec une lance, on peut projeter 250 L d’eau par minute. Quel volume d’eau 7 lances peuvent-elles projeter en 15 minutes ?', ['250 × 15 = 3 750', '3 750 × 7 = 26 250'], ['250 + 15 + 7', '18 × 250 + 15 × 7', '18 + 250 + 15 + 7'], 'L']
  ], [
    ['18 filles et 11 garçons d’une classe vont au restaurant. Chaque élève prend un menu à 8,70 €. Quel est le montant total à payer ?', ['18 + 11 = 29', '29 × 8,70 = 252,30'], ['18 + 11 + 8,70', '18 × 11 × 8,70', '29 + 8,70'], '€'],
    ['Un cahier coûte 1,30 €, mais on me fait une réduction de 0,15 € sur chaque cahier. J’achète 11 cahiers. Combien vais-je payer ?', ['1,30 − 0,15 = 1,15', '1,15 × 11 = 12,65'], ['1,30 − 0,15 + 11', '1,30 − 0,15 ÷ 11', '1,15 + 11'], '€'],
    ['7 élèves doivent acheter chacun un cahier à 1,05 € et un compas à 2,70 €. Une seule personne paie tout. Combien paie-t-elle ?', ['1,05 + 2,70 = 3,75', '3,75 × 7 = 26,25'], ['1,05 + 2,70 + 7', '1,05 × 2,70 × 7', '3,75 + 7'], '€'],
    ['Une ferme a 43 vaches blanches et 18 vaches blanches et noires. Une vache donne en moyenne 28,5 L de lait par jour. Quel volume de lait la ferme peut-elle espérer chaque jour ?', ['43 + 18 = 61', '61 × 28,5 = 1 738,5'], ['43 + 18 + 28,5', '43 × 18 × 28,5', '61 + 28,5'], 'L'],
    ['Un billet de cinéma coûte 9 €. Avec une réduction, il ne coûte plus que 7,15 €. On achète 17 billets à prix réduit. Quelle somme économise-t-on ?', ['9 − 7,15 = 1,85', '1,85 × 17 = 31,45'], ['9 − 7,15 + 17', '9 − 7,15 ÷ 17', '1,85 + 17'], '€']
  ], [
    ['5 professeurs de mathématiques et 7 professeurs de français prennent chacun un menu à 13,50 €. L’un d’eux paie pour tout le monde avec un billet de 200 €. Quel est le montant de l’addition ?', ['5 + 7 = 12', '12 × 13,50 = 162'], ['5 × 7 × 13,50', '200 − 12 × 13,50', '200 + 5 + 7 − 13,50'], '€'],
    ['Un cahier coûte 1,80 € et un crayon 0,60 €. On me fait une réduction de 0,15 € sur chaque cahier et de 0,05 € sur chaque crayon. J’achète 14 cahiers. Combien vais-je payer ?', ['1,80 − 0,15 = 1,65', '1,65 × 14 = 23,10'], ['1,80 − 0,15 × 14', '1,80 + 0,60 − 0,15 − 0,05 × 14', '1,80 + 0,60 − 0,15 − 0,05 + 14'], '€'],
    ['5 élèves doivent acheter chacun un cahier à 1,25 €, un compas à 2,70 € et une trousse à 5,10 €. Une seule personne paie tout avec un billet de 50 €. Quel est le montant total des achats ?', ['1,25 + 2,70 + 5,10 = 9,05', '9,05 × 5 = 45,25'], ['1,25 × 2,70 × 5,10 + 5', '50 − 9,05 × 5', '50 − 1,25 × 2,70 × 5,10 + 5'], '€'],
    ['Une ferme a 9 chèvres blanches et 14 chèvres noires. Une chèvre donne en moyenne 3,5 L de lait par jour et mange 2 kg de foin. Quel volume de lait la ferme peut-elle espérer chaque jour ?', ['9 + 14 = 23', '23 × 3,5 = 80,5'], ['9 × 14 × 3,5', '9 × 14 × 3,5 + 2', '9 × 14 × 3,5 × 2'], 'L'],
    ['Un billet de cinéma coûte 8 € et une glace 2,50 €. Avec une réduction, le billet ne coûte plus que 6,95 €. On achète 11 billets à prix réduit. Quelle somme économise-t-on ?', ['8 − 6,95 = 1,05', '1,05 × 11 = 11,55'], ['8 × 6,95 × 11', '8 × 6,95 × 11 − 2,50', '8 × 6,95 × 11 × 2,50'], '€']
  ], [
    ['J’achète 3 bouteilles d’huile à 4,20 € l’une et 5 torchons à 6,20 € l’un. Combien vais-je payer en tout ?', ['3 × 4,20 = 12,60', '5 × 6,20 = 31', '12,60 + 31 = 43,60'], ['12,60 × 31', '3 × 4,20 × 5 × 6,20'], '€'],
    ['7 enfants se partagent 997,50 € en parts égales. Les 2 plus grands mettent leurs parts en commun pour acheter un vélo à 205,50 €, puis donnent le reste à leur petit frère. Quelle somme lui donnent-ils ?', ['997,50 ÷ 7 = 142,50', '142,50 × 2 = 285', '285 − 205,50 = 79,50'], ['7 + 997,50 − 205,50', '7 + 997,50 × 2 − 205,50'], '€'],
    ['Pour une épreuve sportive, on fait 3 tours d’un circuit de course à pied de 1,7 km, puis 6 tours d’un circuit de vélo de 11,3 km. Quelle distance parcourt-on en tout ?', ['3 × 1,7 = 5,1', '6 × 11,3 = 67,8', '5,1 + 67,8 = 72,9'], ['5,1 × 67,8', '3 × 1,7 × 6 × 11,3'], 'km'],
    ['Pendant un premier voyage, le compteur d’une voiture passe de 5 500 km à 5 943,8 km. Pendant un second voyage, il passe de 8 321 km à 9 034,6 km. Quelle est la distance totale de ces deux voyages ?', ['5 943,8 − 5 500 = 443,8', '9 034,6 − 8 321 = 713,6', '443,8 + 713,6 = 1 157,4'], ['443,8 × 713,6', '5 943,8 − 5 500 − 9 034,6 − 8 321'], 'km'],
    ['Il y a 13 garçons dans une classe de 31 élèves. Les filles vont au restaurant. Chacune prend un menu à 7,20 € et une glace à 1,70 €. Combien paient-elles en tout ?', ['31 − 13 = 18', '7,20 + 1,70 = 8,90', '18 × 8,90 = 160,20'], ['18 + 8,90', '31 − 13 + 7,20 + 1,70'], '€']
  ], [
    ['J’ai déjà 3 poules et 2 lapins. J’achète 2 poules à 9,20 € l’une et 5 lapins à 15,90 € l’un. Combien vais-je payer en tout ?', ['2 × 9,20 = 18,40', '5 × 15,90 = 79,50', '18,40 + 79,50 = 97,90'], ['5 × 9,20 + 7 × 15,90', '3 + 2 + 2 + 9,20 + 5 + 15,90'], '€'],
    ['À 19 h, j’achète une pintade à 25 € et 5 cartons de 12 boîtes. Chaque boîte contient 6 œufs. Un œuf coûte 0,25 €. Combien vais-je payer en tout ?', ['5 × 12 × 6 = 360', '360 × 0,25 = 90', '90 + 25 = 115'], ['5 × 25', '19 × 25 + 5 × 12'], '€'],
    ['Avec un vélo qui coûte 150 €, on fait 3 tours d’un circuit de 15,1 km. Avant, on a fait à pied 7 tours d’un circuit de 1,9 km. Quelle distance a-t-on parcourue en tout ?', ['7 × 1,9 = 13,3', '3 × 15,1 = 45,3', '13,3 + 45,3 = 58,6'], ['13,3 × 45,3', '13,3 + 45,3 + 150'], 'km'],
    ['Le magasin ferme à 17 h. Christelle achète 3,5 kg d’oranges à 2,60 € le kilogramme et 2,5 kg de pêches à 3,80 € le kilogramme. Elle donne un billet de 20 €. Quelle somme lui rend-on ?', ['3,5 × 2,60 = 9,10', '2,5 × 3,80 = 9,50', '20 − (9,10 + 9,50) = 1,40'], ['17 + 20 − 9,10 + 9,50', '3,5 × 2,60 × 2,5 × 3,80'], '€'],
    ['Il y a 8 filles dans une classe de 17 élèves. Les garçons vont au cinéma. Chacun paie une place à 7,10 € et une glace à 1,60 €. Il fait 21 °C dans la salle, où il y a 213 spectateurs. Combien paient-ils en tout ?', ['17 − 8 = 9', '7,10 + 1,60 = 8,70', '9 × 8,70 = 78,30'], ['8 + 8,70 + 21', '17 − 8 + 7,10 + 1,60'], '€']
  ]];

  // Rangs [question, énoncé] des problèmes à plusieurs opérations où aucun autre chemin de calcul exact n'existe, à l'ordre près.
  const CHEMIN_UNIQUE = ['8;0', '8;2', '9;0', '9;2'];

  /* ---------- Résoudre : { enonce, unite, calculs, phrase, valeur } ---------- */

  const n = function (x) { return MEP.nb(x).texte(); };
  const d = function (entier) { return MEP.decimal(entier, 1); }; // dixièmes
  const euros = function (x) { x = MEP.nb(x); return x.decimales ? x.texte(2) : x.texte(); };
  const ecrire = function (x, unite) { return unite === '€' ? euros(x) : n(x); };
  // Une étape : [a, signe, b, résultat, textes de a et de b s'ils ne sont pas dans l'unité du problème].
  const etape = function (a, signe, b, textes) {
    const x = MEP.nb(a), y = MEP.nb(b), r = signe === '+' ? x.plus(y) : signe === '−' ? x.moins(y) : signe === '×' ? x.fois(y) : x.divise(y);
    return [x, signe, y, r, textes];
  };
  const probleme = function (enonce, unite, etapes, phrase) {
    const e = function (x) { return ecrire(x, unite); }, valeur = etapes[etapes.length - 1][3];
    return { enonce: enonce, unite: unite, valeur: valeur.texte(0, false), phrase: phrase.replace('#', e(valeur)),
      calculs: etapes.map(function (t) { const s = t[4] || [e(t[0]), e(t[2])]; return s[0] + ' ' + t[1] + ' ' + s[1] + ' = ' + e(t[3]); }) };
  };
  const UNE_ETAPE = [[
    function (a) { const x = a.entier(15, 50), y = a.entier(2, 10); return probleme('Marc avait ' + x + ' billes. Il en gagne ' + y + '. Combien de billes a-t-il maintenant ?', 'billes', [etape(x, '+', y)], 'Marc a donc # billes.'); },
    function (a) { const x = a.entier(18, 35), y = a.entier(40, 70); return probleme('Le père de Paul a ' + y + ' ans. Paul a ' + x + ' ans de moins que son père. Quel est l’âge de Paul ?', 'ans', [etape(y, '−', x)], 'Paul a donc # ans.'); },
    function (a) { const x = a.entier(2, 10), y = a.entier(2, 10); return probleme('Pierre place sur une balance ' + x + ' cubes de ' + y + ' g chacun. Quelle est la masse totale de ces cubes ?', 'g', [etape(x, '×', y)], 'La masse totale est donc de # g.'); },
    function (a) { const y = a.entier(2, 10), x = a.entier(2, 10) * y; return probleme('Camille partage ' + x + ' perles en ' + y + ' lots contenant chacun le même nombre de perles. Combien de perles y a-t-il dans un lot ?', 'perles', [etape(x, '÷', y)], 'Il y a donc # perles dans un lot.'); }
  ], [
    function (a) { const x = d(a.entier(50, 250)), y = d(a.entier(50, 200)); return probleme('Nicolas peint ' + n(x) + ' m² en vert et ' + n(y) + ' m² en bleu. Quelle surface a-t-il peinte en tout ?', 'm²', [etape(x, '+', y)], 'Il a donc peint # m².'); },
    function (a) { let x, y; do { x = a.entier(3, 20) * 5; y = a.entier(50, 300); } while (x * 10 <= y); return probleme('Lucie avait ' + x + ' €. Elle dépense ' + euros(d(y)) + ' €. Quelle somme lui reste-t-il ?', '€', [etape(x, '−', d(y))], 'Il lui reste donc # €.'); },
    function (a) { const x = d(a.entier(5, 25)), y = d(a.entier(5, 8) * 5); return probleme('Jeremy achète ' + n(x) + ' kg de poires à ' + euros(y) + ' € le kilogramme. Combien paie-t-il ?', '€', [etape(x, '×', y, [n(x), euros(y)])], 'Il paie donc # €.'); },
    function (a) { const s = a.entier(10, 40) * 5, y = a.un([100, 150, 200]); return probleme('Un carton contient ' + n(s * y) + ' g de chocolat, en tablettes de ' + y + ' g. Combien de tablettes y a-t-il dans ce carton ?', 'tablettes', [etape(s * y, '÷', y)], 'Il y a donc # tablettes dans ce carton.'); }
  ], [
    function (a) { const x = d(a.entier(30, 50)), y = d(a.entier(80, 145)); return probleme('Pierre a un billet de 20 €. Il dépense ' + euros(y) + ' €, soit ' + euros(x) + ' € de plus que Julie. Quelle somme Julie a-t-elle dépensée ?', '€', [etape(y, '−', x)], 'Julie a donc dépensé # €.'); },
    function (a) { const x = a.entier(2, 4), s = a.entier(20, 70); return probleme('En 1 heure, Sandra a parcouru ' + n(d(s * x)) + ' km à vélo. C’est ' + x + ' fois plus que la distance parcourue par Cyril à pied. Quelle distance Cyril a-t-il parcourue ?', 'km', [etape(d(s * x), '÷', x)], 'Cyril a donc parcouru # km.'); }
  ]];
  const DEUX_ETAPES = [[
    function (a) { const x = a.entier(20, 50), y = a.entier(2, 10); return probleme('Marc avait 100 cartes. Il en perd ' + x + ', puis il en gagne ' + y + '. Combien de cartes a-t-il maintenant ?', 'cartes', [etape(100, '−', x), etape(100 - x, '+', y)], 'Il a donc # cartes.'); },
    function (a) { const x = a.entier(2, 10), y = a.entier(2, 10); return probleme('Paul parcourt 20 km à vélo, puis il fait ' + x + ' tours d’un circuit de ' + y + ' km. Quelle distance a-t-il parcourue en tout ?', 'km', [etape(x, '×', y), etape(20, '+', x * y)], 'Paul a donc parcouru # km.'); },
    function (a) { const x = a.entier(2, 10), y = a.entier(2, 10); return probleme('Un groupe a 150 fruits. Il en mange ' + x + ' par jour pendant ' + y + ' jours. Combien de fruits reste-t-il ?', 'fruits', [etape(x, '×', y), etape(150, '−', x * y)], 'Il reste donc # fruits.'); },
    function (a) { const y = a.entier(2, 10), s = a.entier(2, 10); return probleme('Camille a ' + (s * y + 10) + ' livres. Elle met de côté ses 10 livres préférés. Elle range tous les autres en ' + y + ' piles contenant chacune le même nombre de livres. Combien de livres y a-t-il dans une pile ?', 'livres', [etape(s * y + 10, '−', 10), etape(s * y, '÷', y)], 'Il y a donc # livres dans une pile.'); }
  ], [
    function (a) { let x, y; do { x = a.entier(20, 190); y = a.entier(20, 190); } while (x + y >= 200); return probleme('Nicolas a un billet de 20 €. Il achète pour ' + euros(d(x)) + ' € de fruits et pour ' + euros(d(y)) + ' € de légumes. Quelle somme lui reste-t-il ?', '€', [etape(d(x), '+', d(y)), etape(20, '−', d(x + y))], 'Il lui reste donc # €.'); },
    function (a) { const x = d(a.entier(8, 23)), y = a.entier(2, 4), z = MEP.decimal(a.entier(13, 33) * 10 + 5, 2), t = etape(x, '×', y, [n(x), String(y)]); return probleme('Lucie devait déjà ' + euros(z) + ' € au marchand. Elle lui achète ' + n(x) + ' kg de légumes à ' + y + ' € le kilogramme, sans payer. Quelle somme lui doit-elle en tout ?', '€', [t, etape(z, '+', t[3])], 'Elle lui doit donc # €.'); },
    function (a) { const x = a.entier(10, 30), y = a.entier(7, 12) * 10, z = a.entier(45, 55) * 100; return probleme('Jérémy a un tas de ' + n(z) + ' kg de sable. Il en prélève ' + x + ' brouettes de ' + y + ' kg chacune. Quelle masse de sable reste-t-il dans le tas ?', 'kg', [etape(x, '×', y), etape(z, '−', x * y)], 'Il reste donc # kg de sable.'); },
    function (a) { const s = d(a.entier(5, 19)), y = a.entier(2, 10) * 5, z = d(a.entier(11, 19)), t = s.fois(y); return probleme('Une caisse vide a une masse de ' + n(z) + ' kg. Avec ' + y + ' objets identiques, elle a une masse de ' + n(t.plus(z)) + ' kg. Quelle est la masse d’un objet ?', 'kg', [etape(t.plus(z), '−', z), etape(t, '÷', y)], 'Chaque objet a donc une masse de # kg.'); }
  ], [
    function (a) { const x = a.entier(5, 20) * 10, y = d(a.entier(4, 19) * 5), t = etape(x, '×', y); return probleme('En 4 heures, un tapis roulant transporte ' + x + ' pièces de ' + n(y) + ' kg chacune, à un rythme régulier. Quelle masse transporte-t-il en 1 heure ?', 'kg', [t, etape(t[3], '÷', 4)], 'Le tapis roulant transporte donc # kg en 1 heure.'); },
    function (a) { const s = a.entier(30, 38) * 50, x = a.entier(8, 12), e = d(a.entier(450, 650)), l = e.fois(x); return probleme('Pierre gagne ' + n(s) + ' € par mois. Chaque mois, il paie ' + euros(l) + ' € de loyer, soit ' + x + ' fois plus que pour l’électricité. Quelle somme dépense-t-il chaque mois pour le loyer et l’électricité ?', '€', [etape(l, '÷', x, [euros(l), String(x)]), etape(l, '+', e)], 'Pierre dépense donc # €.'); }
  ]];

  const P = MEP.problemes = {
    QUESTIONS: QUESTIONS, DONNEES: DONNEES, OPERATIONS: OPERATIONS,
    autreChemin: function (niveau, probleme) { return niveau > 4 && CHEMIN_UNIQUE.indexOf(niveau + ';' + probleme) < 0; },
    // Le nombre et son unité, ou les tranches d'un nombre, ne se séparent pas en fin de ligne.
    coller: function (t) {
      return t.replace(/(\d) (?=\d{3}(?!\d))/g, '$1' + INSECABLE)
        .replace(/(\d) (?=(€|°C|tonnes?|kg|g|km|m|cm|mm|m²|m³|L|cL|Go|h|min|ans)(?![a-zà-ÿ²³]))/g, '$1' + INSECABLE).replace(/ (?=[?:»;!])/g, INSECABLE).replace(/« /g, '«' + INSECABLE);
    },
    // Un calcul reste sur une ligne.
    calcul: function (t) { return t.split(' ; ').map(function (c) { return c.replace(/ /g, INSECABLE); }).join(INSECABLE + '; '); },
    paragraphes: function (textes) { return textes.map(function (t) { return h('p', {}, P.coller(t)); }); },

    // Exercices 4 et 5 : les situations de chaque partie viennent dans un ordre au hasard.
    preparer: function (alea) { return alea.melange([0, 1, 2, 3]).concat(alea.melange([0, 1, 2, 3]), alea.melange([0, 1])); },
    tirer: function (numero, alea, serie, etapes) { return (etapes === 2 ? DEUX_ETAPES : UNE_ETAPE)[numero < 5 ? 0 : numero < 9 ? 1 : 2][serie[numero - 1]](alea); },
    verifier: function (q, r) {
      const lu = MEP.decimaux.lire(r);
      // Une somme en euros peut s'écrire avec deux chiffres après la virgule : 12,50.
      if (q.unite === '€' && lu.code === 'zeros' && /^(0|[1-9]\d{0,2}),\d0$/.test(r.trim())) return MEP.nb(r.trim()).egale(q.valeur) ? 'juste' : 'faux';
      return lu.code || (lu.valeur.egale(q.valeur) ? 'juste' : 'faux');
    },
    solution: function (q) { return ecrire(q.valeur, q.unite).split(INSECABLE).join(' '); },
    expliquer: function (q) { return 'Solution rédigée : ' + q.calculs.map(P.calcul).join(INSECABLE + '; ') + '. ' + P.coller(q.phrase); },
    consigne: function (q, champ) { return P.paragraphes([q.enonce]).concat(h('p', {}, ['Réponse : ', champ('reponse'), INSECABLE + q.unite])); },
    exemples: function (q) {
      const v = MEP.nb(q.valeur), s = P.solution(q), e = [[MEP.saisi(v.plus(1)), 'faux'], [MEP.saisi(v.plus('0,1')), 'faux'], [',5', 'ecriture']];
      if (v.compare(99) < 0) e.push(['0' + MEP.saisi(v.plus(1)), 'zeros']);
      if (q.unite === '€') e.push([v.texte(2, false), 'juste'], [MEP.saisi(v), 'juste'], [v.texte(3, false), 'zeros']);
      else e.push([v.decimales ? s + '0' : s + ',0', 'zeros']);
      return e;
    },

    /* ---------- Aides ---------- */

    aideQuestion: function (zone) {
      zone.append(liste('ol', ['Lis l’énoncé et cherche ce que l’on connaît.', 'Pour chaque question, demande-toi : « Est-ce que j’ai tous les renseignements pour répondre ? »', 'Élimine les questions qui parlent de choses absentes de l’énoncé.']),
        h('p', {}, P.coller('Exemple : « Un train de 12 wagons roule. Chaque wagon transporte 48 personnes. »')),
        liste('ul', ['« Combien de personnes le train transporte-t-il ? » : on peut répondre, car 12 × 48 = 576.', '« À quelle heure le train arrive-t-il ? » : on ne peut pas répondre, aucune heure n’est donnée.']));
    },
    aideDonnees: function (zone) {
      zone.append(liste('ol', ['Lis d’abord la question : que cherche-t-on ?', 'Cherche le calcul qui permet de répondre.', 'Coche seulement les nombres qui servent dans ce calcul. Si tu enlèves un nombre et que tu peux encore répondre, il est inutile.']),
        h('p', {}, P.coller('Exemple : « Un train de 12 wagons part à 9 h. Chaque wagon transporte 48 personnes. Combien de personnes le train transporte-t-il ? »')),
        h('p', {}, 'On calcule 12 × 48. Les nombres utiles sont 12 et 48. L’heure de départ ne sert pas.'));
    },
    aideOperations: function (zone) {
      zone.append(liste('ul', ['On réunit, on ajoute : c’est une addition.', 'On enlève, on cherche ce qui reste ou une différence : c’est une soustraction.', 'On répète plusieurs fois la même quantité : c’est une multiplication.', 'On partage en parts égales, ou on cherche combien de fois un nombre est contenu dans un autre : c’est une division.']),
        h('p', {}, 'Dans une soustraction ou une division, l’ordre des nombres compte. Attention aussi aux nombres inutiles.'),
        h('p', {}, P.coller('Exemple avec deux opérations : « 12 adultes et 36 enfants prennent chacun un billet à 4,50 €. Combien paient-ils en tout ? » On calcule d’abord le nombre de personnes : 12 + 36 = 48. Puis le prix : 48 × 4,50 = 216. Ils paient 216 €.')));
    },
    aideUne: function (zone) {
      zone.append(liste('ol', ['Lis la question : que cherche-t-on ?', 'Choisis les nombres utiles. Certains ne servent peut-être pas.', 'Choisis l’opération : on ajoute, on enlève, on répète ou on partage ?', 'Calcule, puis vérifie que ta réponse est possible.']),
        h('p', {}, P.coller('Exemple : « Une corde mesure 7,2 m. C’est 3 fois plus que la longueur d’un ruban. Quelle est la longueur du ruban ? »')),
        h('p', {}, P.coller('Le ruban est plus court que la corde : on divise. 7,2 ÷ 3 = 2,4. Le ruban mesure 2,4 m.')),
        h('p', {}, 'Une somme en euros peut s’écrire 6,5 ou 6,50.'));
    },
    aideDeux: function (zone) {
      zone.append(liste('ol', ['Lis la question : que cherche-t-on ?', 'Il manque un renseignement pour répondre tout de suite. Lequel ? Calcule-le d’abord.', 'Utilise ce premier résultat pour répondre à la question.', 'Vérifie que ta réponse est possible.']),
        h('p', {}, P.coller('Exemple : « J’ai 30 €. J’achète 4 cahiers à 2,50 € l’un. Combien me reste-t-il ? »')),
        h('p', {}, P.coller('D’abord le prix des cahiers : 4 × 2,50 = 10. Puis ce qui reste : 30 − 10 = 20. Il me reste 20 €.')),
        h('p', {}, 'Une somme en euros peut s’écrire 6,5 ou 6,50.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
