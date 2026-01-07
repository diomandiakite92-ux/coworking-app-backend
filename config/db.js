const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres", // ton user pgAdmin
  host: "localhost",
  database: "coworking_db",
  password: "TON_MOT_DE_PASSE",
  port: 5432,
});

pool
  .connect()
  .then(() => console.log("Connecté à PostgreSQL"))
  .catch((err) => console.error("Erreur PostgreSQL", err));

module.exports = pool;
