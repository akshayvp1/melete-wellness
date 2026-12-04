import { PageHeader } from "@/components/shared/page-header";
import { CATEGORIES, INTERNSHIP_HEADER, type CategoryId } from "@/content/internship";
import { CategoryTabs } from "./category-tabs";
import { ClinicalProgramme } from "./clinical-programme";
import { ComingSoon } from "./coming-soon";

/** Online Psychology Internship Programme: header, track tabs and track content. */
export function InternshipProgramme() {
  const panels = Object.fromEntries(
    CATEGORIES.map(({ id, label }) => [
      id,
      id === "clinical" ? <ClinicalProgramme /> : <ComingSoon label={label} />,
    ])
  ) as Record<CategoryId, React.ReactNode>;

  return (
    <div className="bg-brand-mist">
      <PageHeader
        eyebrow={INTERNSHIP_HEADER.eyebrow}
        title={INTERNSHIP_HEADER.title}
        description={INTERNSHIP_HEADER.description}
      />
      <CategoryTabs panels={panels} />
    </div>
  );
}
