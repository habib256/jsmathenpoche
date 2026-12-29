'use strict';
// Réponses fausses : point mal placé, calque mal tourné ou pas tourné, phrases fausses ou incomplètes.
module.exports = {
  cas: (q, juste, { exo }) => exo.exemples(q).concat(juste.calque ? [[Object.assign({}, juste, { calque: '175' }), 'calque'], [Object.assign({}, juste, { calque: '' }), 'incomplet']] : [])
};
