"use client";

interface TikTokEmbedProps {
  url: string;
  videoId?: string;
}

export function TikTokEmbed({ url, videoId }: Readonly<TikTokEmbedProps>) {
  // Extract video ID from URL if not explicitly provided
  const resolvedVideoId =
    videoId || url.split("/video/")[1]?.split("?")[0]?.split("/")[0] || "";

  return (
    <div className="w-full flex flex-col items-center justify-center my-2">
      {/* 
        Using TikTok Official Video Player iframe (https://www.tiktok.com/player/v1/{id})
        - Directly renders without loading heavy third-party tracker scripts (embed.js).
        - Immune to "overload-protect triggered" rate limiting caused by bot-checks on embed.js.
      */}
      {resolvedVideoId ? (
        <div className="relative w-full max-w-[360px] aspect-[9/16] rounded-2xl overflow-hidden shadow-xl bg-black border border-brand-border">
          <iframe
            src={`https://www.tiktok.com/player/v1/${resolvedVideoId}?autoplay=0&music_info=1&description=1`}
            title="TikTok Video Player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 w-full h-full border-0"
          />
        </div>
      ) : null}

      {/* Direct link button fallback for seamless mobile app opening */}
      <div className="mt-3">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs font-bold text-brand-navy hover:text-brand-blue bg-white border border-brand-border hover:border-brand-blue px-4 py-2 rounded-full shadow-xs transition-colors no-underline"
        >
          <span>Buka di Aplikasi TikTok</span>
          <svg
            className="w-3.5 h-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
        </a>
      </div>
    </div>
  );
}
