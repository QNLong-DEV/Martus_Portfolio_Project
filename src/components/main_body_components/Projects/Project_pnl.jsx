import manageStadium from "../../../assets/managestadium.png"
import Tilt from "react-parallax-tilt";
import "./css/Project_pnl.css"
import { FaGithub } from "react-icons/fa";
import { useEffect, useRef, useState } from "react";
function Project_pnl({ img, title, descript, feartures, techs, duration, }) {

    const [show, setShow] = useState(false);
    const projectRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            const entry = entries[0];
            if (entry.isIntersecting)
                setShow(true);
        });
        if (projectRef.current) {
            observer.observe(projectRef.current);
        }
        return () => {
            observer.disconnect();
        };
    }, [])

    return (
        <div ref={projectRef} className={`project_pnl ${show ? "show" : ""}`}>
            <div className="pnl_left">
                <Tilt
                    tiltMaxAngleX={10}
                    tiltMaxAngleY={10}
                    glareEnable={false}
                    glareMaxOpacity={0.3}
                    scale={1.05}
                    className="titl"
                >
                    <img src={manageStadium} className="project_img" />
                </Tilt>
            </div>
            <div className="pnl_right">
                <h3 className="right_title">TITLE</h3>
                <p className="right_descrip">
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatem vitae unde vero hic assumenda veniam dolorem tempora corporis dolor cum et, nemo reprehenderit animi molestias illum ex saepe? Dicta, aspernatur?
                </p>
                <div className="fearture_list">
                    <h4>Feartures</h4>
                    <ul >
                        <li>abca</li>
                        <li>abca</li>
                        <li>abca</li>
                        <li>abca</li>
                        <li>abca</li>
                    </ul>
                </div>
                <div className="tech_list">
                    <p>HTMl</p>
                    <p>CSS</p>
                    <p>JavaScript</p>
                    <p>ReactJS</p>
                    <p>MongoDB</p>
                </div>
                <p className="time_duration">Jan 2026 - Mar 2026</p>
                <div>
                    <button className="right_btn">🌐 Live</button>
                    <button className="right_btn"><FaGithub /> Github</button>
                </div>

            </div>
        </div>
    );
}

export default Project_pnl;