import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import { AppImage } from "@/shared/components/app-image";
import { Button } from "@/shared/components/button";
import { PUBLIC_ROUTES } from "@/app/router/routes";

const smoothEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

const HERO_GENRES = [
  { id: "african", iconSrc: "/images/home/hero/genres/african.svg" },
  { id: "european", iconSrc: "/images/home/hero/genres/european.svg" },
  { id: "latin", iconSrc: "/images/home/hero/genres/latin.svg" },
  { id: "asian", iconSrc: "/images/home/hero/genres/asian.svg" },
  { id: "arab", iconSrc: "/images/home/hero/genres/arab.svg" },
] as const;

/** Full-bleed hero with right-aligned copy from the Figma home frame. */
export function HomeHero() {
  const { t } = useTranslation("common");
  const navigate = useNavigate();

  return (
    <section
      aria-labelledby="home-hero-title"
      className="relative isolate w-full overflow-hidden bg-[#032c34]"
    >
      <AppImage
        alt={t("home.hero.imageAlt")}
        className="absolute inset-0 -z-20 size-full object-cover"
        height={936}
        loading="eager"
        src="/images/home/hero/celebration-hero.png"
        width={1680}
      />

      <div className="relative mx-auto flex min-h-[520px] w-full max-w-[1200px] items-center justify-center px-4 pb-14 pt-28 sm:min-h-[600px] sm:px-6 lg:min-h-[620px] lg:px-8 lg:pb-16 lg:pt-32 xl:items-start xl:justify-start xl:px-0 xl:pb-0 xl:pt-[160px]">
        <motion.div
          className="flex w-full max-w-[440px] flex-col items-start gap-9 text-start xl:gap-[52px]"
          transition={{ duration: 0.7, ease: smoothEase }}
          viewport={{ amount: 0.3, once: false }}
          whileInView={{ opacity: [0, 1], y: [40, 0] }}
        >
          <div className="flex w-full flex-col items-start gap-6 xl:gap-[24px]">
            <div className="flex w-full flex-col items-start gap-5 sm:gap-7 xl:gap-[28px]">
              <h1
                className="relative w-full text-[clamp(2rem,4.2vw,2.8rem)] leading-[1.25] font-bold tracking-[0.03em] text-white"
                id="home-hero-title"
                >
                <h1 className="text-sm font-light">{t("home.hero.title")}</h1>
                {t("home.hero.titleFirst")} {t("home.hero.titleSecondLead")}
                <span className="text-[#37BEB8]">
                  {t("home.hero.titleSecondAccent")}
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[12px] xl:block"
                >
                  <AppImage
                    alt=""
                    aria-hidden="true"
                    className="absolute start-0 bottom-[2px] h-[5px] w-[115px]"
                    height={5}
                    src="/images/home/hero/genres/line1.svg"
                    width={115}
                  />
                  <AppImage
                    alt=""
                    aria-hidden="true"
                    className="absolute start-[8px] -bottom-[2px] h-[5px] w-[101px]"
                    height={5}
                    src="/images/home/hero/genres/line2.svg"
                    width={101}
                  />
                </span>
              </h1>

              <p className="hero-subtitle-wip w-full text-[18px] leading-7 tracking-[0.03em] text-white sm:text-[20px] sm:leading-[32px]">
                {t("home.hero.subtitle")}
              </p>
            </div>

            <ul className="flex w-full flex-wrap items-center gap-x-[18px] gap-y-3 sm:gap-x-[26px]">
              {HERO_GENRES.map((genre, index) => (
                <li
                  className="flex items-center gap-x-[18px] sm:gap-x-[26px]"
                  key={genre.id}
                >
                  {" "}
                  {index > 0 && (
                    <span
                      aria-hidden="true"
                      className="hidden h-[23px] w-px shrink-0 bg-white/70 sm:block"
                    />
                  )}
                  <span className="flex min-w-8 shrink-0 flex-col items-center gap-[9px]">
                    <AppImage
                      alt=""
                      aria-hidden="true"
                      className="size-[22px] object-contain"
                      height={24}
                      src={genre.iconSrc}
                      width={24}
                    />

                    <span className="whitespace-nowrap text-[14px] leading-[1.2] font-normal text-white sm:text-[16px]">
                      {t(`home.hero.genres.${genre.id}`)}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex w-full flex-wrap items-center justify-start gap-3 xl:gap-[12px]">
          
            <Button
              onClick={() => navigate(PUBLIC_ROUTES.eventDesign)}
              variant="heroPrimary"
            >
              {t("home.hero.cta")}
            </Button>
              <Button
              onClick={() => navigate(PUBLIC_ROUTES.contact)}
              variant="heroOutline"
            >
              {t("home.hero.contactCta")}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
