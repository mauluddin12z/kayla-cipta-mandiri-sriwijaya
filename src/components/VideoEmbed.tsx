import { TikTokEmbed } from "./TikTokEmbed";

export type VideoSource = {
  type: "youtube" | "tiktok";
  url: string;
  videoId?: string;
  title?: string;
};

interface VideoPlayerModalProps {
  isOpen: boolean;
  onClose: () => void;
  video: VideoSource | null;
}

export function VideoEmbed({
  video,
  className = "",
}: Readonly<{
  video: VideoSource;
  className?: string;
}>) {
  if (video.type === "youtube") {
    // Extract YouTube ID if needed or support full embed URL / watch URL / youtu.be
    let youtubeId = video.videoId;
    if (!youtubeId) {
      if (video.url.includes("youtu.be/")) {
        youtubeId = video.url.split("youtu.be/")[1]?.split("?")[0];
      } else if (video.url.includes("watch?v=")) {
        youtubeId = new URL(video.url).searchParams.get("v") || "";
      } else if (video.url.includes("/embed/")) {
        youtubeId = video.url.split("/embed/")[1]?.split("?")[0];
      }
    }

    return (
      <div
        className={`relative w-full aspect-video rounded-2xl overflow-hidden bg-black shadow-md ${className}`}
      >
        <iframe
          src={`https://www.youtube.com/embed/${youtubeId}?autoplay=0&rel=0`}
          title={video.title || "Video Kegiatan"}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 w-full h-full border-0"
        />
      </div>
    );
  }

  if (video.type === "tiktok") {
    return (
      <div className={`w-full ${className}`}>
        <TikTokEmbed url={video.url} videoId={video.videoId} />
      </div>
    );
  }

  return null;
}

