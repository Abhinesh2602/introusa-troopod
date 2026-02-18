declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: (...args: unknown[]) => void;
  }
}

const PIXEL_ID = "2313539855772794";
let isInitialized = false;

const loadPixelScript = () => {
  if (document.getElementById("meta-pixel-script")) return;

  const script = document.createElement("script");
  script.id = "meta-pixel-script";
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);
};

export const initMetaPixel = () => {
  if (typeof window === "undefined" || typeof document === "undefined" || isInitialized) return;

  if (!window.fbq) {
    const fbq = function (...args: unknown[]) {
      (fbq as unknown as { callMethod?: (...params: unknown[]) => void; queue: unknown[] }).callMethod
        ? (fbq as unknown as { callMethod: (...params: unknown[]) => void }).callMethod(...args)
        : (fbq as unknown as { queue: unknown[] }).queue.push(args);
    } as unknown as ((...args: unknown[]) => void) & {
      push: (...args: unknown[]) => void;
      loaded: boolean;
      version: string;
      queue: unknown[];
      callMethod?: (...args: unknown[]) => void;
    };

    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.queue = [];
    window.fbq = fbq;
    if (!window._fbq) window._fbq = fbq;
  }

  loadPixelScript();
  window.fbq?.("init", PIXEL_ID);
  isInitialized = true;
};

export const trackMetaPageView = () => {
  initMetaPixel();
  window.fbq?.("track", "PageView");
};

