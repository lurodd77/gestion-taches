const mongoose = require('mongoose');

const TacheSchema = new mongoose.Schema({
  titre: { type: String, required: true },
  description: String,
  statut: { type: String, enum: ['à faire','en cours','terminée'], default: 'à faire' },
  dateCreation: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Tache', TacheSchema);
