# Aplicación Distribuida con Docker y Asterisk

## Estructura
- compose.yaml: Orquestación de db, backend y asterisk
- .env.example: Variables de entorno
- backend/: API REST Node.js/Express/Knex/Joi
- db/: Esquema MySQL 8
- asterisk/: PJSIP, dialplan y RTP
- frontend/: Vista web HTML/JS en el host

## Despliegue desde cero
1. cp .env.example .env
2. docker compose up --build -d
3. Abrir frontend/index.html en el navegador apuntando a http://192.168.1.10:3000

## Softphones (Servidor 192.168.1.10, UDP 5060)
- MicroSIP (Windows): Usuario 1001 / Clave1001!
- Zoiper/Linphone (Celular): Usuario 2001 / Clave2001!
