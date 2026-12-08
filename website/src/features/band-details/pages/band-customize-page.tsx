import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router";
import { useTranslation } from "react-i18next";
import { Reveal } from "@/shared/components/motion";
import { NotFoundPage } from "@/shared/components/feedback/not-found-page";
import { getBandOccasionRoute } from "@/app/router/routes";
import { CUSTOMIZE_DEDICATION_MAX_LENGTH } from "../data/band-customize-content";
import { useBandCustomizeData } from "../hooks/use-band-customize-data";
import { useBandDetailResult } from "../hooks/use-band-detail";
import { useBookingDraftStore } from "../store/booking-draft-store";
import { BandAddonsSection } from "../components/band-addons-section";
import {
  BandDetailError,
  BandDetailLoading,
} from "../components/band-detail-status";
import { BandCustomizeHero } from "@/shared/components/band-customize-hero";
import { BandCustomizeSummary } from "../components/band-customize-summary";
import { BandNextCta } from "../components/band-next-cta";
import { BandSongSelectionSection } from "../components/band-song-selection-section";
import { BandSpecialRequestSection } from "../components/band-special-request-section";
import { BandStepper } from "../components/band-stepper";

export function BandCustomizePage() {
  const { bandId } = useParams<{ bandId: string }>();
  const { t } = useTranslation("common");
  const { detail, isError, isLoading, refetch } = useBandDetailResult(bandId);
  const { addons, songs } = useBandCustomizeData(detail);
  const setCustomizeDraft = useBookingDraftStore((state) => state.setCustomize);
  const [songSelection, setSongSelection] = useState<Set<string> | null>(null);
  const [playingSongId, setPlayingSongId] = useState<string | null>(null);
  const [customAudioName, setCustomAudioName] = useState<string | null>(null);
  const [customAudioUrl, setCustomAudioUrl] = useState<string | null>(null);
  const [dedication, setDedication] = useState("");
  const [addonSelection, setAddonSelection] = useState<Set<string> | null>(
    null,
  );

  const hasApiSongs = (detail?.apiSongs?.length ?? 0) > 0;
  const hasApiAddons = (detail?.apiAddons?.length ?? 0) > 0;

  // Backend ids differ from the design ids, so derive the initial selection
  // from whichever list is actually rendered. A user toggle then takes over.
  const defaultSongIds = useMemo(
    () =>
      hasApiSongs
        ? new Set(songs.slice(0, 2).map((song) => song.id))
        : new Set(["ya-sham", "dabke-shamiya"]),
    [hasApiSongs, songs],
  );
  const defaultAddonIds = useMemo(
    () =>
      hasApiAddons
        ? new Set(addons.slice(0, 1).map((addon) => addon.id))
        : new Set(["stage-lighting"]),
    [addons, hasApiAddons],
  );

  const selectedSongIds = songSelection ?? defaultSongIds;
  const selectedAddonIds = addonSelection ?? defaultAddonIds;

  useEffect(() => {
    setCustomizeDraft({
      bandId: detail?.backendId ?? null,
      customAudioName,
      dedication,
      selectedAddonIds: [...selectedAddonIds],
      selectedSongIds: [...selectedSongIds],
    });
  }, [
    customAudioName,
    dedication,
    detail?.backendId,
    selectedAddonIds,
    selectedSongIds,
    setCustomizeDraft,
  ]);

  const addonsTotal = useMemo(
    () =>
      addons
        .filter((addon) => selectedAddonIds.has(addon.id))
        .reduce((sum, addon) => sum + addon.price, 0),
    [addons, selectedAddonIds],
  );

  if (isLoading) {
    return <BandDetailLoading />;
  }

  if (isError) {
    return <BandDetailError onRetry={refetch} />;
  }

  if (!detail) {
    return <NotFoundPage />;
  }

  const toggleSong = (id: string) => {
    setSongSelection((current) => {
      const next = new Set(current ?? defaultSongIds);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAddon = (id: string) => {
    setAddonSelection((current) => {
      const next = new Set(current ?? defaultAddonIds);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleCustomAudio = (file: File | null) => {
    if (customAudioUrl) URL.revokeObjectURL(customAudioUrl);
    if (!file) {
      setCustomAudioName(null);
      setCustomAudioUrl(null);
      if (playingSongId === "custom") setPlayingSongId(null);
      return;
    }
    setCustomAudioName(file.name);
    setCustomAudioUrl(URL.createObjectURL(file));
  };

  return (
    <div className="min-h-full" dir="rtl">
      <div className="mx-auto w-full max-w-[1440px] px-4 pb-16 sm:px-6 lg:px-8 xl:px-[105px]">
        <Reveal className="pt-10 sm:pt-14" distance={16}>
          <BandStepper currentStep="details" />
        </Reveal>

        <Reveal className="mt-10 sm:mt-12" distance={24}>
          <BandCustomizeHero
            eyebrow={t('bandDetails.customize.heroEyebrow')}
            subtitle={t('bandDetails.customize.heroDescription')}
            title={t('bandDetails.customize.heroTitle')}
            titleAccent={t('bandDetails.customize.heroTitleEmphasis')}
          />
        </Reveal>

        <div className="mt-10 grid gap-6 xl:mt-14 xl:grid-cols-[minmax(0,1fr)_324px] xl:items-start xl:gap-8">
          <Reveal className="xl:sticky xl:top-6 xl:order-2" distance={20}>
            <BandCustomizeSummary
              addons={addons}
              addonsTotal={addonsTotal}
              selectedAddonIds={selectedAddonIds}
              selectedSongsCount={
                selectedSongIds.size + (customAudioName ? 1 : 0)
              }
            />
          </Reveal>

          <div className="space-y-6 xl:order-1 xl:space-y-8">
            <Reveal distance={24}>
              <BandSongSelectionSection
                customAudioName={customAudioName}
                customAudioUrl={customAudioUrl}
                onCustomAudioChange={handleCustomAudio}
                onPlayToggle={(id) =>
                  setPlayingSongId((current) => (current === id ? null : id))
                }
                onToggleSong={toggleSong}
                playingSongId={playingSongId}
                selectedSongIds={selectedSongIds}
                songs={songs}
              />
            </Reveal>

            <Reveal distance={24}>
              <BandSpecialRequestSection
                maxLength={CUSTOMIZE_DEDICATION_MAX_LENGTH}
                onChange={setDedication}
                value={dedication}
              />
            </Reveal>
            <Reveal className="mt-10 sm:mt-14" distance={24}>
              <BandAddonsSection
                addons={addons}
                onToggleAddon={toggleAddon}
                selectedAddonIds={selectedAddonIds}
              />
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-10 sm:mt-14" distance={16}>
          <BandNextCta
            label={t("bandDetails.next")}
            to={getBandOccasionRoute(detail.id)}
          />
        </Reveal>
      </div>
    </div>
  );
}
