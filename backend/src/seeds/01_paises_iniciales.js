exports.seed = async function (knex) {
  const [{ total }] = await knex('paises').count('id as total');
  if (Number(total) > 0) {
    return;
  }

  await knex('paises').insert([
    { nombre: 'Ecuador', capital: 'Quito', continente: 'América', codigo_iso: 'ECU', moneda: 'Dólar estadounidense', idioma: 'Español', poblacion: 18000000 },
    { nombre: 'Colombia', capital: 'Bogotá', continente: 'América', codigo_iso: 'COL', moneda: 'Peso colombiano', idioma: 'Español', poblacion: 52000000 },
    { nombre: 'Perú', capital: 'Lima', continente: 'América', codigo_iso: 'PER', moneda: 'Sol', idioma: 'Español', poblacion: 34000000 },
    { nombre: 'Argentina', capital: 'Buenos Aires', continente: 'América', codigo_iso: 'ARG', moneda: 'Peso argentino', idioma: 'Español', poblacion: 46000000 },
    { nombre: 'España', capital: 'Madrid', continente: 'Europa', codigo_iso: 'ESP', moneda: 'Euro', idioma: 'Español', poblacion: 48000000 },
    { nombre: 'Francia', capital: 'París', continente: 'Europa', codigo_iso: 'FRA', moneda: 'Euro', idioma: 'Francés', poblacion: 68000000 },
    { nombre: 'Italia', capital: 'Roma', continente: 'Europa', codigo_iso: 'ITA', moneda: 'Euro', idioma: 'Italiano', poblacion: 59000000 },
    { nombre: 'Japón', capital: 'Tokio', continente: 'Asia', codigo_iso: 'JPN', moneda: 'Yen japonés', idioma: 'Japonés', poblacion: 124000000 },
    { nombre: 'Canadá', capital: 'Ottawa', continente: 'América', codigo_iso: 'CAN', moneda: 'Dólar canadiense', idioma: 'Inglés / Francés', poblacion: 40000000 },
    { nombre: 'Egipto', capital: 'El Cairo', continente: 'África', codigo_iso: 'EGY', moneda: 'Libra egipcia', idioma: 'Árabe', poblacion: 111000000 },
  ]);
};
