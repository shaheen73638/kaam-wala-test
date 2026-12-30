// Map hamare apne pate se (kisi aur ke CDN se nahi), aur Urdu naam jure hue.
export * from "./maplibre-gl.mjs";
import { setRTLTextPlugin, setWorkerUrl } from "./maplibre-gl.mjs";
setWorkerUrl(new URL("./maplibre-gl-worker.mjs", import.meta.url).href);
setRTLTextPlugin(new URL("./mapbox-gl-rtl-text.js", import.meta.url).href, true);
