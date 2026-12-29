// Réponses fausses du composant témoin (lues par tests/commun.js). GNU GPL v3 ou ultérieure.
module.exports = { 'tests/paquets/temoin:compteur': (d, q, juste) => ({ [d.nom || 'reponse']: [String(Number(juste) + 1), '0'] }) };
