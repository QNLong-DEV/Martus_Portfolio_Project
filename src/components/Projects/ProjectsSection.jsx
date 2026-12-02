import { projects } from "../../data/projects";
import SectionTitle from "../SectionTitle/SectionTitle";
import ProjectCard from "./ProjectCard";
import "./ProjectsSection.css";

function ProjectsSection() {
    return (
        <section id="projects" className="project_main section" aria-labelledby="projects-title">
            <SectionTitle id="projects-title">Projects</SectionTitle>
            <div className="project_list">
                {projects.map((project, i) => (
                    <ProjectCard key={project.title} project={project} reverse={i % 2 === 1} />
                ))}
            </div>
        </section>
    );
}

export default ProjectsSection;
