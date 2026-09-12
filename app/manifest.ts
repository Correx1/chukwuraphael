import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Chukwuraphael — Full-Stack Developer & Business Systems",
    short_name: "Chukwuraphael",
    description:
      "Portfolio of Chukwuraphael — Full-Stack Developer building robust business systems: e-commerce platforms, CRM, ERP, custom web applications, and workflow automations.",
    start_url: "/",
    display: "standalone",
    background_color: "#080808",
    theme_color: "#f59e0b",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
