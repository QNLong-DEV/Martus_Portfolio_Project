import { FaFacebook, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

const ICONS = {
    GitHub: FaGithub,
    LinkedIn: FaLinkedin,
    Facebook: FaFacebook,
    Instagram: FaInstagram,
};

function SocialIcon({ name, ...props }) {
    const Icon = ICONS[name];
    return Icon ? <Icon aria-hidden="true" {...props} /> : null;
}

export default SocialIcon;
