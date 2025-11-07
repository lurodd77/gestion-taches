const express = require('express');
const router = express.Router();
const Tache = require('../models/Tache');
const auth = require('../middleware/auth');

// Liste toutes les tâches
router.get('/', async (req, res) => {
  const taches = await Tache.find();
  res.json(taches);
});

// Ajouter une tâche (protégé)
router.post('/', auth, async (req, res) => {
  const tache = new Tache(req.body);
  await tache.save();
  res.json(tache);
});

// Modifier une tâche
router.put('/:id', auth, async (req, res) => {
  const tache = await Tache.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(tache);
});

// Supprimer une tâche
router.delete('/:id', auth, async (req, res) => {
  await Tache.findByIdAndDelete(req.params.id);
  res.json({ message: "Tâche supprimée" });
});

module.exports = router;
