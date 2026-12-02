import { FaAward } from "react-icons/fa";
import { certificates, education, languages } from "../../data/profile";
import { skillGroups } from "../../data/skills";
import SectionTitle from "../SectionTitle/SectionTitle";
import "../Timeline/Timeline.css";
import "./Background.css";

function Background() {
    return (
        <section id="background" className="background_section section" aria-labelledby="background-title">
            <h2 id="background-title" className="visually_hidden">Skills and education</h2>

            <div className="background_col">
                <SectionTitle as="h3">Skills</SectionTitle>
                <div className="timeline">
                    <div className="timeline-item">
                        <div className="timeline-dot" aria-hidden="true" />
                        <div className="timeline-content">
                            <h4 className="skill_title">Technical</h4>
                            <dl className="skill_rows">
                                {skillGroups.map((group) => (
                                    <div key={group.label} className="skill_row">
                                        <dt>{group.label}</dt>
                                        <dd>{group.items}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </div>

                    <div className="timeline-item">
                        <div className="timeline-dot" aria-hidden="true" />
                        <div className="timeline-content">
                            <h4 className="skill_title">Languages</h4>
                            <ul className="language_list">
                                {languages.map((lang) => (
                                    <li key={lang.name}>
                                        <span>{lang.name}</span>
                                        <span className="language_level">{lang.level}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <div className="background_col">
                <SectionTitle as="h3">Education</SectionTitle>
                <div className="timeline">
                    {education.map((edu) => (
                        <article key={edu.school} className="timeline-item">
                            <div className="timeline-dot" aria-hidden="true" />
                            <div className="timeline-content">
                                <p className="timeline-date">{edu.period}</p>
                                <h4 className="timeline-heading">{edu.school}</h4>
                                <p className="timeline-sub">{edu.major}</p>
                                {edu.gpa && <p className="gpa">GPA: <span>{edu.gpa}</span></p>}
                                {edu.highlights?.length > 0 && (
                                    <ul className="edu_highlights">
                                        {edu.highlights.map((h) => <li key={h}>{h}</li>)}
                                    </ul>
                                )}
                            </div>
                        </article>
                    ))}

                    {certificates.length > 0 && (
                        <div className="timeline-item">
                            <div className="timeline-dot" aria-hidden="true" />
                            <div className="timeline-content">
                                <h4 className="skill_title">Certificates &amp; Awards</h4>
                                <ul className="cert_list">
                                    {certificates.map((cert) => (
                                        <li key={cert.name} className="cert_item">
                                            <FaAward aria-hidden="true" />
                                            <div>
                                                <p className="cert_name">{cert.name}</p>
                                                <p className="cert_meta">
                                                    {[cert.issuer, cert.year].filter(Boolean).join(" · ")}
                                                </p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}

export default Background;
