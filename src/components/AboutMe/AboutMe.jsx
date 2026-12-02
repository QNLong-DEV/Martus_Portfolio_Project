import { aboutParagraphs, quickFacts, softSkills } from "../../data/about";
import SectionTitle from "../SectionTitle/SectionTitle";
import "./AboutMe.css";

function AboutMe() {
    return (
        <section id="about" className="about_section section" aria-labelledby="about-title">
            <SectionTitle id="about-title">About me</SectionTitle>

            <div className="about_grid">
                <div className="about_story">
                    {aboutParagraphs.map((text) => (
                        <p key={text}>{text}</p>
                    ))}
                </div>

                <dl className="about_facts">
                    {quickFacts.map((fact) => (
                        <div key={fact.label} className="about_fact">
                            <dt>{fact.label}</dt>
                            <dd>{fact.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>

            {softSkills.length > 0 && (
                <>
                    <h3 className="about_subtitle">Soft skills</h3>
                    <ul className="soft_skill_grid">
                        {softSkills.map((skill) => (
                            <li key={skill.name} className="soft_skill_card">
                                <h4>{skill.name}</h4>
                                {skill.evidence && <p>{skill.evidence}</p>}
                            </li>
                        ))}
                    </ul>
                </>
            )}
        </section>
    );
}

export default AboutMe;
