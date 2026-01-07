const express = require("express");
const router = express.Router();
const pool = require("../config/db");

// GET : lister tous les utilisateurs
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM users");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Erreur serveur");
  }
});

// POST : créer un utilisateur
router.post("/", async (req, res) => {
  const { nom, email, role } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO users (nom, email, role) VALUES ($1, $2, $3) RETURNING *",
      [nom, email, role]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Erreur serveur");
  }
});

// PUT : modifier un utilisateur
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { nom, email, role } = req.body;
  try {
    const result = await pool.query(
      "UPDATE users SET nom=$1, email=$2, role=$3 WHERE id=$4 RETURNING *",
      [nom, email, role, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Erreur serveur");
  }
});

// DELETE : supprimer un utilisateur
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query("DELETE FROM users WHERE id=$1", [id]);
    res.send(`Utilisateur ${id} supprimé`);
  } catch (err) {
    console.error(err);
    res.status(500).send("Erreur serveur");
  }
});

module.exports = router;
