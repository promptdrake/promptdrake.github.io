import { LinkButton } from "@cloudflare/kumo/components/button";
import {
  ArrowUpIcon as ArrowUp,
  GithubLogoIcon as GithubLogo,
  GlobeIcon as Globe,
  InstagramLogoIcon as InstagramLogo,
} from "@phosphor-icons/react";
import { navigation, site } from "../data/portfolio";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-kumo-hairline">
      <div className="container-page py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="grid max-w-sm gap-3">
            <a href="#top" className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center overflow-hidden rounded-lg bg-kumo-canvas shadow-xs ring ring-kumo-line">
                <img
                  src="/assets/logo.png"
                  alt={`${site.brand} logo`}
                  width={36}
                  height={36}
                  className="h-full w-full object-contain p-0.5"
                />
              </span>
              <span className="font-display text-base font-semibold text-kumo-strong">
                {site.brand}<span className="text-kumo-brand">.</span>
              </span>
            </a>
            <p className="text-xs leading-5 text-kumo-subtle">
              Backend systems, Linux infrastructure, and affordable cloud
              hosting from Indonesia. Founder of Aisbir Cloud Nusantara.
            </p>
            <div className="flex items-center gap-2">
              <LinkButton
                href={site.github}
                external
                variant="ghost"
                shape="square"
                size="sm"
                icon={GithubLogo}
                aria-label="GitHub profile"
                title="GitHub"
              />
              <LinkButton
                href={site.instagram}
                external
                variant="ghost"
                shape="square"
                size="sm"
                icon={InstagramLogo}
                aria-label="Aisbir Cloud Nusantara on Instagram"
                title="Instagram"
              />
              <LinkButton
                href={site.website}
                external
                variant="ghost"
                shape="square"
                size="sm"
                icon={Globe}
                aria-label="Aisbir Cloud Nusantara website"
                title="Website"
              />
              <LinkButton
                href="#top"
                variant="ghost"
                shape="square"
                size="sm"
                icon={ArrowUp}
                aria-label="Back to top"
                title="Back to top"
              />
            </div>
          </div>

          <nav className="grid grid-cols-2 gap-x-10 gap-y-2" aria-label="Footer">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md py-1 text-base text-kumo-subtle hover:text-kumo-strong"
              >
                {item.label}
              </a>
            ))}
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md py-1 text-base text-kumo-subtle hover:text-kumo-strong"
            >
              GitHub
            </a>
            <a
              href={site.website}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md py-1 text-base text-kumo-subtle hover:text-kumo-strong"
            >
              Aisbir Cloud
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-kumo-hairline pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-kumo-subtle">
            © {year} {site.name}. Built with Astro, React, and Kumo UI.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs text-kumo-subtle">
            <span className="flex items-center gap-1.5">
              <span
                className="size-1.5 rounded-full bg-kumo-brand"
                aria-hidden="true"
              />
              Based in Indonesia
            </span>
            <a href={`mailto:${site.email}`} className="hover:text-kumo-strong">
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
