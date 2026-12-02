import { useEffect, useRef } from "react";
import { useHasFinePointer } from "../../hooks/useMediaQuery";
import "./CursorLight.css";

// Vòng sáng đi theo chuột. Chỉ bật trên thiết bị có chuột,
// điện thoại / tablet vẫn dùng thao tác chạm bình thường.
function CursorLight() {
    const enabled = useHasFinePointer();
    const lightRef = useRef(null);

    useEffect(() => {
        if (!enabled) return;
        const el = lightRef.current;
        document.body.classList.add("custom-cursor");

        let frame = 0;
        let x = -100;
        let y = -100;

        // Gom nhiều sự kiện mousemove vào 1 lần vẽ mỗi frame
        const render = () => {
            frame = 0;
            el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        };
        const move = (e) => {
            x = e.clientX;
            y = e.clientY;
            el.classList.remove("hidden");
            if (!frame) frame = requestAnimationFrame(render);
        };
        const down = () => el.classList.add("active");
        const up = () => el.classList.remove("active");
        const leave = () => el.classList.add("hidden");

        window.addEventListener("mousemove", move, { passive: true });
        window.addEventListener("mousedown", down);
        window.addEventListener("mouseup", up);
        document.documentElement.addEventListener("mouseleave", leave);

        return () => {
            cancelAnimationFrame(frame);
            document.body.classList.remove("custom-cursor");
            window.removeEventListener("mousemove", move);
            window.removeEventListener("mousedown", down);
            window.removeEventListener("mouseup", up);
            document.documentElement.removeEventListener("mouseleave", leave);
        };
    }, [enabled]);

    if (!enabled) return null;

    return (
        <div ref={lightRef} className="cursor-light hidden" aria-hidden="true">
            <div className="cursor-light-dot" />
        </div>
    );
}

export default CursorLight;
