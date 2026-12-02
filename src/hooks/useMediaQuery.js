import { useSyncExternalStore } from "react";

function createMediaQueryHook(query) {
    const subscribe = (callback) => {
        const mql = window.matchMedia(query);
        mql.addEventListener("change", callback);
        return () => mql.removeEventListener("change", callback);
    };
    const getSnapshot = () => window.matchMedia(query).matches;
    return () => useSyncExternalStore(subscribe, getSnapshot, () => false);
}

// true nếu người dùng bật "giảm chuyển động" trong hệ điều hành.
export const usePrefersReducedMotion = createMediaQueryHook("(prefers-reduced-motion: reduce)");

// true nếu thiết bị có chuột (không phải màn hình cảm ứng).
export const useHasFinePointer = createMediaQueryHook("(hover: hover) and (pointer: fine)");
