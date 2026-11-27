import { useState } from "react";
import { Badge } from "@cloudflare/kumo/components/badge";
import { LinkButton } from "@cloudflare/kumo/components/button";
import { LayerCard } from "@cloudflare/kumo/components/layer-card";
import { Text } from "@cloudflare/kumo/components/text";
import {
  ArrowRightIcon as ArrowRight,
  GithubLogoIcon as GithubLogo,
  MapPinIcon as MapPin,
} from "@phosphor-icons/react";
import { site } from "../data/portfolio";
import { solidCtaClass } from "./ui";

const stats = [
  { value: "25", label: "public repositories" },
  { value: "8 yrs", label: "building and operating" },
  { value: "4", label: "roadmap chapters" },
];

const heroImages = [
  {
    src: "/assets/github-pfp.png",
    alt: "Mas Ipan (promptdrake) GitHub profile picture",
  },
  {
    src: "/assets/hero-alt.jpg",
    alt: "Mas Ipan desk setup and keyboard",
  },
];

export function HeroSection() {
  const [imageIndex, setImageIndex] = useState(0);
  const activeImage = heroImages[imageIndex];

  return (
    <section id="top" className="relative overflow-hidden">
      <div
        className="hero-3d-grid pointer-events-none absolute inset-0 opacity-60"
        data-hero-3d-bg
        aria-hidden="true"
      />
      <canvas
        className="pointer-events-none absolute inset-0 h-full w-full"
        data-hero-particles
        aria-hidden="true"
      />
      <div className="container-page relative z-10 grid min-h-[calc(100svh-4rem)] content-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
        <div className="grid gap-8">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="success" appearance="dot">
              Founder @ {site.company}
            </Badge>
            <span className="flex items-center gap-1.5 text-xs text-kumo-subtle">
              <MapPin size={14} aria-hidden="true" />
              {site.location}
            </span>
          </div>

          <div className="grid gap-5">
            <h1 className="max-w-2xl text-4xl font-semibold leading-[1.08] text-kumo-strong sm:text-5xl lg:text-6xl">
          Hi, Im <span className="text-cyan-500">Mas Ipan</span>{" "}
            </h1>
            <div className="max-w-xl">
              <Text>
                I&apos;m Mas Ipan, also known as promptdrake. I&apos;m a backend
                developer, Linux enthusiast, and the founder of Aisbir Cloud
                Nusantara. I build hosting platforms, backend services, and
                automation tools from Indonesia.
              </Text>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <LinkButton
              href="#projects"
              variant="secondary"
              size="lg"
              className={solidCtaClass}
              icon={ArrowRight}
            >
              View selected work
            </LinkButton>
            <LinkButton
              href={site.github}
              variant="secondary"
              size="lg"
              external
              icon={GithubLogo}
            >
              GitHub profile
            </LinkButton>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {stats.map((stat) => (
              <LayerCard key={stat.label} className="p-4">
                <div className="grid gap-0.5">
                  <span className="font-display text-2xl font-semibold text-kumo-strong">
                    {stat.value}
                  </span>
                  <span className="text-xs text-kumo-subtle">{stat.label}</span>
                </div>
              </LayerCard>
            ))}
          </div>
        </div>

        <div className="mx-auto grid w-full max-w-xs gap-4 sm:max-w-sm lg:ml-auto lg:mr-0" data-scroll-3d-hero>
          <button
            type="button"
            onClick={() => setImageIndex((prev) => (prev + 1) % heroImages.length)}
            aria-label="Switch hero image"
            className="group relative cursor-pointer overflow-hidden rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-kumo-focus"
          >
            <img
              key={activeImage.src}
              src={activeImage.src}
              alt={activeImage.alt}
              width={512}
              height={512}
              loading="eager"
              decoding="async"
              className="hero-img-flip aspect-square w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <span className="mt-2 block text-center font-mono text-xs text-kumo-subtle">
              Click image to switch ({imageIndex + 1}/{heroImages.length})
            </span>
          </button>

         
        </div>
      </div>
    </section>
  );
}
