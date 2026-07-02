import Detail from "./Detail/Detail";
import Introduction from "./Introduction/Introduction";
import Navbar_main from "./Navbar/Navbar_main";
import Project_body from "./Projects/Projects_body";

function Main_body() {
    return (
        <div>
            <Navbar_main />
            <Introduction />
            <Detail />
            <Project_body />
        </div>
    );
}

export default Main_body;