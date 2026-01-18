

/* RUTA: /user/:id */
// User.jsx
import { useParams } from "react-router-dom";

export default function User() {
  const { id } = useParams(); // captura :id

  return <h1>Usuari amb ID: {id}</h1>;
}
