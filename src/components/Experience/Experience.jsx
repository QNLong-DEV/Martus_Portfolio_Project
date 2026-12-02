import { experience } from "../../data/experience";
import SectionTitle from "../SectionTitle/SectionTitle";
import "../Timeline/Timeline.css";
import "./Experience.css";

function Experience() {
    if (experience.length === 0) return null;

    return (
        <section id="experience" className="section" aria-labelledby="experience-title">
            <SectionTitle id="experience-title">Experience</SectionTitle>

            <div className="timeline experience_timeline">
                {experience.map((item) => (
                    <article key={`${item.role}-${item.company}`} className="timeline-item">
                        <div className="timeline-dot" aria-hidden="true" />
                        <div className="timeline-content">
                            <div className="experience_head">
                                <p className="timeline-date">{item.period}</p>
                                {item.type && <span className="experience_type">{item.type}</span>}
                            </div>
                            <h3 className="timeline-heading">{item.role}</h3>
                            <p className="timeline-sub">
                                {item.company}
                                {item.location && ` · ${item.location}`}
                            </p>

                            {item.bullets?.length > 0 && (
                                <ul className="experience_bullets">
                                    {item.bullets.map((b) => (
                                        <li key={b}>{b}</li>
                                    ))}
                                </ul>
                            )}

                            {item.techs?.length > 0 && (
                                <ul className="experience_techs" aria-label="Technologies">
                                    {item.techs.map((t) => (
                                        <li key={t}>{t}</li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default Experience;
