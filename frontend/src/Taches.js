// frontend/src/Taches.js
import React, { useState, useEffect } from "react";
import { getTaches, addTache, updateTache, deleteTache } from "./services/api";

export default function Taches({ token }) {
  const [taches, setTaches] = useState([]);
  const [titre, setTitre] = useState("");
  const [description, setDescription] = useState("");

  const fetchTaches = async () => {
    const data = await getTaches(token);
    setTaches(data);
  };

  useEffect(() => {
    fetchTaches();
  }, []);

  const handleAdd = async () => {
    if (!titre) return;
    await addTache({ titre, description }, token);
    setTitre(""); setDescription("");
    fetchTaches();
  };

  const handleDelete = async (id) => {
    await deleteTache(id, token);
    fetchTaches();
  };

  const handleToggle = async (t) => {
    await updateTache(t._id, { statut: t.statut === "à faire" ? "terminée" : "à faire" }, token);
    fetchTaches();
  };

  return (
    <div>
      <h2>Tâches</h2>
      <input placeholder="Titre" value={titre} onChange={e => setTitre(e.target.value)} />
      <input placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
      <button onClick={handleAdd}>Ajouter</button>
      <ul>
        {taches.map(t => (
          <li key={t._id}>
            <strong>{t.titre}</strong> - {t.description} - {t.statut}
            <button onClick={() => handleToggle(t)}>Toggle</button>
            <button onClick={() => handleDelete(t._id)}>Supprimer</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
