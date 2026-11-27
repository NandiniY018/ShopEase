import { useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const scrollPositionsByLocationKey = new Map();

function ScrollRestoration() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const currentLocationKeyRef = useRef(location.key);
  const previousLocationRef = useRef(null);

  useLayoutEffect(() => {
    const previousLocation = previousLocationRef.current;

    if (previousLocation?.key === location.key) {
      return;
    }

    const savedPosition = scrollPositionsByLocationKey.get(location.key);
    currentLocationKeyRef.current = location.key;
    previousLocationRef.current = location;

    if (navigationType === "POP" && savedPosition) {
      window.scrollTo({
        left: savedPosition.left,
        top: savedPosition.top,
        behavior: "instant",
      });
    } else if (location.hash) {
      const targetId = decodeURIComponent(location.hash.slice(1));
      document.getElementById(targetId)?.scrollIntoView();
    } else if (
      !previousLocation ||
      previousLocation.pathname !== location.pathname
    ) {
      window.scrollTo({ left: 0, top: 0, behavior: "instant" });
    }
  }, [location, navigationType]);

  useLayoutEffect(() => {
    const previousScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    return () => {
      window.history.scrollRestoration = previousScrollRestoration;
    };
  }, []);

  useLayoutEffect(() => {
    const saveCurrentScrollPosition = () => {
      scrollPositionsByLocationKey.set(currentLocationKeyRef.current, {
        left: window.scrollX,
        top: window.scrollY,
      });
    };

    window.addEventListener("scroll", saveCurrentScrollPosition, {
      passive: true,
    });
    window.addEventListener("pagehide", saveCurrentScrollPosition);

    return () => {
      window.removeEventListener("scroll", saveCurrentScrollPosition);
      window.removeEventListener("pagehide", saveCurrentScrollPosition);
    };
  }, []);

  return null;
}

export default ScrollRestoration;
