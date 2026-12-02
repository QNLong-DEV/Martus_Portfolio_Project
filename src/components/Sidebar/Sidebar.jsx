import { FiMail, FiMapPin } from "react-icons/fi";
import avatar from "../../assets/avatar.webp";
import { profile } from "../../data/profile";
import { iconSkills } from "../../data/skills";
import "./Sidebar.css";

function Sidebar() {
    return (
        <div className="sidebar_comp">
            <div className="profile_card">
                <img
                    src={avatar}
                    alt={`Portrait of ${profile.fullName}`}
                    className="profile_avatar"
                    width="100"
                    height="100"
                />
                <p className="profile_name">{profile.fullName}</p>
                <p className="profile_role">{profile.role}</p>

                <ul className="profile_info">
                    <li>
                        <FiMapPin aria-hidden="true" />
                        <span>{profile.location}</span>
                    </li>
                    <li>
                        <FiMail aria-hidden="true" />
                        <a href={`mailto:${profile.email}`}>{profile.email}</a>
                    </li>
                </ul>
            </div>

            <div className="skill_panel">
                <h2 className="skill_panel_title">Skills</h2>
                <ul className="skill_tags_panel">
                    {iconSkills.map(({ name, Icon, color }) => (
                        <li key={name} className="skill_tag">
                            <Icon aria-hidden="true" style={{ color }} />
                            <span>{name}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default Sidebar;
