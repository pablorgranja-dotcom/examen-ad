const { Model } = require('objection');

class Pais extends Model {
  static get tableName() {
    return 'paises';
  }

  static get idColumn() {
    return 'id';
  }
}

module.exports = Pais;
