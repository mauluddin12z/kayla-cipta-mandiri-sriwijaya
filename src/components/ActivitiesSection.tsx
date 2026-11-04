import Image from "next/image";
import Link from "next/link";
import { ACTIVITIES } from "@/lib/constants";
import { CalendarIcon, ArrowRightIcon, PlayIcon } from "@/components/icons";

export function ActivitiesSection() {
  return (
    <section
      id="kegiatan"
      aria-labelledby="activities-heading"
      className="bg-brand-subtle px-6 py-20"
    >
      <div className="max-w-295 mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col gap-3 max-w-180">
            <span className="text-[13px] font-extrabold text-brand-blue tracking-wider uppercase">
              Dokumentasi &amp; Video Terkini
            </span>
            <h2
              id="activities-heading"
              className="m-0 text-3xl sm:text-4xl lg:text-[42px] leading-tight font-extrabold tracking-tight text-brand-navy"
            >
              Kegiatan &amp; Dokumentasi Lembaga
            </h2>
          </div>
          <a
            href="#kontak"
            className="btn self-start sm:self-auto inline-flex items-center gap-2 bg-brand-blue hover:bg-brand-blue-hover text-white font-bold text-sm px-6 py-3.5 rounded-full shadow-md whitespace-nowrap transition-all"
          >
            Hubungi Kami
            <ArrowRightIcon className="w-4 h-4" />
          </a>
        </div>

        {/* 3-Column Grid for Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
          {ACTIVITIES.map((item) => {
            const isVideo = item.mediaType === "video" && Boolean(item.video);
            const isTikTok = item.video?.type === "tiktok";
            const isYouTube = item.video?.type === "youtube";
            const thumbnailSrc =
              item.image ||
              (item.video?.type === "youtube" && item.video?.videoId
                ? `https://img.youtube.com/vi/${item.video.videoId}/hqdefault.jpg`
                : "/activities/workshop.jpg");

            return (
              <article
                key={item.id}
                className="group bg-white rounded-[24px] overflow-hidden flex flex-col shadow-sm hover:shadow-xl border border-brand-border hover:border-brand-blue/50 transition-all duration-300"
              >
                {/* Media Container (Landscape Image or Video preview card) */}
                <Link
                  href={`/kegiatan/${item.slug}`}
                  className="relative w-full aspect-16/10 bg-brand-subtle overflow-hidden block"
                >
                  <Image
                    src={thumbnailSrc}
                    alt={item.title}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />

                  {/* Subtle dark gradient overlay to make text/badges pop */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

                  {/* Category Badge on top-left */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="inline-block bg-brand-navy/90 backdrop-blur-sm text-brand-yellow font-extrabold text-xs px-3.5 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
                      {item.category}
                    </span>
                  </div>

                  {/* Video Badge on top-right if mediaType is video */}
                  {isVideo && (
                    <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 bg-black/75 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                      <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                      <span>{isTikTok ? "TikTok Video" : isYouTube ? "YouTube Video" : "Video"}</span>
                    </div>
                  )}

                  {/* Centered Play Button Overlay if mediaType is video */}
                  {isVideo && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-14 h-14 rounded-full bg-brand-yellow/90 group-hover:bg-brand-yellow text-brand-navy flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
                        <PlayIcon className="w-6 h-6 ml-0.5 text-brand-navy" />
                      </div>
                    </div>
                  )}
                </Link>

                {/* Card Body */}
                <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 gap-4">
                  <div className="flex flex-col gap-2.5">
                    {/* Meta date */}
                    <div className="flex items-center gap-2 text-xs font-bold text-brand-blue">
                      <CalendarIcon className="w-3.5 h-3.5" />
                      <span>{item.date}</span>
                    </div>

                    {/* Title */}
                    <h3 className="m-0 text-lg sm:text-[19px] font-extrabold leading-snug text-brand-navy group-hover:text-brand-blue transition-colors line-clamp-2">
                      <Link
                        href={`/kegiatan/${item.slug}`}
                        className="no-underline text-inherit hover:underline"
                      >
                        {item.title}
                      </Link>
                    </h3>

                    {/* Excerpt */}
                    <p className="m-0 text-sm leading-relaxed text-brand-muted font-normal line-clamp-3">
                      {item.excerpt}
                    </p>
                  </div>

                  {/* Card Footer Link */}
                  <div className="pt-4 border-t border-brand-border flex items-center justify-between">
                    <Link
                      href={`/kegiatan/${item.slug}`}
                      className="text-xs font-bold text-brand-navy group-hover:text-brand-blue transition-colors inline-flex items-center gap-1.5 no-underline"
                    >
                      {isVideo ? "Tonton & Baca Selengkapnya" : "Baca selengkapnya"}
                      <ArrowRightIcon className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
