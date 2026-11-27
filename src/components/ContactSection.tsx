import { useState, type SubmitEvent } from "react";
import { Badge } from "@cloudflare/kumo/components/badge";
import { Banner } from "@cloudflare/kumo/components/banner";
import { Button, LinkButton } from "@cloudflare/kumo/components/button";
import { Input, InputArea } from "@cloudflare/kumo/components/input";
import { LayerCard } from "@cloudflare/kumo/components/layer-card";
import { Link } from "@cloudflare/kumo/components/link";
import { Text } from "@cloudflare/kumo/components/text";
import {
  CheckCircleIcon as CheckCircle,
  EnvelopeSimpleIcon as EnvelopeSimple,
  GithubLogoIcon as GithubLogo,
  GlobeIcon as Globe,
  InstagramLogoIcon as InstagramLogo,
  MapPinIcon as MapPin,
  PaperPlaneTiltIcon as PaperPlaneTilt,
} from "@phosphor-icons/react";
import { site } from "../data/portfolio";
import { solidCtaClass } from "./ui";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [draftReady, setDraftReady] = useState(false);

  const submitForm = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Hello from ${name.trim() || "a visitor"}`,
    );
    const body = encodeURIComponent(
      `${message}\n\n— ${name.trim() || "A visitor"}\n${email}`,
    );

    setDraftReady(true);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="border-t border-kumo-hairline">
      <div className="container-page py-16 sm:py-24">
        <LayerCard className="overflow-hidden p-0">
            <div className="grid lg:grid-cols-[0.92fr_1.08fr]">
              <div className="border-b border-kumo-hairline p-6 sm:p-8 lg:border-b-0 lg:border-r">
                <div className="flex items-center gap-2">
                  <span
                    className="size-1.5 rounded-full bg-kumo-brand"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-kumo-subtle">
                    Contact
                  </span>
                </div>

                <h2 className="mt-3 text-2xl font-semibold text-kumo-strong sm:text-3xl">
                  Say hello.
                </h2>

                <div className="mt-3 max-w-md">
                  <Text variant="secondary">
                    If you want to talk about Linux, hosting, backend systems,
                    or something I&apos;ve built, send a note. No pitch needed.
                  </Text>
                </div>

                <div className="mt-6 grid gap-3">
                  <div className="flex items-start gap-2">
                    <span className="h-lh flex items-center text-kumo-subtle">
                      <EnvelopeSimple size={16} aria-hidden="true" />
                    </span>
                    <Link
                      href={`mailto:${site.email}`}
                      variant="inline"
                      className="text-base"
                    >
                      {site.email}
                    </Link>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="h-lh flex items-center text-kumo-subtle">
                      <MapPin size={16} aria-hidden="true" />
                    </span>
                    <span className="text-base text-kumo-default">
                      {site.location}
                    </span>
                  </div>
                  <div>
                    <Badge variant="outline">Building in public since 2018</Badge>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-2">
                  <LinkButton
                    href={site.github}
                    external
                    variant="secondary"
                    shape="circle"
                    icon={GithubLogo}
                    aria-label="GitHub profile"
                    title="GitHub"
                  />
                  <LinkButton
                    href={site.instagram}
                    external
                    variant="secondary"
                    shape="circle"
                    icon={InstagramLogo}
                    aria-label="Aisbir Cloud Nusantara on Instagram"
                    title="Instagram"
                  />
                  <LinkButton
                    href={site.website}
                    external
                    variant="secondary"
                    shape="circle"
                    icon={Globe}
                    aria-label="Aisbir Cloud Nusantara website"
                    title="Website"
                  />
                  <span className="ml-1 text-xs text-kumo-subtle">
                    More on GitHub and Instagram.
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <h3 className="text-lg font-semibold text-kumo-strong">
                  Send a message
                </h3>
                <p className="mt-1 text-xs text-kumo-subtle">
                  This form opens a prefilled draft in your email app. No data
                  is stored on this site.
                </p>

                <form className="mt-6 grid gap-4" onSubmit={submitForm}>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input
                      label="Name"
                      name="name"
                      autoComplete="name"
                      placeholder="Your name"
                      value={name}
                      onValueChange={setName}
                      required
                    />
                    <Input
                      label="Email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={email}
                      onValueChange={setEmail}
                      required
                    />
                  </div>

                  <InputArea
                    label="Message"
                    name="message"
                    placeholder="A note, a question, or just hello."
                    description="Anything is fine."
                    value={message}
                    onValueChange={setMessage}
                    rows={5}
                    required
                  />

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-kumo-subtle">
                      Prefer direct email? Use the address on the left.
                    </p>
                    <Button
                      type="submit"
                      variant="secondary"
                      className={solidCtaClass}
                      icon={PaperPlaneTilt}
                    >
                      Send message
                    </Button>
                  </div>
                </form>

                <div className="mt-4" aria-live="polite">
                  {draftReady ? (
                    <Banner
                      variant="secondary"
                      icon={<CheckCircle size={18} weight="fill" />}
                      title="Email draft ready"
                      description="Your email app should open with the message. If it does not, copy the address and send it directly."
                    />
                  ) : null}
                </div>
              </div>
            </div>
        </LayerCard>
      </div>
    </section>
  );
}
