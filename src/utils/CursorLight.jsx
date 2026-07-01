import { useEffect, useRef } from "react";
import "./css/CursorLight.css";

function CursorLight() {
    const lightRef = useRef(null);

    useEffect(() => {
        const move = (e) => {
            lightRef.current.style.left = e.clientX + "px";
            lightRef.current.style.top = e.clientY + "px";
        };

        const down = () => {
            lightRef.current.classList.add("active");
        };

        const up = () => {
            lightRef.current.classList.remove("active");
        };

        window.addEventListener("mousemove", move);
        window.addEventListener("mousedown", down);
        window.addEventListener("mouseup", up);

        return () => {
            window.removeEventListener("mousemove", move);
            window.removeEventListener("mousedown", down);
            window.removeEventListener("mouseup", up);
        };
    }, []);

    return <div ref={lightRef} className="cursor-light"></div>;
}

export default CursorLight;