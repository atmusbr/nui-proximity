import isBrowser from "@utils/isBrowser";

if (import.meta.env.DEV && isBrowser()) {
  const RESOURCE = "proximity";
  const BACKGROUND_URL = "https://cdn.atmus.dev.br/background-blur.jpg";
  const FAVICON_URL = "https://cdn.atmus.dev.br/favicon.png";

  if (typeof window.GetParentResourceName !== "function") {
    window.GetParentResourceName = () => RESOURCE;
  }

  const realFetch = window.fetch.bind(window);
  window.fetch = async (input, init) => {
    const url = typeof input === "string" ? input : input?.url ?? "";
    if (!new RegExp(`^https?://(?:${RESOURCE}|vrp|nui-fallback)/`).test(url)) {
      return realFetch(input, init);
    }
    return new Response(JSON.stringify({}), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  };

  const applyAssets = () => {
    let icon = document.querySelector("link[rel~='icon']");
    if (!icon) {
      icon = document.createElement("link");
      icon.rel = "icon";
      document.head.appendChild(icon);
    }
    icon.href = FAVICON_URL;
    document.body.style.background = `url("${BACKGROUND_URL}") center / cover no-repeat`;
  };
  if (document.body) applyAssets();
  else document.addEventListener("DOMContentLoaded", applyAssets);

  const send = (Action, Payload) =>
    window.postMessage({ Action, Payload }, "*");
  const sample = [
    { id: "shop", x: 0.42, y: 0.48, state: "close", label: "Interagir", label2: "Abrir", label3: "Sair" },
    { id: "marker", x: 0.68, y: 0.34, state: "open" },
  ];
  window.nui = { send, update: (next = sample) => send("update", next) };
  setTimeout(() => send("update", sample), 50);
}
