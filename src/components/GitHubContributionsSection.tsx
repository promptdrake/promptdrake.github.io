import { useEffect, useState } from "react";
import { LayerCard } from "@cloudflare/kumo/components/layer-card";
import { ArrowUpRightIcon as ArrowUpRight } from "@phosphor-icons/react";
import { site } from "../data/portfolio";
import { SectionHeading } from "./SectionHeading";

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionResponse {
  total?: {
    lastYear?: number;
  };
  contributions?: ContributionDay[];
}

const levelClass: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-kumo-tint",
  1: "bg-kumo-brand/25",
  2: "bg-kumo-brand/50",
  3: "bg-kumo-brand/75",
  4: "bg-kumo-brand",
};

export function GitHubContributionsSection() {
  const [days, setDays] = useState<ContributionDay[]>([]);
  const [total, setTotal] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    fetch("https://github-contributions-api.jogruber.de/v4/promptdrake?y=last")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch contributions");
        return res.json() as Promise<ContributionResponse>;
      })
      .then((data) => {
        if (!active) return;
        const list = data.contributions ?? [];
        setDays(list);
        setTotal(
          data.total?.lastYear ??
            list.reduce((sum, day) => sum + day.count, 0),
        );
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setError(true);
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const weeks: ContributionDay[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  const startDate = days[0]?.date;
  const endDate = days[days.length - 1]?.date;

  return (
    <section
      id="contributions"
      className="border-t border-kumo-hairline py-20 sm:py-24"
    >
      <div className="container-page grid gap-10">
        <SectionHeading
          eyebrow="Open source"
          title="GitHub contributions"
          description="Live public commit and repository activity fetched directly from GitHub."
        />

        <LayerCard className="p-6">
          <div className="grid gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-base font-semibold text-kumo-strong">
                {loading
                  ? "Loading GitHub contributions..."
                  : error || total === null
                    ? "GitHub contributions"
                    : `${total.toLocaleString()} recent GitHub contributions`}
              </span>
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-kumo-subtle hover:text-kumo-strong"
              >
                View on GitHub
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>

            {loading ? (
              <div className="h-28 w-full animate-pulse rounded-lg bg-kumo-tint" />
            ) : error || weeks.length === 0 ? (
              <p className="text-sm text-kumo-subtle">
                Unable to load live contribution data right now. Visit{" "}
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  className="underline hover:text-kumo-strong"
                >
                  github.com/promptdrake
                </a>{" "}
                to view the full activity graph.
              </p>
            ) : (
              <div className="overflow-x-auto pb-1">
                <div className="inline-flex gap-1">
                  {weeks.map((week, wIdx) => (
                    <div key={wIdx} className="grid grid-rows-7 gap-1">
                      {week.map((day) => (
                        <span
                          key={day.date}
                          title={`${day.date}: ${day.count} contribution${day.count === 1 ? "" : "s"}`}
                          className={`size-3 rounded-[2px] ${levelClass[day.level]}`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {startDate && endDate ? (
              <p className="font-mono text-xs text-kumo-subtle">
                Public GitHub activity · {startDate} to {endDate}
              </p>
            ) : null}
          </div>
        </LayerCard>
      </div>
    </section>
  );
}
