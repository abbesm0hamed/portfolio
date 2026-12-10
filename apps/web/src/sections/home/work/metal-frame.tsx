import { MetalFx } from "metal-fx";
import { useEffect, useRef, useState } from "react";

const SHADER_REFERENCE_WIDTH = 140;
const SHADER_REFERENCE_HEIGHT = 40;
const SHADER_ZOOM = 2;

export function WorkMetalFrame() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [shaderScale, setShaderScale] = useState(SHADER_ZOOM);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    const updateTheme = () => {
      setTheme(root.classList.contains("dark") ? "dark" : "light");
    };
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(motionQuery.matches);
    const observer = new MutationObserver(updateTheme);
    // Metal's default sampling is sized for a button. Zoom into the texture
    // for a full section so its transparent edges don't erase the rim.
    const resizeObserver = new ResizeObserver(([entry]) => {
      if (!entry) {
        return;
      }
      const { width, height } = entry.contentRect;
      setShaderScale(
        Math.max(
          width / SHADER_REFERENCE_WIDTH,
          height / SHADER_REFERENCE_HEIGHT,
          1
        ) * SHADER_ZOOM
      );
    });

    updateTheme();
    updateMotion();
    observer.observe(root, { attributeFilter: ["class"] });
    motionQuery.addEventListener("change", updateMotion);
    if (frameRef.current) {
      resizeObserver.observe(frameRef.current);
    }

    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
      motionQuery.removeEventListener("change", updateMotion);
    };
  }, []);

  return (
    <div aria-hidden="true" className="work-metal-frame">
      <MetalFx
        ref={frameRef}
        preset="chromatic"
        theme={theme}
        strength={1}
        shaderScale={shaderScale}
        ringCssPx={2}
        borderRadius={0}
        innerShadow
        normalizeHostStyles={false}
        paused={reducedMotion}
        disableGlow
        style={{ background: "transparent", height: "100%", width: "100%" }}
      >
        <span />
      </MetalFx>
    </div>
  );
}
