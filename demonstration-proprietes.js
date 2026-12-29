/*
 * demonstration-proprietes.js — les propriétés du livre (données)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// MEP.proprietes : { id: { famille, hypothese, conclusion } } ; se lit « Si hypothese, alors conclusion. »
// MEP.famillesProprietes : { famille: [ids] }. Un exercice peut en ajouter : MEP.ajouterProprietes('Famille', [['id', 'hypothèse', 'conclusion'], …]).
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  MEP.proprietes = MEP.proprietes || {};
  MEP.famillesProprietes = MEP.famillesProprietes || {};
  MEP.ajouterProprietes = function (famille, liste) {
    MEP.famillesProprietes[famille] = liste.map(function (p) { MEP.proprietes[p[0]] = { famille: famille, hypothese: p[1], conclusion: p[2] }; return p[0]; });
  };

  MEP.ajouterProprietes('Parallélogramme : ses propriétés', [
    ['para-cotes-paralleles', 'un quadrilatère est un parallélogramme', 'ses côtés opposés sont parallèles'],
    ['para-cotes-egaux', 'un quadrilatère est un parallélogramme', 'ses côtés opposés ont la même longueur'],
    ['para-diagonales', 'un quadrilatère est un parallélogramme', 'ses diagonales se coupent en leur milieu'],
    ['para-angles-opposes', 'un quadrilatère est un parallélogramme', 'ses angles opposés ont la même mesure'],
    ['para-angles-consecutifs', 'un quadrilatère est un parallélogramme', 'deux angles consécutifs sont supplémentaires'],
    ['para-centre', 'un quadrilatère est un parallélogramme', 'le point d’intersection de ses diagonales est son centre de symétrie']
  ]);
  MEP.ajouterProprietes('Prouver un parallélogramme', [
    ['est-para-cotes-paralleles', 'un quadrilatère a ses côtés opposés parallèles deux à deux', 'c’est un parallélogramme'],
    ['est-para-cotes-egaux', 'un quadrilatère non croisé a ses côtés opposés de même longueur deux à deux', 'c’est un parallélogramme'],
    ['est-para-deux-cotes', 'un quadrilatère non croisé a deux côtés opposés parallèles et de même longueur', 'c’est un parallélogramme'],
    ['est-para-diagonales', 'un quadrilatère a ses diagonales qui se coupent en leur milieu', 'c’est un parallélogramme'],
    ['est-para-angles', 'un quadrilatère non croisé a ses angles opposés de même mesure deux à deux', 'c’est un parallélogramme'],
    ['est-para-centre', 'un quadrilatère non croisé a un centre de symétrie', 'c’est un parallélogramme']
  ]);
  MEP.ajouterProprietes('Rectangle', [
    ['rect-para', 'un quadrilatère est un rectangle', 'c’est un parallélogramme'],
    ['rect-angles', 'un quadrilatère est un rectangle', 'il a quatre angles droits'],
    ['rect-diagonales', 'un quadrilatère est un rectangle', 'ses diagonales ont la même longueur et se coupent en leur milieu'],
    ['est-rect-trois-angles', 'un quadrilatère a trois angles droits', 'c’est un rectangle'],
    ['est-rect-para-angle', 'un parallélogramme a un angle droit', 'c’est un rectangle'],
    ['est-rect-para-diagonales', 'un parallélogramme a ses diagonales de même longueur', 'c’est un rectangle']
  ]);
  MEP.ajouterProprietes('Losange', [
    ['los-para', 'un quadrilatère est un losange', 'c’est un parallélogramme'],
    ['los-cotes', 'un quadrilatère est un losange', 'ses quatre côtés ont la même longueur'],
    ['los-diagonales', 'un quadrilatère est un losange', 'ses diagonales sont perpendiculaires et se coupent en leur milieu'],
    ['est-los-quatre-cotes', 'un quadrilatère a ses quatre côtés de même longueur', 'c’est un losange'],
    ['est-los-para-cotes', 'un parallélogramme a deux côtés consécutifs de même longueur', 'c’est un losange'],
    ['est-los-para-diagonales', 'un parallélogramme a ses diagonales perpendiculaires', 'c’est un losange']
  ]);
  MEP.ajouterProprietes('Carré', [
    ['car-rect-los', 'un quadrilatère est un carré', 'c’est à la fois un rectangle et un losange'],
    ['est-car-rect-los', 'un quadrilatère est à la fois un rectangle et un losange', 'c’est un carré'],
    ['est-car-rect-cotes', 'un rectangle a deux côtés consécutifs de même longueur', 'c’est un carré'],
    ['est-car-rect-diagonales', 'un rectangle a ses diagonales perpendiculaires', 'c’est un carré'],
    ['est-car-los-angle', 'un losange a un angle droit', 'c’est un carré'],
    ['est-car-los-diagonales', 'un losange a ses diagonales de même longueur', 'c’est un carré']
  ]);
  MEP.ajouterProprietes('Droites parallèles', [
    ['deux-perpendiculaires', 'deux droites sont perpendiculaires à une même droite', 'elles sont parallèles entre elles'],
    ['deux-paralleles', 'deux droites sont parallèles à une même droite', 'elles sont parallèles entre elles'],
    ['parallele-perpendiculaire', 'deux droites sont parallèles et une troisième est perpendiculaire à l’une', 'elle est aussi perpendiculaire à l’autre'],
    ['alternes-internes', 'deux droites parallèles sont coupées par une sécante', 'les angles alternes-internes ont la même mesure'],
    ['correspondants', 'deux droites parallèles sont coupées par une sécante', 'les angles correspondants ont la même mesure'],
    ['est-parallele-alternes', 'deux droites coupées par une sécante forment des angles alternes-internes de même mesure', 'ces deux droites sont parallèles'],
    ['est-parallele-correspondants', 'deux droites coupées par une sécante forment des angles correspondants de même mesure', 'ces deux droites sont parallèles']
  ]);
  MEP.ajouterProprietes('Triangle', [
    ['somme-angles', 'une figure est un triangle', 'la somme des mesures de ses angles est égale à 180°'],
    ['isocele-angles', 'un triangle est isocèle', 'ses angles à la base ont la même mesure'],
    ['est-isocele-angles', 'un triangle a deux angles de même mesure', 'il est isocèle'],
    ['equilateral-angles', 'un triangle est équilatéral', 'chacun de ses angles mesure 60°'],
    ['isocele-axe', 'un triangle est isocèle', 'la médiane, la hauteur et la bissectrice issues du sommet principal et la médiatrice de la base sont sur une même droite']
  ]);
  MEP.ajouterProprietes('Milieux dans un triangle', [
    ['milieux-parallele', 'une droite passe par les milieux de deux côtés d’un triangle', 'elle est parallèle au troisième côté'],
    ['milieux-longueur', 'un segment joint les milieux de deux côtés d’un triangle', 'sa longueur est la moitié de celle du troisième côté'],
    ['milieux-reciproque', 'une droite passe par le milieu d’un côté d’un triangle et est parallèle à un deuxième côté', 'elle coupe le troisième côté en son milieu']
  ]);
  MEP.ajouterProprietes('Théorème de Thalès', [
    ['thales', 'deux droites sécantes en A sont coupées par deux parallèles, l’une en B et C, l’autre en M et N, avec M sur (AB) et N sur (AC)', 'AM/AB = AN/AC = MN/BC'],
    ['thales-reciproque', 'les points A, B, M et les points A, C, N sont alignés dans le même ordre et si AM/AB = AN/AC', 'les droites (MN) et (BC) sont parallèles']
  ]);
  MEP.ajouterProprietes('Triangle rectangle', [
    ['pythagore', 'un triangle est rectangle', 'le carré de l’hypoténuse est égal à la somme des carrés des deux autres côtés'],
    ['pythagore-reciproque', 'le carré du plus grand côté d’un triangle est égal à la somme des carrés des deux autres côtés', 'ce triangle est rectangle et le plus grand côté est son hypoténuse'],
    ['rectangle-cercle', 'un triangle est rectangle', 'le centre de son cercle circonscrit est le milieu de son hypoténuse'],
    ['rectangle-mediane', 'un triangle est rectangle', 'la médiane issue du sommet de l’angle droit mesure la moitié de l’hypoténuse'],
    ['est-rectangle-cercle', 'un triangle est inscrit dans un cercle et si l’un de ses côtés est un diamètre de ce cercle', 'il est rectangle et ce diamètre est son hypoténuse'],
    ['est-rectangle-mediane', 'la médiane relative à un côté d’un triangle mesure la moitié de ce côté', 'ce triangle est rectangle et ce côté est son hypoténuse']
  ]);
  MEP.ajouterProprietes('Droites remarquables', [
    ['mediatrice-distance', 'un point est sur la médiatrice d’un segment', 'il est à la même distance des extrémités de ce segment'],
    ['est-sur-mediatrice', 'un point est à la même distance des extrémités d’un segment', 'il est sur la médiatrice de ce segment'],
    ['bissectrice-distance', 'un point est sur la bissectrice d’un angle', 'il est à la même distance des côtés de cet angle'],
    ['est-sur-bissectrice', 'un point situé dans un angle est à la même distance des côtés de cet angle', 'il est sur la bissectrice de cet angle'],
    ['mediatrices-concourantes', 'trois droites sont les médiatrices des côtés d’un triangle', 'elles se coupent en un même point, centre du cercle circonscrit'],
    ['hauteurs-concourantes', 'trois droites sont les hauteurs d’un triangle', 'elles se coupent en un même point, l’orthocentre'],
    ['medianes-concourantes', 'trois droites sont les médianes d’un triangle', 'elles se coupent en un même point, le centre de gravité'],
    ['centre-gravite', 'un point est le centre de gravité d’un triangle', 'il est situé aux deux tiers de chaque médiane à partir du sommet'],
    ['bissectrices-concourantes', 'trois droites sont les bissectrices des angles d’un triangle', 'elles se coupent en un même point, centre du cercle inscrit']
  ]);
  MEP.ajouterProprietes('Symétries', [
    ['symetrie-longueur', 'deux segments sont symétriques par rapport à une droite ou à un point', 'ils ont la même longueur'],
    ['symetrie-angle', 'deux angles sont symétriques par rapport à une droite ou à un point', 'ils ont la même mesure'],
    ['symetrie-centrale-droite', 'deux droites sont symétriques par rapport à un point', 'elles sont parallèles'],
    ['symetrie-centrale-milieu', 'deux points A et B sont symétriques par rapport à un point O', 'O est le milieu du segment [AB]'],
    ['est-symetrique-milieu', 'O est le milieu du segment [AB]', 'A et B sont symétriques par rapport à O']
  ]);
  MEP.ajouterProprietes('Cercle', [
    ['tangente', 'une droite est la tangente à un cercle en un point', 'elle est perpendiculaire au rayon qui passe par ce point'],
    ['est-tangente', 'une droite passe par un point d’un cercle et est perpendiculaire au rayon qui passe par ce point', 'elle est la tangente au cercle en ce point'],
    ['angles-inscrits', 'deux angles inscrits dans un même cercle interceptent le même arc', 'ils ont la même mesure'],
    ['angle-centre', 'un angle inscrit dans un cercle et un angle au centre de ce cercle interceptent le même arc', 'la mesure de l’angle au centre est le double de celle de l’angle inscrit']
  ]);

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
