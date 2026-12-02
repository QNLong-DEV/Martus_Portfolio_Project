import { FiArrowUp } from "react-icons/fi";
import { profile } from "../../data/profile";
import "./Footer.css";

function Footer() {
    return (
        <footer className="site_footer">
            <p>© {new Date().getFullYear()} {profile.fullName}. Built with React &amp; Vite.</p>
            <a href="#home" className="back_to_top">
                <FiArrowUp aria-hidden="true" /> Back to top
            </a>
        </footer>
    );
}

export default Footer;
