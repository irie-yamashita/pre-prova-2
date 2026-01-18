
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function RouteChecker() {
  const location = useLocation();

  // Defineixes les rutes vàlides
  const navigate = useNavigate();
  const validPaths = ["/", "/contacte", "/error", "/formulari"];
  useEffect(() => {
    if (!validPaths.includes(location.pathname)) {
      navigate("/error", { replace: true });
    }
  }, [location.pathname, navigate]);

  return null; // Aquest component només comprova la ruta, no mostra res
}
