"use client";

import { useEffect, useRef } from "react";

interface TikTokEmbedProps {
  url: string;
  videoId?: string;
}

export function TikTokEmbed({ url, videoId }: Readonly<TikTokEmbedProps>) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Extract video ID if not provided explicitly
  const resolvedVideoId = videoId || url.split("/video/")[1]?.split("?")[0] || "";

  useEffect(() => {
    // Check if TikTok script already exists
    const scriptId = "tiktok-embed-script";
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;

    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://www.tiktok.com/embed.js";
      script.async = true;
      document.body.appendChild(script);
    } else if ((window as unknown as { tiktok?: { loadEmbeds?: () => void } }).tiktok?.loadEmbeds) {
      // If script is already loaded, re-trigger scanning
      (window as unknown as { tiktok: { loadEmbeds: () => void } }).tiktok.loadEmbeds();
    }
  }, [url]);

  return (
    <div
      ref={containerRef}
      className="w-full flex justify-center items-center overflow-hidden my-2"
    >
      <blockquote
        className="tiktok-embed"
        cite={url}
        data-video-id={resolvedVideoId}
        style={{ maxWidth: "605px", minWidth: "288px", margin: "0 auto" }}
      >
        <section>
          <a target="_blank" rel="noopener noreferrer" href={url}>
            Lihat Video di TikTok
          </a>
        </section>
      </blockquote>
    </div>
  );
}

