import { useState } from "react";
import { FiDownload, FiMenu, FiX } from "react-icons/fi";
import logo from "../../assets/logo.webp";
import { profile } from "../../data/profile";
import { experience } from "../../data/experience";
import { useActiveSection } from "../../hooks/useActiveSection";
import "./Navbar.css";

const NAV_ITEMS = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience", hidden: experience.length === 0 },
    { id: "background", label: "Skills" },
    { id: "contact", label: "Contact" },
].filter((item) => !item.hidden);
const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const active = useActiveSection(SECTION_IDS);
    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="navbar_main">
            <a href="#home" className="navbar_logo" onClick={closeMenu}>
                <img src={logo} alt="" width="40" height="40" />
                <span className="navbar_brand">{profile.brand}</span>
            </a>

            <button
                type="button"
                className="nav_toggle"
                aria-expanded={menuOpen}
                aria-controls="primary-nav"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                onClick={() => setMenuOpen((v) => !v)}
            >
                {menuOpen ? <FiX /> : <FiMenu />}
            </button>

            <nav id="primary-nav" className={`nav ${menuOpen ? "open" : ""}`} aria-label="Primary">
                <ul className="nav_links">
                    {NAV_ITEMS.map((item) => (
                        <li key={item.id}>
                            <a
                                href={`#${item.id}`}
                                className={`nav_item ${active === item.id ? "active" : ""}`}
                                aria-current={active === item.id ? "true" : undefined}
                                onClick={closeMenu}
                            >
                                _{item.label}
                            </a>
                        </li>
                    ))}
                </ul>
                <a className="download_cv_btn" href={profile.cvUrl} download={profile.cvFileName} onClick={closeMenu}>
                    <FiDownload aria-hidden="true" /> Download CV
                </a>
            </nav>
        </header>
    );
}

export default Navbar;
