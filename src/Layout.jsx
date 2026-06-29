import { useState } from "react";
import Sidebar_Components from "./components/sidebarComponent/Sidebar_components";
import closeIcon from "./assets/close.png";
import openIcon from "./assets/open.png";

function Layout() {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <>
            <div className="all_layout">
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
                    {/* Các nội dung chính của website ở đây */}
                </div>
            </div>
        </>
    );
}
export default Layout;