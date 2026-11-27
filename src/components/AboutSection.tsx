import { Badge } from "@cloudflare/kumo/components/badge";
import { LayerCard } from "@cloudflare/kumo/components/layer-card";
import { Text } from "@cloudflare/kumo/components/text";
import { CheckCircleIcon as CheckCircle } from "@phosphor-icons/react";
import { site, skillGroups } from "../data/portfolio";
import { SectionHeading } from "./SectionHeading";

const principles = [
  "Build useful systems, not demos.",
  "Automate provisioning and operations.",
  "Keep hosting affordable and accessible.",
  "Share the path for beginners.",
];

const currently = [
  { label: "Role", value: "Founder @ Aisbir Cloud Nusantara" },
  { label: "Building", value: "Cloud hosting and backend systems" },
  { label: "Learning", value: "Networking, DevOps, and AI tooling" },
  { label: "Mission", value: "Affordable hosting from Indonesia" },
];

export function AboutSection() {
  return (
    <section id="about" className="border-t border-kumo-hairline">
      <div className="container-page grid gap-10 py-16 sm:py-24 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="About"
            title="Creating some startup system!."
            description="I care about the layer below the interface: Linux servers, databases, deployment pipelines, and the operations that keep a product alive."
            wordReveal
          />

          <div className="mt-8 grid gap-4" data-reveal>
            <Text>
              I started with Minecraft servers, and turned that curiosity into
              a hosting business. Along the way I picked up Go, PHP, Node.js,
              and a habit of automating anything I have to do twice. Thanks to
              Minecraft, where I learned coding, Linux, and infrastructure.
            </Text>
            <Text>
              Today I build backend services, hosting platforms, and internal
              tools for Aisbir Cloud Nusantara. I like small teams, clear
              systems, and software that stays boring in production.
            </Text>
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2" data-reveal>
            {principles.map((principle) => (
              <li
                key={principle}
                className="flex items-start gap-2 rounded-lg bg-kumo-tint/60 p-3 ring ring-kumo-hairline"
              >
                <span className="h-lh flex items-center text-kumo-success">
                  <CheckCircle size={16} weight="fill" aria-hidden="true" />
                </span>
                <span className="text-base leading-6 text-kumo-default">
                  {principle}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid content-start gap-4" data-reveal>
          <LayerCard className="p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={site.avatar}
                  alt={site.name}
                  className="size-10 rounded-full object-cover ring ring-kumo-line"
                  loading="lazy"
                />
                <div className="grid gap-1">
                  <h3 className="text-lg font-semibold text-kumo-strong">
                    Currently
                  </h3>
                  <p className="text-xs text-kumo-subtle">
                    {site.handle} · updated this month
                  </p>
                </div>
              </div>
              <Badge variant="neutral" appearance="dot">
                Now
              </Badge>
            </div>

            <dl className="mt-5 divide-y divide-kumo-hairline">
              {currently.map((item) => (
                <div
                  key={item.label}
                  className="grid grid-cols-[6.5rem_1fr] gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <dt className="text-xs text-kumo-subtle">{item.label}</dt>
                  <dd className="text-base text-kumo-default">{item.value}</dd>
                </div>
              ))}
            </dl>
          </LayerCard>

          <LayerCard className="p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="grid gap-1">
                <h3 className="text-lg font-semibold text-kumo-strong">
                  Toolbox
                </h3>
                <p className="text-xs text-kumo-subtle">
                  Tools I reach for most weeks
                </p>
              </div>
              <Badge variant="outline">{skillGroups.length} groups</Badge>
            </div>

            <div className="mt-5 grid gap-4">
              {skillGroups.map((group) => (
                <div key={group.title} className="grid gap-2">
                  <span className="text-xs font-medium text-kumo-subtle">
                    {group.title}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <Badge key={item} variant="outline">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </LayerCard>
        </div>
      </div>
    </section>
  );
}
