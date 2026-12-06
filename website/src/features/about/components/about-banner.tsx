import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { PUBLIC_ROUTES } from "@/app/router/routes";
import { aboutAssets } from "../data/about-content";

/** Section 4 of the Figma About Us frame: the plum design-your-event banner. */
export function AboutBanner({ className = "" }: { className?: string }) {
  const { t } = useTranslation("common");

  return (
    <section
      aria-labelledby="about-banner-heading"
      className={`mx-auto w-full max-w-[1200px] px-4 pt-2 sm:px-6 xl:px-0 ${className}`}
    >
      <Link
        className="flex w-full flex-col justify-between overflow-hidden rounded-[25px] bg-banner-plum focus-visible:outline-mint-light lg:min-h-[251px] lg:flex-row lg:items-center lg:gap-6 xl:gap-[266px]"
        to={PUBLIC_ROUTES.eventDesign}
      >
        
        <span className="flex w-full flex-col items-center justify-center gap-8 px-6 py-8 text-right lg:mr-20 lg:w-[353.27px] lg:shrink-0 lg:px-0 lg:py-0">
          
          <span className="flex w-full flex-col   items-center gap-[21px]">

            <h2
              className="text-[30px] font-bold leading-[36px] text-white"
              id="about-banner-heading"
            >
              {t("about.figma.banner.title")}
            </h2>
            <span className="text-[16px] font-normal leading-[24px] text-banner-rose">
              <span className="block">{t("about.figma.banner.line1")}</span>
              <span className="block">{t("about.figma.banner.line2")}</span>
            </span>


          </span>

          <span className="inline-flex  h-[45px] w-[184px] items-center justify-center gap-2.5 rounded-[20px] border border-white px-2.5 text-[18px] font-normal leading-[26px] text-white">
            {t("about.figma.banner.cta")}
            <ArrowLeft
              aria-hidden="true"
              className="size-[18px] ltr:rotate-180"
            />
            
          </span>

        </span>

        <span className="relative block h-[220px] w-full shrink-0 overflow-hidden lg:h-[251px] lg:w-[415px] lg:rounded-[15px]">
          <img
            alt={t("about.figma.alts.lanterns")}
            className="size-full object-cover"
            height={279}
            src={aboutAssets.lanterns}
            width={512}
          />
          {/* <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-l from-[rgba(90,22,52,0)] to-banner-plum opacity-60"
          /> */}
        </span>

      </Link>
    </section>
  );
}
