import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const goToAbout = () => {
    navigate("/about"); // redirecciona a /about

    /* O també puc utilitzxar:
        - replace -> perquè no pugui tirar enrere
        - state -> per enivar-li info a la següent pàgina sense que sigui un query (ho pots recuperar amb location)

        const location = useLocation();
        const logged = location.loggedIn;
    */
    //navigate("/dashboard", { replace: true, state: { loggedIn: true } });
  };



  return (
    <div>
      <h1>Home Page</h1>
      <button onClick={goToAbout}>Anar a About</button>
    </div>
  );
}
