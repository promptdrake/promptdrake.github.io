import { Badge } from "@cloudflare/kumo/components/badge";
import { LinkButton } from "@cloudflare/kumo/components/button";
import { LayerCard } from "@cloudflare/kumo/components/layer-card";
import { Text } from "@cloudflare/kumo/components/text";
import {
  ArrowUpRightIcon as ArrowUpRight,
  CheckCircleIcon as CheckCircle,
  CircleHalfIcon as CircleHalf,
  FlagIcon as Flag,
} from "@phosphor-icons/react";
import {
  roadmap,
  type RoadmapStatus,
} from "../data/portfolio";
import { SectionHeading } from "./SectionHeading";

const statusMeta = {
  completed: {
    label: "Completed",
    variant: "success",
    icon: CheckCircle,
    dot: "bg-kumo-success",
    bar: "bg-kumo-success",
  },
  current: {
    label: "In progress",
    variant: "info",
    icon: CircleHalf,
    dot: "bg-kumo-info",
    bar: "bg-kumo-info",
  },
  planned: {
    label: "Planned",
    variant: "neutral",
    icon: Flag,
    dot: "bg-kumo-fill",
    bar: "bg-kumo-fill",
  },
} as const satisfies Record<
  RoadmapStatus,
  {
    label: string;
    variant: "success" | "info" | "neutral";
    icon: typeof CheckCircle;
    dot: string;
    bar: string;
  }
>;

const completedCount = roadmap.filter(
  (stage) => stage.status === "completed",
).length;
const currentCount = roadmap.filter(
  (stage) => stage.status === "current",
).length;
const currentStage = roadmap.find((stage) => stage.status === "current");
const overallProgress = Math.round(
  roadmap.reduce((total, stage) => total + stage.progress, 0) / roadmap.length,
);

export function RoadmapSection() {
  return (
    <section id="roadmap" className="border-t border-kumo-hairline">
      <div className="container-page py-16 sm:py-24">
        <SectionHeading
          eyebrow="Timeline"
          title="Project roadmap"
          description="Four chapters, from running a Minecraft server to operating a hosting company. Each one added a layer to how I build and run systems."
          action={<Badge variant="outline">2018 — 2026</Badge>}
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
          <div className="grid content-start gap-4 lg:sticky lg:top-24 lg:self-start">
            <div data-reveal>
              <LayerCard className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <span className="text-base font-medium text-kumo-default">
                    Project journey
                  </span>
                  <span className="text-right text-xs text-kumo-subtle">
                    {completedCount} of {roadmap.length} chapters complete
                  </span>
                </div>
                <div
                  className="mt-3 h-2 overflow-hidden rounded-full bg-kumo-fill"
                  role="progressbar"
                  aria-label="Project journey"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={overallProgress}
                >
                  <div
                    className="h-full rounded-full bg-kumo-brand"
                    style={{ width: `${overallProgress}%` }}
                  />
                </div>
                <div className="mt-2 text-xs text-kumo-subtle">
                  {overallProgress}% complete
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3">
                  <div className="rounded-lg bg-kumo-tint/70 p-3 ring ring-kumo-hairline">
                    <div className="font-display text-xl font-semibold text-kumo-strong">
                      {completedCount}
                    </div>
                    <div className="text-xs text-kumo-subtle">Completed</div>
                  </div>
                  <div className="rounded-lg bg-kumo-tint/70 p-3 ring ring-kumo-hairline">
                    <div className="font-display text-xl font-semibold text-kumo-strong">
                      {currentCount}
                    </div>
                    <div className="text-xs text-kumo-subtle">Current</div>
                  </div>
                  <div className="rounded-lg bg-kumo-tint/70 p-3 ring ring-kumo-hairline">
                    <div className="font-display text-xl font-semibold text-kumo-strong">
                      {roadmap.length}
                    </div>
                    <div className="text-xs text-kumo-subtle">Chapters</div>
                  </div>
                </div>

                {currentStage ? (
                  <div className="mt-4 rounded-lg bg-kumo-tint/70 p-3 ring ring-kumo-hairline">
                    <div className="text-xs text-kumo-subtle">Current chapter</div>
                    <div className="mt-0.5 text-base font-medium text-kumo-strong">
                      {currentStage.title}
                    </div>
                    <div className="text-xs text-kumo-subtle">
                      {currentStage.project} · {currentStage.period}
                    </div>
                  </div>
                ) : null}
              </LayerCard>
            </div>

            <p className="px-1 text-xs leading-5 text-kumo-subtle">
              The roadmap is a project history, not a resume. It starts with
              games and ends with hosting infrastructure.
            </p>
          </div>

          <ol
            className="timeline-rail relative grid gap-4 pl-8"
            data-timeline
          >
            {roadmap.map((stage) => {
              const meta = statusMeta[stage.status];
              const StatusIcon = meta.icon;

              return (
                <li
                  key={`${stage.title}-${stage.period}`}
                  className="relative"
                  data-reveal
                >
                  <span
                    className={`absolute -left-8 top-5 size-3 rounded-full ring-4 ring-kumo-canvas ${meta.dot}`}
                    aria-hidden="true"
                  />

                  <LayerCard className="p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        {stage.image ? (
                          <span className="grid h-14 w-24 shrink-0 place-items-center overflow-hidden rounded-lg bg-kumo-tint p-2 ring ring-kumo-hairline">
                            <img
                              src={stage.image}
                              alt={stage.imageAlt ?? ""}
                              className="h-full w-full object-contain"
                              loading="lazy"
                            />
                          </span>
                        ) : null}
                        <div className="grid gap-1">
                          <span className="font-mono text-xs text-kumo-subtle">
                            {stage.period}
                          </span>
                          <span className="text-xs text-kumo-subtle">
                            {stage.stack}
                          </span>
                        </div>
                      </div>
                      <Badge variant={meta.variant} icon={StatusIcon}>
                        {meta.label}
                      </Badge>
                    </div>

                    <div className="mt-4">
                      <h3 className="text-lg font-semibold text-kumo-strong">
                        {stage.title}
                      </h3>
                      <p className="mt-0.5 text-base font-medium text-kumo-default">
                        {stage.project}
                      </p>
                    </div>

                    <div className="mt-2">
                      <Text variant="secondary">{stage.summary}</Text>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {stage.highlights.map((highlight) => (
                        <Badge key={highlight} variant="outline">
                          {highlight}
                        </Badge>
                      ))}
                    </div>

                    <div className="mt-4 h-1 overflow-hidden rounded-full bg-kumo-fill">
                      <div
                        className={`h-full rounded-full ${meta.bar}`}
                        style={{ width: `${stage.progress}%` }}
                      />
                    </div>
                    <div className="mt-2 flex items-center justify-between text-xs text-kumo-subtle">
                      <span>Chapter progress</span>
                      <span>{stage.progress}%</span>
                    </div>

                    {stage.href ? (
                      <div className="mt-4">
                        <LinkButton
                          href={stage.href}
                          external
                          variant="secondary"
                          size="sm"
                          icon={ArrowUpRight}
                        >
                          {stage.hrefLabel ?? "Open link"}
                        </LinkButton>
                      </div>
                    ) : null}
                  </LayerCard>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
