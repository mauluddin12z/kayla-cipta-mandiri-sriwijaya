"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ACTIVITIES } from "@/lib/constants";
import { CalendarIcon, PlayIcon } from "@/components/icons";

const INITIAL_VISIBLE_COUNT = 4;

export function ActivitiesSection() {
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);

  const totalCount = ACTIVITIES.length;
  const visibleActivities = ACTIVITIES.slice(0, visibleCount);
  const hasMore = visibleCount < totalCount;
  const canCollapse = totalCount > INITIAL_VISIBLE_COUNT && !hasMore;

  return (
    <section
      id="kegiatan"
      tabIndex={-1}
      aria-labelledby="activities-heading"
      className="bg-brand-subtle px-6 py-14 sm:py-20"
    >
      <div className="max-w-295 mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2
            id="activities-heading"
            className="m-0 text-3xl sm:text-4xl lg:text-[42px] leading-tight font-extrabold tracking-tight text-brand-navy"
          >
            Kegiatan &amp; Dokumentasi
          </h2>
          <a
            href="#kontak"
            className="btn self-start sm:self-auto inline-flex items-center bg-brand-blue-hover hover:bg-brand-navy text-white font-bold text-sm px-6 py-3.5 rounded-full shadow-md whitespace-nowrap transition-colors"
          >
            Hubungi Kami
          </a>
        </div>

        <div
          id="daftar-kegiatan"
          className="grid grid-cols-1 md:grid-cols-2 gap-7 items-stretch"
        >
          {visibleActivities.map((item) => {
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
                className="group relative bg-white rounded-[24px] overflow-hidden flex flex-col shadow-sm hover:shadow-md border border-brand-border focus-within:ring-2 focus-within:ring-brand-blue-hover focus-within:ring-offset-2 transition-shadow"
              >
                {/* Media Container (Landscape Image or Video preview card) */}
                <div className="relative w-full aspect-16/9 bg-brand-subtle overflow-hidden">
                  <Image
                    src={thumbnailSrc}
                    alt=""
                    fill
                    style={{ objectPosition: item.imagePosition }}
                    className="object-cover object-center motion-safe:group-hover:scale-105 motion-safe:transition-transform duration-500 ease-out"
                    sizes="(max-width: 767px) 100vw, (max-width: 1280px) 50vw, 576px"
                  />

                  {/* Subtle dark gradient overlay to make text/badges pop */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

                  {/* Category Badge on top-left */}
                  <div className="absolute top-4 left-4">
                    <span className="inline-block bg-brand-navy/90 backdrop-blur-sm text-brand-yellow font-extrabold text-xs px-3.5 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
                      {item.category}
                    </span>
                  </div>

                  {/* Video Badge on top-right if mediaType is video */}
                  {isVideo && (
                    <div className="absolute top-4 right-4 bg-black/75 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                      {isTikTok
                        ? "Video TikTok"
                        : isYouTube
                          ? "Video YouTube"
                          : "Video"}
                    </div>
                  )}

                  {/* Centered Play Button Overlay if mediaType is video */}
                  {isVideo && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center pointer-events-none"
                    >
                      <div className="w-14 h-14 rounded-full bg-brand-yellow/90 group-hover:bg-brand-yellow text-brand-navy flex items-center justify-center shadow-lg">
                        <PlayIcon className="w-6 h-6 ml-0.5 text-brand-navy" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 gap-4">
                  <div className="flex flex-col gap-2.5">
                    {item.date && (
                      <div className="flex items-center gap-2 text-sm font-bold text-brand-blue-hover">
                        <CalendarIcon
                          aria-hidden="true"
                          className="w-3.5 h-3.5"
                        />
                        <span>{item.date}</span>
                      </div>
                    )}

                    {/* Title */}
                    <h3 className="m-0 text-lg sm:text-[19px] font-extrabold leading-snug text-brand-navy group-hover:text-brand-blue-hover transition-colors">
                      <Link
                        href={`/kegiatan/${item.slug}`}
                        className="text-inherit underline-offset-4 hover:underline focus-visible:underline after:absolute after:inset-0 after:content-['']"
                      >
                        {item.title}
                      </Link>
                    </h3>

                    {/* Excerpt */}
                    <p className="m-0 text-base leading-relaxed text-brand-muted">
                      {item.excerpt}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* View More / View Less Controls */}
        {totalCount > INITIAL_VISIBLE_COUNT && (
          <div className="flex flex-col items-center gap-3 pt-2">
            <p className="m-0 text-sm font-semibold text-brand-muted">
              Menampilkan {visibleActivities.length} dari {totalCount} kegiatan
            </p>

            {hasMore ? (
              <button
                type="button"
                aria-controls="daftar-kegiatan"
                onClick={() =>
                  setVisibleCount((prev) =>
                    Math.min(prev + INITIAL_VISIBLE_COUNT, totalCount),
                  )
                }
                className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 rounded-full border-2 border-brand-navy bg-white px-7 py-3.5 text-sm font-extrabold text-brand-navy shadow-sm transition-all hover:-translate-y-0.5 hover:bg-brand-navy hover:text-white motion-reduce:hover:translate-y-0 sm:text-base"
              >
                <span>Lihat Lebih Banyak</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="size-4.5"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
            ) : (
              canCollapse && (
                <button
                  type="button"
                  aria-controls="daftar-kegiatan"
                  onClick={() => setVisibleCount(INITIAL_VISIBLE_COUNT)}
                  className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 rounded-full border-2 border-brand-border bg-white px-7 py-3.5 text-sm font-bold text-brand-navy transition-colors hover:border-brand-navy hover:bg-brand-subtle sm:text-base"
                >
                  <span>Tampilkan Lebih Sedikit</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="size-4.5"
                  >
                    <polyline points="18 15 12 9 6 15" />
                  </svg>
                </button>
              )
            )}
          </div>
        )}
      </div>
    </section>
  );
}
