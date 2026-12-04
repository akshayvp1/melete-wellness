import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { LEADERS } from "@/content/about";
import { LeaderCard } from "./leader-card";

/** "Meet The Leaders" team section. */
export function Leadership() {
  return (
    <Section>
      <SectionHeading
        title={
          <>
            Meet The <span className="text-brand">Leaders</span>
          </>
        }
      />
      <div className="mt-12 grid items-start gap-12 lg:grid-cols-2">
        {LEADERS.map((leader, i) => (
          <Reveal key={leader.name} index={i}>
            <LeaderCard leader={leader} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
