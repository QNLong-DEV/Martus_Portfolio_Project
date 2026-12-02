import Tilt from "react-parallax-tilt";
import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import { useInView } from "../../hooks/useInView";
import { useHasFinePointer, usePrefersReducedMotion } from "../../hooks/useMediaQuery";
import "./ProjectCard.css";

function ProjectCard({ project, reverse = false }) {
    const { title, role, status, image, description, features, techs, duration, live, github } = project;
    const [ref, inView] = useInView({ once: true, threshold: 0.15 });
    const reduceMotion = usePrefersReducedMotion();
    const hasMouse = useHasFinePointer();

    return (
        <article
            ref={ref}
            className={`project_pnl ${inView ? "show" : ""} ${reverse ? "reverse" : ""}`}
        >
            <div className="pnl_left">
                <Tilt
                    tiltEnable={hasMouse && !reduceMotion}
                    tiltMaxAngleX={10}
                    tiltMaxAngleY={10}
                    scale={1.01}
                    className="tilt"
                >
                    {image ? (
                        <img
                            src={image}
                            alt={`Screenshot of ${title}`}
                            className="project_img"
                            loading="lazy"
                            decoding="async"
                        />
                    ) : (
                        // Chưa có ảnh chụp màn hình -> hiện khung minh họa với tech stack
                        <div className="project_img project_placeholder" aria-hidden="true">
                            <div className="placeholder_bar">
                                <span /><span /><span />
                            </div>
                            <p className="placeholder_title">{title.split("–")[0].trim()}</p>
                            <p className="placeholder_techs">{techs.slice(0, 4).join(" · ")}</p>
                        </div>
                    )}
                </Tilt>
            </div>

            <div className="pnl_right">
                <h3 className="right_title">{title}</h3>
                <div className="project_meta">
                    {role && <span className="project_role">{role}</span>}
                    {duration && <span className="time_duration">{duration}</span>}
                    {status && <span className="project_status">{status}</span>}
                </div>
                <p className="right_descrip">{description}</p>

                {features?.length > 0 && (
                    <ul className="feature_list">
                        {features.map((feature) => (
                            <li key={feature}>{feature}</li>
                        ))}
                    </ul>
                )}

                <ul className="tech_list" aria-label="Technologies">
                    {techs.map((tech) => (
                        <li key={tech}>{tech}</li>
                    ))}
                </ul>

                {(live || github) && (
                    <div className="project_links">
                        {live && (
                            <a className="right_btn" href={live} target="_blank" rel="noopener noreferrer">
                                <FiExternalLink aria-hidden="true" /> Live
                            </a>
                        )}
                        {github && (
                            <a className="right_btn" href={github} target="_blank" rel="noopener noreferrer">
                                <FaGithub aria-hidden="true" /> GitHub
                            </a>
                        )}
                    </div>
                )}
            </div>
        </article>
    );
}

export default ProjectCard;
