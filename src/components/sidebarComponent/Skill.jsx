import htmlIcon from "../../assets/html.png";
import Skilltag from "./Skilltag";
import "./css/Skill.css"
function Skill() {
    return (
        <div className="skill_panel">
            <h2>Skills</h2>
            
            <div className="skill_tags_panel">
                <Skilltag link={htmlIcon} text={"HTML"} />
                <Skilltag link={htmlIcon} text={"HTML"} />
                <Skilltag link={htmlIcon} text={"HTML"} />
                <Skilltag link={htmlIcon} text={"HTML"} />
                <Skilltag link={htmlIcon} text={"HTML"} />
                <Skilltag link={htmlIcon} text={"HTML"} />
                <Skilltag link={htmlIcon} text={"HTML"} />
                <Skilltag link={htmlIcon} text={"HTML"} />
                <Skilltag link={htmlIcon} text={"HTML"} />
                <Skilltag link={htmlIcon} text={"HTML"} />
            </div>

        </div>
    );
}

export default Skill;