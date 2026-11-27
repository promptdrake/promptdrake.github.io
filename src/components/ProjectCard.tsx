import { Badge } from "@cloudflare/kumo/components/badge";
import { LinkButton } from "@cloudflare/kumo/components/button";
import { LayerCard } from "@cloudflare/kumo/components/layer-card";
import { Text } from "@cloudflare/kumo/components/text";
import {
  ArrowUpRightIcon as ArrowUpRight,
  ChartLineUpIcon as ChartLineUp,
  ChatsCircleIcon as ChatsCircle,
  DeviceMobileIcon as DeviceMobile,
  GitForkIcon as GitFork,
  GithubLogoIcon as GithubLogo,
  StarIcon as Star,
  StorefrontIcon as Storefront,
  TerminalWindowIcon as TerminalWindow,
} from "@phosphor-icons/react";
import type { Icon } from "@phosphor-icons/react";
import type { Project, ProjectCategory, ProjectGlyph } from "../data/portfolio";

const glyphs: Record<ProjectGlyph, Icon> = {
  chat: ChatsCircle,
  chart: ChartLineUp,
  store: Storefront,
  terminal: TerminalWindow,
  phone: DeviceMobile,
};

const categoryLabels: Record<ProjectCategory, string> = {
  saas: "SaaS",
  infrastructure: "Infrastructure",
  web: "Web",
  "open-source": "Open source",
  experiments: "Experiment",
};

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const Glyph = glyphs[project.glyph];

  return (
    <LayerCard className="card-lift flex h-full flex-col overflow-hidden p-0">
      <div className="relative border-b border-kumo-hairline bg-kumo-tint">
        {project.banner ? (
          <img
            src={project.banner}
            alt={`${project.title} project banner`}
            className={`block h-52 w-full sm:h-60 ${
              project.bannerFit === "contain"
                ? "object-contain p-8"
                : "object-cover"
            }`}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="grid h-52 place-items-center text-kumo-strong sm:h-60">
            <Glyph size={48} weight="duotone" aria-hidden="true" />
          </div>
        )}

        <div className="absolute inset-x-0 top-0 flex items-start justify-end gap-2 p-4">
          <div className="flex items-center gap-1.5">
            <LinkButton
              href={project.github}
              external
              variant="secondary"
              size="sm"
              shape="square"
              className="shadow-xs"
              icon={GithubLogo}
              aria-label={`View ${project.title} on GitHub`}
            />
            {project.demo ? (
              <LinkButton
                href={project.demo}
                external
                variant="secondary"
                size="sm"
                shape="square"
                className="shadow-xs"
                icon={ArrowUpRight}
                aria-label={`Open the ${project.title} demo`}
              />
            ) : null}
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-xl font-semibold text-kumo-strong">
            {project.title}
          </h3>
          {project.featured ? <Badge variant="beta">Featured</Badge> : null}
          <span className="ml-auto font-mono text-xs text-kumo-subtle">
            {project.year}
          </span>
        </div>

        <div className="mt-2">
          <Text variant="secondary">{project.summary}</Text>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="mt-auto flex items-center gap-4 pt-5">
          {typeof project.stars === "number" ? (
            <span className="flex items-center gap-1.5 text-xs text-kumo-subtle">
              <Star size={14} aria-hidden="true" />
              {project.stars}
            </span>
          ) : null}
          {typeof project.forks === "number" ? (
            <span className="flex items-center gap-1.5 text-xs text-kumo-subtle">
              <GitFork size={14} aria-hidden="true" />
              {project.forks}
            </span>
          ) : null}
          <span className="ml-auto text-xs text-kumo-subtle">
            {categoryLabels[project.category]}
          </span>
        </div>
      </div>
    </LayerCard>
  );
}
