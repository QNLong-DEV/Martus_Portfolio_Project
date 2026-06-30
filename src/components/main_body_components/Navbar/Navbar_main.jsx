import { Link } from "react-router-dom";
import "../Navbar/css/Navbar.css"
import Logo from "../../../assets/Logo1.png"
import downIcon from "../../../assets/Download.png"
function Navbar_main() {
    return (
        <header className="navbar_main">
            <div className="navbar_logo">
                <Link to="/">
                    <img src={Logo} alt="" />
                </Link>
                <h3>MARTUS PORTFOLIO</h3>
            </div>
            <nav>
                <ul className="nav_links">
                    <li>
                        <Link className="nav_item" to="/Home">_Home</Link>
                    </li>
                    <li>
                        <Link className="nav_item" to="/About">_About me</Link>
                    </li>
                    <li>
                        <Link className="nav_item" to="/Skills">_Skills</Link>
                    </li>
                    <li>
                        <Link className="nav_item" to="/Projects">_Projects</Link>
                    </li>
                    <li>
                        <Link className="nav_item" to="/Contact">_Contacts</Link>
                    </li>
                    <button className="download_cv_btn">
                        <img src={downIcon} alt="" /> Download CV
                    </button>
                </ul>
            </nav>

        </header>
    );
}

export default Navbar_main;