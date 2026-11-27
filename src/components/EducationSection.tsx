import { Badge } from "@cloudflare/kumo/components/badge";
import { LayerCard } from "@cloudflare/kumo/components/layer-card";
import { Text } from "@cloudflare/kumo/components/text";
import { GraduationCapIcon as GraduationCap } from "@phosphor-icons/react";
import { SectionHeading } from "./SectionHeading";

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-t border-kumo-hairline py-20 sm:py-24"
    >
      <div className="container-page grid gap-10">
        <SectionHeading
          eyebrow="Education"
          title="Academic background"
          description="Combining formal computer science education with hands-on systems and infrastructure work."
          wordReveal
        />

        <LayerCard className="p-6">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="size-20 shrink-0 overflow-hidden rounded-xl border border-kumo-line bg-kumo-base p-2">
              <img
                src="/assets/ums-logo.png"
                alt="Universitas Muhammadiyah Surakarta logo"
                width={160}
                height={160}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain object-center"
              />
            </div>

            <div className="grid flex-1 gap-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <GraduationCap
                    size={18}
                    className="text-kumo-brand"
                    aria-hidden="true"
                  />
                  <h3 className="text-lg font-semibold text-kumo-strong">
                    Universitas Muhammadiyah Surakarta
                  </h3>
                </div>
                <Badge variant="outline">2025 — Present</Badge>
              </div>

              <p className="text-sm font-medium text-kumo-brand">
                Informatics Engineering Education
              </p>

              <Text>
                Pursuing a degree in Informatics Engineering Education while
                building backend systems, Linux infrastructure, and hosting
                platforms in parallel. Focused on bridging software engineering
                fundamentals with practical, real-world system operations.
              </Text>
            </div>
          </div>
        </LayerCard>
      </div>
    </section>
  );
}
