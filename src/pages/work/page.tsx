import { WorkFilter } from "@/components/shared/work-filter";
import { PageHero } from "@/components/shared/page-hero";
import { siteStyles } from "@/config/styles";

export default function WorkPage() {
  return <><PageHero backLink={{ href: "/", label: "Back to home" }} visual="work" eyebrow="Illustrative concepts" title={<>Thinking, made visible.</>}><p>These concepts explore how we might approach different business challenges. They are illustrative examples, not completed client projects or verified results.</p></PageHero><section className={`${siteStyles.pageSection} page-section`}><div className={siteStyles.container}><WorkFilter/></div></section></>;
}
