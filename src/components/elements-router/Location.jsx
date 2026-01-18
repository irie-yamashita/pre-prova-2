import { useLocation } from "react-router-dom";

/*
PROPIETATS:
- pathname → ruta actual (/about)
- state → estat enviat amb navigate()
- search → query string (?q=react)
- hash → hash de la URL (#top)

*/

export default function About() {
  const location = useLocation();

  console.log(location);

  return (
    <div>
      <h1>About Page</h1>
      {location.state?.fromHome && <p>Vens de la Home!</p>}
    </div>
  );
}
