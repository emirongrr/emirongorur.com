import { useTranslation } from "../../i18n";
import AboutMeSectionBase from "./AboutMeSectionBase";

export const AboutMeSection = async ({
  lng,
  headingLevel = "h2",
}: {
  lng: string;
  headingLevel?: "h1" | "h2";
}) => {
  const { i18n } = await useTranslation(lng, "about");
  const t = i18n.getFixedT(lng, "about");

  return (
    <AboutMeSectionBase
      title={t("aboutTitle")}
      content={t("aboutContent")}
      resumeNotice={t("resumeNotice")}
      technologiesSkills={t("technologiesSkills")}
      headingLevel={headingLevel}
    />
  );
};
