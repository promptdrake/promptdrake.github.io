import { useState } from "react";
import { Button, LinkButton } from "@cloudflare/kumo/components/button";
import { ListIcon as List, XIcon as X } from "@phosphor-icons/react";
import { navigation, site } from "../data/portfolio";
import { ThemeToggle } from "./ThemeToggle";
import { solidCtaClass } from "./ui";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-kumo-hairline bg-kumo-canvas/85 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-2.5"
          aria-label={`${site.name} home`}
          onClick={() => setMenuOpen(false)}
        >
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

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-base text-kumo-subtle hover:bg-kumo-tint hover:text-kumo-strong"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LinkButton
            href="#contact"
            variant="secondary"
            size="sm"
            className={`hidden lg:inline-flex ${solidCtaClass}`}
          >
            Say hello
          </LinkButton>
          <Button
            variant="secondary"
            shape="square"
            className="md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            icon={menuOpen ? X : List}
            onClick={() => setMenuOpen((open) => !open)}
          />
        </div>
      </div>

      {menuOpen ? (
        <div
          id="mobile-navigation"
          className="border-t border-kumo-hairline bg-kumo-base md:hidden"
        >
          <nav
            className="container-page grid gap-1 py-4"
            aria-label="Mobile primary"
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-2.5 text-base text-kumo-subtle hover:bg-kumo-tint hover:text-kumo-strong"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <LinkButton
              href="#contact"
              variant="secondary"
              className={`mt-2 w-full ${solidCtaClass}`}
              onClick={() => setMenuOpen(false)}
            >
              Say hello
            </LinkButton>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
