"use client";

import { useEffect } from "react";

export default function TawkChat() {
  useEffect(() => {
    // Prevent duplicate loading
    if (document.getElementById("tawk-embed-script")) return;

    // @ts-expect-error - Global Tawk object
    window.Tawk_API = window.Tawk_API || {};
    // @ts-expect-error - Global Tawk load timestamp
    window.Tawk_LoadStart = new Date();

    // Move widget further inwards inside the dark container
    // @ts-expect-error - Global Tawk custom style offsets
    window.Tawk_API.customStyle = {
      visibility: {
        desktop: {
          position: "br",
          xOffset: 70,
          yOffset: 75,
        },
        mobile: {
          position: "br",
          xOffset: 24,
          yOffset: 30,
        },
      },
    };

    const script = document.createElement("script");
    script.id = "tawk-embed-script";
    script.async = true;
    script.src = "https://embed.tawk.to/6aaabce816f34c34482d26cf/1k2lf3ro2";
    script.charset = "UTF-8";
    script.setAttribute("crossorigin", "*");

    document.body.appendChild(script);
  }, []);

  return null;
}
