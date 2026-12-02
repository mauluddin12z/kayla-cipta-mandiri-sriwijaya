import { InstagramIcon, TikTokIcon } from "@/components/icons";
import { SOCIAL_LINKS } from "@/lib/constants";

const SOCIAL_LOGOS = {
  TikTok: TikTokIcon,
  Instagram: InstagramIcon,
};

export function SocialMediaSection() {
  return (
    <section
      id="media-sosial"
      aria-labelledby="social-media-heading"
      className="bg-white px-6 py-14 sm:py-20"
    >
      <div className="mx-auto flex max-w-295 flex-col gap-6">
        <h2
          id="social-media-heading"
          className="m-0 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[42px]"
        >
          Ikuti Kami di Media Sosial
        </h2>

        <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2">
          {SOCIAL_LINKS.map(({ label, handle, href }) => {
            const Logo = SOCIAL_LOGOS[label];

            return (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-[22px] border border-brand-border bg-brand-subtle p-5 text-brand-navy transition-colors hover:border-brand-blue-hover sm:p-6"
                >
                  <Logo className="size-10 shrink-0" />
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="text-lg font-extrabold group-hover:underline group-focus-visible:underline">
                      {label}
                    </span>
                    <span className="wrap-anywhere text-sm font-semibold text-brand-muted">
                      {handle}
                    </span>
                    <span className="sr-only"> (dibuka di tab baru)</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
