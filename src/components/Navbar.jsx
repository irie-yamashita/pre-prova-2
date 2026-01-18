import { Link, useLocation } from "react-router-dom";
import './Navbar.css'

function Navbar () {

    const location = useLocation();

    const isActive = (path) => location.pathname === path

    //console.log(location.pathname)

    return (
        <>
            <nav>
                <span>Navbar</span>
                <ul>
                    <li>
                        <Link to="/" className={`${isActive('/') ? 'active' : '' }`} >Inici</Link>
                    </li>
                    <li>
                        <Link to="/contacte" className={`${isActive('/contacte') ? 'active' : '' }`}>Contacte</Link>
                    </li>
                    <li>
                        <Link to="/formulari" className={`${isActive('/contacte') ? 'active' : '' }`}>Formulari</Link>
                    </li>
                </ul>
            </nav>
        </>
    )
}

export default Navbar;