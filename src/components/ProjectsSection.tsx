import {
  useEffect,
  useRef,
  type CSSProperties,
} from "react";
import { LinkButton } from "@cloudflare/kumo/components/button";
import { GithubLogoIcon as GithubLogo } from "@phosphor-icons/react";
import { projects, site } from "../data/portfolio";
import { ProjectCard } from "./ProjectCard";
import { SectionHeading } from "./SectionHeading";

export function ProjectsSection() {
  const stackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack) return;

    const cards = Array.from(
      stack.querySelectorAll<HTMLElement>("[data-project-card]"),
    );
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      cards.forEach((card) => card.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -8% 0px" },
    );

    cards.forEach((card) => {
      card.classList.remove("is-visible");
      observer.observe(card);
    });
    stack.classList.add("is-ready");

    return () => {
      observer.disconnect();
      stack.classList.remove("is-ready");
    };
  }, []);

  return (
    <section id="projects" className="border-t border-kumo-hairline">
      <div className="container-page py-16 sm:py-24">
        <SectionHeading
          eyebrow="Selected projects"
          title="Tools and products I have shipped."
          description="A sample of public work from the promptdrake GitHub: a team inbox SaaS, infrastructure monitoring, a point-of-sale app, and the Aisbir landing page."
          action={
            <LinkButton
              href={site.github}
              variant="secondary"
              external
              icon={GithubLogo}
            >
              All repositories
            </LinkButton>
          }
        />

        <div
          ref={stackRef}
          className="project-stack mx-auto mt-8 flex max-w-4xl flex-col gap-6 md:gap-8"
        >
          {projects.map((project, index) => (
            <div
              key={project.slug}
              className="project-stack-item"
              style={
                {
                  "--stack-top-mobile": `${4.5 + index * 0.5}rem`,
                  "--stack-top-desktop": `${5 + index * 1.25}rem`,
                  "--stack-z": index + 1,
                } as CSSProperties
              }
            >
              <div className="project-stack-card" data-project-card>
                <ProjectCard project={project} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
