import Detail from "./Detail/Detail";
import Introduction from "./Introduction/Introduction";
import Navbar_main from "./Navbar/Navbar_main";

function Main_body() {
    return (
        <div>
            <Navbar_main />
            <Introduction />
            <Detail />
        </div>
    );
}

export default Main_body;