import { useState } from "react";
import Sidebar_Components from "./components/sidebarComponent/Sidebar_components";
import closeIcon from "./assets/close.png";
import openIcon from "./assets/open.png";
import Main_body from "./components/main_body_components/main_body";
import CursorLight from "./utils/CursorLight"
function Layout() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <div className="all_layout">
                <CursorLight />
                <div className={`side_layout ${isOpen ? "open" : "close"}`}>
                    <Sidebar_Components />
                    <button
                        className="sidebar_btn"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        <img
                            src={isOpen ? closeIcon : openIcon}
                            alt="Toggle Sidebar"
                        />
                    </button>
                </div>

                <div className="main_layout">
                    <Main_body />
                </div>
            </div>
        </>
    );
}
export default Layout;