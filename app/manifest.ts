import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Chukwuraphael — Web Developer & IT / Technical support specialist",
    short_name: "Chukwuraphael",
    description:
      "Portfolio of Chukwuraphael — Web Developer & IT / Technical support specialist building robust business systems: e-commerce platforms, CRM, ERP, custom web applications, and workflow automations.",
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
