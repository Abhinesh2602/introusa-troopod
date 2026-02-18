declare global {
  interface FbqFunction {
    (...args: unknown[]): void;
    callMethod?: (...args: unknown[]) => void;
    push?: (...args: unknown[]) => void;
    loaded?: boolean;
    version?: string;
    queue?: unknown[][];
  }

  interface Window {
    fbq?: FbqFunction;
    _fbq?: FbqFunction;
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
    const fbq: FbqFunction = (...args: unknown[]) => {
      if (fbq.callMethod) {
        fbq.callMethod(...args);
        return;
      }
      if (!fbq.queue) {
        fbq.queue = [];
      }
      fbq.queue.push(args);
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

export const trackMetaEvent = (eventName: string, params?: Record<string, string | number | boolean>) => {
  initMetaPixel();
  if (params) {
    window.fbq?.("track", eventName, params);
    return;
  }
  window.fbq?.("track", eventName);
};
