exports.up = function (knex) {
  return knex.schema.createTable('paises', (table) => {
    table.increments('id').primary();
    table.string('nombre', 100).notNullable().unique();
    table.string('capital', 100).notNullable();
    table.string('continente', 50).notNullable();
    table.string('codigo_iso', 3).notNullable().unique();
    table.string('moneda', 50).notNullable();
    table.string('idioma', 50).notNullable();
    table.bigInteger('poblacion').unsigned().notNullable();
    table.timestamps(true, true);
  });
};

exports.down = function (knex) {
  return knex.schema.dropTableIfExists('paises');
};
