import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [vacataires, setVacataires] = useState([]);

  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    cin: "",
    telephone: "",
    specialite: "",
    taux_horaire: "",
  });

  const [editId, setEditId] = useState(null);

  const [search, setSearch] = useState("");

  const getVacataires = () => {
    axios
      .get("http://127.0.0.1:8000/api/vacataires")
      .then((response) => {
        setVacataires(response.data);
      })
      .catch(error => {
        console.log(error.response.data)
      });
  };

  useEffect(() => {
    getVacataires();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      axios
        .put(
          `http://127.0.0.1:8000/api/vacataires/${editId}`,
          formData
        )
        .then(() => {
          getVacataires();

          setFormData({
            nom: "",
            email: "",
            cin: "",
            telephone: "",
            specialite: "",
            taux_horaire: "",
          });

          setEditId(null);
        })
        .catch(error => {
        console.log(error.response.data)
      });

    } else {

      axios
        .post("http://127.0.0.1:8000/api/vacataires", formData)
        .then(() => {
          getVacataires();

          setFormData({
            nom: "",
            email: "",
            cin: "",
            telephone: "",
            specialite: "",
            taux_horaire: "",
          });
        })
        .catch(error => {
        console.log(error.response.data)
      });
    }
  };


  //delete  : 
  const handleDelete = (id) => {
    axios
      .delete(`http://127.0.0.1:8000/api/vacataires/${id}`)
      .then(() => {
        getVacataires();
      })
      .catch(error => {
        console.log(error.response.data)
      });
  };

  //UPDATE :: 
  const handleEdit = (vacataire) => {
    setFormData({
      nom: vacataire.nom,
      email: vacataire.email,
      cin: vacataire.cin,
      telephone: vacataire.telephone,
      specialité: vacataire.specialité,
      taux_horaire: vacataire.taux_horaire,


    });

    setEditId(vacataire.id);
  };

  const filtredVacataires = vacataires.filter((v) =>
    v.nom.toLowerCase().includes(search.toLowerCase()) ||
    v.email.toLowerCase().includes(search.toLowerCase()) ||
    v.specialite.toLowerCase().includes(search.toLowerCase())

  )



  return (
    <div className="container">
      <h1>Liste des Vacataires</h1>

      <input type="text"
        placeholder="Rechercher..."
        valur={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search"
      />

      <form className="formulaire" onSubmit={handleSubmit}>
        <input
          type="text"
          name="nom"
          placeholder="Nom"
          value={formData.nom}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />

        <input
          type="text"
          name="cin"
          placeholder="CIN"
          value={formData.cin}
          onChange={handleChange}
        />

        <input
          type="text"
          name="telephone"
          placeholder="Téléphone"
          value={formData.telephone}
          onChange={handleChange}
        />

        <input
          type="text"
          name="specialite"
          placeholder="Spécialité"
          value={formData.specialite}
          onChange={handleChange}
        />

        <input
          type="number"
          name="taux_horaire"
          placeholder="Taux horaire"
          value={formData.taux_horaire}
          onChange={handleChange}
        />

        <button type="submit">Ajouter</button>
      </form>

      {filtredVacataires.map((v) => (
        <div className="card" key={v.id}>
          <h2>{v.nom}</h2>

          <p>Email : {v.email}</p>
          <p>CIN : {v.cin}</p>
          <p>Téléphone : {v.telephone}</p>
          <p>Spécialité : {v.specialite}</p>
          <p>Taux Horaire : {v.taux_horaire}</p>
          <button onClick={() => handleDelete(v.id)}>
            Supprimer
          </button>
          <button onClick={() => handleEdit(v)}>
            Modifier
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;