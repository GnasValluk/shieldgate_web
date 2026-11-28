import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ShieldGate",
    short_name: "ShieldGate",
    description:
      "Peripheral defense for Windows: scan removable drives, protect the registry, repair the damage.",
    start_url: "/vi",
    display: "standalone",
    background_color: "#060a08",
    theme_color: "#060a08",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
