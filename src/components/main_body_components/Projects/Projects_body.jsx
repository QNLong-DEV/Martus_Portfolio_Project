import Project_pnl from "./Project_pnl";
import "../Projects/css/Project_body.css";
function Project_body() {

    return (
        <div className="project_main">
            <div className="title_pnl">
                <p className="light_title">--</p>
                <h3 className="title_p">Projects</h3>
            </div>
            <Project_pnl />
            <Project_pnl />
            <Project_pnl />
        </div>
    );
}

export default Project_body;