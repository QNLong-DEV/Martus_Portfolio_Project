import Avatarinfo from "./Avatarinfo";
import Sidetaskbar from "./Sidetaskbar";
import Skill from "./Skill";

import "./css/Sidebar_Components.css"
function Sidebar_Components() {

    return (
        <div className="sidebar_comp">
            <Avatarinfo />
            <Sidetaskbar />
            <Skill />
        </div>
    );
}
export default Sidebar_Components;