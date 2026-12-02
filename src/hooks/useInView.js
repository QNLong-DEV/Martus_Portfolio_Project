import { useEffect, useRef, useState } from "react";

// Trả về [ref, inView]. Với once = true, inView giữ nguyên true sau lần đầu xuất hiện.
export function useInView({ once = false, threshold = 0, rootMargin = "0px" } = {}) {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    if (once) observer.disconnect();
                } else if (!once) {
                    setInView(false);
                }
            },
            { threshold, rootMargin }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [once, threshold, rootMargin]);

    return [ref, inView];
}
