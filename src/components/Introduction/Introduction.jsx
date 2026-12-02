import { TypeAnimation } from "react-type-animation";
import avatar from "../../assets/avatar.webp";
import { profile } from "../../data/profile";
import { iconSkills } from "../../data/skills";
import { usePrefersReducedMotion } from "../../hooks/useMediaQuery";
import SocialIcon from "../SocialIcon";
import "./Introduction.css";

// Chữ gõ tự động. Screen reader đọc bản tĩnh; nếu người dùng tắt chuyển động
// thì chỉ hiện dòng đầu tiên.
function TypedText({ items, className }) {
    const reduceMotion = usePrefersReducedMotion();
    const sequence = items.flatMap((text) => [text, 2000]);

    return (
        <p className={className}>
            <span className="visually_hidden">{items.join(", ")}</span>
            <span aria-hidden="true">
                {reduceMotion ? (
                    items[0]
                ) : (
                    <TypeAnimation sequence={sequence} wrapper="span" speed={50} repeat={Infinity} />
                )}
            </span>
        </p>
    );
}

const INTRO_SKILLS = iconSkills.filter((skill) => skill.intro !== false);

// Các icon xếp theo cung tròn bao quanh avatar (từ trên-trái, xuống dưới, sang phải).
const ARC_START = 210;
const ARC_END = 45;
const RADIUS = 44; // % so với khung

function iconPosition(index, total) {
    const angle = ARC_START - ((ARC_START - ARC_END) * index) / (total - 1);
    const rad = (angle * Math.PI) / 180;
    return {
        left: `${50 + RADIUS * Math.cos(rad)}%`,
        top: `${50 + RADIUS * Math.sin(rad)}%`,
    };
}

function Introduction() {
    return (
        <section id="home" className="introduction_body section">
            <div className="body_left">
                {/* {profile.availability?.open && (
                    <p className="open_badge">
                        <span className="open_dot" aria-hidden="true" />
                        {profile.availability.text}
                    </p>
                )} */}
                <TypedText items={profile.greetings} className="i_am_p" />

                <h1 className="intro_name">
                    <span className="first_name">{profile.firstName}</span>
                    <span className="last_name">{profile.lastName}</span>
                </h1>

                <TypedText items={profile.titles} className="last_year_student_p" />

                <p className="somedescrip_p">{profile.summary}</p>

                <div className="intro_actions">
                    <a href="#projects" className="intro_btn primary">View projects</a>
                    <a href="#contact" className="intro_btn">Contact me</a>
                </div>

                <ul className="social_info">
                    {profile.socials.map((social) => (
                        <li key={social.name}>
                            <a
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={social.name}
                                title={social.name}
                            >
                                <SocialIcon name={social.name} />
                            </a>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="body_right">
                <div className="intro_stage">
                    <img
                        src={avatar}
                        className="avt"
                        alt={`Portrait of ${profile.fullName}`}
                        width="640"
                        height="640"
                        fetchPriority="high"
                    />
                    {INTRO_SKILLS.map(({ name, Icon, color }, i) => (
                        <span
                            key={name}
                            title={name}
                            className="icon"
                            style={{ ...iconPosition(i, INTRO_SKILLS.length), color }}
                        >
                            <Icon aria-hidden="true" />
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Introduction;
