import { Card, CardContent } from "@/components/ui/card";

import { learningSkills } from "./landing-data";
import { SectionHeading } from "./SectionHeading";

export function SkillsSection() {
  return (
    <section className="bg-[#eaf0ff] py-14 sm:py-16 lg:py-20">
      <div className="container-shell grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:gap-10">
        <SectionHeading
          eyebrow="Skills that travel"
          title="They play. They practise. They flourish."
          copy="Connect each joyful activity with the abilities it quietly builds."
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {learningSkills.map((skill, index) => (
            <Card
              data-reveal
              key={skill}
              className="border border-[#dbe2ec] bg-white shadow-[0_8px_22px_rgba(30,41,59,.06)]"
            >
              <CardContent className="p-3 sm:p-4">
                <span className="grid size-9 place-items-center rounded-full bg-[#ffd54a] font-heading font-semibold text-[#1e293b]">
                  {index + 1}
                </span>
                <p className="mt-4 text-sm font-black leading-5 sm:mt-5 sm:text-base">{skill}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
