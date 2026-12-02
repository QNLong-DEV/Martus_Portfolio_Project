import { useEffect, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

import CursorLight from "./components/CursorLight/CursorLight";
import Sidebar from "./components/Sidebar/Sidebar";
import Navbar from "./components/Navbar/Navbar";
import Introduction from "./components/Introduction/Introduction";
import AboutMe from "./components/AboutMe/AboutMe";
import ProjectsSection from "./components/Projects/ProjectsSection";
import Experience from "./components/Experience/Experience";
import Background from "./components/Background/Background";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import { useInView } from "./hooks/useInView";

function App() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [endRef, reachedEnd] = useInView();

    // Đóng sidebar bằng phím Esc
    useEffect(() => {
        if (!sidebarOpen) return;
        const onKey = (e) => e.key === "Escape" && setSidebarOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [sidebarOpen]);

    return (
        <>
            <a className="skip_link" href="#main">Skip to content</a>
            <CursorLight />

            <aside className={`side_layout ${sidebarOpen ? "open" : ""}`} aria-label="Profile">
                <div id="sidebar-panel" className="sidebar_scroll" inert={!sidebarOpen}>
                    <Sidebar />
                </div>
                <button
                    type="button"
                    className="sidebar_btn"
                    aria-expanded={sidebarOpen}
                    aria-controls="sidebar-panel"
                    aria-label={sidebarOpen ? "Close profile sidebar" : "Open profile sidebar"}
                    onClick={() => setSidebarOpen((v) => !v)}
                >
                    {sidebarOpen ? <FiChevronLeft /> : <FiChevronRight />}
                </button>
            </aside>
            <div
                className={`sidebar_backdrop ${sidebarOpen ? "show" : ""}`}
                aria-hidden="true"
                onClick={() => setSidebarOpen(false)}
            />

            <Navbar />

            <main id="main" className="app_main">
                <Introduction />
                <AboutMe />
                <ProjectsSection />
                <Experience />
                <Background />
                <Contact />
            </main>

            <Footer />
            <div ref={endRef} aria-hidden="true" />

            {!reachedEnd && (
                <div className="scroll_more" aria-hidden="true">Scroll for more</div>
            )}
        </>
    );
}

export default App;
