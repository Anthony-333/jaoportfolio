import { personalProjects, workProjects } from "@/lib/data";
import { ProjectCarousel } from "./project-carousel";
import { Reveal } from "./reveal";
import { card, Section } from "./sections";

export function Projects() {
  return (
    <>
      <Section id="projects" eyebrow="Selected projects" title={<>A closer look at <span className="text-muted">recent work</span></>}>
        <Reveal>
          <ProjectCarousel cardClass={card} projects={workProjects} label="Work projects" showFilters />
        </Reveal>
      </Section>
      <Section id="personal-projects" eyebrow="Personal Projects" title={<>Things I build <span className="text-muted">on my own</span></>}>
        <Reveal>
          <ProjectCarousel cardClass={card} projects={personalProjects} label="Personal projects" />
        </Reveal>
      </Section>
    </>
  );
}
